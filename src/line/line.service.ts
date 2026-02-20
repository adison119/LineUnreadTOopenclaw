import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { MessageService } from '../message/message.service';

const LINE_PROFILE_URL = 'https://api.line.me/v2/bot/profile';

export interface LineWebhookEvent {
  type: string;
  message?: { type: string; id: string; text?: string };
  source?: { type: string; userId?: string };
  timestamp?: number;
}

export interface LineWebhookBody {
  destination?: string;
  events?: LineWebhookEvent[];
}

@Injectable()
export class LineService {
  constructor(
    private readonly messageService: MessageService,
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  async handleWebhook(body: LineWebhookBody): Promise<void> {
    const events = body.events ?? [];
    for (const event of events) {
      if (event.type !== 'message' || event.message?.type !== 'text') {
        continue;
      }
      const userId = event.source?.userId;
      const messageId = event.message.id;
      const text = event.message.text ?? null;
      if (!userId || !messageId) continue;

      const record = await this.messageService.create({
        lineUserId: userId,
        messageId,
        text,
      });

      await this.fetchAndSaveDisplayName(userId, messageId);
    }
  }

  private async fetchAndSaveDisplayName(
    userId: string,
    messageId: string,
  ): Promise<void> {
    const token = this.configService.get<string>('LINE_CHANNEL_ACCESS_TOKEN');
    if (!token) return;

    try {
      const { data } = await firstValueFrom(
        this.httpService.get<{ displayName?: string }>(
          `${LINE_PROFILE_URL}/${userId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        ),
      );
      if (data?.displayName) {
        await this.messageService.updateUserDisplayName(
          messageId,
          data.displayName,
        );
      }
    } catch {
      // Keep message without display name on profile API failure
    }
  }
}
