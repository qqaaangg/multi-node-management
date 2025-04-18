import {config} from 'dotenv';

// config({path: `.env.${process.env.NODE_ENV || 'development'}.local`});
config({path: `.env`});

export const CREDENTIALS = process.env.CREDENTIALS === 'true';
export const {
    BACKEND_URL,
    BASE_URL
} = process.env
