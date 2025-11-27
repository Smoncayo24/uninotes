import { useState } from "react";
import { notes } from "../data/notes";
import { useNavigate } from "react-router-dom";
import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function SubirArticulo() {
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [resumen, setResumen] = useState("");

  const handleSubmit = () => {
    notes.push({
      id: notes.length + 1,
      titulo,
      autor,
      resumen,
      descargas: 0,
      rating: 0,
      guardado: false,
    });

    navigate("/subir-exito");
  };

  return (
    <div className="screen">
      <SideMenu />

      <div className="main-area">
        <TopBar />
        <div className="content">

          <h1>Subir Apunte</h1>

          <input placeholder="Título" onChange={(e) => setTitulo(e.target.value)} />
          <input placeholder="Autor" onChange={(e) => setAutor(e.target.value)} />
          <textarea placeholder="Resumen" onChange={(e) => setResumen(e.target.value)} />

          <button onClick={handleSubmit}>Subir</button>

        </div>
      </div>
    </div>
  );
}

export default SubirArticulo;
