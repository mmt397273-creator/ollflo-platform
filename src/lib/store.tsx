import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Avatar = {
  sex: string;
  age: string;
  skin: string;
  eyes: string;
  hairColor: string;
  hairLength: string;
  hairType: string;
  expression: string;
  outfit: string;
  framing: string;
  environment: string;
  prompt: string;
};

export type HistoryEntry = {
  id: string;
  type: "Imagem" | "Roteiro" | "Avatar" | "Vídeo";
  productId?: string;
  productName?: string;
  date: string;
  status: "Concluído" | "Rascunho";
  prompt: string;
};

type Store = {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  videoFavorites: string[];
  toggleVideoFavorite: (id: string) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  avatar: Avatar | null;
  setAvatar: (a: Avatar | null) => void;
  history: HistoryEntry[];
  addHistory: (h: Omit<HistoryEntry, "id" | "date">) => void;
  plan: "Free" | "Starter" | "Lifetime";
  setPlan: (p: "Free" | "Starter" | "Lifetime") => void;
};

const Ctx = createContext<Store | null>(null);

function useLS<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setV(JSON.parse(raw));
    } catch {}
  }, [key]);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [key, v]);
  return [v, setV] as const;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLS<string[]>("cai.favs", []);
  const [videoFavorites, setVideoFavorites] = useLS<string[]>("cai.vfavs", []);
  const [selectedProductId, setSelectedProductId] = useLS<string | null>("cai.product", null);
  const [avatar, setAvatar] = useLS<Avatar | null>("cai.avatar", null);
  const [history, setHistory] = useLS<HistoryEntry[]>("cai.history", []);
  const [plan, setPlan] = useLS<"Free" | "Starter" | "Lifetime">("cai.plan", "Free");

  const toggleFavorite = (id: string) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const toggleVideoFavorite = (id: string) =>
    setVideoFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const addHistory: Store["addHistory"] = (h) => {
    setHistory((prev) => [
      { id: crypto.randomUUID(), date: new Date().toISOString(), ...h },
      ...prev,
    ].slice(0, 100));
  };

  return (
    <Ctx.Provider
      value={{
        favorites,
        toggleFavorite,
        videoFavorites,
        toggleVideoFavorite,
        selectedProductId,
        setSelectedProductId,
        avatar,
        setAvatar,
        history,
        addHistory,
        plan,
        setPlan,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
}
