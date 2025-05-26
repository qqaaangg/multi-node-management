export interface User {
    id: number;
    email: string;
    password: string;
    fullName: string;
    roleId?: number;
    positionId?: number;
    status?: number;
}
