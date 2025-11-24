<script lang="ts" setup>
import type { Order } from "#shared/types";
import { useOrdersStore } from "~/stores/orders";

const props = defineProps<
  Order & {
    orderDetails: boolean;
    orderDetailsId: number;
  }
>();
const emit = defineEmits(["openDialog"]);

const { formattedDate } = useFormattedDate();
const ordersStore = useOrdersStore();

const date = formattedDate(props.date, "dd / MM");
const fullDate = formattedDate(props.date, "dd / MMM / yyyy");

const priceUSD = props.products.reduce(
  (acc, product) => acc + (product.price[0]?.value || 0),
  0,
);

const priceUAH = props.products.reduce(
  (acc, product) => acc + (product.price[1]?.value || 0),
  0,
);

const openProductsList = () => {
  ordersStore.chosenOrderId = props.id;
};

const openDialog = () => {
  emit("openDialog", {
    id: props.id,
    products: props.products,
  });
};
</script>

<template>
  <div class="item-container">
    <div v-if="!orderDetails" class="item-title text-truncate flex-1">
      {{ title }}
    </div>

    <div
      class="item-details flex-grow-1 d-flex justify-content-between align-items-center gap-4"
    >
      <div class="item-products_count">
        <div class="count-main">
          {{ products.length }}
        </div>
        <div class="count-label">
          {{ $t("amountProducts", products.length) }}
        </div>
      </div>

      <div class="text-capitalize text-center">
        <div class="date-label">
          {{ date }}
        </div>
        <div>
          {{ fullDate }}
        </div>
      </div>

      <div v-if="!orderDetails" class="item-price">
        <div class="price-label">{{ priceUSD }} $</div>
        <div class="price-full">{{ priceUAH }} UAH</div>
      </div>

      <div class="item-actions d-flex gap-2 align-center">
        <button class="btn icon-btn" @click="openProductsList">
          <UiIcon name="list" />
        </button>

        <button
          v-if="!orderDetails"
          class="btn icon-btn-min"
          @click="openDialog"
        >
          <UiIcon name="trash" />
        </button>
      </div>

      <div v-if="ordersStore.chosenOrderId === id" class="item-chevron">
        <UiIcon name="chevron-right" class="text-white" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.item-container {
  height: 70px;
  width: 100%;
  padding: 16px 32px;
  background-color: white;
  border: 1px solid darkgray;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  white-space: nowrap;
  position: relative;
}

.flex-1 {
  flex: 1;
}

.item-title {
  font-size: 24px;
  text-decoration: underline;
  color: slategray;
}

.item-details {
  flex: 1;
  line-height: 100%;
}

.item-price {
  min-width: 100px;
}

.count-main {
  font-size: 20px;
  padding-bottom: 2px;
}

.count-label {
  font-size: 12px;
  color: slategray;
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

.icon-btn {
  width: 28px;
  height: 28px;
  padding: 2px;
  border: 1px solid slategray;
  line-height: 14px;
  border-radius: 50%;
}

.icon-btn-min {
  padding: 2px;
  line-height: 14px;
  &:focus {
    border-color: white;
  }
}

.item-chevron {
  width: 60px;
  height: 70px;
  position: absolute;
  right: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: darkgray;
  border-right: 1px solid darkgray;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
}
</style>
