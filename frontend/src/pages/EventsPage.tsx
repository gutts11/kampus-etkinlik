import { useEffect, useState } from "react";
import type { CampusEvent, Category } from "../types/campus-event";
import { getEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";

const ALL_CATEGORIES: Category[] = [
  "Seminer",
  "Atölye",
  "Söyleşi",
  "Yarışma",
  "Etkinlik",
  "Duyuru",
];

function EventsPage() {
  const [searchText, setSearchText] = useState<string>("");
  const [category, setCategory] = useState<Category | "">("");
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    getEvents({ search: searchText, category })
      .then((data) => {
        if (active) {
          setEvents(data);
        }
      })
      .catch((err) => {
        if (active) {
          setError(getApiErrorMessage(err));
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [searchText, category]);

  const hasFilter = searchText.trim() !== "" || category !== "";

  return (
    <>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        categories={ALL_CATEGORIES}
        onCategoryChange={setCategory}
      />

      {loading ? (
        <p className="sonuc">Yükleniyor...</p>
      ) : error ? (
        <div className="mesaj mesaj-hata" role="alert">
          <p>{error}</p>
        </div>
      ) : (
        <>
          {events.length > 0 && (
            <p className="sonuc">{events.length} etkinlik listeleniyor.</p>
          )}
          <EventList
            events={events}
            emptyText={
              hasFilter
                ? "Aramanıza uygun etkinlik bulunamadı."
                : "Henüz etkinlik yok."
            }
          />
        </>
      )}
    </>
  );
}

export default EventsPage;
