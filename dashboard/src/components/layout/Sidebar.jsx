import React from 'react'
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Settings,
  Layers,
  List,
} from "lucide-react";
const Sidebar = () => {
  return (
   <aside className="w-64 bg-white border-r">
      <div className="p-6 font-bold text-xl">
        Ecommerce
      </div>

      <nav className="space-y-2 px-4">
        <Link to="/" className="flex gap-2 p-2 hover:bg-muted rounded">
          <LayoutDashboard size={18} /> Dashboard
        </Link>

        <Link to="/category" className="flex gap-2 p-2 hover:bg-muted rounded">
          <Layers size={18} /> Category
        </Link>
        <Link to="/categorylist" className="flex gap-2 p-2 hover:bg-muted rounded">
          <List size={18} /> Category List
        </Link>
        <Link to="/orders" className="flex gap-2 p-2 hover:bg-muted rounded">
          <ShoppingCart size={18} /> Orders
        </Link>

        <Link to="/products" className="flex gap-2 p-2 hover:bg-muted rounded">
          <Package size={18} /> Add Products
        </Link>

        <Link to="/customers" className="flex gap-2 p-2 hover:bg-muted rounded">
          <Users size={18} /> Customers
        </Link>

        <Link to="/settings" className="flex gap-2 p-2 hover:bg-muted rounded">
          <Settings size={18} /> Settings
        </Link>
      </nav>
    </aside>
  )
}

export default Sidebar