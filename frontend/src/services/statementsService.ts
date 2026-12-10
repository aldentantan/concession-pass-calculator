import { apiClient } from "../utils/apiClient";
import { supabase } from "../supabase";
import type {
  FareCommuterType,
  MessageResponse,
  SignedLinkResponse,
  StatementsResponse,
  TripRangeResponse,
  TripSummaryResponse,
} from "../types";

export async function fetchStatements() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const userId = session?.user?.id;

  const response = await apiClient.get<StatementsResponse>("/statements", {
    userId,
  });
  return response.statements;
}

export async function deleteStatement(statementId: string) {
  const response = await apiClient.delete<MessageResponse>(
    `/statements/${statementId}`,
  );
  return response;
}

export async function viewStatementTripSummary(statementId: string) {
  const response = await apiClient.get<TripSummaryResponse>(
    `/statements/${statementId}/trip-summary`,
  );
  return response;
}

export async function createSignedLink(statementId: string) {
  const response = await apiClient.get<SignedLinkResponse>(
    `/statements/${statementId}/create-signed-link`,
  );
  return response;
}

export async function reanalyseStatement(statementId: string) {
  const response = await apiClient.post<TripSummaryResponse>(
    `/statements/${statementId}/reanalyse`,
    {},
  );
  return response;
}

export async function fetchTripsInDateRange(
  startDate: string,
  endDate: string,
  commuterType: FareCommuterType = "adult",
) {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const userId = session?.user?.id;

  const response = await apiClient.get<TripRangeResponse>(
    "/statements/trips/range",
    {
      userId,
      startDate,
      endDate,
      commuterType,
    },
  );

  return response;
}
