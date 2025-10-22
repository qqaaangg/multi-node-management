import { Controller, Body, Get, Post, Put, Delete, HttpCode, UseBefore, Req } from 'routing-controllers';
import { Container } from 'typedi';
import { Demom2 } from '@interfaces/demom2.interface';
import { RequestWithUser } from '@interfaces/auth.interface';
import { Demom2Service } from '@services/demom2.service';
import { LogController } from '@controllers/log.controller';
import { OpenAPI } from 'routing-controllers-openapi';
import { getLatestBuildId, checkJobParameterization } from '@utils/jenkins';
import { AuthMiddleware, PermissionMiddleware, AccountType } from '@middlewares/auth.middleware';
import { logger } from '@utils/logger';

@Controller()
export class Demom2Controller {
  public demom2 = Container.get(Demom2Service);
  public actionLog = new LogController();

  @Get('/demo')
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.MANAGER))
  @OpenAPI({ summary: 'Return a list of demo' })
  async getDemos() {
    const findAll: Demom2[] = await this.demom2.findAll();
    return { data: findAll, message: 'findAllDemo' };
  }

  @Post('/demo')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.MANAGER))
  @OpenAPI({ summary: 'Create new demo' })
  async create(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('demom2');
    const themeData = {
      name: rawData.theme,
      hyvaVersion: rawData.hyvaVersion || '*',
      hyvaCheckoutVersion: rawData.hyvaCheckoutVersion || '*'
    }; ``
    const {
      theme,
      hyvaVersion,
      hyvaCheckoutVersion,
      ...demom2Data
    } = rawData;
    const jenkinsBuildId = await getLatestBuildId('demom2');
    const createDemom2 = await this.demom2.createDemom2(demom2Data, themeData, req.user.id, jenkinsBuildId);
    return { data: createDemom2, message: 'created' };
  }

  @Put('/demo/update')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.MANAGER))
  @OpenAPI({ summary: 'Update demom2' })
  async update(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('demom2');
    const themeData = {
      name: rawData.theme,
      hyvaVersion: rawData.hyvaVersion || '*',
      hyvaCheckoutVersion: rawData.hyvaCheckoutVersion || '*'
    };
    const {
      theme,
      hyvaVersion,
      hyvaCheckoutVersion,
      demoName,
      ...demom2Data
    } = rawData;
    demom2Data.jenkinsBuildId = await getLatestBuildId('demom2');
    demom2Data.userId = req.user.id;
    const updateDemom2 = await this.demom2.updateDemom2(demom2Data, themeData);
    return { data: updateDemom2, message: 'updated' };
  }

  @Put('/demo/backup')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.MANAGER))
  @OpenAPI({ summary: 'Backup demom2' })
  async backup(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('demom2');
    const {
      domain,
      ...demom2Data
    } = rawData;
    demom2Data.jenkinsBuildId = await getLatestBuildId('demom2');
    demom2Data.userId = req.user.id;
    const reponse = await this.demom2.backupDemom2(demom2Data);
    return { data: reponse, message: 'reset' };
  }

  @Put('/demo/reset')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.MANAGER))
  @OpenAPI({ summary: 'Reset demom2' })
  async reset(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('demom2');
    const {
      domain,
      ...demom2Data
    } = rawData;
    demom2Data.jenkinsBuildId = await getLatestBuildId('demom2');
    demom2Data.userId = req.user.id;
    const reponse = await this.demom2.resetDemom2(demom2Data);
    return { data: reponse, message: 'reset' };
  }

  @Delete('/demo/delete')
  @HttpCode(201)
  @UseBefore(AuthMiddleware)
  @UseBefore(PermissionMiddleware(AccountType.MANAGER))
  @OpenAPI({ summary: 'Delete demom2' })
  async delete(@Req() req: RequestWithUser, @Body() rawData) {
    await checkJobParameterization('demom2');
    const {
      domain,
      ...demom2Data
    } = rawData;
    demom2Data.jenkinsBuildId = await getLatestBuildId('demom2');
    demom2Data.userId = req.user.id;
    const reponse = await this.demom2.deleteDemom2(demom2Data);
    return { data: reponse, message: 'deleted' };
  }
}
