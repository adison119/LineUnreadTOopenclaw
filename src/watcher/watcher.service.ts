import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { MessageService } from '../message/message.service';
import { OpenClawService } from '../openclaw/openclaw.service';

const UNREPLIED_THRESHOLD_HOURS = 1;

@Injectable()
export class WatcherService {
  constructor(
    private readonly messageService: MessageService,
    private readonly openClawService: OpenClawService,
  ) {}

  @Cron('0 * * * *')
  async checkUnreplied(): Promise<void> {
    const messages = await this.messageService.findUnrepliedOlderThan(
      UNREPLIED_THRESHOLD_HOURS,
    );
    if (messages.length === 0) return;

    await this.openClawService.notifyUnreplied(messages);
  }
}
