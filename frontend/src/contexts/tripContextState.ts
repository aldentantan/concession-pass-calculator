import { createContext } from "react";
import type {
  ConcessionFareResponse,
  DayGroup,
  Statement,
  UploadCommuterCategory,
} from "../types";

interface TripContextType {
  dayGroups: DayGroup[];
  fares: ConcessionFareResponse;
  contextStatements: Statement[];
  currTripsLoaded: boolean;
  lastFetchedKey: string | null;
  cachedConcessionFares: ConcessionFareResponse | null;
  commuterCategory: UploadCommuterCategory | null;
  setDayGroups: (dayGroups: DayGroup[]) => void;
  setFares: (fares: ConcessionFareResponse) => void;
  setContextStatements: (statements: Statement[]) => void;
  setCurrTripsLoaded: (loaded: boolean) => void;
  setLastFetchedKey: (key: string | null) => void;
  setCachedConcessionFares: (fares: ConcessionFareResponse | null) => void;
  setCommuterCategory: (
    commuterCategory: UploadCommuterCategory | null,
  ) => void;
  clearData: () => void;
}

export const TripContext = createContext<TripContextType | undefined>(
  undefined,
);
