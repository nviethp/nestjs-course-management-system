import { OnModuleInit } from '@nestjs/common';
export declare class RabbitMQService implements OnModuleInit {
    private conn;
    private ch;
    private logger;
    onModuleInit(): Promise<void>;
    publish(queue: string, msg: any): Promise<void>;
}
