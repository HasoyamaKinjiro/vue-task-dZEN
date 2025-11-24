import { defineStore } from "pinia";

interface State {
  chosenOrderId: number | null;
}

export const useOrdersStore = defineStore("orders", {
  state: (): State => ({
    chosenOrderId: null,
  }),
});
