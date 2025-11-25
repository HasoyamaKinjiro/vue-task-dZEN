<script setup lang="ts">
const { locale, locales, setLocale } = useI18n();
const { formattedDate } = useFormattedDate();
const { $socket } = useNuxtApp();

let timer: number;
const currentDate = ref(new Date());
const currentLocale = ref(locale.value);
const activeCount = ref(0);

const day = computed(() => formattedDate(currentDate.value, "EEEE"));
const date = computed(() => formattedDate(currentDate.value, "dd MMM, yyyy"));
const time = computed(() => formattedDate(currentDate.value, "HH:mm"));

onMounted(() => {
  if (!$socket.connected) {
    $socket.connect();
  }

  $socket.on("sessions-count", (count: number) => {
    activeCount.value = count;
  });

  timer = window.setInterval(() => {
    currentDate.value = new Date();
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timer);
});

const changeLang = (e: Event) => {
  const value = (e.target as HTMLSelectElement).value as "en" | "uk";
  setLocale(value);
};
</script>

<template>
  <header class="w-100 shadow-lg header bg-white">
    <div
      class="h-100 container d-flex align-items-center justify-content-between"
    >
      <div class="d-flex align-items-center">
        <NuxtImg src="/logo.png" alt="Logo" width="40" height="40" />
        <h1 class="text-uppercase company-name">
          {{ $t("inventory") }}
        </h1>
      </div>
      <div
        class="d-flex align-items-center justify-content-between gap-4"
        style="min-width: 480px"
      >
        <select
          class="form-select text-uppercase w-fit"
          v-model="currentLocale"
          @change="changeLang"
        >
          <option
            v-for="locale in locales"
            :key="locale.code"
            :value="locale.code"
          >
            {{ locale.code }}
          </option>
        </select>

        <div class="text-capitalize">
          <div>{{ day }}</div>
          <div class="d-flex align-items-center gap-2">
            {{ date }} <UiIcon name="clock" class="time-icon" />
            {{ time }}
          </div>
        </div>

        <div>
          {{ $t("activeSessions") }}:
          <span class="active-count">{{ activeCount }}</span>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  height: 74px;
}

.company-name {
  color: var(--main-green);
  font-size: 16px;
  margin: 0;
}

.time-icon {
  color: var(--main-green);
}

.active-count {
  color: var(--main-green);
}
</style>
