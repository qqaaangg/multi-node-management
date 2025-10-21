import axios from 'axios';
import { Service } from 'typedi';
import { ShopifyApp, ShopifyDev } from '@interfaces/shopify.interface';
import { PrismaClient } from '@prisma/client';
import { JENKINS_HOST, JENKINS_AUTHENTICATION, JENKINS_TOKEN_SHOPIFY, LINK_LOG, X_GITLAB_TOKEN } from '@config';
import { Container } from 'typedi';
import { SetupAppDto, ActionAppDTO, UpdateAppDTO } from '@dtos/shopify.dto';
import { vhostTemplate } from '@utils/shopify';
import { LogService } from '@services/log.service';
import { CreateLogDto } from '@dtos/log.dto';
import { logger } from '@utils/logger';

@Service()
export class ShopifyAppService {
  public app = new PrismaClient().shopify_app;
  public devsite = new PrismaClient().shopify_devsite;
  public logService = Container.get(LogService);
  private jenkinsUrl = `${JENKINS_HOST}/job/shopify/buildWithParameters/`;

  public async findAll(): Promise<ShopifyApp[]> {
    const all: ShopifyApp[] = await this.app.findMany({
      orderBy: {
        id: 'desc'
      }
    });
    return all;
  }

  public async findAllActive(): Promise<ShopifyDev[]> {
    const all: ShopifyDev[] = await this.devsite.findMany({
      orderBy: {
        id: 'desc'
      },
      where: {
        status: 1
      }
    });
    return all;
  }

  public async setupDevsite(devsiteData: SetupAppDto): Promise<{ link_log: string}> {
    const appSource = await this.app.findUnique({
      where: {
        id: devsiteData.app_source_id
      }
    });
    const version = devsiteData.branch ? devsiteData.branch : devsiteData.tag ? devsiteData.tag : 'master';
    const versionPrefix = devsiteData.tag ? 'tag' : 'branch';
    const appName = `${appSource.name} - ${versionPrefix} ${version}`;
    const gitCommand = `${appSource.gitHttpLink.replace('https://', `https://composer:${X_GITLAB_TOKEN}@`)} -b ${version} `;
    const setupDevsite: ShopifyDev = await this.devsite.create({
      data: {
        subdomain: devsiteData.subdomain,
        appName: appName,
        shopifyAppName: devsiteData.app_name,
        apiKey: devsiteData.app_key,
        status: 1,
        userId: devsiteData.user_id,
      }
    });
    const link_log = `${LINK_LOG}/job/shopify/${devsiteData.latestBuild}/pipeline-overview/`;
    await this.addLog({
      name: devsiteData.subdomain,
      action: 'create app devsite',
      detail: link_log,
      category: 2,
      userId: devsiteData.user_id
    });
    const params = {
      action: 'create',
      username: `shopify-${setupDevsite.subdomain}`,
      subdomain: setupDevsite.subdomain,
      app_key: devsiteData.app_key,
      app_secret: devsiteData.app_secret,
      app_name: devsiteData.app_name,
      app_handle: devsiteData.app_handle,
      root_path: `/var/www/html/shopify-app/${devsiteData.subdomain}`,
      git_command: gitCommand
    };
    await this.triggerJenkinJob({ ...params }, true);
    return { link_log: link_log };
  }

  public async findAllDevsite(): Promise<ShopifyDev[]> {
    const all: ShopifyDev[] = await this.devsite.findMany({
      orderBy: [
        {
          status: 'desc'
        },
        {
          id: 'desc'
        }
      ],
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

  public async updateDevsite(devsiteData: UpdateAppDTO): Promise<{ link_log: string}> {
    const findOne: ShopifyDev = await this.devsite.findUnique({ where: { id: devsiteData.id } });
    if (!findOne) throw new Error(`Devsite not found.`);

    const link_log = `${LINK_LOG}/job/shopify/${devsiteData.latestBuild}/pipeline-overview/`;
    await this.addLog({
      name: findOne.subdomain,
      action: 'update',
      detail: link_log,
      category: 2,
      userId: devsiteData.userId
    });

    const version = devsiteData.branch ? devsiteData.branch : devsiteData.tag;
    const versionPrefix = devsiteData.tag ? 'tag' : 'branch';
    const appName = `${findOne.appName.split(' - ')[0]} - ${versionPrefix} ${version}`;

    await this.devsite.update({
      where: { id: devsiteData.id },
      data: {
        appName: appName
      }
    });
    const params = {
      action: "update",
      username: `shopify-${findOne.subdomain}`,
      subdomain: findOne.subdomain,
      version: (versionPrefix === 'branch') ? version : `tags/${version}`,
      api_key: findOne.apiKey,
      root_path: `/var/www/html/shopify-app/${findOne.subdomain}`,
      prisma_option: devsiteData.prismaOption
    }
    await this.triggerJenkinJob({ ...params }, false);
    return {
      link_log: link_log
    };
  }

  public async startDevsite(devsiteData: ActionAppDTO): Promise<{ link_log: string}> {
    const findOne: ShopifyDev = await this.devsite.findUnique({ where: { id: devsiteData.id } });
    if (!findOne) throw new Error(`Devsite not found.`);

    const link_log = `${LINK_LOG}/job/shopify/${devsiteData.latestBuild}/pipeline-overview/`;
    await this.addLog({
      name: findOne.subdomain,
      action: 'start',
      detail: link_log,
      category: 2,
      userId: devsiteData.userId
    });

    await this.devsite.update({
      where: { id: devsiteData.id },
      data: {
        status: 1
      }
    });
    const params = {
      action: "start",
      username: `shopify-${findOne.subdomain}`,
      subdomain: `shopify-${findOne.subdomain}`
    }
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: link_log
    };
  }

  public async stopDevsite(devsiteData: ActionAppDTO): Promise<{ link_log: string}> {
    const findOne: ShopifyDev = await this.devsite.findUnique({ where: { id: devsiteData.id } });
    if (!findOne) throw new Error(`Devsite not found.`);

    const link_log = `${LINK_LOG}/job/shopify/${devsiteData.latestBuild}/pipeline-overview/`;
    await this.addLog({
      name: findOne.subdomain,
      action: 'stop',
      detail: link_log,
      category: 2,
      userId: devsiteData.userId
    });

    await this.devsite.update({
      where: { id: devsiteData.id },
      data: {
        status: 0
      }
    });
    const params = {
      action: "stop",
      username: `shopify-${findOne.subdomain}`
    }
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: link_log
    };
  }

  public async deleteDevsite(devsiteData: ActionAppDTO): Promise<{ link_log: string}> {
    const findOne: ShopifyDev = await this.devsite.findUnique({ where: { id: devsiteData.id } });
    if (!findOne) throw new Error(`Devsite not found.`);

    const link_log = `${LINK_LOG}/job/shopify/${devsiteData.latestBuild}/pipeline-overview/`;
    await this.addLog({
      name: findOne.subdomain,
      action: 'delete',
      detail: link_log,
      category: 2,
      userId: devsiteData.userId
    });

    await this.devsite.update({
      where: { id: devsiteData.id },
      data: {
        status: 2
      }
    });
    const params = {
      action: "delete",
      username: `shopify-${findOne.subdomain}`,
      subdomain: findOne.subdomain
    }
    await this.triggerJenkinJob({ ...params }, true);
    return {
      link_log: link_log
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
          token: JENKINS_TOKEN_SHOPIFY,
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
