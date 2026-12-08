"use client";

import { galleryItems as defaultGalleryItems } from "@/data/gallery";
import { apiFetch } from "@/lib/api";
import type { GalleryItem } from "@/types/gallery";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface GalleryContextType {
  items: GalleryItem[];
  loading: boolean;
  addGalleryItem: (item: Omit<GalleryItem, "id">) => Promise<GalleryItem>;
  updateGalleryItem: (id: string, patch: Partial<GalleryItem>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  getGalleryItem: (id: string) => GalleryItem | undefined;
  refreshGallery: () => Promise<void>;
}

const GalleryContext = createContext<GalleryContextType | null>(null);

export function GalleryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<GalleryItem[]>(defaultGalleryItems);
  const [loading, setLoading] = useState(true);

  const refreshGallery = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch<{ items: GalleryItem[] }>("/gallery");
      if (Array.isArray(data.items) && data.items.length > 0) {
        setItems(data.items);
      } else {
        setItems(defaultGalleryItems);
      }
    } catch {
      setItems(defaultGalleryItems);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshGallery();
  }, [refreshGallery]);

  const addGalleryItem = useCallback(
    async (item: Omit<GalleryItem, "id">): Promise<GalleryItem> => {
      const data = await apiFetch<{ item: GalleryItem }>("/gallery", {
        method: "POST",
        body: JSON.stringify(item),
      });

      setItems((prev) => {
        const hasOnlyDefaults = prev.every((p) =>
          defaultGalleryItems.some((d) => d.id === p.id),
        );
        return hasOnlyDefaults ? [data.item] : [data.item, ...prev];
      });

      return data.item;
    },
    [],
  );

  const updateGalleryItem = useCallback(
    async (id: string, patch: Partial<GalleryItem>) => {
      const data = await apiFetch<{ item: GalleryItem }>(`/gallery/${id}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });

      setItems((prev) =>
        prev.map((item) => (item.id === id ? data.item : item)),
      );
    },
    [],
  );

  const deleteGalleryItem = useCallback(async (id: string) => {
    await apiFetch(`/gallery/${id}`, {
      method: "DELETE",
    });

    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const getGalleryItem = useCallback(
    (id: string) => {
      return items.find((item) => item.id === id);
    },
    [items],
  );

  return (
    <GalleryContext.Provider
      value={{
        items,
        loading,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        getGalleryItem,
        refreshGallery,
      }}
    >
      {children}
    </GalleryContext.Provider>
  );
}

export function useGallery() {
  const context = useContext(GalleryContext);
  if (!context) {
    throw new Error("useGallery must be used within a GalleryProvider");
  }
  return context;
}
