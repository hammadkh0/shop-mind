import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("products", "routes/products._index.tsx"),
  route("cart", "routes/cart.tsx"),
  route("wishlist", "routes/wishlist.tsx"),
  route("orders", "routes/orders.tsx"),
  route("profile", "routes/profile.tsx"),
] satisfies RouteConfig;
