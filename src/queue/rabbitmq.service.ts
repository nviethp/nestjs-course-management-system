import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import * as amqp from 'amqplib';

@Injectable()
export class RabbitMQService implements OnModuleInit {
  private conn: amqp.Connection;
  private ch: amqp.Channel;
  private logger = new Logger('RabbitMQ');

  async onModuleInit() {
    try {
      this.conn = await amqp.connect(process.env.RABBITMQ_URI || 'amqp://guest:guest@localhost:5672');
      this.ch = await this.conn.createChannel();
      await this.ch.assertQueue('course.enroll', { durable: true });
      // start consumer in background
      this.ch.consume('course.enroll', (msg) => {
        if (msg) {
          const data = JSON.parse(msg.content.toString());
          this.logger.log('[EMAIL CONSUMER] send email ' + JSON.stringify(data));
          this.ch.ack(msg);
        }
      });
      this.logger.log('Connected to RabbitMQ');
    } catch (err) {
      this.logger.error('RabbitMQ connection failed: ' + err.message);
    }
  }

  async publish(queue: string, msg: any) {
    if (!this.ch) {
      this.logger.warn('Channel not ready, skipping publish');
      return;
    }
    this.ch.sendToQueue(queue, Buffer.from(JSON.stringify(msg)), { persistent: true });
  }
}
