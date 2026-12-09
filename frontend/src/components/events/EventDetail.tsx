import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { useAuth } from "../../context/AuthContext";
import { formatDate } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
}

function EventDetail({ event }: EventDetailProps) {
  const { user } = useAuth();
  const isOwner = Boolean(user && user._id === event.owner);

  return (
    <article className="detay">
      <div className="detay-ust">
        {event.image && (
          <figure>
            <img
              src={event.image}
              alt={`${event.title} afişi`}
              width="480"
              height="270"
            />
            <figcaption>{event.title} afişi</figcaption>
          </figure>
        )}
        <section className="kunye">
          <h2>Etkinlik Künyesi</h2>
          <dl>
            <dt>Tarih</dt>
            <dd>
              <time dateTime={event.date}>
                {formatDate(event.date)}
                {event.time ? `, ${event.time}` : ""}
              </time>
            </dd>
            <dt>Yer</dt>
            <dd>{event.location || "Belirtilmedi"}</dd>
            <dt>Kategori</dt>
            <dd>{event.category}</dd>
            <dt>Kontenjan</dt>
            <dd>{event.capacity} kişi</dd>
          </dl>
        </section>
      </div>
      <h2>Açıklama</h2>
      <p>{event.description || "Açıklama bulunmuyor."}</p>
      <p className="form-butonlar">
        <Link className="buton" to="/events">
          &larr; Listeye dön
        </Link>
        {isOwner && (
          <Link className="buton" to={`/admin/${event._id}/edit`}>
            Bu etkinliği güncelle
          </Link>
        )}
      </p>
    </article>
  );
}

export default EventDetail;
