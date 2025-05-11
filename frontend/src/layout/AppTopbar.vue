<script setup>
import { ref } from 'vue';

const menu = ref(null);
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
            }
        ]
    },
    {
        label: 'Demosite',
        icon: 'pi pi-fw pi-server',
        items: [
            {
                label: 'Manage',
                icon: 'pi pi-fw pi-list',
                route: '/demo/create'
            },
            // {
            //     label: 'List',
            //     icon: 'pi pi-fw pi-list',
            //     route: '/demo/list'
            // },
            {
                label: 'Action Log',
                icon: 'pi pi-fw pi-user-edit',
                route: '/demo/log'
            }
        ]
    },
    {
        label: 'Composer',
        icon: 'pi pi-fw pi-envelope',
        items: [
            {
                label: 'Build Composer',
                icon: 'pi pi-fw pi-link',
                route: '/composer/composer'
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
    }
]);

const menuUserItems = ref([
    {
        label: 'Edit',
        icon: 'pi pi-fw pi-cog'
    },
    {
        label: 'Logout',
        icon: 'pi pi-fw pi-sign-out'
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
                    <Button 
                        type="button"
                        label="Profile"
                        icon="pi pi-user"
                        @click="toggleUser"
                        aria-haspopup="true"
                        aria-controls="overlay_menu"
                        severity="info"
                    />
                    <Menu ref="menuUser" id="overlay_menu" :model="menuUserItems" :popup="true" />
                </template>
            </Menubar>
        </div>
    </div>
</template>
