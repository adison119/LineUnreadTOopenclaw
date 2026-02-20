import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { LineController } from './line.controller';
import { LineService } from './line.service';
import { MessageModule } from '../message/message.module';

@Module({
  imports: [
    MessageModule,
    HttpModule.register({ timeout: 5000, maxRedirects: 0 }),
  ],
  controllers: [LineController],
  providers: [LineService],
})
export class LineModule {}
