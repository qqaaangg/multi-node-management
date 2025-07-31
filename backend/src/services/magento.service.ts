import { Service } from 'typedi';
import { Version, Module } from '@interfaces/magento.interface';
import { PrismaClient } from '@prisma/client';
import { HttpException } from '@exceptions/httpException';

@Service()
export class VersionService {
  public version = new PrismaClient().magento_version;

  public async findAll(type: string): Promise<Version[]> {
    const all: Version[] = await this.version.findMany({
      where: { type: type },
      orderBy: { versionName: 'desc' }
    });
    return all;
  }

  public async findById(id: number): Promise<Version> {
    const version: Version = await this.version.findUnique({
      where: { id: id }
    });
    return version;
  }
}

@Service()
export class ModuleService {
  public module = new PrismaClient().magento_module;

  public async findAll(): Promise<Module[]> {
    const all: Module[] = await this.module.findMany({
      orderBy: {
        name: 'asc'
      }
    });
    return all;
  }

  public async findById(id: number): Promise<Module> {
    const module: Module = await this.module.findUnique({
      where: { moduleId: id }
    });
    if (!module) throw new HttpException(409, "Module doesn't exist");
    return module;
  }
}
