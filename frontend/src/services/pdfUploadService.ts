import { apiClient } from "../utils/apiClient";
import type { FareCommuterType, TripSummaryResponse } from "../types";

/**
 * Upload and process a PDF as a guest user.
 * The file is sent directly to the backend — no Supabase Storage or DB involvement.
 */
export async function uploadAndProcessPdfAsGuest(
  file: File,
  commuterType: FareCommuterType,
) {
  if (!file) {
    throw new Error("No file provided for upload");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("commuterType", commuterType);

  const result = await apiClient.post<TripSummaryResponse>(
    "/statements/process-guest",
    formData,
  );

  return {
    journeys: result.dayGroups,
    fares: result.fares,
  };
}

export async function uploadAndProcessPdf(
  file: File,
  commuterType: FareCommuterType,
) {
  if (!file) {
    throw new Error("No file provided for upload");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("commuterType", commuterType);

  try {
    // Backend does everything: upload → parse → calculate → insert
    const result = await apiClient.post<TripSummaryResponse>(
      "/statements/process",
      formData,
    );

    return {
      journeys: result.dayGroups,
      fares: result.fares,
    };
  } catch (error) {
    console.error("Error in uploadAndProcessPdf:", error);

    throw error;
  }
}
