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
exports.LineService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const message_service_1 = require("../message/message.service");
const LINE_PROFILE_URL = 'https://api.line.me/v2/bot/profile';
let LineService = class LineService {
    messageService;
    configService;
    httpService;
    constructor(messageService, configService, httpService) {
        this.messageService = messageService;
        this.configService = configService;
        this.httpService = httpService;
    }
    async handleWebhook(body) {
        const events = body.events ?? [];
        for (const event of events) {
            if (event.type !== 'message' || event.message?.type !== 'text') {
                continue;
            }
            const userId = event.source?.userId;
            const messageId = event.message.id;
            const text = event.message.text ?? null;
            if (!userId || !messageId)
                continue;
            const record = await this.messageService.create({
                lineUserId: userId,
                messageId,
                text,
            });
            await this.fetchAndSaveDisplayName(userId, messageId);
        }
    }
    async fetchAndSaveDisplayName(userId, messageId) {
        const token = this.configService.get('LINE_CHANNEL_ACCESS_TOKEN');
        if (!token)
            return;
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${LINE_PROFILE_URL}/${userId}`, {
                headers: { Authorization: `Bearer ${token}` },
            }));
            if (data?.displayName) {
                await this.messageService.updateUserDisplayName(messageId, data.displayName);
            }
        }
        catch {
        }
    }
};
exports.LineService = LineService;
exports.LineService = LineService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [message_service_1.MessageService,
        config_1.ConfigService,
        axios_1.HttpService])
], LineService);
//# sourceMappingURL=line.service.js.map