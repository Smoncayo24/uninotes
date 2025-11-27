import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";
import { notes, notificaciones } from "../data/notes";
import { Link } from "react-router-dom";
import { useState } from "react";

function BibliotecaGeneral() {
  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter(
    (n) =>
      n.titulo.toLowerCase().includes(search.toLowerCase()) ||
      n.autor.toLowerCase().includes(search.toLowerCase()) ||
      n.resumen.toLowerCase().includes(search.toLowerCase())
  );

  const handleGuardar = (apunte) => {
    apunte.guardado = true;

    notificaciones.push({
      tipo: "guardar",
      mensaje: `Guardaste "${apunte.titulo}" en tu biblioteca.`,
      fecha: "Ahora"
    });
  };

  return (
    <div className="screen">
      <SideMenu />

      <div className="main-area">
        <TopBar />

        <div className="content">
          <h1>Biblioteca General</h1>

          <input
            placeholder="Buscar en toda la biblioteca…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "60%",
              padding: "10px",
              marginBottom: "20px",
              background: "#b7d0e8",
              border: "none",
            }}
          />

          {filteredNotes
            .sort((a, b) => b.descargas - a.descargas)
            .map((n) => (
              <div
                key={n.id}
                style={{
                  background: "#eee",
                  padding: "20px",
                  marginBottom: "20px",
                  borderLeft: "5px solid #6b8cc5",
                }}
              >
                <h2>{n.titulo}</h2>
                <p><b>Autor:</b> {n.autor}</p>
                <p>{n.resumen}</p>
                <p>⭐ {n.rating} — {n.descargas} descargas</p>

                <div style={{ marginTop: "10px" }}>
                  <Link
                    to={`/ficha/${n.id}`}
                    style={{
                      marginRight: "15px",
                      textDecoration: "none",
                      fontWeight: "bold",
                    }}
                  >
                    Ver más →
                  </Link>

                  {!n.guardado ? (
                    <button onClick={() => handleGuardar(n)}>📁 Guardar</button>
                  ) : (
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      ✔ Guardado
                    </span>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default BibliotecaGeneral;
