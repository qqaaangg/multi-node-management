<script setup>
function smoothScroll(id) {
    document.body.click();
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}
</script>

<template>
    <a class="flex items-center" href="#">
        <span class="text-surface-900 dark:text-surface-0 font-medium text-2xl leading-normal mr-20">RDS</span>
    </a>
    <div class="items-center bg-surface-0 dark:bg-surface-900 grow justify-end hidden lg:flex absolute lg:static w-full left-0 top-full px-12 lg:px-0 z-20 rounded-border">
        <div class="flex border-t lg:border-t-0 border-surface py-4 lg:py-0 mt-4 lg:mt-0 gap-2">
            <Button label="Login" text as="router-link" to="/auth/login" rounded></Button>
            <Button label="Register" to="/auth/login" rounded></Button>
        </div>
    </div>
</template>
