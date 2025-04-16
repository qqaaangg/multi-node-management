import { App } from '@/app';
import { AuthController } from '@controllers/auth.controller';
import { UserController } from '@controllers/users.controller';
import { MagentoController } from '@controllers/magento.controller';
import { Rdsm2Controller } from '@controllers/devsite.controller';
import { ValidateEnv } from '@utils/validateEnv';

ValidateEnv();

const app = new App([
    AuthController,
    UserController,
    MagentoController,
    Rdsm2Controller
]);
app.listen();
