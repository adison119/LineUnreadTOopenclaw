import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { OpenClawService } from './openclaw.service';

@Module({
  imports: [
    HttpModule.register({ timeout: 10000, maxRedirects: 0 }),
  ],
  providers: [OpenClawService],
  exports: [OpenClawService],
})
export class OpenClawModule {}
