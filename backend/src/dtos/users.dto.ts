import { IsEmail, IsString, IsInt, IsNotEmpty, MinLength, MaxLength, IsOptional } from 'class-validator';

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

  @IsOptional()
  public roleId?: number;

  @IsOptional()
  public positionId?: number;

  @IsOptional()
  public status?: number;
}

export class UpdateUserDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(32)
  public password: string;

  @IsOptional()
  public userId?: number;

  @IsOptional()
  public roleId?: number;

  @IsOptional()
  public positionId?: number;
  
  @IsOptional()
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
