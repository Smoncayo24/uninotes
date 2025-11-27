import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function GuardadoExito() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">

          <h1>¡Guardado en tu biblioteca!</h1>

        </div>
      </div>
    </div>
  );
}

export default GuardadoExito;
