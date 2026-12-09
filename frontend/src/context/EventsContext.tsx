import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type {
  CampusEvent,
  Category,
  EventFormData,
  EventPayload,
} from "../types/campus-event";
import * as eventService from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { inputDateToApi } from "../utils/format-date";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  refreshEvents: () => Promise<void>;
  addEvent: (formData: EventFormData) => Promise<CampusEvent>;
  updateEvent: (id: string, formData: EventFormData) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

function toEventPayload(formData: EventFormData): EventPayload {
  return {
    title: formData.title.trim(),
    category: formData.category as Category,
    capacity: Number(formData.capacity),
    date: inputDateToApi(formData.date),
    time: formData.time,
    location: formData.location.trim(),
    description: formData.description.trim(),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  async function refreshEvents(): Promise<void> {
    setLoading(true);
    setError("");
    try {
      const data = await eventService.getEvents();
      setEvents(data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshEvents();
  }, []);

  async function addEvent(formData: EventFormData): Promise<CampusEvent> {
    const payload = toEventPayload(formData);
    const created = await eventService.createEvent(payload);
    setEvents((prev) => [...prev, created]);
    return created;
  }

  async function updateEvent(
    id: string,
    formData: EventFormData
  ): Promise<CampusEvent> {
    const payload = toEventPayload(formData);
    const updated = await eventService.updateEvent(id, payload);
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
    return updated;
  }

  async function deleteEvent(id: string): Promise<void> {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        refreshEvents,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents(): EventsContextValue {
  const ctx = useContext(EventsContext);
  if (ctx === null) {
    throw new Error("useEvents, EventsProvider içinde kullanılmalı.");
  }
  return ctx;
}
