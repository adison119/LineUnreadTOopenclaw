"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MessageService = class MessageService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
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
    async updateUserDisplayName(messageId, userDisplayName) {
        return this.prisma.lineMessage.update({
            where: { messageId },
            data: { userDisplayName },
        });
    }
    async findUnrepliedOlderThan(hours) {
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
};
exports.MessageService = MessageService;
exports.MessageService = MessageService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MessageService);
//# sourceMappingURL=message.service.js.map