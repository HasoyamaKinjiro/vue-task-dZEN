<script setup lang="ts">
import type { Product } from "#shared/types";

const props = withDefaults(
  defineProps<
    Product & {
      shortVersion?: boolean;
    }
  >(),
  {
    shortVersion: false,
  },
);

const { formattedDate } = useFormattedDate();

const date = formattedDate(props.date, "dd / MM");
const fullDate = formattedDate(props.date, "dd / MMM / yyyy");
const fromDate = formattedDate(props.guarantee.start, "dd / MM / yyyy");
const toDate = formattedDate(props.guarantee.end, "dd / MM / yyyy");
</script>

<template>
  <div class="item-container">
    <div class="d-flex align-items-center gap-2">
      <div
        class="item-new"
        :style="
          Boolean(isNew)
            ? { backgroundColor: 'var(--main-green-dark)' }
            : { backgroundColor: 'darkgray' }
        "
      />

      <div class="item-title text-truncate">
        {{ title }}
      </div>
    </div>

    <div class="product-type">{{ type }}</div>

    <div v-if="!shortVersion" class="text-capitalize">
      <div class="guarantee-full pb-1">
        <span class="guarantee-label">{{ $t("from") }}</span> {{ fromDate }}
      </div>
      <div class="guarantee-full">
        <span class="guarantee-label">{{ $t("to") }}</span> {{ toDate }}
      </div>
    </div>

    <div class="item-price">
      <div class="price-label">{{ price[0]?.value }} $</div>
      <div class="price-full">{{ price[1]?.value }} UAH</div>
    </div>

    <div v-if="shortVersion" class="text-capitalize text-center">
      <div class="date-label">
        {{ date }}
      </div>
      <div>
        {{ fullDate }}
      </div>
    </div>

    <div v-if="!shortVersion" class="order-title text-truncate">
      {{ orderName }}
    </div>
  </div>
</template>

<style scoped lang="scss">
.item-container {
  height: 70px;
  width: 100%;
  padding: 16px 32px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  white-space: nowrap;
  line-height: 100%;
}

.item-new {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.item-title {
  text-decoration: underline;
}

.product-type {
  min-width: 100px;
}

.guarantee-label {
  font-size: 12px;
  color: slategray;
  padding-right: 2px;
}

.guarantee-full {
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.date-label {
  font-size: 12px;
  color: slategray;
  padding-bottom: 2px;
}

.price-label {
  font-size: 12px;
  color: slategray;
  padding-bottom: 2px;
}

.order-title {
  font-size: 24px;
  text-decoration: underline;
  color: slategray;
  line-height: normal;
}
</style>
