import * as fs from 'fs'; 
import { logger } from './logger'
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
    let siteConf = `server {
    listen 443 ssl http2;
    server_name rdsm2.bsscommerce.com;
    root /var/www/html;
    index index.html index.nginx-debian.html;
    location / {
        try_files $uri $uri/ /index.nginx-debian.html;
    }
    ssl_certificate /etc/nginx/cert/live/rdsm2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/live/rdsm2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
}
server {
    listen 443 ssl http2;
    server_name sharing.rdsm2.bsscommerce.com;
    root /var/www/html/rds-sharing/public;
    index index.html;
    location / {
        try_files $uri $uri/ /index.html;
    }
    ssl_certificate /etc/nginx/cert/live/rdsm2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/live/rdsm2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
}
server {
    listen 443 ssl http2;
    server_name mailpit.rdsm2.bsscommerce.com;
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
        proxy_pass http://maildev:8025;
    }
}
server {
    listen 443 ssl http2;
    server_name monitor.rdsm2.bsscommerce.com;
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
        proxy_pass http://grafana:3000;
    }
}
server {
    listen 443 ssl http2;
    server_name promotion.rdsm2.bsscommerce.com;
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
        proxy_pass http://nginx-rds_promote_module-docker:80;
    }
}
server {
    listen 443 ssl http2;
    server_name rds-promote-module.rdsm2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/live/rdsm2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/live/rdsm2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location /graphql {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_pass http://nginx-rds_promote_module-docker:80/graphql;
    }
    
    location / {
        deny all;
    }
}
`;
    rdsdevsites.forEach(devsiteItem => {
        if (devsiteItem.nginxConfig) {
            siteConf += devsiteItem.nginxConfig;
            return;
        }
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
        proxy_pass http://nginx-${devsiteItem.username}-docker:80;
    }
}`;
    });
    
    fs.writeFileSync('/home/quang/www/html/jenkins/pipeline-library/vars/vhost', siteConf);
    return siteConf;
}
