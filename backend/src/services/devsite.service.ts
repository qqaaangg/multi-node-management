import { Service } from 'typedi';
import axios from 'axios';
import { Rdsm2 } from '@interfaces/devsite.interface';
import { CreateRdsm2DTO, UpdateRdsm2DTO, ActionRdsm2DTO } from '@dtos/devsite.dto';
import { PrismaClient } from '@prisma/client';
import { createPassword } from '@utils/password';
import { getHyvaGitlabModuleInfo } from '@utils/git';
import { JENKINS_HOST, JENKINS_TOKEN_RDSM2, JENKINS_AUTHENTICATION} from '@config';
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

  public async createRdsm2(rdsm2Data: CreateRdsm2DTO, themeData: {name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string}): Promise<Rdsm2> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { subdomain: rdsm2Data.subdomain } });
    if (findOne) return {
      "code": 409,
      "message": `This devsite ${rdsm2Data.subdomain} already exists`
    };
    await this.addLog({
      name: rdsm2Data.subdomain,
      action: 'create',
      detail: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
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
        magentoVersion: rdsm2Data.magentoVersion.replace('_sample_data.zip', '')
      }
    });
    vhostTemplate(await this.findAllActive());
    const params = {
      username: rdsm2Data.username,
      dirName: rdsm2Data.subdomain,      
      domain: `${rdsm2Data.subdomain}.rdsm2.bsscommerce.com`,
      password: newPassword,
      magentoZip: rdsm2Data.magentoVersion
    };
    
    const rdsm2Env = createDenvEnvironment(rdsm2Data.magentoVersion);
    const moduleCmd = modulesArray.length > 0 ? await this.installModulesCommand(modulesArray) : '';

    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };    
    
    await this.jenkinCreateRdsm2({
      ...params,
      ...rdsm2Env,
      moduleCmd,
      hyvaVersion,
      hyvaCheckoutVersion
    });
    return {
      link_log: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async updateRdsm2(rdsm2Data: UpdateRdsm2DTO, themeData: {name: string, hyvaVersion?: string, hyvaCheckoutVersion?: string}): Promise<Rdsm2> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { subdomain: rdsm2Data.subdomain } });
    if (!findOne) return {
      "code": 409,
      "message": `This devsite ${rdsm2Data.subdomain} doesn't exists`
    };
    await this.addLog({
      name: findOne.subdomain,
      action: 'update',
      detail: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });
    let modulesBefore = findOne.modules;
    let modules = '';
    const modulesArray = Object.values(rdsm2Data.modules);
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
    await this.rdsm2.update({
      where: { subdomain: rdsm2Data.subdomain },
      data: {
        ...rdsm2Data,
        modules: modules,
        latestBuild: rdsm2Data.latestBuild
      }
    });
    
    const moduleCmd = modulesArray.length > 0 ? await this.installModulesCommand(modulesArray) : '';
    const { hyvaVersion = '', hyvaCheckoutVersion = '' } = themeData.name === 'hyva' ? themeData : { hyvaVersion: '', hyvaCheckoutVersion: '' };    
  
    await this.jenkinUpdateRdsm2({
      username: rdsm2Data.username,
      dbHost: 'db',
      dbName: 'magento',
      dbPassword: 'magento',
      dirName: rdsm2Data.subdomain,
      moduleCmd,
      hyvaVersion,
      hyvaCheckoutVersion
    });
    return {
      link_log: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.jenkinsBuildId}/pipeline-console/`
    };
  }
  
  public async createAccessRdsm2(rdsm2Data: CreateRdsm2DTO): Promise<Rdsm2> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { subdomain: rdsm2Data.subdomain } });
    if (findOne) return {
      "code": 409,
      "message": `This devsite ${rdsm2Data.subdomain} already exists`
    };
    await this.addLog({
      name: rdsm2Data.subdomain,
      action: 'create access',
      detail: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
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
    const params = {
        username: rdsm2Data.username,
        password: newPassword,
        dir_name: rdsm2Data.subdomain,      
        domain: `${rdsm2Data.subdomain}.rdsm2.bsscommerce.com`
    }
    const rdsm2Env = await createDenvEnvironment(rdsm2Data.magentoVersion);
    await this.jenkinCreateAccessRdsm2({...params, ...rdsm2Env});
    return {
      link_log: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async startRdsm2(rdsm2Data: ActionRdsm2DTO): Promise<Rdsm2> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { id: rdsm2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This devsite does not exist`
    };

    await this.addLog({
      name: findOne.subdomain,
      action: 'start',
      detail: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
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
        username: findOne.username,
        dir_name: findOne.subdomain
    }
    await this.jenkinStartRdsm2({ ...params });
    return {
      link_log: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async stopRdsm2(rdsm2Data: ActionRdsm2DTO): Promise<Rdsm2> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { id: rdsm2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This devsite with id = ${rdsm2Data.id} does not exist`
    };

    await this.addLog({
      name: findOne.subdomain,
      action: 'stop',
      detail: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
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
        username: findOne.username,
        dir_name: findOne.subdomain
    }
    await this.jenkinStopRdsm2({ ...params });
    return {
      link_log: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`
    };
  }

  public async deleteRdsm2(rdsm2Data: ActionRdsm2DTO): Promise<Rdsm2> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { id: rdsm2Data.id } });
    if (!findOne) return {
      "code": 409,
      "message": `This devsite with id = ${rdsm2Data.id} has already been deleted.`
    };

    await this.addLog({
      name: findOne.subdomain,
      action: 'delete',
      detail: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.latestBuild}/pipeline-console/`,
      category: 1,
      userId: rdsm2Data.userId
    });
    await this.rdsm2.delete({ where: { id: rdsm2Data.id }} );
    const params = {
        username: findOne.username,
        dir_name: findOne.subdomain
    }
    await this.jenkinDeleteRdsm2({ ...params });
    return {
      link_log: `${JENKINS_HOST}/job/rdsm2/${rdsm2Data.jenkinsBuildId}/pipeline-console/`
    };
  }

  private async jenkinStartRdsm2(parameters: {
    username: string,
    dir_name: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/rdsm2/buildWithParameters/`;

    vhostTemplate(await this.findAllActive());
    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "start",
          username: parameters.username,
          dir_name: parameters.dir_name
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
          token: JENKINS_TOKEN_RDSM2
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

  private async jenkinStopRdsm2(parameters: {
    username: string,
    dir_name: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/rdsm2/buildWithParameters/`;

    vhostTemplate(await this.findAllActive());
    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "stop",
          username: parameters.username,
          dir_name: parameters.dir_name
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
          token: JENKINS_TOKEN_RDSM2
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

  private async jenkinDeleteRdsm2(parameters: {
    username: string,
    dir_name: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/rdsm2/buildWithParameters/`;

    vhostTemplate(await this.findAllActive());
    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "delete",
          username: parameters.username,
          dir_name: parameters.dir_name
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
          token: JENKINS_TOKEN_RDSM2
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

  private async jenkinCreateAccessRdsm2(parameters: {
    username: string,
    password: string,
    dir_name: string,
    domain: string,
    mariadb_version: string,
    php_version: string,
    composer_version: string,
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/rdsm2/buildWithParameters/`;

    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "create_access",
          username: parameters.username,
          password: parameters.password,
          dir_name: parameters.dir_name,
          domain: parameters.domain,
          php_version: parameters.php_version,
          mariadb_version: parameters.mariadb_version,
          composer_version: parameters.composer_version,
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
          token: JENKINS_TOKEN_RDSM2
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

  private async jenkinCreateRdsm2(parameters: {
    username: string;
    password: string;
    dirName: string;
    domain: string;
    magentoZip: string;
    dbName: string;
    dbPassword: string;
    dbHost: string;
    mariadbVersion: string;
    phpVersion: string;
    composerVersion: string;
    searchPrefix: string;
    moduleCmd: string,
    hyvaVersion: string,
    hyvaCheckoutVersion: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/rdsm2/buildWithParameters/`;

    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: 'setup',
          username: parameters.username,
          password: parameters.password,
          dir_name: parameters.dirName,
          domain: parameters.domain, 
          magento2_source: parameters.magentoZip,
          db_name: parameters.dbName,
          db_password: parameters.dbPassword,
          db_host: parameters.dbHost,
          mariadb_version: parameters.mariadbVersion,
          php_version: parameters.phpVersion,
          composer_version: parameters.composerVersion,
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
          token: JENKINS_TOKEN_RDSM2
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
  private async jenkinUpdateRdsm2(parameters: {
    username: string;
    dirName: string;
    dbName: string;
    dbPassword: string;
    dbHost: string;
    moduleCmd: string,
    hyvaVersion: string,
    hyvaCheckoutVersion: string
  }): Promise<any> {
    const jenkinsUrl = `${JENKINS_HOST}/job/rdsm2/buildWithParameters/`;

    try {
      const response = await axios.post(`${jenkinsUrl}}`, {
        infor: JSON.stringify({
          action: "update",
          username: parameters.username,
          dir_name: parameters.dirName,
          db_name: parameters.dbName,
          db_password: parameters.dbPassword,
          db_host: parameters.dbHost,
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
          token: JENKINS_TOKEN_RDSM2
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

  private async installModulesCommand(modules: Array<any>) {
    try {
      let composerConfigCmd = ``;
      let composerRequireCmd = `composer require `;
      
      for (const module of modules) {
        const moduleModel = await this.moduleService.findById(module.code);
        if (!moduleModel) continue;
        const composerName = moduleModel.composerName;
        if (composerName.includes('hyva-themes/')) {
          const moduleInfo = await getHyvaGitlabModuleInfo(moduleModel.repoName, 'http_url_to_repo');
          if (!moduleInfo) continue;
          composerConfigCmd += `composer config repositories.${composerName} git ${moduleInfo.data.http_url_to_repo} && `;
        }
        
        if (module.branch) {
          composerRequireCmd += `${composerName}:dev-${module.branch} `;
        } else if (module.tag) {
          composerRequireCmd += `${composerName}:${module.tag} `;
        } else {
          composerRequireCmd += `${composerName} `;
        }
      }
    
      return `${composerConfigCmd}${composerRequireCmd}`;
    } catch (error) {
      logger.error(error);
      return '';
    }
  }

  private async addLog(logData: CreateLogDto) {
    await this.logService.createLog(logData);
  }
}
