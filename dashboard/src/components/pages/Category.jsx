import React, { useState } from "react";
import toast from "react-hot-toast";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import axios from "axios";
const Category = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");
  const handleCreateCategory = () => {
    const fromData = {
      name: categoryName,
      description: categoryDescription,
    };
    axios.post(
      "http://localhost:3000/api/v1/category/createcategory",
      fromData,
    );
    toast.success("Successfully toasted!");
    setCategoryName("")
    setCategoryDescription("")
  };
  return (
    <>
      <h3 className="font-bold">Add Category</h3>
      <div className="max-w-1/3 mt-4">
        <FieldGroup>
          <Field>
            <FieldLabel>Category Name</FieldLabel>
            <Input
              value={categoryName}
              placeholder="Category Name"
              onChange={(e) => setCategoryName(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel>Category Description</FieldLabel>
            <Textarea
              value={categoryDescription}
              placeholder="Type your Description here."
              onChange={(e) => setCategoryDescription(e.target.value)}
            />
          </Field>
          <Field orientation="horizontal">
            <Button onClick={handleCreateCategory}>Add Category</Button>
          </Field>
        </FieldGroup>
      </div>
    </>
  );
};

export default Category;
