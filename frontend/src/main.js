import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import Aura from '@primevue/themes/aura';
import PrimeVue from 'primevue/config';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import GoogleSignInPlugin from "vue3-google-signin";

import '@/assets/styles.scss';
import '@/assets/tailwind.css';

const app = createApp(App);

router.beforeEach((to) => {
    const { title } = to.meta;
    const defaultTitle = 'RDS System';
    document.title = title || defaultTitle
})

app.use(router);
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.app-dark'
        }
    }
});
app.use(ToastService);
app.use(ConfirmationService);
app.use(GoogleSignInPlugin, {
    clientId: '963853997300-h26n73no55gu7hhlqappvgb9od253v4l.apps.googleusercontent.com'
})

app.mount('#app');
