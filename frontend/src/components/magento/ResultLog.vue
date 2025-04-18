<!-- src/components/magento/ResultLog.vue -->
<template>
  <div v-if="visible">
    <Fieldset legend="Result" v-if="success">
      <p class="m-0">Successfully.</p>
      <span>Link admin: 
        <Button
          as="a"
          icon="pi pi-external-link"
          variant="link" label="Link Admin"
          :href="link"
          target="_blank"
          rel="noopener" />
      </span>
      <p>Access: admin/admin123</p>
    </Fieldset>
    <Fieldset legend="Result" v-if="!success">
      <p class="m-0">Error: 
        <Button
          as="a"
          icon="pi pi-external-link"
          variant="link" label="View Log"
          :href="link"
          target="_blank"
          rel="noopener" />
      </p>
      <code>
            {{ message }}
        </code>
    </Fieldset>
  </div>
</template>
<script setup>
import { computed, defineProps } from 'vue'
const props = defineProps({
  param: {
    type: Object,
    required: true
  }
})
const visible = computed(() => props.param.visible);
const success = computed(() => props.param.success);
const link = computed(() => props.param.link);
const message = computed(() => props.param.message);
</script>