import { Service } from 'typedi';
import { Rdsm2 } from '@interfaces/devsite.interface';
import { PrismaClient } from '@prisma/client';

@Service()
export class Rdsm2Service {
  public rdsm2 = new PrismaClient().magento_devsite_rdsm2;

  public async findAll(): Promise<Rdsm2[]> {
    const all: Rdsm2[] = await this.rdsm2.findMany();
    return all;
  }
}
