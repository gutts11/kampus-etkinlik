import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { apiDateToInput } from "../utils/format-date";
import EventForm from "../components/forms/EventForm";

function EditEventPage() {
  const { id } = useParams();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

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
          <Link className="buton" to="/admin">
            &larr; Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  if (!user || user._id !== event.owner) {
    return (
      <>
        <div className="mesaj mesaj-hata" role="alert">
          <p>Bu etkinlik size ait değil.</p>
        </div>
        <p style={{ marginTop: "1rem" }}>
          <Link className="buton" to="/admin">
            &larr; Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          date: apiDateToInput(event.date),
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate("/admin");
        }}
      />
    </>
  );
}

export default EditEventPage;
