<script lang="ts" setup>
import { useOrdersStore } from "~/stores/orders";

interface ChosenOrderDialog {
  id: number;
  products: Product[];
}

const clearChosenOrderDialog = {
  id: 0,
  products: [],
};

const ordersStore = useOrdersStore();
const { load } = useToken();

const token = await load();
const { data: orders } = useApi<Order[]>("/api/orders", token);

const isDialogVisible = ref<boolean>(false);
const chosenOrderDialog = ref<ChosenOrderDialog>(clearChosenOrderDialog);

const chosenOrderDetails = computed(() => {
  const chosenOrder = orders.value?.find(
    (element) => element.id === ordersStore.chosenOrderId,
  );
  return {
    id: chosenOrder?.id || 0,
    title: chosenOrder?.title || "",
    products: chosenOrder?.products || [],
  };
});

const closeList = () => {
  ordersStore.chosenOrderId = null;
};

const openDialog = (value: ChosenOrderDialog) => {
  chosenOrderDialog.value = value;
  isDialogVisible.value = true;
};

const closeDialog = () => {
  chosenOrderDialog.value = clearChosenOrderDialog;
  isDialogVisible.value = false;
};

const deleteOrder = () => {
  orders.value = orders.value?.filter(
    (order) => order.id !== chosenOrderDialog.value.id,
  );
  isDialogVisible.value = false;
};
</script>

<template>
  <div>
    <div class="page-title">{{ $t("orders") }} / {{ orders?.length }}</div>
    <div class="d-flex gap-3">
      <ul
        class="d-flex flex-column gap-2 overflow-auto"
        :style="
          Boolean(ordersStore.chosenOrderId)
            ? { width: '30%' }
            : { width: '100%' }
        "
      >
        <li
          v-for="order in orders"
          :key="order.id"
          :style="!Boolean(ordersStore.chosenOrderId) && { minWidth: '584px' }"
        >
          <OrderItem
            v-bind="order"
            :order-details="Boolean(ordersStore.chosenOrderId)"
            :order-details-id="chosenOrderDetails.id"
            @open-dialog="openDialog"
          />
        </li>
      </ul>

      <div v-if="ordersStore.chosenOrderId" class="order-details-container">
        <div class="order-details-title">{{ chosenOrderDetails.title }}</div>
        <ul>
          <li
            v-for="product in chosenOrderDetails.products"
            :key="product.id"
            class="order-details-li"
          >
            <ProductItem v-bind="product" :shortVersion="true" />
          </li>
        </ul>
        <div
          v-if="!chosenOrderDetails.products.length"
          class="order-details-empty"
        >
          {{ $t("emptyOrder") }}
        </div>
        <button class="btn close-btn" @click="closeList">
          <UiIcon name="close" />
        </button>
      </div>
    </div>

    <DialogsMainDialog
      :is-open="isDialogVisible"
      :title="$t('areYouSureWantToDeleteOrder')"
      @close="closeDialog"
    >
      <ul>
        <li
          v-for="product in chosenOrderDialog.products"
          :key="product.id"
          class="order-dialog-li"
        >
          <ProductItem v-bind="product" :shortVersion="true" />
        </li>
      </ul>
      <template #subButton>
        <button class="btn sub-button" @click="deleteOrder">
          <UiIcon name="trash" /> {{ $t("delete") }}
        </button>
      </template>
    </DialogsMainDialog>
  </div>
</template>

<style scoped lang="scss">
.page-title {
  margin: 60px 0;
  font-size: 28px;
  word-spacing: 6px;
}

.order-details-container {
  height: 100%;
  padding-top: 32px;
  flex: 1;
  border: 1px solid darkgray;
  border-radius: 5px;
  background: white;
  position: relative;
}

.order-details-title {
  padding: 0 32px 26px;
  font-size: 24px;
  line-height: 24px;
}

.order-details-li {
  border-top: 1px solid darkgray;
}

.order-details-empty {
  height: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-top: 1px solid darkgray;
}

.close-btn {
  width: 42px;
  height: 42px;
  position: absolute;
  right: -21px;
  top: -21px;
  padding: 12px;
  line-height: 12px;
  background: white;
  border: 1px solid darkgray;
  border-radius: 50%;
  &:hover {
    background: white;
  }
}

.order-dialog-li {
  border-bottom: 1px solid darkgray;
}

.sub-button {
  padding: 12px 24px;
  text-transform: uppercase;
  color: red;
  background: white;
  border-radius: 25px;
  transition: all 0.2s ease-in-out;
  display: flex;
  align-items: center;
  gap: 8px;

  &:focus {
    border-color: white;
    background: transparent;
    color: white;
  }
}
</style>
