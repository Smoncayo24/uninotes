import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";
import { notes } from "../data/notes";
import { Link } from "react-router-dom";

function Biblioteca() {
  const guardados = notes.filter((n) => n.guardado);

  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />

        <div className="content">
          <h1>Mi Biblioteca</h1>

          {guardados.length === 0 ? (
            <p>No tienes apuntes guardados.</p>
          ) : (
            guardados.map((n) => (
              <Link
                key={n.id}
                to={`/ficha/${n.id}`}
                style={{
                  display: "block",
                  padding: "20px",
                  background: "#eee",
                  marginBottom: "20px",
                }}
              >
                <h3>{n.titulo}</h3>
                <p>{n.autor}</p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Biblioteca;
