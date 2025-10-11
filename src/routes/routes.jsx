import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ErrorPage from "../pages/ErrorPage";
import Products from "../pages/ProductsPage";
import Header from "../components/header";
import Categories from "../pages/CategoryPage";
import Cart from "../pages/CartPage";
import Checkout from "../pages/CheckoutPage";
import OrderConfirmationPage from "../pages/OrderConfirmationPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Header />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "order-confirmation",
        element: <OrderConfirmationPage />,
      }
    ],
  },
]);

export default router;
