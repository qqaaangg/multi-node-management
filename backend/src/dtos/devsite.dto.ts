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

  @IsInt()
  @IsNotEmpty()
  public userId: number;

  @IsString()
  @IsNotEmpty()
  public magentoVersion: string;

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

  @IsInt()
  @IsNotEmpty()
  public userId: number;

  @IsInt()
  public latestBuild: number;
  
  @IsInt()
  @IsNotEmpty()
  public jenkinsBuildId: number;

  public modules?: object;
}

export class ActionRdsm2DTO {
  @IsInt()
  @IsNotEmpty()
  public id: number;

  @IsInt()
  @IsNotEmpty()
  public userId: number;
  
  @IsInt()
  @IsNotEmpty()
  public latestBuild: number;
}