import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";
import SearchBar from "../components/SearchBar";

function Inicio() {
  return (
    <div className="screen">
      <SideMenu />

      <div className="main-area">
        <TopBar />

        <div className="content">
          <h1>Inicio</h1>
          <SearchBar />

          <p style={{ marginTop: "20px" }}>
            Bienvenido a UniNotes — Encuentra, comparte y descarga apuntes fácilmente.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Inicio;
