import { useLocation, Link } from "react-router-dom";
import { notes } from "../data/notes";
import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function Resultados() {
  const query = new URLSearchParams(useLocation().search);
  const search = query.get("search")?.toLowerCase() || "";

  const filtered = notes.filter(
    (n) =>
      n.titulo.toLowerCase().includes(search) ||
      n.autor.toLowerCase().includes(search) ||
      n.resumen.toLowerCase().includes(search) ||
      n.tipo.toLowerCase().includes(search) ||
      n.facultad.toLowerCase().includes(search)
  );

  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">
          <h1>Resultados</h1>

          {filtered.length === 0 ? (
            <p>No se encontraron resultados.</p>
          ) : (
            filtered.map((n) => (
              <Link
                key={n.id}
                to={`/ficha/${n.id}`}
                style={{
                  padding: "20px",
                  background: "#eee",
                  display: "block",
                  marginBottom: "20px",
                  borderLeft: "5px solid #6b8cc5",
                  color: "black",
                  textDecoration: "none",
                }}
              >
                <h2>{n.titulo}</h2>
                <p><b>Autor:</b> {n.autor}</p>
                <p><b>Tipo:</b> {n.tipo} | <b>Facultad:</b> {n.facultad}</p>
                <p>{n.resumen}</p>
                <p>⭐ {n.rating} — {n.descargas} descargas</p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Resultados;
