interface RouteI {
  path: string;
  name: string;
}

export const routes: RouteI[] = [
  {
    path: "/",
    name: "orders",
  },
  {
    path: "/products",
    name: "products",
  },
  {
    path: "/dashboard",
    name: "chart&map",
  },
];
