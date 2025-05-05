import { IsString, IsInt, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class CreateRdsm2DTO {
  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  @MaxLength(32)
  public subdomain: string;

  @IsString()
  @IsNotEmpty()
  public username: string;

  @IsNotEmpty()
  public userId: string;

  @IsString()
  @IsNotEmpty()
  public magentoVersion: string;

  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;

  @IsInt()
  public latestBuild: number;
  
  public modules?: object;
}

export class UpdateRdsm2DTO {
  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  @MaxLength(32)
  public subdomain: string;

  @IsString()
  @IsNotEmpty()
  public username: string;

  @IsNotEmpty()
  public userId: string;

  @IsInt()
  public latestBuild: number;
  
  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;

  public modules?: object;
}

export class actionRdsm2DTO {
  @IsInt()
  @IsNotEmpty()
  public id: string;
  
  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;
}