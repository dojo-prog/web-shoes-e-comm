import { PlusSquareIcon, XIcon } from "lucide-react";
import CustomInput from "../../../../shared/common/CustomInput";
import CustomTextArea from "../../../../shared/common/CustomTextArea";
import { useForm } from "../../../../hooks/useForm";
import CustomButton from "../../../../shared/common/CustomButton";
import ImageUploadZone from "../../../../shared/common/ImageUploadZone";
import { useEffect, useState, type ChangeEvent } from "react";
import useModalStore from "../../../../features/ui/store/modal.store";
import useProductStore from "../../../../features/products/store/product.store";
import { ProductInputSchema } from "@web-shoes-e-comm/shared";
import { toast } from "react-toastify";

const ProductModal = () => {
  const { createProduct, loading } = useProductStore();
  const { closeProductModal } = useModalStore();

  const { formData, setFormData, handleChange, handleFileChange } = useForm({
    name: "",
    description: "",
    thumbnail: undefined,
  });
  const { name, description } = formData;

  const [thumbnailPreview, setThumbnailPreview] = useState<string>("");

  const handleThumbnailSelection = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);

    setThumbnailPreview(URL.createObjectURL(file));

    handleFileChange(e);
  };

  const handleRemoveThumbnail = () => {
    if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
    setThumbnailPreview("");

    setFormData((prev) => ({ ...prev, thumbnail: undefined }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const result = ProductInputSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0][0];

      toast.error(firstError);
      console.error(fieldErrors);
      return;
    }

    createProduct(result.data);
  };

  useEffect(() => {
    return () => {
      if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
    };
  }, [thumbnailPreview]);

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center">
      <div className="max-h-[90%] w-md bg-white rounded-md shadow-xl flex flex-col">
        {/* Header */}
        <header className="h-20 shrink-0 px-7 border-b border-gray-200 shadow flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="h-11 w-11 bg-secondary/10 rounded-md flex items-center justify-center p-2">
              <PlusSquareIcon className="h-full text-secondary" />
            </div>
            <h2 className="text-headline-md">Add New Product</h2>
          </div>
          <button
            className="h-5 w-5 cursor-pointer"
            onClick={closeProductModal}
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
          <form className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-secondary text-sm font-bold uppercase">
                Product Information
              </h2>
              <CustomInput
                label="Product Name"
                placeholder="e.g. Apex Nitro V3"
                id="name"
                name="name"
                labelStyles="text-gray-400"
                value={name as string}
                onChange={handleChange}
              />
              <CustomTextArea
                label="Description"
                placeholder="Decribe the performance features and materials..."
                id="description"
                name="description"
                labelStyles="text-gray-400"
                value={description as string}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-3">
              <h2 className="text-secondary text-sm font-bold uppercase">
                Media Upload
              </h2>
              {thumbnailPreview ? (
                <div className="relative h-40 w-40 rounded-md overflow-hidden">
                  <img
                    src={thumbnailPreview}
                    alt="thumnail_preview"
                    className="h-full w-full object-contain bg-secondary/10"
                  />

                  <button
                    className="absolute top-2 right-2 h-5 w-5"
                    onClick={handleRemoveThumbnail}
                  >
                    <XIcon className="h-full w-full text-gray-400 hover:text-black cursor-pointer" />
                  </button>
                </div>
              ) : (
                <ImageUploadZone
                  id="thumbnail"
                  name="thumbnail"
                  fileChange={handleThumbnailSelection}
                />
              )}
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
            onClick={closeProductModal}
          />
          <CustomButton
            type="button"
            title="Create Product"
            titleStyles="text-white"
            loading={loading}
            onClick={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
