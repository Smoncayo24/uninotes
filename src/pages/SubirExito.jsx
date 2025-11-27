import { Link } from "react-router-dom";
import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function SubirExito() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">

          <h1>¡Subido con éxito!</h1>
          <Link to="/subir-otro">Subir otro</Link>

        </div>
      </div>
    </div>
  );
}

export default SubirExito;
