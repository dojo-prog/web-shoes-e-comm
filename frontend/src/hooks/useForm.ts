import { useState, type ChangeEvent } from "react";

const useForm = (initialValue: Record<string, string | number>) => {
  const [formData, setFormData] = useState(initialValue);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const clearForm = () => {
    setFormData(initialValue);
  };

  return { formData, setFormData, handleChange, clearForm };
};

export { useForm };
