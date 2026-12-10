import type { ReactNode } from "react";
import { useState } from "react";
import type {
  ConcessionFareResponse,
  DayGroup,
  Statement,
  UploadCommuterCategory,
} from "../types";

import { TripContext } from "./tripContextState";

const defaultFares: ConcessionFareResponse = {
  totalFareWithNewPrices: 0,
  totalFareExcludingBus: 0,
  totalFareExcludingMrt: 0,
};

export function TripProvider({ children }: { children: ReactNode }) {
  const [dayGroups, setDayGroups] = useState<DayGroup[]>([]);
  const [fares, setFares] = useState<ConcessionFareResponse>(defaultFares);
  const [contextStatements, setContextStatements] = useState<Statement[]>([]);
  const [currTripsLoaded, setCurrTripsLoaded] = useState<boolean>(false);
  const [lastFetchedKey, setLastFetchedKey] = useState<string | null>(null);
  const [cachedConcessionFares, setCachedConcessionFares] =
    useState<ConcessionFareResponse | null>(null);
  const [commuterCategory, setCommuterCategory] =
    useState<UploadCommuterCategory | null>(null);

  const clearData = () => {
    setDayGroups([]);
    setFares(defaultFares);
    setContextStatements([]);
    setCommuterCategory(null);
  };

  return (
    <TripContext.Provider
      value={{
        dayGroups,
        fares,
        contextStatements,
        currTripsLoaded,
        lastFetchedKey,
        cachedConcessionFares,
        commuterCategory,
        setDayGroups,
        setFares,
        setContextStatements,
        setCurrTripsLoaded,
        setLastFetchedKey,
        setCachedConcessionFares,
        setCommuterCategory,
        clearData,
      }}
    >
      {children}
    </TripContext.Provider>
  );
}
