import { hash } from 'bcrypt';
import { Service } from 'typedi';
import { Rdsm2 } from '@interfaces/devsite.interface';
import { CreateRdsm2DTO } from '@dtos/devsite.dto';
import { PrismaClient } from '@prisma/client';
import { createPassword } from '@utils/password';


@Service()
export class Rdsm2Service {
  public rdsm2 = new PrismaClient().magento_devsite_rdsm2;

  public async findAll(): Promise<Rdsm2[]> {
    // const all: Rdsm2[] = await this.rdsm2.findMany();
    // return all;

    const all: Rdsm2[] = await this.rdsm2.findMany({
      include: {
        user: {
          select: {
            fullName: true
          }
        }
      }
    });
    // return all;
    return all.map(item => ({
      ...item,
      created_by: item.user?.fullName,
      user: undefined
    }));
  }

  public async createRdsm2(rdsm2Data: CreateRdsm2DTO): Promise<Rdsm2> {
    const findOne: Rdsm2 = await this.rdsm2.findUnique({ where: { name: rdsm2Data.subdomain } });
    if (findOne) return {
      "code": 409,
      "message": `This devsite ${rdsm2Data.subdomain} already exists`
    };
    await new Promise(f => setTimeout(f, 50000));
    return { 'message': 'created'};
    const hashedPassword = hash(createPassword(), 10);
    const createUserData: Rdsm2 = await this.rdsm2.create({ data: { rdsm2Data, password: hashedPassword } });
    return createUserData;
  }
}
