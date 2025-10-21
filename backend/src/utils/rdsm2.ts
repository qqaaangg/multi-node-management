import * as fs from 'fs';
import { logger } from './logger';

export const createDenvEnvironment = (
    magento_ver: string
) => {
    const versionConfig = {
        '2.3': {
            mariadbVersion: '10.4',
            phpVersion: '7.3',
            searchPrefix: 'catalog/search/elasticsearch6_index_prefix',
            composerVersion: '1'
        },
        '2.3.7': {
            mariadbVersion: '10.4',
            phpVersion: '7.4',
            searchPrefix: 'catalog/search/elasticsearch7_index_prefix',
            composerVersion: '1'
        },
        '2.4.4': {
            mariadbVersion: '10.4',
            phpVersion: '8.1',
            searchPrefix: 'catalog/search/elasticsearch7_index_prefix',
            composerVersion: '2'
        },
        '2.4.6': {
            mariadbVersion: '10.6',
            phpVersion: '8.2',
            searchPrefix: 'catalog/search/opensearch_index_prefix',
            composerVersion: '2'
        },
        '2.4.7': {
            mariadbVersion: '10.6',
            phpVersion: '8.3',
            searchPrefix: 'catalog/search/opensearch_index_prefix',
            composerVersion: '2.7'
        },
        '2.4.8': {
            mariadbVersion: '11.4',
            phpVersion: '8.4',
            searchPrefix: 'catalog/search/opensearch_index_prefix',
            composerVersion: '2.8'
        }
    };

    let config;
    if (magento_ver.includes('2.3') && !magento_ver.includes('2.3.7')) {
        config = versionConfig['2.3'];
    } else if (magento_ver.includes('2.3.7') || magento_ver.match(/2\.4\.[1-3]/)) {
        config = versionConfig['2.3.7'];
    } else if (magento_ver.match(/2\.4\.[4-5]/)) {
        config = versionConfig['2.4.4'];
    } else if (magento_ver.includes('2.4.6')) {
        config = versionConfig['2.4.6'];
    } else if (magento_ver.includes('2.4.7')) {
        config = versionConfig['2.4.7'];
    } else if (magento_ver.includes('2.4.8')) {
        config = versionConfig['2.4.8'];
    }
    config.dbHost = 'db';
    config.dbName = 'magento';
    config.dbPassword = 'magento';
    return config;
}

export const vhostTemplate = (rdsdevsites: Array<any>) => {
    let serviceYml = JSON.parse(fs.readFileSync('/var/share/pipeline-library/vars/config/services.yml', 'utf8'));
    let routersYml = JSON.parse(fs.readFileSync('/var/share/pipeline-library/vars/config/routers.yml', 'utf8'));
    rdsdevsites.forEach(devsiteItem => {
        serviceYml +=`
    ${devsiteItem.subdomain}:
      loadBalancer:
        servers:
          - url: "http://nginx-${devsiteItem.username}-docker:80"`;
        routersYml += `
    ${devsiteItem.username}:
      rule: "Host('${devsiteItem.subdomain}.rdsm2.bsscommerce.com')"
      entryPoints:
        - websecure
      service: "${devsiteItem.username}@file"`;
    });
    
    fs.writeFileSync('/var/share/pipeline-library/vars/transfer/services-magento.yml', serviceYml);
    fs.writeFileSync('/var/share/pipeline-library/vars/transfer/routers-magento.yml', routersYml);
    return;
}
