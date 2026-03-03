import "./App.css";
import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./components/pages/Dashboard";
import Orders from "./components/pages/Orders";
import Products from "./components/pages/Products";
import Category from "./components/pages/Category";
import CategoryList from "./components/pages/CategoryList";
import UpdateCategory from "./components/pages/UpdateCategory";
function App() {
  return (
    <>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/category" element={<Category />} />
          <Route path="/categorylist" element={<CategoryList />} />
          <Route path="/updatecategory/:id" element={<UpdateCategory/>} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/products" element={<Products />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
