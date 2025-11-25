import { render } from "@testing-library/vue";
import NavigationMenu from "@/components/common/NavigationMenu.vue";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { mockNuxtImport } from "@nuxt/test-utils/runtime";

vi.mock("~/configs/routes", () => ({
  routes: [
    { name: "home", path: "/" },
    { name: "products", path: "/products" },
  ],
}));

const tMock = vi.fn((key: string) => key);

mockNuxtImport("useLocalePath", () => {
  return () => (path: string) => `/en${path}`;
});

mockNuxtImport("useRoute", () => {
  return () => ({ path: "/products" });
});

describe("NavigationMenu", () => {
  beforeEach(() => {
    tMock.mockClear();
  });

  it("renders navigation items", async () => {
    const { getByText } = render(NavigationMenu, {
      global: {
        mocks: {
          $t: tMock,
        },
        stubs: {
          NuxtLink: {
            template: `<a><slot /></a>`,
          },
        },
      },
    });

    expect(getByText("home")).toBeTruthy();
    expect(getByText("products")).toBeTruthy();
  });

  it("adds active class to current route", async () => {
    const { container } = render(NavigationMenu, {
      global: {
        mocks: {
          $t: tMock,
        },
        stubs: {
          NuxtLink: {
            template: `<a><slot /></a>`,
          },
        },
      },
    });

    const active = container.querySelector(".nav-item_active");
    expect(active).toBeTruthy();
  });
});
