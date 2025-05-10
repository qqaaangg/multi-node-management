export interface Rdsm2 {
    id?: number;
    name: string;
    subdomain: string;
    username: string;
    magentoVersion: string;
    pass: string;
    nginxConfig?: string;
    userId: number;
    status: number;
    latestBuild: number;
    modules?: string;
    createAt: string;
}
