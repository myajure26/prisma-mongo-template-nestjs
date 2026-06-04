import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class AppService extends PrismaClient implements OnModuleInit {


  private readonly logger = new Logger('AppService')

  onModuleInit() {
    this.$connect();
    this.logger.log('Mongo conectado');
  }

  getUsers() {
    return this.user.findMany();
  }
}
