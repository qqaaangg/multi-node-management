import { Controller, Param, Body, Get, Post, Put, Delete, HttpCode, UseBefore } from 'routing-controllers';
import { Container } from 'typedi';
import { Rdsm2 } from '@interfaces/devsite.interface';
import { Rdsm2Service } from '@services/devsite.service';
import { OpenAPI } from 'routing-controllers-openapi';
// import { CreateDevsiteDto } from '@dtos/versions.dto';
import { ValidationMiddleware } from '@middlewares/validation.middleware';

@Controller()
export class Rdsm2Controller {
  public path = '/devsite'
  public rdsm2 = Container.get(Rdsm2Service);

  @Get('/devsite/rdsm2')
  @OpenAPI({ summary: 'Return a list of devsite' })
  async getDevsites() {
    const findAll: Rdsm2[] = await this.rdsm2.findAll();
    return { data: findAll, message: 'findAllDevsite' };
  }
}
