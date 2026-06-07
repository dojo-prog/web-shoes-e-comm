import { useEffect } from "react";
import AdminCategoriesHeader from "./sections/AdminCategoriesHeader";
import CategoriesTable from "./components/CategoriesTable";
import useModalStore from "../../../features/ui/store/modal.store";
// import CategoryModal from "./components/CategoryModal";
import useCategoryStore from "../../../features/categories/store/category.store";

const AdminCategories = () => {
  const { fetchAllCategories } = useCategoryStore();
  const { categoryModalOpen } = useModalStore();

  useEffect(() => {
    fetchAllCategories();
  }, [fetchAllCategories]);

  return (
    <div className="h-full w-full">
      <AdminCategoriesHeader />

      <CategoriesTable />

      {/* {categoryModalOpen && <CategoryModal />} */}
    </div>
  );
};

export default AdminCategories;
