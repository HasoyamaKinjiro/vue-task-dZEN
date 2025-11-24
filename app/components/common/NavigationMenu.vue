<script setup lang="ts">
import { routes } from "~/configs/routes";

const localePath = useLocalePath();
const route = useRoute();
</script>

<template>
  <div
    class="d-flex flex-column justify-content-center nav-container shadow-lg"
  >
    <nav>
      <ul>
        <li
          v-for="item in routes"
          :key="item.name"
          class="text-center text-uppercase nav-item"
        >
          <NuxtLink
            :to="localePath(item.path)"
            :class="
              localePath(route.path) === localePath(item.path)
                ? 'nav-item_active'
                : ''
            "
          >
            {{ $t(item.name) }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped lang="scss">
.nav-container {
  min-width: 200px;
  width: 200px;
}

.nav-item {
  margin-bottom: 30px;
  a {
    transition:
      border 0.25s ease,
      padding 0.25s ease;
  }
}

.nav-item_active {
  padding: 0 4px;
  border-bottom: 3px solid var(--main-green);
}
</style>
