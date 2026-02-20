import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { MessageService } from '../message/message.service';
export interface LineWebhookEvent {
    type: string;
    message?: {
        type: string;
        id: string;
        text?: string;
    };
    source?: {
        type: string;
        userId?: string;
    };
    timestamp?: number;
}
export interface LineWebhookBody {
    destination?: string;
    events?: LineWebhookEvent[];
}
export declare class LineService {
    private readonly messageService;
    private readonly configService;
    private readonly httpService;
    constructor(messageService: MessageService, configService: ConfigService, httpService: HttpService);
    handleWebhook(body: LineWebhookBody): Promise<void>;
    private fetchAndSaveDisplayName;
}
