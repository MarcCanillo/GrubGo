import { useContext } from "react";
import { GrubContext } from '../contexts/GrubContext';

export function useGrub() {
  const context = useContext(GrubContext);

  if (!context) {
    throw new Error("Outside the scope of the Grub Provider");
  }

  return context;
}
