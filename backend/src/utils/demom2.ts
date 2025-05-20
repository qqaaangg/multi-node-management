import * as fs from 'fs'; 
import { logger } from './logger';

export const createDenvEnvironment = (
    magento_ver: string
) => {
    const versionConfig = {
        '2.4.5': {
            php: 'php8.1',
            searchPrefix: 'catalog/search/elasticsearch7_index_prefix',
            composerVersion: '2.2.12'
        },
        '2.4.6': {
            php: 'php8.2',
            searchPrefix: 'catalog/search/opensearch_index_prefix',
            composerVersion: '2.2.12'
        },
        '2.4.7': {
            php: 'php8.3',
            searchPrefix: 'catalog/search/opensearch_index_prefix',
            composerVersion: '2.7.8'
        },
        '2.4.8': {
            php: 'php8.4',
            searchPrefix: 'catalog/search/opensearch_index_prefix',
            composerVersion: '2.8.2'
        }
    };

    let config;
    if (magento_ver.includes('2.4.5')) {
        config = versionConfig['2.4.5'];
    } else if (magento_ver.includes('2.4.6')) {
        config = versionConfig['2.4.6'];
    } else if (magento_ver.includes('2.4.7')) {
        config = versionConfig['2.4.7'];
    } else if (magento_ver.includes('2.4.8')) {
        config = versionConfig['2.4.8'];
    }
    return config;
}

export const vhostTemplate = (demos: Array<any>) => {
    let siteConf = `upstream fastcgi_backend83 {
    server  unix:/var/run/php/83/php-fpm.sock;
    }
upstream fastcgi_backend82 {
  server  unix:/var/run/php/82/php-fpm.sock;
}

upstream fastcgi_backend81 {
  server  unix:/var/run/php/81/php-fpm.sock;
}

upstream fastcgi_backend74 {
  server  unix:/var/run/php/74/php-fpm.sock;
}

upstream fastcgi_backend73 {
  server  unix:/var/run/php/73/php-fpm.sock;
}

upstream fastcgi_backend71 {
  server  unix:/var/run/php/71/php-fpm.sock;
}
server {
    listen  80 default_server;
    listen  [::]:80 default_server;
    server_name localhost;
    root /var/www/html/;
}

server {
    listen 80;
    server_name docs-xteam.bsscommerce.com;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;
    
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        proxy_pass http://wiki:3000;
    }  
}

server {
    listen 80;
    index index.php index.html;
    server_name shopware-newsletter-checkout.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/shopware-newsletter-checkout/public; 
    include /etc/nginx/nginx-shopware.conf;
    location /.well-known/acme-challenge/ {
        root /var/www/html/certbot;
    }
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    server_name pwa-size-chart.demom2.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/pwa-size-chart;
    include /var/www/html/pwa-size-chart/nginx.conf.sample;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    server_name pwa-configurable-grid-view.demom2.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/pwa-configurable-grid-view;
    include /var/www/html/pwa-configurable-grid-view/nginx.conf.sample;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    index index.php index.html;
    server_name promotion-bar.bsscommerce.com;        
    set $MAGE_ROOT /var/www/html/shopware-promotion-bar/public;
    location /.well-known/acme-challenge/ {
        root /var/www/html/certbot;
    }
    include /etc/nginx/nginx-shopware.conf;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    index index.php index.html;
    server_name checkout-custom-field.bsscommerce.com; 
    set $MAGE_ROOT /var/www/html/shopware-checkout-custom-field/public; 
    include /etc/nginx/nginx-shopware.conf;
    location /.well-known/acme-challenge/ {
        root /var/www/html/certbot;
    }
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    index index.php index.html;
    server_name shopware-admin-action-log.bsscommerce.com;     
    set $MAGE_ROOT /var/www/html/shopware-admin-action-log/public;
    add_header Content-Security-Policy "upgrade-insecure-requests";
    include /etc/nginx/nginx-shopware.conf;
    location /.well-known/acme-challenge/ {
        root /var/www/html/certbot;
    }
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    index index.php index.html;
    server_name banner-product-page.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/shopware-banner-product-page/public;
    include /etc/nginx/nginx-shopware.conf;
    location /.well-known/acme-challenge/ {
        root /var/www/html/certbot;
    }
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    index index.php index.html;  
    server_name demo.shopware.bsscommerce.com;            
    set $MAGE_ROOT /var/www/html/demo-shopware/public;
    include /etc/nginx/nginx-shopware.conf;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    server_name b2b-wholesale-package-basic.demom2.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/b2b-wholesale-package-basic;
    include /var/www/html/b2b-wholesale-package-basic/nginx.conf.sample;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    server_name b2b-wholesale-package-pro.demom2.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/b2b-wholesale-package-pro;
    include /var/www/html/b2b-wholesale-package-pro/nginx.conf.sample;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    server_name b2b-wholesale-package-premium.demom2.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/b2b-wholesale-package-premium;
    include /var/www/html/b2b-wholesale-package-premium/nginx.conf.sample;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}

server {
    listen 80;
    server_name b2b-porto-demom2.bsscommerce.com;
    set $MAGE_ROOT /var/www/html/b2b-porto-pro-package;
    include /var/www/html/b2b-porto-pro-package/nginx.conf.sample;
    location /.well-known/acme-challenge/ {
        root /var/www/html/certbot;
    }
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}
`;
    demos.forEach(item => {
        const domain = item.domain.substring(item.domain.indexOf('://') + 3, item.domain.indexOf('bsscommerce.com') + 15);
        siteConf += `
server {
    listen 80;
    server_name ${domain};
    set $MAGE_ROOT ${item.path};
    include ${item.path}/nginx.conf.sample;
    location = /favicon.ico {
        log_not_found off;
        access_log off;
    }
}`;
    });
    
    fs.writeFileSync('/var/share/pipeline-library/vars/vhost_demom2', siteConf);
    return siteConf;
}

export const vhostSslTemplate = (demos: Array<any>) => {
    let siteConf = `server {
    listen 443 ssl;
    root /var/www/html;
    index index.php;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com-0001/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com-0001/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name database-management.demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        allow 14.248.82.228;
        allow 14.248.83.124;
        deny all; 
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_pass http://adminer:8080/;
    }
}
server {
    listen 443 ssl http2;
    server_name monitor.demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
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
        proxy_pass http://grafana:3000/;
    }
}
server {
    listen 443 ssl http2;
    server_name docs-xteam.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docs-xteam.bsscommerce.com/fullchain.cer;
    ssl_certificate_key /etc/nginx/cert/docs-xteam.bsscommerce.com/docs-xteam.bsscommerce.com.key;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
}
server {
    listen 443 ssl http2;
    server_name shopware-newsletter-checkout.bsscommerce.com;    
    ssl_certificate /etc/nginx/cert/docker-certbot/live/shopware-newsletter-checkout.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/shopware-newsletter-checkout.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;    
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name pwa-size-chart.demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name pwa-configurable-grid-view.demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name promotion-bar.bsscommerce.com;   
    ssl_certificate /etc/nginx/cert/docker-certbot/live/promotion-bar.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/promotion-bar.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name checkout-custom-field.bsscommerce.com;    
    ssl_certificate /etc/nginx/cert/docker-certbot/live/checkout-custom-field.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/checkout-custom-field.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name shopware-admin-action-log.bsscommerce.com;    
    ssl_certificate /etc/nginx/cert/docker-certbot/live/shopware-admin-action-log.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/shopware-admin-action-log.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name banner-product-page.bsscommerce.com;   
    ssl_certificate /etc/nginx/cert/docker-certbot/live/banner-product-page.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/banner-product-page.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name demo.shopware.bsscommerce.com;    
    ssl_certificate /etc/nginx/cert/demo.shopware.bsscommerce.com/fullchain.cer;
    ssl_certificate_key /etc/nginx/cert/demo.shopware.bsscommerce.com/demo.shopware.bsscommerce.com.key;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name b2b-wholesale-package-basic.demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    location /health_check.php {
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_pass http://haproxy:80/health_check.php;
        proxy_read_timeout 20s;
        proxy_connect_timeout 20s;
        proxy_send_timeout 20s;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name b2b-wholesale-package-pro.demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    location /health_check.php {
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_pass http://haproxy:80/health_check.php;
        proxy_read_timeout 20s;
        proxy_connect_timeout 20s;
        proxy_send_timeout 20s;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name b2b-wholesale-package-premium.demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;      
        proxy_pass http://haproxy:80/;
    }
    location /health_check.php {
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_pass http://haproxy:80/health_check.php;
        proxy_read_timeout 20s;
        proxy_connect_timeout 20s;
        proxy_send_timeout 20s;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
server {
    listen 443 ssl http2;
    server_name b2b-porto-demom2.bsscommerce.com;
    ssl_certificate /etc/nginx/cert/docker-certbot/live/b2b-porto-demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/b2b-porto-demom2.bsscommerce.com/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_ciphers         HIGH:!aNULL:!MD5;
    location / {
        proxy_buffer_size 128k;
        proxy_buffers 4 256k;
        proxy_busy_buffers_size 256k;   
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_pass http://haproxy:80/;
    }
    location /health_check.php {
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_pass http://haproxy:80/health_check.php;
        proxy_read_timeout 20s;
        proxy_connect_timeout 20s;
        proxy_send_timeout 20s;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}
`;
    demos.forEach(item => {
        const domain = item.domain.substring(item.domain.indexOf('://') + 3, item.domain.indexOf('bsscommerce.com') + 15);
        siteConf += `
server {
    listen 443 ssl http2;
    server_name ${domain};
    ssl_certificate /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/fullchain.pem;
    ssl_certificate_key /etc/nginx/cert/docker-certbot/live/demom2.bsscommerce.com/privkey.pem;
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
        proxy_pass http://varnish65:80/;
    }
    location /health_check.php {
        proxy_set_header Host $http_host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto https;
        proxy_pass http://varnish65:80/health_check.php;
        proxy_read_timeout 20s;
        proxy_connect_timeout 20s;
        proxy_send_timeout 20s;
    }
    include /etc/nginx/bots.d/ddos.conf;
    include /etc/nginx/bots.d/blockbots.conf;
}`;
    });
    
    fs.writeFileSync('/var/share/pipeline-library/vars/vhost_demom2-ssl', siteConf);
    return siteConf;
}
