import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";
import { notificaciones } from "../data/notes";

function NotificacionesLista() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">
          <h1>Notificaciones</h1>

          {notificaciones.length === 0 ? (
            <p>No tienes notificaciones.</p>
          ) : (
            notificaciones.map((n, i) => (
              <div
                key={i}
                style={{
                  padding: "20px",
                  background: "#eee",
                  marginBottom: "15px",
                  borderLeft: "5px solid #6b8cc5",
                }}
              >
                <p>{n.mensaje}</p>
                <small style={{ color: "#666" }}>{n.fecha}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default NotificacionesLista;
