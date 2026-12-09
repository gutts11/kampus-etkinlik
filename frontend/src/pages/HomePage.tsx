import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import EventList from "../components/events/EventList";

function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getUpcomingEvents()
      .then((data) => {
        setUpcoming(data);
      })
      .catch((err) => {
        setError(getApiErrorMessage(err));
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <h2 className="bolum-baslik">Yaklaşan Etkinlikler</h2>
      {loading ? (
        <p className="sonuc">Yükleniyor...</p>
      ) : error ? (
        <div className="mesaj mesaj-hata" role="alert">
          <p>{error}</p>
        </div>
      ) : (
        <EventList events={upcoming} emptyText="Henüz etkinlik yok." />
      )}
      <p>
        <Link className="buton" to="/events">
          Tüm etkinlikleri gör
        </Link>
      </p>
    </>
  );
}

export default HomePage;
