import type { RawBodyRequest } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LineService } from './line.service';
import type { LineWebhookBody } from './line.service';
export declare class LineController {
    private readonly lineService;
    private readonly configService;
    constructor(lineService: LineService, configService: ConfigService);
    webhook(body: LineWebhookBody, signature: string | undefined, req: RawBodyRequest<Request>): Promise<string>;
    private verifySignature;
}
