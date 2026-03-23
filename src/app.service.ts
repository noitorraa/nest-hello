import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! My first project on NestJS';
  }
  getFun(): string {
    return 'ha-ha';
  }
}
