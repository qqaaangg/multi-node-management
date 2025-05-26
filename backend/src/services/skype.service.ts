import { Service } from 'typedi';
import fetch from 'make-fetch-happen';

@Service()
export class SkypeService {
    private headers = {
        'Content-Type': 'application/json'
    }
    private _project: string;
    set project(project: string) {
        this._project = project;
    }

    get project(): string {
        return this._project;
    }

    public async send(message: string, status: number = 999, link: string = ''): Promise<void> {
        const headers = this.headers;
        if (this.project) {
            const body = {
                project: this.project,
                message: message,
                status: status,
                link: link
            };
            await fetch(
                `https://cicd.bssdev.cloud/post`,
                { method: 'post', headers: headers, body: JSON.stringify(body) }
            )
        } else {
            console.log('Project undefined')
        }
    }
}
