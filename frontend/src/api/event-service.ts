import { apiClient } from "./client";
import type {
  CampusEvent,
  Category,
  EventPayload,
} from "../types/campus-event";

export interface EventQueryParams {
  search?: string;
  category?: Category | "";
}

export async function getEvents(
  params?: EventQueryParams
): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search && params.search.trim() !== "") {
    query.search = params.search.trim();
  }
  if (params?.category && params.category !== "") {
    query.category = params.category;
  }
  const response = await apiClient.get<CampusEvent[]>("/events", {
    params: query,
  });
  return response.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const response = await apiClient.get<CampusEvent[]>("/events/upcoming");
  return response.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const response = await apiClient.get<CampusEvent>(`/events/${id}`);
  return response.data;
}

export async function createEvent(
  payload: EventPayload
): Promise<CampusEvent> {
  const response = await apiClient.post<CampusEvent>("/events", payload);
  return response.data;
}

export async function updateEvent(
  id: string,
  payload: Partial<EventPayload>
): Promise<CampusEvent> {
  const response = await apiClient.patch<CampusEvent>(`/events/${id}`, payload);
  return response.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await apiClient.delete(`/events/${id}`);
}
