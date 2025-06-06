export class HttpException extends Error {
    public status: number;
    public message: string;
    public httpCode: number;

    constructor(status: number, message: string, httpCode?: number) {
        super(message);
        this.status = status;
        this.message = message;
        this.httpCode = httpCode;
    }
}
