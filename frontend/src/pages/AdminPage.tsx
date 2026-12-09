import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../api/client";
import { formatDate } from "../utils/format-date";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState<string>("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) {
      return;
    }
    setActionError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getApiErrorMessage(err));
    }
  }

  return (
    <>
      <p>
        <Link className="buton" to="/admin/new">
          + Yeni etkinlik
        </Link>
      </p>

      {actionError && (
        <div className="mesaj mesaj-hata" role="alert">
          <p>{actionError}</p>
        </div>
      )}

      {loading ? (
        <p className="sonuc">Yükleniyor...</p>
      ) : error ? (
        <div className="mesaj mesaj-hata" role="alert">
          <p>{error}</p>
        </div>
      ) : events.length === 0 ? (
        <p className="sonuc">Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isOwner = Boolean(user && user._id === event.owner);
              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{formatDate(event.date)}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td className="islemler">
                    {isOwner ? (
                      <>
                        <Link
                          className="buton"
                          to={`/admin/${event._id}/edit`}
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="buton buton-sil"
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          Sil
                        </button>
                      </>
                    ) : (
                      <span className="bilgi">Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

export default AdminPage;
