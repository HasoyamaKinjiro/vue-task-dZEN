<script lang="ts" setup>
const props = defineProps<{ name: string }>();

const files = import.meta.glob<{ default: Component }>("~/assets/icons/*.svg", {
  eager: true,
});

const icon = computed(() => {
  const entry = Object.entries(files).find(([path]) =>
    path.endsWith(`/${props.name}.svg`),
  );

  return entry ? entry[1].default : null;
});
</script>

<template>
  <component :is="icon" :v-if="icon" />
</template>
