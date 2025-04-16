import { IsEmail, IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  public email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(32)
  public password: string;

  @IsString()
  @IsNotEmpty()
  public memberName: string;
  
  @IsString()
  @IsNotEmpty()
  public roleName: string;
  
  @IsString()
  @IsNotEmpty()
  public position: string;
}

export class UpdateUserDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(32)
  public password: string;
  
  @IsString()
  @IsNotEmpty()
  public roleName: string;
  
  @IsString()
  @IsNotEmpty()
  public position: string;
}
