// хук для загрузки аватарки
import { useState } from "react";

export function useAvatarUpload(profile: any, setProfile: any) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadAvatar = async (file: File) => {
    try {
      setLoading(true);
      setError(null);

      const formData = new FormData();
      formData.append("avatar", file);

      const res = await fetch("http://localhost:5000/api/upload/avatar", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Ошибка загрузки");

      const data = await res.json();

      // сохраняем полный URL
      setProfile({ ...profile, avatar: data.url });

      // дополнительно — кладём в localStorage
      localStorage.setItem("profile", JSON.stringify({ ...profile, avatar: data.url }));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { uploadAvatar, loading, error };
}
