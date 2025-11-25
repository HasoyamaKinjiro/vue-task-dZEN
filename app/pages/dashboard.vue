<script setup lang="ts">
const { load } = useToken();

const token = await load();
const { data: orders } = useApi<Order[]>("/api/orders", token);
</script>

<template>
  <div class="dashboard-page">
    <div class="container">
      <div class="page-title">{{ $t("chart&map") }}</div>

      <div class="row g-4">
        <ChartItem :orders="orders" />

        <MapItem />
      </div>
    </div>
  </div>
</template>
