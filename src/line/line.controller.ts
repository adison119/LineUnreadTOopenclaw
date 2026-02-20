import {
  Controller,
  Post,
  Body,
  Headers,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac } from 'crypto';
import { LineService } from './line.service';
import type { LineWebhookBody } from './line.service';

@Controller('line')
export class LineController {
  constructor(
    private readonly lineService: LineService,
    private readonly configService: ConfigService,
  ) {}

  @Post('webhook')
  async webhook(
    @Body() body: LineWebhookBody,
    @Headers('x-line-signature') signature: string | undefined,
    @Req() req: RawBodyRequest<Request>,
  ): Promise<string> {
    const secret = this.configService.get<string>('LINE_CHANNEL_SECRET');
    if (secret && signature) {
      const rawBody = (req as unknown as { rawBody?: Buffer }).rawBody;
      if (!rawBody) {
        throw new UnauthorizedException('Raw body required for signature verification');
      }
      if (!this.verifySignature(rawBody, signature, secret)) {
        throw new UnauthorizedException('Invalid LINE signature');
      }
    }

    void this.lineService.handleWebhook(body);
    return 'OK';
  }

  private verifySignature(
    body: Buffer,
    signature: string,
    secret: string,
  ): boolean {
    const hash = createHmac('sha256', secret).update(body).digest('base64');
    return hash === signature;
  }
}
