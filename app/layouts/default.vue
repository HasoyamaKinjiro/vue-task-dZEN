<template>
  <CommonAppHeader />
  <main class="d-flex main-container">
    <CommonNavigationMenu />

    <div class="flex-fill content">
      <slot />
    </div>
  </main>
</template>

<style scoped lang="scss">
.main-container {
  flex: auto;
}

.content {
  padding: 0 120px;
  overflow-x: hidden;
  background: rgba(112, 128, 144, 0.1);
}
</style>
