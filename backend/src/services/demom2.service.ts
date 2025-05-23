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
      themeData: {name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string},
      userId: number,
      jenkinsBuildId: number
  ): Promise<{code?: number, message?: string, link_log?: string}> {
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
    const params = {
      username: demom2Data.username,
      dirName: demom2Data.path.replace('/var/www/html/', ''),      
      domain: demom2Data.domain,
      magentoZip: demom2Data.magentoVersion,
      redisDb: demom2Entity.id
    };

    if (themeData.name === 'hyva') {
      modulesArray.push(
        {
          code: 95,
          name: "Hyva Compat Demo Notice",
          branch: "main"
        }
      );
    }

    vhostTemplate(await this.findAll());
    vhostSslTemplate(await this.findAll());
    const moduleCmd = await installModulesCommand(modulesArray, customConfig);
    
    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };    
    

    await this.jenkinCreateDemom2({
      ...params,
      ...demom2Env,
      moduleCmd,
      hyvaVersion,
      hyvaCheckoutVersion
    });
    return {
      link_log: `${LINK_LOG}/job/demom2/${jenkinsBuildId}/pipeline-console/`
    };
  }

  public async updateDemom2(
    demom2Data: UpdateDemom2DTO,
    themeData: {name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string}
  ): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { username: demom2Data.username } });
    if (!findOne) return {
      "code": 409,
      "message": `This demo doesn't exists`
    };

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
    await this.jenkinUpdateDemom2({
      username: findOne.username,
      dirName: findOne.path.replace('/var/www/html/', ''),
      php: findOne.php,
      moduleCmd,
      composerVersion: demom2Env.composerVersion,
      hyvaVersion,
      hyvaCheckoutVersion
    });
    return {
      link_log: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async backupDemom2(demom2Data: BackupDemom2DTO): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This demom2 does not exist`
    };
    
    await this.addLog({
      name: findOne.name,
      action: 'backup',
      detail: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: demom2Data.userId
    });

    await this.jenkinBackupDemom2({
      username: findOne.username,
      db: findOne.db,
    });
    return {
      link_log: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async resetDemom2(demom2Data: ResetDemom2DTO): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This demom2 does not exist`
    };

    await this.addLog({
      name: findOne.name,
      action: 'reset',
      detail: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: demom2Data.userId
    });
    
    await this.jenkinResetDemom2({ 
      username: findOne.username,
      db: findOne.db,
      php: findOne.php,
      dirName: findOne.path.replace('/var/www/html/', '')
     });
    return {
      link_log: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async deleteDemom2(demom2Data: DeleteDemom2DTO): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This demom2 does not exist`
    };
    
    await this.addLog({
      name: findOne.name,
      action: 'delete',
      detail: `${LINK_LOG}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`,
      category: 4,
      userId: demom2Data.userId
    });

    await this.demom2.delete({ where: { id: demom2Data.id } });
    vhostTemplate(await this.findAll());
    vhostSslTemplate(await this.findAll());

    await this.jenkinDeleteDemom2({ 
      username: findOne.username,
      db: findOne.db
    });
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

  private async jenkinBackupDemom2(parameters: {
    username: string,
    db: string,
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
            action: "backup",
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

  private async jenkinResetDemom2(parameters: {
    username: string,
    db: string,
    php: string,
    dirName: string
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
            action: "reset",
            username: parameters.username,
            dir_name: parameters.dirName,
            db: parameters.db,
            php: parameters.php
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

  private async jenkinCreateDemom2(parameters: {
    username: string,
    dirName: string,
    domain: string,
    magentoZip: string,
    php: string,
    searchPrefix: string,
    moduleCmd: string,
    composerVersion: string,
    hyvaVersion: string,
    hyvaCheckoutVersion: string,
    redisDb: number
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
            action: 'create',
            username: parameters.username,
            dir_name: parameters.dirName,
            domain: parameters.domain, 
            magento2_source: parameters.magentoZip,
            php: parameters.php,
            search_prefix_config: parameters.searchPrefix,
            composer_config: parameters.moduleCmd,
            composer_version: parameters.composerVersion,
            hyva_theme_version: parameters.hyvaVersion,
            hyva_checkout_version: parameters.hyvaCheckoutVersion,
            redis_db: parameters.redisDb
          })
        }
      });

      if (response.status !== 201) {
        throw new Error(`Jenkins API call failed with status ${response.status}`);
      }

      return response.data;

    } catch (error) {
      throw new Error(`Failed to trigger Jenkins job: ${error.message}`);
    }
  }

  private async jenkinUpdateDemom2(parameters: {
    username: string,
    dirName: string,
    php: string,
    moduleCmd: string,
    hyvaVersion: string,
    composerVersion: string,
    hyvaCheckoutVersion: string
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
            action: "update",
            username: parameters.username,
            dir_name: parameters.dirName,
            php: parameters.php,
            composer_config: parameters.moduleCmd,
            composer_version: parameters.composerVersion,
            hyva_theme_version: parameters.hyvaVersion,
            hyva_checkout_version: parameters.hyvaCheckoutVersion
          })
        }
      });

      if (response.status !== 201) {
        throw new Error(`Jenkins API call failed with status ${response.status}`);
      }

      return response.data;

    } catch (error) {
      throw new Error(`Failed to trigger Jenkins job: ${error.message}`);
    }
  }

  private async addLog(logData: CreateLogDto) {
    await this.logService.createLog(logData);
  }
}
