"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RabbitMQService = void 0;
const common_1 = require("@nestjs/common");
const amqp = require("amqplib");
let RabbitMQService = class RabbitMQService {
    constructor() {
        this.logger = new common_1.Logger('RabbitMQ');
    }
    async onModuleInit() {
        try {
            this.conn = await amqp.connect(process.env.RABBITMQ_URI || 'amqp://guest:guest@localhost:5672');
            this.ch = await this.conn.createChannel();
            await this.ch.assertQueue('course.enroll', { durable: true });
            this.ch.consume('course.enroll', (msg) => {
                if (msg) {
                    const data = JSON.parse(msg.content.toString());
                    this.logger.log('[EMAIL CONSUMER] send email ' + JSON.stringify(data));
                    this.ch.ack(msg);
                }
            });
            this.logger.log('Connected to RabbitMQ');
        }
        catch (err) {
            this.logger.error('RabbitMQ connection failed: ' + err.message);
        }
    }
    async publish(queue, msg) {
        if (!this.ch) {
            this.logger.warn('Channel not ready, skipping publish');
            return;
        }
        this.ch.sendToQueue(queue, Buffer.from(JSON.stringify(msg)), { persistent: true });
    }
};
exports.RabbitMQService = RabbitMQService;
exports.RabbitMQService = RabbitMQService = __decorate([
    (0, common_1.Injectable)()
], RabbitMQService);
//# sourceMappingURL=rabbitmq.service.js.map