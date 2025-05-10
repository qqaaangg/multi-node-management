import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateLogDto {
  @IsString()
  @IsNotEmpty()
  public name: string;

  @IsString()
  @IsNotEmpty()
  public action: string;
  
  @IsInt()
  @IsNotEmpty()
  public category: number;
  
  @IsString()
  public detail?: string;
  
  @IsInt()
  @IsNotEmpty()
  public userId: number;
}
