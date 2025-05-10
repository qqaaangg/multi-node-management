import { Controller, Param, Body, Get, Post, Put, Delete, HttpCode, UseBefore } from 'routing-controllers';
import { Container } from 'typedi';
import { Demom2 } from '@interfaces/demom2.interface';
import { Demom2Service } from '@services/demom2.service';
import { LogController } from '@controllers/log.controller';
import { OpenAPI } from 'routing-controllers-openapi';
import { getLatestBuildId } from '@utils/jenkins';
import { JENKINS_HOST } from '@config';
import { logger } from '@utils/logger';

@Controller()
export class Demom2Controller {
  public path = '/demo'
  public demom2 = Container.get(Demom2Service);
  public actionLog = new LogController();

  @Get('/demo')
  @OpenAPI({ summary: 'Return a list of demo' })
  async getDemos() {
    const findAll: Demom2[] = await this.demom2.findAll();
    return { data: findAll, message: 'findAllDemo' };
  }

  @Post('/demo')
  @HttpCode(201)
  @OpenAPI({ summary: 'Create new demo' })
  async createNew(@Body() rawData) {
    const themeData = {
      name: rawData.theme,
      hyvaVersion: rawData.hyvaVersion || '*',
      hyvaCheckoutVersion: rawData.hyvaCheckoutVersion || '*'
    };``
    const {
      theme,
      hyvaVersion,
      hyvaCheckoutVersion,
      userId,
      ...demom2Data
    } = rawData;
    const jenkinsBuildId = await getLatestBuildId('demom2');
    await this.actionLog.createLog({
      name: demom2Data.name,
      action: 'create',
      detail: `${JENKINS_HOST}/job/demom2/${jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: userId
    });
    const createDemom2 = await this.demom2.createDemom2(demom2Data, themeData, jenkinsBuildId);
    return { data: createDemom2, message: 'created' };
  }

  @Put('/demo/update')
  @HttpCode(201)
  @OpenAPI({ summary: 'Update demom2' })
  async update(@Body() rawData) {
    const themeData = {
      name: rawData.theme,
      hyvaVersion: rawData.hyvaVersion || '*',
      hyvaCheckoutVersion: rawData.hyvaCheckoutVersion || '*'
    };
    const {
      theme,
      hyvaVersion,
      hyvaCheckoutVersion,
      userId,
      demoName,
      ...demom2Data
    } = rawData;
    const jenkinsBuildId = await getLatestBuildId('demom2');
    await this.actionLog.createLog({
      name: demoName,
      action: 'update',
      detail: `${JENKINS_HOST}/job/demom2/${jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: userId
    });
    const updateDemom2 = await this.demom2.updateDemom2(demom2Data, themeData, jenkinsBuildId);
    return { data: updateDemom2, message: 'updated' };
  }

  @Put('/demo/backup')
  @HttpCode(201)
  @OpenAPI({ summary: 'Backup demom2' })
  async backup(@Body() rawData) {
    const jenkinsBuildId = await getLatestBuildId('demom2');
    await this.actionLog.createLog({
      name: rawData.name,
      action: 'backup',
      detail: `${JENKINS_HOST}/job/demom2/${jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: rawData.userId
    });
    const {
      domain,
      ...demom2Data
    } = rawData;
    const reponse = await this.demom2.backupDemom2({ ...demom2Data, jenkinsBuildId});
    return { data: reponse, message: 'reset' };
  }

  @Put('/demo/reset')
  @HttpCode(201)
  @OpenAPI({ summary: 'Reset demom2' })
  async reset(@Body() rawData) {
    const jenkinsBuildId = await getLatestBuildId('demom2');
    await this.actionLog.createLog({
      name: rawData.name,
      action: 'reset',
      detail: `${JENKINS_HOST}/job/demom2/${jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: rawData.userId
    });
    const {
      domain,
      ...demom2Data
    } = rawData;
    const reponse = await this.demom2.resetDemom2({ ...demom2Data, jenkinsBuildId });
    return { data: reponse, message: 'reset' };
  }

  @Delete('/demo/delete')
  @HttpCode(201)
  @OpenAPI({ summary: 'Reset demom2' })
  async delete(@Body() rawData) {
    const jenkinsBuildId = await getLatestBuildId('demom2');
    await this.actionLog.createLog({
      name: rawData.name,
      action: 'delete',
      detail: `${JENKINS_HOST}/job/demom2/${jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: rawData.userId
    });
    const {
      domain,
      ...demom2Data
    } = rawData;
    const reponse = await this.demom2.deleteDemom2({ ...demom2Data, jenkinsBuildId });
    return { data: reponse, message: 'deleted' };
  }
}
