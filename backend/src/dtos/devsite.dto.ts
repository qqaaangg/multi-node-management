import { IsString, IsObject, IsArray, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class CreateRdsm2DTO {

  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  @MaxLength(32)
  public subdomain: string;

  @IsString()
  @IsNotEmpty()
  public magento: string;
  
  @IsString()
  public theme: string;
  
  @IsString()
  public hyvaVersion: string;
  
  @IsString()
  public hyvaCheckoutVersion: string;
  
  @IsString()
  @IsNotEmpty()
  public username: string;

  @IsArray()
  public modules?: object;
}
