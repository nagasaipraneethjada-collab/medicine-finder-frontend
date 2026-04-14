import { createBrowserRouter } from "react-router";
import { Splash } from "./screens/Splash";
import { Login } from "./screens/Login";
import { Home } from "./screens/Home";
import { SearchResults } from "./screens/SearchResults";
import { MedicineDetails } from "./screens/MedicineDetails";
import { Cart } from "./screens/Cart";
import { OrderFlow } from "./screens/OrderFlow";
import { OrderSuccess } from "./screens/OrderSuccess";
import { OrderTracking } from "./screens/OrderTracking";
import { Profile } from "./screens/Profile";
import { Admin } from "./screens/Admin";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Splash,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/home",
    Component: Home,
  },
  {
    path: "/search",
    Component: SearchResults,
  },
  {
    path: "/medicine/:id",
    Component: MedicineDetails,
  },
  {
    path: "/cart",
    Component: Cart,
  },
  {
    path: "/order",
    Component: OrderFlow,
  },
  {
    path: "/order-success",
    Component: OrderSuccess,
  },
  {
    path: "/order-tracking/:orderId",
    Component: OrderTracking,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  {
    path: "/admin",
    Component: Admin,
  },
]);