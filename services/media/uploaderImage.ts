import { supabase } from "@/supabase/config";

export async function uploaderImage(uri: string) {

  const response = await fetch(uri);

  const blob = await response.blob();

  const fileName = `photo-${Date.now()}.jpg`;

  const { error } = await supabase.storage
    .from("photos")
    .upload(fileName, blob);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage
    .from("photos")
    .getPublicUrl(fileName);

  return data.publicUrl;
}