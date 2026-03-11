import React from "react";
import { useParams } from "react-router-dom";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
const UpdateCategory = () => {
  const { id } = useParams();
  
  return (
    <>
      <div>UpdateCategory </div>
      <div className="max-w-1/3 mt-4">
        <FieldGroup>
          <Field>
            <FieldLabel>Update Category Name</FieldLabel>
            <Input placeholder="Category Name" />
          </Field>
          <Field>
            <FieldLabel>Update Category Description</FieldLabel>
            <Textarea placeholder="Type your Description here." />
          </Field>
          <Field orientation="horizontal">
            <Button>Update Category</Button>
          </Field>
        </FieldGroup>
      </div>
    </>
  );
};

export default UpdateCategory;
