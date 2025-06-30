import { Controller, Body, Get, Post, Put, Delete, HttpCode, UseBefore, Req } from 'routing-controllers';
import { Container } from 'typedi';
import { Rdsm2 } from '@interfaces/devsite.interface';
import { RequestWithUser } from '@interfaces/auth.interface';
import { Rdsm2Service } from '@services/devsite.service';
import { LogController } from '@controllers/log.controller';
import { OpenAPI } from 'routing-controllers-openapi';
import { AuthMiddleware } from '@middlewares/auth.middleware';
import { getLatestBuildId, checkJobParameterization } from '@utils/jenkins';
import { logger } from '@utils/logger';

@Controller()
export class Rdsm2Controller {
  public rdsm2 = Container.get(Rdsm2Service);
  public actionLog = new LogController();

  @Get('/devsite/rdsm2')
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Return a list of devsite' })
  async getDevsites() {
    const findAll: Rdsm2[] = await this.rdsm2.findAll();
    return { data: findAll, message: 'findAllDevsite' };
  }

  @Post('/devsite/rdsm2')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Create new devsite' })
  async create(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('rdsm2');
    const themeData = {
      name: rawData.theme,
      hyvaVersion: rawData.hyvaVersion || '*',
      hyvaCheckoutVersion: rawData.hyvaCheckoutVersion || '*'
    };
    const {
      theme,
      hyvaVersion,
      hyvaCheckoutVersion,
      ...rdsm2Data
    } = rawData;

    rdsm2Data.latestBuild = await getLatestBuildId('rdsm2');
    rdsm2Data.userId = req.user.id;
    const createRdsm2 = await this.rdsm2.createRdsm2(rdsm2Data, themeData);
    return { data: createRdsm2, message: 'created' };
  }

  @Post('/devsite/rdsm2/access')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Create access only' })
  async createAccess(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('rdsm2');
    rawData.latestBuild = await getLatestBuildId('rdsm2');
    rawData.userId = req.user.id;
    const createRdsm2 = await this.rdsm2.createAccessRdsm2(rawData);
    return { data: createRdsm2, message: 'access created' };
  }

  @Put('/devsite/rdsm2/update')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Update devsite' })
  async update(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('rdsm2');
    rawData.latestBuild = await getLatestBuildId('rdsm2');
    const themeData = {
      name: rawData.theme,
      hyvaVersion: rawData.hyvaVersion || '*',
      hyvaCheckoutVersion: rawData.hyvaCheckoutVersion || '*'
    };
    const {
      theme,
      hyvaVersion,
      hyvaCheckoutVersion,
      ...rdsm2Data
    } = rawData;
    rdsm2Data.latestBuild = await getLatestBuildId('rdsm2');
    rdsm2Data.userId = req.user.id;
    const updateRdsm2 = await this.rdsm2.updateRdsm2(rdsm2Data, themeData);
    return { data: updateRdsm2, message: 'updated' };
  }

  @Put('/devsite/rdsm2/start')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Start devsite' })
  async start(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('rdsm2');
    rawData.latestBuild = await getLatestBuildId('rdsm2');
    rawData.userId = req.user.id;
    const startRdsm2 = await this.rdsm2.startRdsm2(rawData);
    return { data: startRdsm2, message: 'started' };
  }

  @Put('/devsite/rdsm2/stop')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Stop devsite' })
  async stop(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('rdsm2');
    rawData.latestBuild = await getLatestBuildId('rdsm2');
    rawData.userId = req.user.id;
    const stopRdsm2 = await this.rdsm2.stopRdsm2(rawData);
    return { data: stopRdsm2, message: 'stopped' };
  }

  @Delete('/devsite/rdsm2/delete')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @OpenAPI({ summary: 'Delete devsite' })
  async delete(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('rdsm2');
    rawData.latestBuild = await getLatestBuildId('rdsm2');
    rawData.userId = req.user.id;
    const deleteRdsm2 = await this.rdsm2.deleteRdsm2(rawData);
    return { data: deleteRdsm2, message: 'deleted' };
  }
}
