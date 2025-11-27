import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function NotificacionValoracion() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />

        <div className="content">
          <h1>Notificación de Valoración</h1>
          <p>Has valorado un apunte.</p>
        </div>

      </div>
    </div>
  );
}

export default NotificacionValoracion;
