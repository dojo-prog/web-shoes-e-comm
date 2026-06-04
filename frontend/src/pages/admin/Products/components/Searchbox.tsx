import { SearchIcon } from "lucide-react";

const Searchbox = () => {
  return (
    <div className="w-full bg-gray-100 h-full flex-1 rounded-md flex">
      <div className="h-full aspect-square flex ites-center justify-center p-2.5">
        <SearchIcon className="text-gray-400 h-full" />
      </div>
      <input
        type="text"
        className="flex-1 text-sm focus:outline-none"
        placeholder="Search by name"
      />
    </div>
  );
};

export default Searchbox;
