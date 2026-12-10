import { useContext } from "react";
import { TripContext } from "../contexts/tripContextState";

export function useTripContext() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error("useTripContext must be used within TripProvider");
  }
  return context;
}
