import { IsEmail, IsString, IsInt, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class CreateUserDto {
  @IsInt()
  @IsNotEmpty()
  public id: number;

  @IsEmail()
  public email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(32)
  public password: string;

  @IsString()
  @IsNotEmpty()
  public fullName: string;

  public roleId?: number;

  public positionId?: number;

  public status?: number;
}

export class UpdateUserDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(32)
  public password: string;

  public userId?: number;

  public roleId?: number;

  public positionId?: number;
  
  public status?: number;
}

export class AuthUserDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(32)
  public password: string;

  @IsEmail()
  @IsNotEmpty()
  public email: string;
}

export class AuthGoogleDto {
  @IsEmail()
  @IsNotEmpty()
  public credential: string;
}
