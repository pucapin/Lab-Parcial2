/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, type PropsWithChildren } from "react";

import { data } from "../data/data";

export type SpaceType = {
  id: number;
  name: string;
  type: string;
  capacity: number;
  location: string;
  pricePerHour: number;
  available: boolean;
};

export type FilterType = {
  type: string;
  available: boolean;
};

export type AppContextValue = {
  spaces: SpaceType[];
  setSpaces: React.Dispatch<React.SetStateAction<SpaceType[]>>;
  filtered: SpaceType[];
  setFilter: React.Dispatch<React.SetStateAction<FilterType>>;
  filter: FilterType;
  reserved: SpaceType[];
  addReservation: (space: SpaceType) => void;
  available: SpaceType[];
};

export const AppContext = createContext<AppContextValue | null>(null);

const initialSpaces = data;

export default function AppContextProvider({ children }: PropsWithChildren) {
  const [spaces, setSpaces] = useState<SpaceType[]>(initialSpaces);
  const [filter, setFilter] = useState<FilterType>({
    type: "all",
    available: true,
  });
  const [reserved, setReserved] = useState<SpaceType[]>([]);

  const addReservation = (space: SpaceType) => {

	// includes compara objeots por referencia, no por contenido entonces hay que usar some...?
    setReserved((prev) =>
      prev.some((i) => i.id === space.id)
        ? prev.filter((i) => i.id !== space.id)
        : [...prev, space],
    );

	// !s.available... trate de hacerlo asi antes pero no me funcionaba. ahora si!!! 
    setSpaces((prev) =>
      prev.map((s) =>
        s.id === space.id ? { ...s, available: !s.available } : s,
      ),
    );
  };

  const filtered = spaces.filter(
    (space) =>
      (filter.type === "all" ? true : space.type === filter.type) &&
      space.available === filter.available,
  );

  const available = spaces.filter((space) => space.available === true);

  return (
    <AppContext.Provider
      value={{
        spaces,
        setSpaces,
        filtered,
        setFilter,
        filter,
        reserved,
        addReservation,
        available,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
