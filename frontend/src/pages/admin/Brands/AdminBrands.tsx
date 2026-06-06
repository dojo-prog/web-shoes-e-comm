import AdminBrandsHeader from "./sections/AdminBrandsHeader";
import BrandsTable from "./components/BrandsTable";
import useModalStore from "../../../features/ui/store/modal.store";
import BrandModal from "./components/BrandModal";
import useBrandStore from "../../../features/brands/store/brand.store";
import { useEffect } from "react";

const AdminBrands = () => {
  const { fetchAllBrands } = useBrandStore();
  const { brandModalOpen } = useModalStore();

  useEffect(() => {
    fetchAllBrands();
  }, []);

  return (
    <div className="h-full w-full">
      <AdminBrandsHeader />

      <BrandsTable />

      {brandModalOpen && <BrandModal />}
    </div>
  );
};

export default AdminBrands;
