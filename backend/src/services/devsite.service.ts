import { Service } from 'typedi';
import axios from 'axios';
import { Rdsm2 } from '@interfaces/devsite.interface';
import { CreateRdsm2DTO, UpdateRdsm2DTO, ActionRdsm2DTO } from '@dtos/devsite.dto';
import { PrismaClient } from '@prisma/client';
import { createPassword } from '@utils/password';
import { installModulesCommand } from '@utils/git';
import { JENKINS_HOST, JENKINS_TOKEN_RDSM2, JENKINS_AUTHENTICATION, LINK_LOG } from '@config';
import { Container } from 'typedi';
import { ModuleService } from '@services/magento.service';
import { LogService } from '@services/log.service';
import { CreateLogDto } from '@dtos/log.dto';
import { createDenvEnvironment, vhostTemplate } from '@utils/rdsm2';
import { logger } from '@utils/logger';

@Service()
export class Rdsm2Service {
  public rdsm2 = new PrismaClient().magento_devsite_rdsm2;
  public moduleService = Container.get(ModuleService);
  public logService = Container.get(LogService);
  private jenkinsUrl = `${JENKINS_HOST}/job/rdsm2/buildWithParameters/`;

  public async findAll(): Promise<Rdsm2[]> {
    const all: Rdsm2[] = await this.rdsm2.findMany({
      orderBy: {
        id: 'desc'
      },
      include: {
        user: {
          select: {
            fullName: true
          }
        }
      }
    });

    return all.map(item => ({
      ...item,
      created_by: item.user?.fullName,
      user: undefined
    }));
  }

  public async findAllActive(): Promise<Rdsm2[]> {
    const list: Rdsm2[] = await this.rdsm2.findMany({
      where: {
        status: 1
      },
      orderBy: {
        id: 'asc'
      },
      select: {
        subdomain: true,
        username: true,
        nginxConfig: true
      }
    });

    return list;
  }

  public async createRdsm2(rdsm2Data: CreateRdsm2DTO, themeData: { name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string }): Promise<{link_log: string}> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { subdomain: rdsm2Data.subdomain } });
    if (!findOne) throw new Error(`This devsite ${rdsm2Data.subdomain} doesn't exists`);
    await this.addLog({
      name: rdsm2Data.subdomain,
      action: 'create',
      detail: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });
    const newPassword = createPassword();
    let modules = '';
    const modulesArray = Object.values(rdsm2Data.modules);
    if (modulesArray.length > 0) {
      modulesArray.forEach((item, index) => {
        modules += item.name;
        modules += item.branch ? ` branch ${item.branch}` : item.tag ? ` tag ${item.tag}` : '';
        modules += index === modulesArray.length - 1 ? '' : ',';
      });
    }
    await this.rdsm2.create({
      data: {
        ...rdsm2Data,
        pass: newPassword,
        modules: modules,
        status: 1,
        magentoVersion: rdsm2Data.magentoVersion.replace('_sample_data.zip', '')
      }
    });
    const rdsm2Env = createDenvEnvironment(rdsm2Data.magentoVersion);
    const moduleCmd = modulesArray.length > 0 ? await installModulesCommand(modulesArray) : '';

    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };

    const params = {
      action: 'setup',
      username: rdsm2Data.username,
      password: newPassword,
      dir_name: rdsm2Data.subdomain,
      domain: `${rdsm2Data.subdomain}.rdsm2.bsscommerce.com`,
      magento2_source: rdsm2Data.magentoVersion,
      db_name: rdsm2Env.dbName,
      db_password: rdsm2Env.dbPassword,
      db_host: rdsm2Env.dbHost,
      mariadb_version: rdsm2Env.mariadbVersion,
      php_version: rdsm2Env.phpVersion,
      composer_version: rdsm2Env.composerVersion,
      search_prefix_config: rdsm2Env.searchPrefix,
      composer_config: moduleCmd,
      hyva_theme_version: hyvaVersion,
      hyva_checkout_version: hyvaCheckoutVersion
    };
    
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async updateRdsm2(rdsm2Data: UpdateRdsm2DTO, themeData: { name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string }): Promise<{link_log: string}> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { subdomain: rdsm2Data.subdomain } });
    if (!findOne) throw new Error(`This devsite ${rdsm2Data.subdomain} doesn't exists`);
    await this.addLog({
      name: findOne.subdomain,
      action: 'update',
      detail: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });
    let modulesBefore = findOne.modules;
    let modules = '';
    const modulesArray = Object.values(rdsm2Data.modules);
    const existingModules = modulesBefore ? modulesBefore.split(',') : [];
    const newModuleNames = modulesArray.map(m => m.name);

    const filteredExisting = existingModules.filter(m => {
      !newModuleNames.includes(m.split('branch')[0]) || !newModuleNames.includes(m.split('tag')[0])
    });

    if (modulesArray.length > 0) {
      const combinedModules = [...filteredExisting];
      modulesArray.forEach((item) => {
        let moduleStr = item.name;
        moduleStr += item.branch ? ` branch ${item.branch}` : item.tag ? ` tag ${item.tag}` : '';
        combinedModules.push(moduleStr);
      });
      modules = combinedModules.join(',');
    } else {
      modules = modulesBefore;
    }
    const {
      userId,
      ...updateData
    } = rdsm2Data;
    await this.rdsm2.update({
      where: { subdomain: rdsm2Data.subdomain },
      data: {
        ...updateData,
        modules: modules,
        latestBuild: rdsm2Data.latestBuild
      }
    });

    const moduleCmd = modulesArray.length > 0 ? await installModulesCommand(modulesArray) : '';
    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };
    const params = {
      action: "update",
      username: rdsm2Data.username,
      dir_name: rdsm2Data.subdomain,
      db_name: 'magento',
      db_password: 'magento',
      db_host: 'db',
      composer_config: moduleCmd,
      hyva_theme_version: hyvaVersion,
      hyva_checkout_version: hyvaCheckoutVersion
    }
    await this.triggerJenkinJob({ ...params }, false);
    return {
      link_log: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async createAccessRdsm2(rdsm2Data: CreateRdsm2DTO): Promise<{link_log: string}> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { subdomain: rdsm2Data.subdomain } });
    if (!findOne) throw new Error(`This devsite ${rdsm2Data.subdomain} doesn't exists`);
    await this.addLog({
      name: rdsm2Data.subdomain,
      action: 'create access',
      detail: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });
    const newPassword = createPassword();

    await this.rdsm2.create({
      data: {
        ...rdsm2Data,
        pass: newPassword,
        magentoVersion: rdsm2Data.magentoVersion.replace('_sample_data.zip', '')
      }
    });
    const rdsm2Env = await createDenvEnvironment(rdsm2Data.magentoVersion);
    const params = {
      action: "create_access",
      username: rdsm2Data.username,
      password: newPassword,
      dir_name: rdsm2Data.subdomain,
      domain: `${rdsm2Data.subdomain}.rdsm2.bsscommerce.com`,
      php_version: rdsm2Env.phpVersion,
      mariadb_version: rdsm2Env.mariadbVersion,
      composer_version: rdsm2Env.composerVersion,
    }
    await this.triggerJenkinJob({ ...params }, false);
    return {
      link_log: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async startRdsm2(rdsm2Data: ActionRdsm2DTO): Promise<{link_log: string}> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { id: rdsm2Data.id } });
    if (!findOne) throw new Error(`This devsite doesn't exists`);

    await this.addLog({
      name: findOne.subdomain,
      action: 'start',
      detail: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });

    await this.rdsm2.update({
      where: { id: rdsm2Data.id },
      data: {
        status: 1,
        latestBuild: rdsm2Data.latestBuild
      }
    });
    const params = {
      action: "start",
      username: findOne.username,
      dir_name: findOne.subdomain
    }
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async stopRdsm2(rdsm2Data: ActionRdsm2DTO): Promise<{link_log: string}> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { id: rdsm2Data.id } });
    if (!findOne) throw new Error(`This devsite doesn't exists`);

    await this.addLog({
      name: findOne.subdomain,
      action: 'stop',
      detail: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });

    await this.rdsm2.update({
      where: { id: rdsm2Data.id },
      data: {
        status: 0,
        latestBuild: rdsm2Data.latestBuild
      }
    });
    const params = {
      action: "stop",
      username: findOne.username,
      dir_name: findOne.subdomain
    }
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async deleteRdsm2(rdsm2Data: ActionRdsm2DTO): Promise<{link_log: string}> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { id: rdsm2Data.id } });
    if (!findOne) throw new Error(`This devsite doesn't exists`);

    await this.addLog({
      name: findOne.subdomain,
      action: 'delete',
      detail: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });
    await this.rdsm2.delete({ where: { id: rdsm2Data.id } });
    const params = {
      action: 'delete',
      username: findOne.username,
      dir_name: findOne.subdomain
    }
    
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: `${LINK_LOG}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  private async triggerJenkinJob(parameters: {}, vhost: boolean): Promise<any> {
    if (vhost) vhostTemplate(await this.findAllActive());
    try {
      const response = await axios.post(`${this.jenkinsUrl}`, {}, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        auth: {
          username: 'admin',
          password: JENKINS_AUTHENTICATION
        },
        params: {
          token: JENKINS_TOKEN_RDSM2,
          infor: JSON.stringify(parameters)
        }
      });
      if (response.status !== 201) {
        throw new Error(`Jenkins API call failed with status ${response.status}`);
      }

      return;

    } catch (error) {
      throw new Error(`Failed to trigger Jenkins job: ${error.message}`);
    }
  }

  private async addLog(logData: CreateLogDto) {
    await this.logService.createLog(logData);
  }
}
