import SideMenu from "../components/SideMenu";
import TopBar from "../components/TopBar";

function DescargaExito() {
  return (
    <div className="screen">
      <SideMenu />
      <div className="main-area">
        <TopBar />
        <div className="content">

          <h1>¡Descarga exitosa!</h1>

        </div>
      </div>
    </div>
  );
}

export default DescargaExito;
