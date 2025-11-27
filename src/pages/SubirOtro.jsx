import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";
import { Link } from "react-router-dom";

function SubirOtro() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">

          <h1>¿Qué deseas hacer?</h1>

          <Link to="/subir">⬆ Subir otro apunte</Link>
          <Link to="/">🏠 Volver al inicio</Link>

        </div>
      </div>
    </div>
  );
}

export default SubirOtro;
