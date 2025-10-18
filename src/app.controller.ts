import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {


  @Get()
  getHello(): string {
    return 'Hello World! Welcome to NestJS Users API';
  }

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      message: 'NestJS Users API is running',
      timestamp: new Date().toISOString(),
    };
  }
}
