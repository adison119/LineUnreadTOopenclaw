import { MessageService } from '../message/message.service';
import { OpenClawService } from '../openclaw/openclaw.service';
export declare class WatcherService {
    private readonly messageService;
    private readonly openClawService;
    constructor(messageService: MessageService, openClawService: OpenClawService);
    checkUnreplied(): Promise<void>;
}
