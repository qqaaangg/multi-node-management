
import axios from 'axios';
import fs from 'fs';
import { JENKINS_HOST, JENKINS_AUTHENTICATION } from '@config';
import { logger } from '@utils/logger';

const getLatestBuildId = async (job: string): Promise<number> => {
  try {
    const response = await axios.get(`${JENKINS_HOST}/job/${job}/lastBuild/api/json`, {
      headers: {
        'Content-Type': 'application/json'
      },
      auth: {
        username: 'admin',
        password: JENKINS_AUTHENTICATION
      },
    });

    const buildId = response.data.id;
    return buildId ? parseInt(buildId) + 1 : 1;
  } catch (error) {
    logger.error(JSON.stringify(error));
    return 1;
  }
}

const resetJobConfiguration = async (job: string): Promise<void> => {
  try {
    const xmlConfig = fs.readFileSync(`/var/share/pipeline-library/config/${job}.xml`, 'utf8');
    await axios.post(`${JENKINS_HOST}/job/${job}/config.xml`, xmlConfig, {
      headers: {
        'Content-Type': 'application/xml'
      },
      auth: {
        username: 'admin',
        password: JENKINS_AUTHENTICATION
      },
    });
  } catch (error) {
    logger.error(JSON.stringify(error));
  }
}

const checkJobParameterization = async (job: string): Promise<void> => {
  try {
    const response = await axios.get(`${JENKINS_HOST}/job/${job}/config.xml`, {
      auth: {
        username: 'admin',
        password: JENKINS_AUTHENTICATION
      }
    });

    const configXml = response.data;
    const hasParameters = configXml.includes('<hudson.model.StringParameterDefinition>');

    if (!hasParameters) {
      await resetJobConfiguration(job);
    }
  } catch (error) {
    logger.error(JSON.stringify(error));
  }
}
export { getLatestBuildId, checkJobParameterization, resetJobConfiguration }
