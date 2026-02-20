import { PrismaService } from '../prisma/prisma.service';
import { LineMessage } from '@prisma/client';
export interface CreateLineMessageInput {
    lineUserId: string;
    messageId: string;
    text: string | null;
    userDisplayName?: string | null;
}
export declare class MessageService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: CreateLineMessageInput): Promise<LineMessage>;
    updateUserDisplayName(messageId: string, userDisplayName: string): Promise<LineMessage>;
    findUnrepliedOlderThan(hours: number): Promise<LineMessage[]>;
}
