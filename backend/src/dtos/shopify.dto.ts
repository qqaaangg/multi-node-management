import { IsString, IsInt, IsNotEmpty, IsOptional } from 'class-validator';

export class SetupAppDto {
    @IsString()
    @IsNotEmpty()
    public subdomain: string;

    @IsString()
    @IsNotEmpty()
    public app_key: string;

    @IsString()
    @IsNotEmpty()
    public app_secret: string;

    @IsString()
    @IsNotEmpty()
    public app_name: string;

    @IsString()
    @IsNotEmpty()
    public app_handle: string;

    @IsInt()
    @IsNotEmpty()
    public app_source_id: number;

    @IsInt()
    @IsNotEmpty()
    public user_id: number;

    @IsOptional()
    public branch?: string;

    @IsOptional()
    public tag?: string;
    
    @IsOptional()
    public latestBuild?: number;
}

export class UpdateAppDTO {
    @IsInt()
    @IsNotEmpty()
    public id: number;

    @IsInt()
    @IsNotEmpty()
    public userId: number;

    @IsInt()
    @IsNotEmpty()
    public latestBuild: number;

    @IsString()
    @IsNotEmpty()
    public prismaOption: string;

    @IsOptional()
    public branch?: string;

    @IsOptional()
    public tag?: string;
}

export class ActionAppDTO {
    @IsInt()
    @IsNotEmpty()
    public id: number;

    @IsInt()
    @IsNotEmpty()
    public userId: number;
    
    @IsString()
    @IsNotEmpty()
    public subdomain: string;

    @IsInt()
    @IsNotEmpty()
    public latestBuild: number;
}
