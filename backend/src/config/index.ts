import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const CREDENTIALS = process.env.CREDENTIALS === 'true';
export const {
    NODE_ENV,
    PORT,
    SECRET_KEY,
    LOG_FORMAT,
    LOG_DIR,
    ORIGIN,
    X_GITLAB_TOKEN,
    HYVA_GITLAB_TOKEN,
    JENKINS_HOST,
    JENKINS_AUTHENTICATION,
    JENKINS_TOKEN_RDSM2,
    JENKINS_TOKEN_DEMOM2,
    JENKINS_TOKEN_COMPOSER,
    JENKINS_TOKEN_SHOPIFY,
    JENKINS_TOKEN_SNF,
    LINK_LOG,
    GOOGLE_CLIENT_ID
} = process.env;
