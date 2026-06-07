import { PlusSquareIcon, XIcon } from "lucide-react";
import CustomInput from "../../../../shared/common/CustomInput";
import { useForm } from "../../../../hooks/useForm";
import CustomButton from "../../../../shared/common/CustomButton";
import { useEffect } from "react";
import useModalStore from "../../../../features/ui/store/modal.store";
import useCategoryStore from "../../../../features/categories/store/category.store";
import { toast } from "react-toastify";
import { CategoryInputSchema } from "@web-shoes-e-comm/shared";

const CategoryModal = () => {
  const { addCategory, updateCategory, loading } = useCategoryStore();
  const { categoryModalType, selectedCategory, closeCategoryModal } =
    useModalStore();

  const { formData, setFormData, handleChange } = useForm({
    name: "",
  });
  const { name } = formData;

  const typeMap = {
    create: {
      title: "Add New Category",
      btnTitle: "Create Category",
    },
    update: {
      title: "Update Category",
      btnTitle: "Update Category",
    },
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const result = CategoryInputSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0][0];

      toast.error(firstError);
      console.error(fieldErrors);
      return;
    }

    if (categoryModalType === "create") {
      addCategory(result.data);
    } else if (selectedCategory && categoryModalType === "update") {
      updateCategory(selectedCategory.id, {
        ...selectedCategory,
        ...result.data,
      });
    }
  };

  useEffect(() => {
    if (categoryModalType === "update" && selectedCategory) {
      setFormData({
        name: selectedCategory.name,
      });
    }
  }, [categoryModalType, selectedCategory, setFormData]);

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center z-50">
      <div className="max-h-[90%] w-md bg-white rounded-md shadow-xl flex flex-col">
        {/* Header */}
        <header className="h-20 shrink-0 px-7 border-b border-gray-200 shadow flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-11 w-11 bg-secondary/10 rounded-md flex items-center justify-center p-2">
              <PlusSquareIcon className="h-full text-secondary" />
            </div>
            <h2 className="text-headline-md">
              {typeMap[categoryModalType].title}
            </h2>
          </div>
          <button
            type="button"
            className="h-5 w-5 cursor-pointer"
            onClick={closeCategoryModal}
          >
            <XIcon className="h-full w-full text-gray-500 hover:text-black" />
          </button>
        </header>

        {/* Body */}
        <main
          className="flex-1 p-7 overflow-y-auto"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "#cbd5e1 transparent",
          }}
        >
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Category Metadata */}
            <div className="space-y-3">
              <h2 className="text-secondary text-sm font-bold uppercase">
                Category Information
              </h2>
              <CustomInput
                label="Category Name"
                placeholder="e.g. Running Shoes"
                id="name"
                name="name"
                labelStyles="text-gray-400"
                value={name as string}
                onChange={handleChange}
              />
            </div>
          </form>
        </main>

        {/* Footer */}
        <div className="h-20 shrink-0 px-7 border-t border-gray-200 flex items-center justify-end space-x-4">
          <CustomButton
            type="button"
            title="Cancel"
            buttonStyles="bg-transparent hover:bg-gray-100"
            titleStyles="text-gray-500"
            onClick={closeCategoryModal}
          />
          <CustomButton
            type="button"
            title={typeMap[categoryModalType].btnTitle}
            titleStyles="text-white"
            loading={loading}
            onClick={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
