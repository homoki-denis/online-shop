import React from "react";
import Input from "./UI/Input";
import { formFields } from "../constants/formFields";
import { Button } from "./UI/Button";
import Heading from "./UI/Heading";
import { productApi } from "@/utils/productApi";
import useProductForm from "@/hooks/useProductForm";

type NewProductProps = {
  onAdded: () => void;
};

export default function NewProduct({ onAdded }: NewProductProps) {
  const { product, handleChange, resetForm } = useProductForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await productApi.create(product);
      onAdded();
      resetForm();
    } catch (error) {
      console.error("Failed to create product:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow"
    >
      <Heading level={4}>Add a new product</Heading>
      {formFields.map((field) => (
        <Input
          key={field.name}
          name={field.name}
          placeholder={field.placeholder}
          type={field.type}
          value={product[field.name] as string | number}
          required={field.required}
          onChange={handleChange}
        />
      ))}

      <Button type="submit" variant="default" size="lg">
        Add product
      </Button>
    </form>
  );
}
