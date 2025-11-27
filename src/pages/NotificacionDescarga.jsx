import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function NotificacionDescarga() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />

        <div className="content">
          <h1>Notificación de Descarga</h1>
          <p>Descargaste un apunte.</p>
        </div>

      </div>
    </div>
  );
}

export default NotificacionDescarga;
