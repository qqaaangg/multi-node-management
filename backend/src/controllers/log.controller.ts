import { Controller, Param, Body, Get, Post, Put, Delete, HttpCode, UseBefore } from 'routing-controllers';
import { Container } from 'typedi';
import { Log } from '@interfaces/log.interface';
import { LogService } from '@services/log.service';
import { OpenAPI } from 'routing-controllers-openapi';
import { CreateLogDto } from '@dtos/log.dto';
import { ValidationMiddleware } from '@middlewares/validation.middleware';

@Controller()
export class LogController {
  public log = Container.get(LogService);

  @Get('/logs/:category')
  @OpenAPI({ summary: 'Return a list of logs' })
  async getLogs(@Param('category') category: number) {
    const findAllLogsData: Log[] = await this.log.findAllLog(category);
    return { data: findAllLogsData, message: 'findAll' };
  }

  @Post('/log')
  @HttpCode(201)
  @UseBefore(ValidationMiddleware(CreateLogDto))
  @OpenAPI({ summary: 'Create a new log' })
  async createLog(@Body() logData: Log) {
    const createLogData: Log = await this.log.createLog(logData);
    return { data: createLogData, message: 'created' };
  }
}
