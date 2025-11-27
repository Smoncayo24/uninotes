import { Link, useNavigate } from "react-router-dom";
import "./TopBar.css";

function TopBar() {
  const navigate = useNavigate();

  return (
    <div className="topbar">
      <button className="back" onClick={() => navigate(-1)}>←</button>

      <div className="icons">
        <Link to="/biblioteca">📚</Link>
        <Link to="/subir">⬆️</Link>
        <Link to="/notificaciones">🔔</Link>
        <Link to="/perfil">👤</Link>
      </div>
    </div>
  );
}

export default TopBar;
