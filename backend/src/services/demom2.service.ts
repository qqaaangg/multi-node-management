import axios from 'axios';
import { Service } from 'typedi';
import { Demom2 } from '@interfaces/demom2.interface';
import { CreateDemom2DTO, UpdateDemom2DTO, BackupDemom2DTO, ResetDemom2DTO, DeleteDemom2DTO } from '@dtos/demom2.dto';
import { PrismaClient } from '@prisma/client';
import { installModulesCommand } from '@utils/git';
import { JENKINS_HOST, JENKINS_TOKEN_DEMOM2, JENKINS_AUTHENTICATION, LINK_LOG } from '@config';
import { Container } from 'typedi';
import { LogService } from '@services/log.service';
import { CreateLogDto } from '@dtos/log.dto';
import { createDenvEnvironment, vhostTemplate, vhostSslTemplate } from '@utils/demom2';
import { logger } from '@utils/logger';

@Service()
export class Demom2Service {
  public demom2 = new PrismaClient().magento_demosite_demom2;
  public logService = Container.get(LogService);
  private jenkinsUrl = `${JENKINS_HOST}/job/demom2/buildWithParameters/`;

  public async findAll(): Promise<Demom2[]> {
    const all: Demom2[] = await this.demom2.findMany({
      select: {
        id: true,
        name: true,
        username: true,
        domain: true,
        path: true
      },
      orderBy: {
        name: 'asc'
      }
    });
    return all;
  }

  public async createDemom2(
    demom2Data: CreateDemom2DTO,
    themeData: { name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string },
    userId: number,
    jenkinsBuildId: number
  ): Promise<{ code?: number, message?: string, link_log?: string }> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { username: demom2Data.username } });
    if (findOne) return {
      "code": 409,
      "message": `This demo already exists`
    };
    let modules = '';
    const modulesArray = Object.values(demom2Data.modules);
    modulesArray.push(
      {
        code: 40,
        name: "Core",
        branch: "master"
      }, {
      code: 56,
      name: "Demo Notices",
      branch: "master"
    }, {
      code: 68,
      name: "Form Key Update",
      branch: "master"
    }, {
      code: 182,
      name: "Reindex",
      branch: "master"
    }
    );
    let customConfig = 'composer config repositories.bsscommerce/formkey-update git https://x-gitlab.bsscommerce.com/bsssupport/package_m2_formkeyupdate.git && '

    modulesArray.forEach((item, index) => {
      modules += item.name;
      modules += item.branch ? ` branch ${item.branch}` : item.tag ? ` tag ${item.tag}` : '';
      modules += index === modulesArray.length - 1 ? '' : ',';
    });
    const demom2Env = createDenvEnvironment(demom2Data.magentoVersion);
    await this.addLog({
      name: demom2Data.name,
      action: 'create',
      detail: `${LINK_LOG}/job/demom2/${jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: userId
    });
    const demom2Entity = await this.demom2.create({
      data: {
        ...demom2Data,
        php: demom2Env.php,
        modules: modules,
        magentoVersion: demom2Data.magentoVersion.replace('_sample_data.zip', '').replace('v2.', '2.'),
      }
    });

    if (themeData.name === 'hyva') {
      modulesArray.push(
        {
          code: 95,
          name: "Hyva Compat Demo Notice",
          branch: "main"
        }
      );
    }
    const moduleCmd = await installModulesCommand(modulesArray, customConfig);

    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };
    const params = {
      action: 'create',
      username: demom2Data.username,
      dir_name: demom2Data.path.replace('/var/www/html/', ''),
      domain: demom2Data.domain,
      magento2_source: demom2Data.magentoVersion,
      php: demom2Env.php,
      search_prefix_config: demom2Env.searchPrefix,
      composer_config: moduleCmd,
      composer_version: demom2Env.composerVersion,
      hyva_theme_version: hyvaVersion,
      hyva_checkout_version: hyvaCheckoutVersion,
      redis_db: demom2Entity.id
    };

    await this.triggerJenkinJob({ ...params }, true);

    return {
      link_log: `${LINK_LOG}/job/demom2/${jenkinsBuildId}/pipeline-console/`
    };
  }

  public async updateDemom2(
    demom2Data: UpdateDemom2DTO,
    themeData: { name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string }
  ): Promise<{ link_log: string }> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { username: demom2Data.username } });
    if (!findOne) throw new Error(`This demo not found.`);

    let modulesBefore = findOne.modules;
    let modules = '';
    const modulesArray = Object.values(demom2Data.modules);
    const existingModules = modulesBefore ? modulesBefore.split(',') : [];
    const newModuleNames = modulesArray.map(m => m.name);

    const filteredExisting = existingModules.filter(m => {
      !newModuleNames.includes(m.split('branch')[0]) || !newModuleNames.includes(m.split('tag')[0])
    });

    if (themeData.name === 'hyva') {
      modulesArray.push(
        {
          code: 95,
          name: "Hyva Compat Demo Notice",
          branch: "main"
        }
      );
    }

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
    await this.demom2.update({
      where: { username: demom2Data.username },
      data: {
        modules: modules
      }
    });

    await this.addLog({
      name: findOne.name,
      action: 'update',
      detail: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: demom2Data.userId
    });

    const moduleCmd = modulesArray.length > 0 ? await installModulesCommand(modulesArray) : '';
    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };

    const demom2Env = createDenvEnvironment(findOne.magentoVersion);
    const params = {
      action: "update",
      username: findOne.username,
      dir_name: findOne.path.replace('/var/www/html/', ''),
      php: findOne.php,
      composer_config: moduleCmd,
      composer_version: demom2Env.composerVersion,
      hyva_theme_version: hyvaVersion,
      hyva_checkout_version: hyvaCheckoutVersion
    };
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async backupDemom2(demom2Data: BackupDemom2DTO): Promise<{ link_log: string }> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) throw new Error(`This demo not found.`);
    await this.addLog({
      name: findOne.name,
      action: 'backup',
      detail: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: demom2Data.userId
    });

    const params = {
      action: "backup",
      username: findOne.username,
      db: findOne.db,
    };

    await this.triggerJenkinJob({ ...params }, false);

    return {
      link_log: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async resetDemom2(demom2Data: ResetDemom2DTO): Promise<{ link_log: string }> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) throw new Error(`This demo not found.`);

    await this.addLog({
      name: findOne.name,
      action: 'reset',
      detail: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: demom2Data.userId
    });

    const params = {
      action: "reset",
      username: findOne.username,
      dir_name: findOne.path.replace('/var/www/html/', ''),
      db: findOne.db,
      php: findOne.php
    };

    await this.triggerJenkinJob({ ...params }, false);

    return {
      link_log: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async deleteDemom2(demom2Data: DeleteDemom2DTO): Promise<{ link_log: string }> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) throw new Error(`This demo not found.`);

    await this.addLog({
      name: findOne.name,
      action: 'delete',
      detail: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: demom2Data.userId
    });

    await this.demom2.delete({ where: { id: demom2Data.id } });

    const params = {
      action: "delete",
      username: findOne.username,
      db: findOne.db,
    };

    await this.triggerJenkinJob({ ...params }, true);

    return {
      link_log: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  private async jenkinDeleteDemom2(parameters: {
    username: string,
    db: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/demom2/buildWithParameters/`;
    try {
      const response = await axios.post(`${jenkinsUrl}`, {}, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        auth: {
          username: 'admin',
          password: JENKINS_AUTHENTICATION
        },
        params: {
          token: JENKINS_TOKEN_DEMOM2,
          infor: JSON.stringify({
            action: "delete",
            username: parameters.username,
            db: parameters.db
          })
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

  private async triggerJenkinJob(parameters: {}, vhost: boolean): Promise<any> {
    if (vhost) {
      vhostTemplate(await this.findAll());
      vhostSslTemplate(await this.findAll());
    }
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
          token: JENKINS_TOKEN_DEMOM2,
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
