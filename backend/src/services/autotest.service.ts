import { Container, Service } from 'typedi';
import { execSync } from 'child_process';
import { SkypeService } from "@services/skype.service";

@Service()
export class AutotestService {
    public skypeService = Container.get(SkypeService);

    private getDateNowSuffix(): string {
        return (new Date().toISOString()).replaceAll(/[:.]/g, '-');
    }

    public async test(): Promise<void> {
        try {
            this.skypeService.project = 'test'
            const option = {
                output: `./output/m247p1-${this.getDateNowSuffix()}`,
                helpers: {
                    Playwright: {
                        url: 'https://m247p1.rdsm2.bsscommerce.com'
                    },
                }
            }
            await this.skypeService.send(`npx codeceptjs run --verbose --no-colors --override '${JSON.stringify(option)}' --steps`)
            const testResult = execSync(`npx codeceptjs run --no-colors --override '${JSON.stringify(option)}' --steps`).toString();
            await this.skypeService.send(testResult, 0);
        } catch (e) {
            await this.skypeService.send(e.stdout.toString(), 1);
        }
    }
}
