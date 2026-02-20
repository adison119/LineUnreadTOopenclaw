import { Module } from '@nestjs/common';
import { WatcherService } from './watcher.service';
import { MessageModule } from '../message/message.module';
import { OpenClawModule } from '../openclaw/openclaw.module';

@Module({
  imports: [MessageModule, OpenClawModule],
  providers: [WatcherService],
})
export class WatcherModule {}
