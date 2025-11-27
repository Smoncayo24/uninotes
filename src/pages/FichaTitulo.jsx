import { useParams, useNavigate } from "react-router-dom";
import { notes, notificaciones } from "../data/notes";
import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function FichaTitulo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const apunte = notes.find((n) => n.id === Number(id));

  const handleGuardar = () => {
    apunte.guardado = true;

    notificaciones.push({
      tipo: "guardar",
      mensaje: `Guardaste "${apunte.titulo}" en tu biblioteca.`,
      fecha: "Ahora"
    });

    navigate("/guardado-exito");
  };

  const handleDescargar = () => {
    apunte.descargas++;

    notificaciones.push({
      tipo: "descarga",
      mensaje: `Descargaste "${apunte.titulo}".`,
      fecha: "Ahora"
    });

    navigate("/descarga-exito");
  };

  const handleValorar = () => {
    navigate(`/valorar/${apunte.id}`);
  };

  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">

          <h1>{apunte.titulo}</h1>
          <p><b>Autor:</b> {apunte.autor}</p>
          <p><b>Tipo:</b> {apunte.tipo}</p>
          <p><b>Facultad:</b> {apunte.facultad}</p>
          <p>{apunte.resumen}</p>

          <div style={{ marginTop: "20px" }}>
            <button onClick={handleDescargar}>⬇ Descargar</button>
            <button onClick={handleValorar}>⭐ Valorar</button>
            <button onClick={handleGuardar}>📁 Guardar en mi biblioteca</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FichaTitulo;
