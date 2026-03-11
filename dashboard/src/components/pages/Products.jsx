import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import axios from "axios";
const Products = () => {
  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [price, setPrice] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [ram, setRam] = useState("");
  const [storage, setStorage] = useState("");
  // const [image, setImage] = useState("");
  const handleProductBtn = () => {
    console.log(productName);
    const fromData = {
      name: productName,
      description: productDescription,
      price: price,
      size: size,
      color: color,
      ram: ram,
      storage: storage,
      // image: ("image", image),
    };
    axios
      .post("http://localhost:3000/api/v1/product/createproduct", fromData)
      .then((res) => console.log(res));
    toast.success("Successfully toasted!");
  };
  //Get Category List
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/category/allcaegorylist")
      .then((res) => setCategories(res.data.data));
  }, []);
  //Get Category List
  return (
    <>
      <div>Products</div>
      <div className="max-w-1/3 mt-4">
        <FieldGroup>
          <Field>
            <FieldLabel>Product Name</FieldLabel>
            <Input
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Product Name"
            />
          </Field>
          <Field>
            <FieldLabel>Product Description</FieldLabel>
            <Textarea
              value={productDescription}
              onChange={(e) => setProductDescription(e.target.value)}
              placeholder="Type your Description here."
            />
          </Field>
          <Field>
            <FieldLabel>Price</FieldLabel>
            <Input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price "
            />
          </Field>
          <Field>
            <FieldLabel>Size</FieldLabel>
            <Input
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="Size "
            />
          </Field>
          <Field>
            <FieldLabel>Color</FieldLabel>
            <Input
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="Color "
            />
          </Field>
          <Field>
            <FieldLabel>Ram</FieldLabel>
            <Input
              value={ram}
              onChange={(e) => setRam(e.target.value)}
              placeholder="Ram "
            />
          </Field>
          <Field>
            <FieldLabel>Storage</FieldLabel>
            <Input
              value={storage}
              onChange={(e) => setStorage(e.target.value)}
              placeholder="Storage "
            />
          </Field>
          <Field>
            <FieldLabel>Category</FieldLabel>
            <select className="border border-gray-500 p-3 rounded-xl">
              {categories.map((item) => (
                <option>{item.name}</option>
              ))}
            </select>
          </Field>
          {/* <Field>
            <FieldLabel>Product Image</FieldLabel>
            <Input
              type={"file"}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Product Image"
            />
          </Field> */}
          <Field orientation="horizontal">
            <Button onClick={handleProductBtn}>Add Product</Button>
          </Field>
        </FieldGroup>
      </div>
    </>
  );
};

export default Products;
