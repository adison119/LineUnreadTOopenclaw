import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { LineMessage } from '@prisma/client';
export interface UnrepliedItem {
    userId: string;
    userDisplayName: string | null;
    text: string | null;
    receivedAt: string;
    messageId: string;
}
export declare class OpenClawService {
    private readonly configService;
    private readonly httpService;
    constructor(configService: ConfigService, httpService: HttpService);
    notifyUnreplied(messages: LineMessage[]): Promise<void>;
    private buildSummaryText;
    private notifyViaHttp;
    private notifyViaGateway;
}
