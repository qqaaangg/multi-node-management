import axios from 'axios';
import { Service } from 'typedi';
import { Demom2 } from '@interfaces/demom2.interface';
import { CreateDemom2DTO, UpdateDemom2DTO, BackupDemom2DTO, ResetDemom2DTO, DeleteDemom2DTO } from '@dtos/demom2.dto';
import { PrismaClient } from '@prisma/client';
import { installModulesCommand } from '@utils/git';
import { JENKINS_HOST, JENKINS_TOKEN_DEMOM2, JENKINS_AUTHENTICATION} from '@config';
import { Container } from 'typedi';
import { ModuleService } from '@services/magento.service';
import { createDenvEnvironment, vhostTemplate, vhostSslTemplate } from '@utils/demom2';
import { logger } from '@utils/logger';

@Service()
export class Demom2Service {
  public demom2 = new PrismaClient().magento_demosite_demom2;
  public moduleService = Container.get(ModuleService);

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
      jenkinsBuildId: number
    ): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { username: demom2Data.username } });
    if (findOne) return {
      "code": 409,
      "message": `This demo already exists`
    };
    let modules = '';
    const modulesArray = Object.values(demom2Data.modules);

    if (modulesArray.length > 0) {
        modulesArray.forEach((item, index) => {
          modules += item.name;
          modules += item.branch ? ` branch ${item.branch}` : item.tag ? ` tag ${item.tag}` : '';
          modules += index === modulesArray.length - 1 ? '' : ',';
      });
    }
    const demom2Env = createDenvEnvironment(demom2Data.magentoVersion);
    await this.demom2.create({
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
      magentoZip: demom2Data.magentoVersion
    };
    
    const moduleCmd = modulesArray.length > 0 ? await installModulesCommand(modulesArray) : '';

    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };    
    
    await this.jenkinCreateDemom2({
      ...params,
      ...demom2Env,
      moduleCmd,
      hyvaVersion,
      hyvaCheckoutVersion
    });
    return {
      link_log: `${JENKINS_HOST}/job/demom2/${jenkinsBuildId}/pipeline-console/`
    };
  }

  public async updateDemom2(
    demom2Data: UpdateDemom2DTO,
    themeData: {name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string},
    jenkinsBuildId: number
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
    
    const filteredExisting = existingModules.filter(m => !newModuleNames.includes(m.split(' ')[0]));
    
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
    
    const moduleCmd = modulesArray.length > 0 ? await installModulesCommand(modulesArray) : '';
    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };    
  
    await this.jenkinUpdateDemom2({
      username: findOne.username,
      dirName: findOne.path.replace('/var/www/html/', ''),
      php: findOne.php,
      moduleCmd,
      hyvaVersion,
      hyvaCheckoutVersion
    });
    return {
      link_log: `${JENKINS_HOST}/job/demom2/${jenkinsBuildId}/pipeline-console/`
    };
  }

  public async backupDemom2(demom2Data: BackupDemom2DTO): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This demom2 does not exist`
    };

    await this.jenkinBackupDemom2({
      username: findOne.username,
      db: findOne.db,
    });
    return {
      link_log: `${JENKINS_HOST}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async resetDemom2(demom2Data: ResetDemom2DTO): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This demom2 does not exist`
    };
    
    await this.jenkinResetDemom2({ 
      username: findOne.username,
      db: findOne.db,
      php: findOne.php,
      dirName: findOne.path.replace('/var/www/html/', '')
     });
    return {
      link_log: `${JENKINS_HOST}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  public async deleteDemom2(demom2Data: DeleteDemom2DTO): Promise<Demom2> {
    const findOne: Demom2 = await this.demom2.findUnique({ where: { id: demom2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This demom2 does not exist`
    };
    await this.demom2.delete({ where: { id: demom2Data.id } });

    await this.jenkinDeleteDemom2({ 
      username: findOne.username,
      db: findOne.db
     });
    return {
      link_log: `${JENKINS_HOST}/job/demom2/${demom2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  private async jenkinDeleteDemom2(parameters: {
    username: string,
    db: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/demom2/buildWithParameters/`;
    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "delete",
          username: parameters.username,
          db: parameters.db
        })
      }, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        auth: {
          username: 'admin', 
          password: JENKINS_AUTHENTICATION
        },
        params: {
          token: JENKINS_TOKEN_DEMOM2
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
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "backup",
          username: parameters.username,
          db: parameters.db
        })
      }, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        auth: {
          username: 'admin', 
          password: JENKINS_AUTHENTICATION
        },
        params: {
          token: JENKINS_TOKEN_DEMOM2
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
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "reset",
          username: parameters.username,
          dir_name: parameters.dirName,
          db: parameters.db,
          php: parameters.php
        })
      }, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        auth: {
          username: 'admin', 
          password: JENKINS_AUTHENTICATION
        },
        params: {
          token: JENKINS_TOKEN_DEMOM2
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
    hyvaVersion: string,
    hyvaCheckoutVersion: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/demom2/buildWithParameters/`;

    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: 'create',
          username: parameters.username,
          dir_name: parameters.dirName,
          domain: parameters.domain, 
          magento2_source: parameters.magentoZip,
          php: parameters.php,
          search_prefix_config: parameters.searchPrefix,
          composer_config: parameters.moduleCmd,
          hyva_theme_version: parameters.hyvaVersion,
          hyva_checkout_version: parameters.hyvaCheckoutVersion
        })
      }, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        auth: {
          username: 'admin', 
          password: JENKINS_AUTHENTICATION
        },
        params: {
          token: JENKINS_TOKEN_DEMOM2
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
    hyvaCheckoutVersion: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/demom2/buildWithParameters/`;

    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "update",
          username: parameters.username,
          dir_name: parameters.dirName,
          php: parameters.php,
          composer_config: parameters.moduleCmd,
          hyva_theme_version: parameters.hyvaVersion,
          hyva_checkout_version: parameters.hyvaCheckoutVersion
        })
      }, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        auth: {
          username: 'admin', 
          password: JENKINS_AUTHENTICATION
        },
        params: {
          token: JENKINS_TOKEN_DEMOM2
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
}
