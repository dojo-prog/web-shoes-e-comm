import supabase from "../configs/supabase";
import AppError from "../utils/AppError";

const testStorage = async (): Promise<string> => {
  const { error } = await supabase.storage.listBuckets();

  if (error) {
    throw new AppError(
      `Supabase storage connection failed: ${error.message}`,
      500,
    );
  }

  return `Supabase storage connected`;
};

export default testStorage;
