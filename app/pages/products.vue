<script lang="ts" setup>
import { productsTypes } from "~/configs/constants";
import type { Product } from "#shared/types";

const { load } = useToken();

const token = await load();
const { data: products } = useApi<Product[]>("/api/products", token);

const productType = ref("all");

const filteredProducts = computed(() => {
  return productType.value === "all"
    ? products.value
    : products.value?.filter((product) => product.type === productType.value);
});
</script>

<template>
  <div>
    <div class="page-title">{{ $t("products") }} / {{ products?.length }}</div>
    <div class="d-flex align-items-center gap-2 mb-4">
      <div>{{ $t("type") }}:</div>
      <select
        class="form-select w-fit product-types-select"
        v-model="productType"
      >
        <option value="all">{{ $t("all") }}</option>
        <option
          v-for="(locale, index) in productsTypes"
          :key="index"
          :value="locale"
        >
          {{ locale }}
        </option>
      </select>
    </div>
    <ul class="d-flex flex-column gap-3 overflow-auto">
      <li
        v-for="product in filteredProducts"
        :key="product.id"
        class="products-li"
      >
        <ProductItem v-bind="product" />
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.page-title {
  margin: 60px 0;
  font-size: 28px;
  word-spacing: 6px;
}

.product-types-select {
  min-width: 200px;
}

.products-li {
  min-width: 700px;
  border: 1px solid darkgray;
  border-radius: 5px;
  background: white;
}
</style>
