<script setup lang="ts">
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "vue-chartjs";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const props = defineProps<{
  orders?: Order[];
}>();

const { t } = useI18n();

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top" as const,
    },
  },
});

const processedChartData = computed(() => {
  if (!props.orders || props.orders.length === 0) {
    return { labels: [], counts: [] };
  }

  const counts: Record<string, number> = {};

  props.orders.forEach((order) => {
    const dateKey = order.date.split(" ")[0];
    counts[dateKey] = (counts[dateKey] || 0) + 1;
  });

  const labels = Object.keys(counts).sort();
  const data = labels.map((label) => counts[label]);

  return { labels, data };
});

const chartData = computed(() => ({
  labels: processedChartData.value.labels,
  datasets: [
    {
      label: t("chartLabelOrders"),
      backgroundColor: "#7bb142",
      borderColor: "#7bb142",
      data: processedChartData.value.data,
      tension: 0.3,
    },
  ],
}));
</script>

<template>
  <div class="col-lg-6">
    <div class="card h-100 shadow-sm border-0">
      <div class="card-header bg-white border-bottom-0 p-4">
        <h5 class="card-title mb-0">{{ t("cardTitleChart") }}</h5>
      </div>
      <div class="card-body px-4 pb-4">
        <div class="chart-container">
          <ClientOnly>
            <div v-if="processedChartData.data?.length" class="h-100">
              <Line :data="chartData" :options="chartOptions" />
            </div>
            <div
              v-else
              class="d-flex justify-content-center align-items-center h-100 text-muted"
            >
              {{ t("loadingOrderData") }}
            </div>
            <template #fallback>
              <div
                class="d-flex justify-content-center align-items-center h-100 text-muted"
              >
                {{ t("loadingGraphics") }}
              </div>
            </template>
          </ClientOnly>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.chart-container {
  position: relative;
  height: 300px;
  width: 100%;
}
</style>
