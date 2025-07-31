import * as fs from 'fs';
import { logger } from './logger';

export const vhostTemplate = (devsites: Array<any>) => {
    let siteConf = ``;
    devsites.forEach(devsiteItem => {
        const domain = `${devsiteItem.subdomain}.rdsm2.bsscommerce.com`;
        siteConf += `
server {
    listen 443 ssl http2;
    server_name ${domain};
    ssl_certificate /etc/nginx/cert/live/rdsm2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/live/rdsm2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_pass http://shopify-${devsiteItem.subdomain}-docker:8081;
    }
    location /svc-adminer {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_pass http://adminer-${devsiteItem.subdomain}-docker:8080;
    }
    access_log  /var/www/html/logs/${devsiteItem.subdomain}_access.log;
}`;
    });
    
    fs.writeFileSync('/var/share/pipeline-library/vars/vhost-shopify', siteConf);
    return siteConf;
}
