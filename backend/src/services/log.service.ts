import { hash } from 'bcrypt';
import { Service } from 'typedi';
import { CreateLogDto } from '@dtos/log.dto';
import { Log } from '@interfaces/log.interface';
import { PrismaClient } from '@prisma/client';
import { logger } from '@utils/logger';
import { HttpException } from '@exceptions/httpException';

@Service()
export class LogService {
  public log = new PrismaClient().action_log;

  public async findAllLog(category: number): Promise<Log[]> {
    const allLog: Log[] = await this.log.findMany({
      where: {
        category: category
      },
      orderBy: {
        id: 'desc'
      },
      include: {
        user: {
          select: {
            fullName: true
          }
        }
      }
    });
    return allLog.map(item => ({
      ...item,
      createdBy: item.user?.fullName,
      user: undefined
    }));
  }

  public async createLog(logData: CreateLogDto): Promise<Log> {
    const createLogData: Log = await this.log.create({ data: logData });
    return createLogData;
  }
}
