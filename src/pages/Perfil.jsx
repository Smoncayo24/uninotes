import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function Perfil() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />

        <div className="content">
          <h1>Perfil</h1>
          <p>Nombre: Usuario</p>
          <p>Apuntes descargados: 12</p>
          <p>Valoraciones hechas: 4</p>
        </div>
      </div>
    </div>
  );
}

export default Perfil;
