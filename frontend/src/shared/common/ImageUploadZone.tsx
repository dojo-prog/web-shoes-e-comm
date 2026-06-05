import { UploadCloudIcon } from "lucide-react";
import type { ChangeEvent } from "react";

type Props = {
  id: string;
  name: string;
  fileChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

const ImageUploadZone = ({ id, name, fileChange }: Props) => {
  return (
    <label
      htmlFor={id}
      className="h-32 w-full bg-gray-50 border border-dashed border-gray-400 rounded-md flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
    >
      <input
        type="file"
        id={id}
        name={name}
        accept="image/*"
        className="hidden"
        onChange={fileChange}
      />

      {/* 2. Your Visual Presentation (Unchanged) */}
      <div className="h-10 w-10 bg-gray-200 rounded-full p-2.5 mb-2">
        <UploadCloudIcon className="h-full w-full text-gray-500" />
      </div>
      <p className="text-gray-500 text-sm">Click to upload product thumbnail</p>
    </label>
  );
};

export default ImageUploadZone;
