<script setup>
import { ref } from 'vue';
import { getCookie } from '@/service/HelperService';

const fullName = getCookie('fullName');

const menuUser = ref(null);

const menuItems = ref([
    {
        label: 'Devsite',
        icon: 'pi pi-fw pi-server',
        items: [
            {
                label: 'New',
                icon: 'pi pi-fw pi-plus-circle',
                route: '/devsite/create'
            },
            {
                label: 'List',
                icon: 'pi pi-fw pi-list',
                route: '/devsite/list'
            },
            {
                label: 'Action Log',
                icon: 'pi pi-fw pi-user-edit',
                route: '/devsite/log'
            },
            {
                separator: true
            },
            {
                label: 'Mailpit',
                icon: 'pi pi-fw pi-envelope',
                url: 'https://mailpit.rdsm2.bsscommerce.com',
                target: '_blank'
            },
            {
                label: 'Blog',
                icon: 'pi pi-fw pi-file-word',
                url: 'https://sharing.rdsm2.bsscommerce.com/',
                target: '_blank'
            }
        ]
    },
    {
        label: 'Demosite',
        icon: 'pi pi-fw pi-server',
        items: [
            {
                label: 'Manage',
                icon: 'pi pi-fw pi-briefcase',
                route: '/demo/create'
            },
            {
                label: 'Action Log',
                icon: 'pi pi-fw pi-user-edit',
                route: '/demo/log'
            },
            {
                separator: true
            }
        ]
    },
    {
        label: 'Shopify App',
        icon: 'pi pi-fw pi-th-large',
        items: [
            {
                label: 'Create Devsite',
                icon: 'pi pi-fw pi-plus-circle',
                route: '/shopify'
            },
            {
                label: 'List Devsite',
                icon: 'pi pi-fw pi-list',
                route: '/shopify/list'
            },
            {
                label: 'Action Log',
                icon: 'pi pi-fw pi-user-edit',
                route: '/shopify/log'
            },
            {
                separator: true
            },
            {
                label: 'Search & Filter',
                icon: 'snf-icon',
                route: '/shopify/snf'
            },
        ]
    },
    {
        label: 'Composer',
        icon: 'pi pi-fw pi-envelope',
        items: [
            {
                label: 'Build Composer',
                icon: 'pi pi-fw pi-link',
                route: '/composer'
            },
            {
                label: 'Build Package',
                icon: 'pi pi-fw pi-objects-column',
                route: '/composer/package'
            },
            {
                label: 'Action Log',
                icon: 'pi pi-fw pi-user-edit',
                route: '/composer/log'
            }
        ]
    },
    {
        label: 'Systems',
        icon: 'pi pi-fw pi-bars',
        items: [
            {
                label: 'UptimeKuma',
                icon: 'pi pi-fw pi-chart-bar',
                url: 'https://kuma.rds-system.bsscommerce.com/',
                target: '_blank'
            },
            {
                label: 'Jenkins',
                icon: 'pi pi-fw pi-truck',
                url: 'https://rds-system.bsscommerce.com/jenkins/',
                target: '_blank'
            },
            {
                label: 'Monitor',
                icon: 'pi pi-fw pi-chart-bar',
                url: 'https://monitor.rds.bsscommerce.com/',
                target: '_blank'
            }
        ]
    }
]);

const menuUserItems = ref([
//    {
//        label: 'Edit',
//        icon: 'pi pi-fw pi-cog',
//        // route: '/user/update'
//    },
    {
        label: 'Change Password',
        icon: 'pi pi-fw pi-sync',
        route: '/user/changepassword'
    },
    {
        label: 'Logout',
        icon: 'pi pi-fw pi-sign-out',
        route: '/auth/logout'
    }
]);
const toggleUser = (event) => {
    menuUser.value.toggle(event);
};
</script>

<template>
    <div class="layout-topbar">
        <div class="layout-topbar-actions">
            <Menubar :model="menuItems">
                <template #start>
                    <router-link to="/" class="layout-topbar-logo">
                        <span>RDS</span>
                    </router-link>
                </template>
                <template #item="{ item, props, hasSubmenu }">
                    <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                        <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                            <span :class="item.icon" />
                            <span>{{ item.label }}</span>
                        </a>
                    </router-link>
                    <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                        <span :class="item.icon" />
                        <span>{{ item.label }}</span>
                        <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
                    </a>
                </template>

                <template #end>
                    <Button type="button" :label=fullName icon="pi pi-user" @click="toggleUser" aria-haspopup="true"
                        aria-controls="overlay_menu" severity="info" />
                    <Menu ref="menuUser" id="overlay_menu" :model="menuUserItems" :popup="true">
                        <template #item="{ item, props, hasSubmenu }">
                            <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                                <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                                    <span :class="item.icon" />
                                    <span>{{ item.label }}</span>
                                </a>
                            </router-link>
                            <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                                <span :class="item.icon" />
                                <span>{{ item.label }}</span>
                                <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
                            </a>
                        </template>
                    </Menu>
                </template>
            </Menubar>
        </div>
    </div>
</template>
<style scoped>
.snf-icon {
  background: url('/src/assets/icon/snf.png') no-repeat center;
  background-size: cover;
  width: 1.3rem;
  height: 1.3rem;
  border-radius: 3px;
}
</style>