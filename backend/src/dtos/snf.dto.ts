import { IsNotEmpty, IsInt } from 'class-validator';

export class ActionDto {
    @IsInt()
    @IsNotEmpty()
    public jenkinsBuildId: number;

    @IsInt()
    @IsNotEmpty()
    public userId: number;
}
