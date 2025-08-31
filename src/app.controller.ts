import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('worker')
  worker(@Query('cpuTime') cpuTime: string) {
    return this.appService.worker(parseInt(cpuTime));
  }

  @Get('blocking')
  blocking(@Query('cpuTime') cpuTime: string) {
    return this.appService.blocking(parseInt(cpuTime));
  }
}
