import { App } from '@/app';
import { AuthController } from '@controllers/auth.controller';
import { UserController } from '@controllers/users.controller';
import { MagentoController } from '@controllers/magento.controller';
import { Rdsm2Controller } from '@controllers/devsite.controller';
import { Demom2Controller } from '@controllers/demom2.controller';
import { LogController } from '@controllers/log.controller';
import { ShopifyAppController } from '@controllers/shopify.controller';
import { ComposerController } from '@controllers/composer.controller';
import { ValidateEnv } from '@utils/validateEnv';

ValidateEnv();

const app = new App([
    AuthController,
    UserController,
    MagentoController,
    Rdsm2Controller,
    Demom2Controller,
    LogController,
    ComposerController,
    ShopifyAppController
]);
app.listen();
