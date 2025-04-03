import {App} from '@/app';
import {InternalRoute} from '@routes/internal.route';
import {ValidateEnv} from '@utils/validateEnv';
import {ExternalRoute} from '@routes/external.route';
import {PostRoute} from '@routes/post.route';
import {ListenerRoute} from '@routes/listener.route';
import {BotUIRouter} from '@routes/botUI.route';

ValidateEnv();

const app = new App([
    new InternalRoute()
]);

app.listen();
