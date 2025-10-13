import axios from 'axios';
import { Service } from 'typedi';
import { JENKINS_HOST, JENKINS_AUTHENTICATION, JENKINS_TOKEN_SNF, LINK_LOG } from '@config';
import { Container } from 'typedi';
import { LogService } from '@services/log.service';
import { ActionDto } from '@dtos/snf.dto';
import { CreateLogDto } from '@dtos/log.dto';

@Service()
export class SnfService {
  public logService = Container.get(LogService);
  private jenkinsUrl = `${JENKINS_HOST}/job/Search%20N%20Filter/buildWithParameters/`;

  public async goLive(snfAction: ActionDto): Promise<{ link_log: string}> {
    const link_log = `${LINK_LOG}/job/Search%20N%20Filter/${snfAction.jenkinsBuildId}/pipeline-overview/`;
    await this.addLog({
      name: "Search N Filter",
      action: 'go live',
      detail: link_log,
      category: 2,
      userId: snfAction.userId
    });

    const params = {
      action: "golive"
    }
    console.log(JSON.stringify(snfAction));
    
    await this.triggerJenkinJob({ ...params });
    return {
      link_log: link_log
    };
  }

  public async generateIndexPreStore(snfAction: ActionDto): Promise<{ link_log: string}> {
    const link_log = `${LINK_LOG}/job/Search%20N%20Filter/${snfAction.jenkinsBuildId}/pipeline-overview/`;
    await this.addLog({
      name: "Search N Filter",
      action: 'generate index per store',
      detail: link_log,
      category: 2,
      userId: snfAction.userId
    });

    const params = {
      action: "index_size"
    }
    await this.triggerJenkinJob({ ...params });
    return {
      link_log: link_log
    };
  }

  private async triggerJenkinJob(parameters: {}): Promise<any> {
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
          token: JENKINS_TOKEN_SNF,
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
