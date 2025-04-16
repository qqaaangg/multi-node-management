import { Service } from 'typedi';
import { Version, Module } from '@interfaces/magentos.interface';
import { PrismaClient } from '@prisma/client';

@Service()
export class VersionService {
  public version = new PrismaClient().magento_version;

  public async findAll(): Promise<Version[]> {
    const all: Version[] = await this.version.findMany();
    return all;
  }
}

@Service()
export class ModuleService {
  public module = new PrismaClient().magento_module;

  public async findAll(): Promise<Module[]> {
    const all: Module[] = await this.module.findMany();
    return all;
  }
}
