import { IsString, IsInt, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateDemom2DTO {
  @IsString()
  @IsNotEmpty()
  public domain: string;

  @IsString()
  @IsNotEmpty()
  public username: string;

  @IsString()
  @IsNotEmpty()
  public name: string;

  @IsString()
  @IsNotEmpty()
  public magentoVersion: string;

  @IsOptional()
  public modules?: object;

  @IsOptional()
  public path?: string;
}

export class UpdateDemom2DTO {
  @IsString()
  @IsNotEmpty()
  public username: string;
  
  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;

  @IsInt()
  @IsNotEmpty()
  public userId: number;

  @IsOptional()
  public modules?: object;
}

export class BackupDemom2DTO {
  @IsInt()
  @IsNotEmpty()
  public id: number;
  
  @IsString()
  @IsNotEmpty()
  public db: string;

  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;
  
  @IsInt()
  @IsNotEmpty()
  public userId: number;
}

export class ResetDemom2DTO {
  @IsInt()
  @IsNotEmpty()
  public id: number;
  
  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;
  
  @IsInt()
  @IsNotEmpty()
  public userId: number;
  
  @IsString()
  @IsNotEmpty()
  public db: string;

  @IsOptional()
  public php?: string;
  
  @IsOptional()
  public path?: string;
}

export class DeleteDemom2DTO {
  @IsInt()
  @IsNotEmpty()
  public id: number;
  
  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;
  
  @IsInt()
  @IsNotEmpty()
  public userId: number;
  
  @IsString()
  @IsNotEmpty()
  public domain: string;
}
