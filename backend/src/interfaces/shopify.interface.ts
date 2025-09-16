
import { User } from '@interfaces/users.interface';
export interface ShopifyApp {
  id?: number;
  name: string;
  gitHttpLink: string;
}

export interface ShopifyDev {
  id?: number;
  subdomain: string;
  appName: string;
  shopifyAppName: string;
  userId: number;
  apiKey: string;
  status: number;
  user: User;
}
