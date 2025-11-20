<script setup lang="ts">
const { locale, locales, setLocale } = useI18n();
const { formattedDate } = useFormattedDate();

let timer: number;
const currentDate = ref(new Date());
const currentLocale = ref(locale.value);

const day = computed(() => formattedDate(currentDate.value, "EEEE"));
const date = computed(() => formattedDate(currentDate.value, "dd MMM, yyyy"));
const time = computed(() => formattedDate(currentDate.value, "HH:mm"));

onMounted(() => {
  timer = window.setInterval(() => {
    currentDate.value = new Date();
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timer);
});

function changeLang(e: Event) {
  const value = (e.target as HTMLSelectElement).value as "en" | "uk";
  setLocale(value);
}
</script>

<template>
  <header class="w-100 shadow-lg header">
    <div
      class="h-100 container d-flex align-items-center justify-content-between"
    >
      <div class="d-flex align-items-center">
        <img src="/logo.png" alt="Logo" class="company-logo" />
        <div class="text-uppercase company-name">
          {{ $t("inventory") }}
        </div>
      </div>
      <div
        class="d-flex align-items-center justify-content-between"
        style="min-width: 280px"
      >
        <div>
          <select
            class="form-select text-uppercase"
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
        </div>
        <div class="text-capitalize">
          <div>{{ day }}</div>
          <div class="d-flex align-items-center gap-2">
            {{ date }} <UiIcon name="clock" class="time-icon" />
            {{ time }}
          </div>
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
}

.company-logo {
  height: 40px;
  width: auto;
}

.time-icon {
  color: var(--main-green);
}
</style>
