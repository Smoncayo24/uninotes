import { Link } from "react-router-dom";
import "./SideMenu.css";

function SideMenu() {
  return (
    <div className="side-menu">
      <h2 className="logo">UniNotes</h2>

      <Link className="menu-btn" to="/">🏠 Inicio</Link>
      <Link className="menu-btn" to="/biblioteca">📚 Biblioteca</Link>
      <Link className="menu-btn" to="/subir">⬆️ Subir</Link>
      <Link className="menu-btn" to="/notificaciones">🔔 Notificaciones</Link>
      <Link className="menu-btn" to="/perfil">👤 Perfil</Link>
      <Link className="menu-btn" to="/biblioteca-todos">📖 Biblioteca General</Link>

    </div>
  );
}

export default SideMenu;
