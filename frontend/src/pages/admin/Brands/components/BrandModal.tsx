import { PlusSquareIcon, XIcon } from "lucide-react";
import CustomInput from "../../../../shared/common/CustomInput";
import { useForm } from "../../../../hooks/useForm";
import CustomButton from "../../../../shared/common/CustomButton";
import ImageUploadZone from "../../../../shared/common/ImageUploadZone";
import { useEffect, useState, type ChangeEvent } from "react";
import useModalStore from "../../../../features/ui/store/modal.store";
import useBrandStore from "../../../../features/brands/store/brand.store";
import { toast } from "react-toastify";
import { ExtendedBrandInputSchema } from "../../../../schemas/brand";

const BrandModal = () => {
  const { addBrand, updateBrand, loading } = useBrandStore();
  const { brandModalType, selectedBrand, closeBrandModal } = useModalStore();

  const { formData, setFormData, handleChange, handleFileChange } = useForm({
    name: "",
    logo: undefined,
  });
  const { name } = formData;

  const [logoPreview, setLogoPreview] = useState<string>("");

  const typeMap = {
    create: {
      title: "Add New Brand",
      btnTitle: "Create Brand",
      action: addBrand,
    },
    update: {
      title: "Update Brand",
      btnTitle: "Update Brand",
      action: updateBrand,
    },
  };

  const handleLogoSelection = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (logoPreview) URL.revokeObjectURL(logoPreview);

    setLogoPreview(URL.createObjectURL(file));

    handleFileChange(e);
  };

  const handleRemoveLogo = () => {
    if (logoPreview) URL.revokeObjectURL(logoPreview);
    setLogoPreview("");

    setFormData((prev) => ({ ...prev, logo: undefined }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const result = ExtendedBrandInputSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0][0];

      toast.error(firstError);
      console.error(fieldErrors);
      return;
    }

    if (brandModalType === "create") {
      addBrand(result.data);
    } else if (selectedBrand && brandModalType === "update") {
      updateBrand(selectedBrand?.id, { ...selectedBrand, ...result.data });
    }
  };

  useEffect(() => {
    if (brandModalType === "update" && selectedBrand) {
      setFormData({
        name: selectedBrand.name,
      });

      setLogoPreview(selectedBrand.logo_url ?? "");
    }
  }, []);

  useEffect(() => {
    return () => {
      if (logoPreview) URL.revokeObjectURL(logoPreview);
    };
  }, [logoPreview]);

  useEffect(() => {
    console.log("formData updated:", formData);
  }, [formData]);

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
              {typeMap[brandModalType].title}
            </h2>
          </div>
          <button
            type="button"
            className="h-5 w-5 cursor-pointer"
            onClick={closeBrandModal}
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
            {/* Brand Metadata */}
            <div className="space-y-3">
              <h2 className="text-secondary text-sm font-bold uppercase">
                Brand Information
              </h2>
              <CustomInput
                label="Brand Name"
                placeholder="e.g. Velocity Athletics"
                id="name"
                name="name"
                labelStyles="text-gray-400"
                value={name as string}
                onChange={handleChange}
              />
            </div>

            {/* Brand Logo File Placement */}
            <div className="space-y-3">
              <h2 className="text-secondary text-sm font-bold uppercase">
                Brand Logo
              </h2>
              {logoPreview ? (
                <div className="relative h-40 w-40 rounded-md overflow-hidden border border-gray-100 shadow-sm">
                  <img
                    src={logoPreview}
                    alt="brand_logo_preview"
                    className="h-full w-full object-contain p-2 bg-secondary/5"
                  />

                  <button
                    type="button"
                    className="absolute top-2 right-2 h-5 w-5 rounded-full bg-white/80 backdrop-blur-sm shadow flex items-center justify-center"
                    onClick={handleRemoveLogo}
                  >
                    <XIcon className="h-3 w-3 text-gray-600 hover:text-red-600 cursor-pointer" />
                  </button>
                </div>
              ) : (
                <ImageUploadZone
                  id="logo"
                  name="logo"
                  fileChange={handleLogoSelection}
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
            onClick={closeBrandModal}
          />
          <CustomButton
            type="button"
            title={typeMap[brandModalType].btnTitle}
            titleStyles="text-white"
            loading={loading}
            onClick={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};

export default BrandModal;
