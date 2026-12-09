import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import EventDetail from "../components/events/EventDetail";

function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError("");

    getEventById(id)
      .then((data) => {
        if (active) {
          setEvent(data);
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
  }, [id]);

  if (loading) {
    return <p className="sonuc">Yükleniyor...</p>;
  }

  if (error || !event) {
    return (
      <>
        <div className="mesaj mesaj-hata" role="alert">
          <p>{error || "Kayıt bulunamadı."}</p>
        </div>
        <p style={{ marginTop: "1rem" }}>
          <Link className="buton" to="/events">
            &larr; Listeye dön
          </Link>
        </p>
      </>
    );
  }

  return <EventDetail event={event} />;
}

export default EventDetailPage;
