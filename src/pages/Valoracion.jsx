import { useParams, useNavigate } from "react-router-dom";
import { notes, notificaciones } from "../data/notes";
import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";
import { useState } from "react";

function Valoracion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const apunte = notes.find((n) => n.id === Number(id));
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    apunte.rating = rating;

    notificaciones.push({
      tipo: "valoracion",
      mensaje: `Valoraste "${apunte.titulo}" con ${rating} estrellas`,
    });

    navigate("/gracias");
  };

  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">

          <h1>Valorar Apunte</h1>
          <p>{apunte.titulo}</p>

          <div>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                style={{ fontSize: "30px", marginRight: "10px" }}
              >
                {n <= rating ? "⭐" : "☆"}
              </button>
            ))}
          </div>

          <button onClick={handleSubmit}>Enviar valoración</button>

        </div>
      </div>
    </div>
  );
}

export default Valoracion;
