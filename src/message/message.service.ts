import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LineMessage } from '@prisma/client';

export interface CreateLineMessageInput {
  lineUserId: string;
  messageId: string;
  text: string | null;
  userDisplayName?: string | null;
}

@Injectable()
export class MessageService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateLineMessageInput): Promise<LineMessage> {
    return this.prisma.lineMessage.create({
      data: {
        lineUserId: data.lineUserId,
        messageId: data.messageId,
        text: data.text ?? null,
        userDisplayName: data.userDisplayName ?? null,
        isReplied: false,
        receivedAt: new Date(),
      },
    });
  }

  async updateUserDisplayName(
    messageId: string,
    userDisplayName: string,
  ): Promise<LineMessage> {
    return this.prisma.lineMessage.update({
      where: { messageId },
      data: { userDisplayName },
    });
  }

  async findUnrepliedOlderThan(hours: number): Promise<LineMessage[]> {
    const cutoff = new Date();
    cutoff.setHours(cutoff.getHours() - hours);
    return this.prisma.lineMessage.findMany({
      where: {
        isReplied: false,
        receivedAt: { lt: cutoff },
      },
      orderBy: { receivedAt: 'asc' },
    });
  }
}
