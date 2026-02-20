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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineController = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const crypto_1 = require("crypto");
const line_service_1 = require("./line.service");
let LineController = class LineController {
    lineService;
    configService;
    constructor(lineService, configService) {
        this.lineService = lineService;
        this.configService = configService;
    }
    async webhook(body, signature, req) {
        const secret = this.configService.get('LINE_CHANNEL_SECRET');
        if (secret && signature) {
            const rawBody = req.rawBody;
            if (!rawBody) {
                throw new common_1.UnauthorizedException('Raw body required for signature verification');
            }
            if (!this.verifySignature(rawBody, signature, secret)) {
                throw new common_1.UnauthorizedException('Invalid LINE signature');
            }
        }
        void this.lineService.handleWebhook(body);
        return 'OK';
    }
    verifySignature(body, signature, secret) {
        const hash = (0, crypto_1.createHmac)('sha256', secret).update(body).digest('base64');
        return hash === signature;
    }
};
exports.LineController = LineController;
__decorate([
    (0, common_1.Post)('webhook'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Headers)('x-line-signature')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], LineController.prototype, "webhook", null);
exports.LineController = LineController = __decorate([
    (0, common_1.Controller)('line'),
    __metadata("design:paramtypes", [line_service_1.LineService,
        config_1.ConfigService])
], LineController);
//# sourceMappingURL=line.controller.js.map