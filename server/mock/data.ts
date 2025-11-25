import type { Order } from "#shared/types/order";
import type { Product } from "#shared/types/product";

export const productsData: Product[] = [
  {
    id: 1,
    serialNumber: 1234,
    isNew: 1,
    photo: "pathToFile.jpg",
    title: "Product 1",
    type: "Monitors",
    specification: "Specification 1",
    guarantee: {
      start: "2017-06-29 12:09:33",
      end: "2017-06-29 12:09:33",
    },
    price: [
      { value: 100, symbol: "USD", isDefault: 0 },
      { value: 2600.27, symbol: "UAH", isDefault: 1 },
    ],
    order: 1,
    orderName: "Order 1",
    date: "2017-06-29 12:09:33",
  },
  {
    id: 2,
    serialNumber: 1234,
    isNew: 1,
    photo: "pathToFile.jpg",
    title: "Product 2",
    type: "Monitors",
    specification: "Specification 1",
    guarantee: {
      start: "2017-06-29 12:09:33",
      end: "2017-06-29 12:09:33",
    },
    price: [
      { value: 100, symbol: "USD", isDefault: 0 },
      { value: 2600.14, symbol: "UAH", isDefault: 1 },
    ],
    order: 2,
    orderName: "Order 2",
    date: "2017-06-29 12:09:33",
  },
  {
    id: 3,
    serialNumber: 1234,
    isNew: 1,
    photo: "pathToFile.jpg",
    title: "Product 3",
    type: "TV",
    specification: "Specification 1",
    guarantee: {
      start: "2017-06-29 12:09:33",
      end: "2017-06-29 12:09:33",
    },
    price: [
      { value: 100, symbol: "USD", isDefault: 0 },
      { value: 2600.14, symbol: "UAH", isDefault: 1 },
    ],
    order: 2,
    orderName: "Order 2",
    date: "2017-06-29 12:09:33",
  },
];

export const ordersData: Order[] = [
  {
    id: 1,
    title: "Order 1",
    date: "2017-06-29 12:09:33",
    description: "desc",
    products: productsData.filter((p) => p.order === 1),
  },
  {
    id: 2,
    title: "Order 2",
    date: "2017-06-30 12:09:33",
    description: "desc",
    products: productsData.filter((p) => p.order === 2),
  },
  {
    id: 3,
    title: "Order 3",
    date: "2017-06-30 12:09:33",
    description: "desc",
    products: productsData.filter((p) => p.order === 3),
  },
];
