import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Hoodies } from "./pages/Hoodies";
import { ProductDetail } from "./pages/ProductDetail";
import { Cart } from "./pages/Cart";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "collections/hoodies", Component: Hoodies },
      { path: "products/:id", Component: ProductDetail },
      { path: "cart", Component: Cart },
    ],
  },
]);
