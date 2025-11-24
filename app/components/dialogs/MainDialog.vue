<script setup lang="ts">
defineProps<{
  title: string;
  isOpen: boolean;
  subButton?: string;
}>();

const emit = defineEmits(["close"]);

const close = () => {
  emit("close");
};
</script>

<template>
  <Teleport to="#teleports">
    <Transition name="dialog">
      <div v-if="isOpen" class="dialog-overlay" @click.self="close">
        <div class="dialog-content">
          <h3 class="dialog-title">{{ title }}</h3>
          <slot />
          <div class="dialog-buttons">
            <button class="btn close-button" @click="close">
              {{ $t("cancel") }}
            </button>
            <slot name="subButton" />
          </div>
          <button class="btn close-button-x shadow" @click="close">
            <UiIcon name="close" />
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped lang="scss">
.dialog-enter-active,
.dialog-leave-active {
  transition: all 0.3s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}

.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  backdrop-filter: blur(2px);
}

.dialog-content {
  position: relative;
  background: #fff;
  border-radius: 5px;
  width: 100%;
  max-width: 800px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.dialog-title {
  padding: 32px;
  margin: 0;
  border-bottom: 1px solid darkgray;
}

.dialog-buttons {
  padding: 32px;
  background: var(--main-green);
  border-radius: 0 0 5px 5px;
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 12px;
}

.close-button {
  color: white;
  text-transform: uppercase;
  transition: all 0.3s ease-in-out;
  border-radius: 25px;
  padding: 12px 24px;

  &:hover,
  &:focus {
    color: black;
    background: white;
    border-color: white;
  }
}

.close-button-x {
  width: 42px;
  height: 42px;
  position: absolute;
  right: -21px;
  top: -21px;
  padding: 12px;
  line-height: 12px;
  background: white;
  border-radius: 50%;
  &:hover,
  &:focus {
    background: white;
    border-color: white;
  }
}
</style>
