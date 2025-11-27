import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function Filtros() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">
          <h1>Filtros</h1>
          <p>Aquí irán los filtros (facultad, semestre, materia…).</p>
        </div>
      </div>
    </div>
  );
}

export default Filtros;
