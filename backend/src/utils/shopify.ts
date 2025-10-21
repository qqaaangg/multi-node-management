import * as fs from 'fs';
import { logger } from './logger';

export const vhostTemplate = (devsites: Array<any>) => {
    let serviceYml = JSON.parse(fs.readFileSync('/var/share/pipeline-library/vars/config/services.yml', 'utf8'));
    let routersYml = JSON.parse(fs.readFileSync('/var/share/pipeline-library/vars/config/routers.yml', 'utf8'));
    devsites.forEach(devsiteItem => {
        serviceYml +=`
    ${devsiteItem.subdomain}:
      loadBalancer:
        servers:
          - url: "http://shopify-${devsiteItem.subdomain}-docker:8081"
    ${devsiteItem.subdomain}-adminer:
      loadBalancer:
        servers:
          - url: "http://adminer-${devsiteItem.subdomain}-docker:8080"`;
        routersYml += `
    ${devsiteItem.subdomain}:
      rule: "Host('${devsiteItem.subdomain}.rdsm2.bsscommerce.com')"
      entryPoints:
        - websecure
      service: "${devsiteItem.subdomain}@file"
    ${devsiteItem.subdomain}-adminer:
      rule: "Host('${devsiteItem.subdomain}.rdsm2.bsscommerce.com') && PathPrefix('/svc-adminer')"
      entryPoints:
        - websecure
      service: "${devsiteItem.subdomain}-adminer@file"`;
    });
    
    fs.writeFileSync('/var/share/pipeline-library/vars/transfer/services-magento.yml', serviceYml);
    fs.writeFileSync('/var/share/pipeline-library/vars/transfer/routers-magento.yml', routersYml);
}
