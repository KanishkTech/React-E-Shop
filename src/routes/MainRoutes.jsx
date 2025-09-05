import { Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";

// const Home = lazy(() => import("../Pages/Home"));
const Cart = lazy(() => import("../Pages/Cart"));
const Products = lazy(() => import("../Pages/Products"));
const Login = lazy(() => import("../Pages/Login"));
const Register = lazy(() => import("../Pages/Register"));
const CreateProduct = lazy(() => import("../Pages/admin/CreateProduct"));
const UpdateProductForm = lazy(() => import("../Pages/admin/UpdateProductForm"));
const DeleteProduct = lazy(() => import("../Pages/admin/DeleteProduct"));
const ProductDetails = lazy(() => import("../Pages/ProductDetails"));
const ProfileUser = lazy(() => import("../Pages/Users/ProfileUser"));
const PageNotFound = lazy(() => import("../PageNotFound"));

import AuthWrapper from "./AuthWrapper";
import UnauthWrapper from "./UnauthWrapper";


const MainRoutes = () => {
  return (
    <Suspense fallback={<h2 className="text-center">Loading...</h2>}>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<AuthWrapper><Cart /></AuthWrapper>} />
        <Route path="/products" element={<Products />} />
        <Route path="/login" element={<UnauthWrapper><Login /></UnauthWrapper>} />
        <Route path="/register" element={<UnauthWrapper><Register /></UnauthWrapper>} />

        <Route path="/user/profile" element={<AuthWrapper><ProfileUser /></AuthWrapper>} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/admin/create-product" element={<AuthWrapper><CreateProduct /></AuthWrapper>} />
        <Route path="/admin/update-product/:id" element={<AuthWrapper><UpdateProductForm /></AuthWrapper>} />
        <Route path="/admin/delete-product/:id" element={<AuthWrapper><DeleteProduct /></AuthWrapper>} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
};

export default MainRoutes;
