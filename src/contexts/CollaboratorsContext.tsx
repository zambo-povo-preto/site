"use client";

import { collaborators as defaultCollaborators } from "@/data/collaborators";
import { apiFetch } from "@/lib/api";
import type { Collaborator, SocialPlatform } from "@/types/collaborator";
import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface ApiCollaborator {
  id: string;
  name: string;
  role: string;
  description: string | null;
  photoUrl: string | null;
  socialLink: string | null;
  socialLabel: string | null;
  active: boolean;
}

function inferPlatform(url: string): SocialPlatform {
  const lower = url.toLowerCase();
  if (lower.includes("instagram.com")) return "instagram";
  if (lower.includes("linkedin.com")) return "linkedin";
  if (lower.includes("github.com")) return "github";
  if (lower.includes("twitter.com") || lower.includes("x.com")) return "twitter";
  if (lower.includes("youtube.com")) return "youtube";
  if (lower.includes("behance.net")) return "behance";
  return "website";
}

function mapApiToCollaborator(api: ApiCollaborator): Collaborator {
  const url = api.socialLink || "";
  return {
    id: api.id,
    name: api.name,
    role: api.role,
    photo: api.photoUrl || "",
    bio: api.description || undefined,
    accentColor: "#f8ba01",
    social: {
      platform: inferPlatform(url),
      url,
      handle: api.socialLabel || undefined,
    },
  };
}

function mapCollaboratorToApi(collab: Partial<Omit<Collaborator, "id">>) {
  return {
    ...(collab.name !== undefined && { name: collab.name }),
    ...(collab.role !== undefined && { role: collab.role }),
    ...(collab.bio !== undefined && { description: collab.bio ?? null }),
    ...(collab.photo !== undefined && { photoUrl: collab.photo ?? null }),
    ...(collab.social?.url !== undefined && { socialLink: collab.social.url }),
    ...(collab.social?.handle !== undefined && {
      socialLabel: collab.social.handle ?? null,
    }),
  };
}

interface CollaboratorsContextType {
  collaborators: Collaborator[];
  loading: boolean;
  addCollaborator: (
    collaborator: Omit<Collaborator, "id">,
  ) => Promise<Collaborator>;
  updateCollaborator: (
    id: string,
    collaborator: Partial<Collaborator>,
  ) => Promise<void>;
  deleteCollaborator: (id: string) => Promise<void>;
  getCollaborator: (id: string) => Collaborator | undefined;
  refreshCollaborators: () => Promise<void>;
}

const CollaboratorsContext = createContext<CollaboratorsContextType | null>(
  null,
);

export function CollaboratorsProvider({ children }: { children: ReactNode }) {
  const [collaborators, setCollaborators] =
    useState<Collaborator[]>(defaultCollaborators);
  const [loading, setLoading] = useState(true);

  const refreshCollaborators = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch<{ collaborators: ApiCollaborator[] }>(
        "/collaborators",
      );
      if (Array.isArray(data.collaborators) && data.collaborators.length > 0) {
        setCollaborators(data.collaborators.map(mapApiToCollaborator));
      } else {
        setCollaborators(defaultCollaborators);
      }
    } catch {
      setCollaborators(defaultCollaborators);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCollaborators();
  }, [refreshCollaborators]);

  const addCollaborator = useCallback(
    async (collaborator: Omit<Collaborator, "id">): Promise<Collaborator> => {
      const data = await apiFetch<{ collaborator: ApiCollaborator }>(
        "/collaborators",
        {
          method: "POST",
          body: JSON.stringify(mapCollaboratorToApi(collaborator)),
        },
      );
      const created = mapApiToCollaborator(data.collaborator);

      setCollaborators((prev) => {
        const hasOnlyDefaults = prev.every((p) =>
          defaultCollaborators.some((d) => d.id === p.id),
        );
        return hasOnlyDefaults ? [created] : [created, ...prev];
      });

      return created;
    },
    [],
  );

  const updateCollaborator = useCallback(
    async (id: string, patch: Partial<Collaborator>) => {
      const data = await apiFetch<{ collaborator: ApiCollaborator }>(
        `/collaborators/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify(mapCollaboratorToApi(patch)),
        },
      );
      const updated = mapApiToCollaborator(data.collaborator);

      setCollaborators((prev) =>
        prev.map((item) => (item.id === id ? updated : item)),
      );
    },
    [],
  );

  const deleteCollaborator = useCallback(async (id: string) => {
    await apiFetch(`/collaborators/${id}`, { method: "DELETE" });
    setCollaborators((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const getCollaborator = useCallback(
    (id: string) => {
      return collaborators.find((c) => c.id === id);
    },
    [collaborators],
  );

  return (
    <CollaboratorsContext.Provider
      value={{
        collaborators,
        loading,
        addCollaborator,
        updateCollaborator,
        deleteCollaborator,
        getCollaborator,
        refreshCollaborators,
      }}
    >
      {children}
    </CollaboratorsContext.Provider>
  );
}

export function useCollaborators() {
  const context = useContext(CollaboratorsContext);
  if (!context) {
    throw new Error(
      "useCollaborators must be used within a CollaboratorsProvider",
    );
  }
  return context;
}
