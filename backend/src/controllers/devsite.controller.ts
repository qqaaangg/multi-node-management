import { Controller, Param, Body, Get, Post, Put, Delete, HttpCode, UseBefore } from 'routing-controllers';
import { Container } from 'typedi';
import { Rdsm2 } from '@interfaces/devsite.interface';
import { Rdsm2Service } from '@services/devsite.service';
import { OpenAPI } from 'routing-controllers-openapi';
import { getLatestBuildId } from '@utils/jenkins';
import { logger } from '@utils/logger';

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

  @Post('/devsite/rdsm2')
  @HttpCode(201)
  @OpenAPI({ summary: 'Create new devsite' })
  async createNew(@Body() rawData) {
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
    
    rdsm2Data.jenkinsBuildId = await getLatestBuildId('rdsm2');
    
    const createRdsm2 = await this.rdsm2.createRdsm2(rdsm2Data, themeData);
    return { data: createRdsm2, message: 'created' };
  }

  @Post('/devsite/rdsm2/access')
  @HttpCode(201)
  @OpenAPI({ summary: 'Create access only' })
  async createAccess(@Body() rawData) {
    rawData.jenkinsBuildId = await getLatestBuildId('rdsm2');
    const createRdsm2 = await this.rdsm2.createAccessRdsm2(rawData);
    return { data: createRdsm2, message: 'access created' };
  }

  @Put('/devsite/rdsm2/update')
  @HttpCode(201)
  @OpenAPI({ summary: 'Update devsite' })
  async update(@Body() rawData) {
    rawData.jenkinsBuildId = await getLatestBuildId('rdsm2');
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
    const updateRdsm2 = await this.rdsm2.updateRdsm2(rdsm2Data, themeData);
    return { data: updateRdsm2, message: 'updated' };
  }

  @Put('/devsite/rdsm2/start/:id')
  @HttpCode(201)
  @OpenAPI({ summary: 'Start devsite' })
  async start(@Param('id') rdsm2Id: number) {
    const rawData = {
      id: rdsm2Id,
      jenkinsBuildId: await getLatestBuildId('rdsm2')
    };
    const startRdsm2 = await this.rdsm2.startRdsm2(rawData);
    return { data: startRdsm2, message: 'started' };
  }

  @Put('/devsite/rdsm2/stop/:id')
  @HttpCode(201)
  @OpenAPI({ summary: 'Start devsite' })
  async stop(@Param('id') rdsm2Id: number) {
    const rawData = {
      id: rdsm2Id,
      jenkinsBuildId: await getLatestBuildId('rdsm2')
    };
    const stopRdsm2 = await this.rdsm2.stopRdsm2(rawData);
    return { data: stopRdsm2, message: 'stopped' };
  }

  @Delete('/devsite/rdsm2/delete/:id')
  @HttpCode(201)
  @OpenAPI({ summary: 'Start devsite' })
  async delete(@Param('id') rdsm2Id: number) {
    const rawData = {
      id: rdsm2Id,
      jenkinsBuildId: await getLatestBuildId('rdsm2')
    };
    const deleteRdsm2 = await this.rdsm2.deleteRdsm2(rawData);
    return { data: deleteRdsm2, message: 'deleted' };
  }
}
