"use client";

import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

type IsOpenContextType = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

export const IsOpenContext = createContext<IsOpenContextType | undefined>(
  undefined
);

export function IsOpenProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <IsOpenContext value={{ isOpen, setIsOpen }}>{children}</IsOpenContext>
  );
}

export function useIsOpenProvider() {
  const context = useContext(IsOpenContext);

  if (context === undefined) {
    throw new Error("useTab must be used within IsOpenProvider");
  }

  return context;
}
