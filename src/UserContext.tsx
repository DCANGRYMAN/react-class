import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface UserContextType {
  name: string;
  setName: (name: string) => void;
}

// Criando contexto
const UserContext = createContext<UserContextType | undefined>(undefined);

// Hook customizado para acessar o contexto
export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser deve ser usado dentro de UserProvider");
  return ctx;
};

// Provider
export function UserProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("Darlan");

  return (
    <UserContext.Provider value={{ name, setName }}>
      {children}
    </UserContext.Provider>
  );
}
