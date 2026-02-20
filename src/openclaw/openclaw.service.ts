import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { WebSocket } from 'ws';
import { LineMessage } from '@prisma/client';

export interface UnrepliedItem {
  userId: string;
  userDisplayName: string | null;
  text: string | null;
  receivedAt: string;
  messageId: string;
}

/** OpenClaw Gateway API message (client → gateway) */
interface GatewayChatMessage {
  type: 'chat';
  id: string;
  payload: { text: string; context?: object; options?: object };
  timestamp: string;
}

@Injectable()
export class OpenClawService {
  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  async notifyUnreplied(messages: LineMessage[]): Promise<void> {
    await Promise.all([
      this.notifyViaHttp(messages),
      this.notifyViaGateway(messages),
    ]);
  }

  private buildSummaryText(messages: LineMessage[]): string {
    const lines = messages.map((m) => {
      const name = m.userDisplayName ?? m.lineUserId;
      const text = (m.text ?? '').slice(0, 100);
      const time = m.receivedAt.toISOString();
      return `- ${name} (${time}): ${text}${(m.text?.length ?? 0) > 100 ? '...' : ''}`;
    });
    return `[LINE Automation] มี ${messages.length} ข้อความที่ยังไม่ตอบเกิน 1 ชม.:\n${lines.join('\n')}`;
  }

  private async notifyViaHttp(messages: LineMessage[]): Promise<void> {
    const url = this.configService.get<string>('OPENCLAW_URL');
    if (!url) return;

    const body: UnrepliedItem[] = messages.map((m) => ({
      userId: m.lineUserId,
      userDisplayName: m.userDisplayName ?? null,
      text: m.text ?? null,
      receivedAt: m.receivedAt.toISOString(),
      messageId: m.messageId,
    }));

    const apiKey = this.configService.get<string>('OPENCLAW_API_KEY');
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

    try {
      await firstValueFrom(
        this.httpService.post(url, body, { headers, timeout: 10000 }),
      );
    } catch (err) {
      // Log but do not fail watcher
    }
  }

  private async notifyViaGateway(messages: LineMessage[]): Promise<void> {
    const wsUrl = this.configService.get<string>('OPENCLAW_GATEWAY_WS_URL');
    if (!wsUrl) return;

    const token = this.configService.get<string>('OPENCLAW_AUTH_TOKEN');
    const url = token ? `${wsUrl}?token=${encodeURIComponent(token)}` : wsUrl;

    await new Promise<void>((resolve) => {
      const ws = new WebSocket(url);
      const timeout = setTimeout(() => {
        ws.removeAllListeners();
        ws.terminate();
        resolve();
      }, 8000);

      ws.on('open', () => {
        const msg: GatewayChatMessage = {
          type: 'chat',
          id: `line-unreplied-${Date.now()}`,
          payload: { text: this.buildSummaryText(messages) },
          timestamp: new Date().toISOString(),
        };
        ws.send(JSON.stringify(msg));
        clearTimeout(timeout);
        ws.close();
        resolve();
      });

      ws.on('error', () => {
        clearTimeout(timeout);
        resolve();
      });
      ws.on('close', () => resolve());
    });
  }
}
