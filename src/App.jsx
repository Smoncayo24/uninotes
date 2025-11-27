import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Páginas principales
import Inicio from "./pages/Inicio";
import Resultados from "./pages/Resultados";
import FichaTitulo from "./pages/FichaTitulo";
import SubirArticulo from "./pages/SubirArticulo";
import SubirExito from "./pages/SubirExito";
import SubirOtro from "./pages/SubirOtro";
import DescargaExito from "./pages/DescargaExito";
import GuardadoExito from "./pages/GuardadoExito";
import Valoracion from "./pages/Valoracion";
import GraciasFeedback from "./pages/GraciasFeedback";
import Biblioteca from "./pages/Biblioteca";
import Perfil from "./pages/Perfil";

// Notificaciones
import NotificacionesLista from "./pages/NotificacionesLista";
import NotificacionDescarga from "./pages/NotificacionDescarga";
import NotificacionValoracion from "./pages/NotificacionValoracion";

// Filtros
import Filtros from "./pages/Filtros";

// NUEVA página: Biblioteca General
import BibliotecaGeneral from "./pages/BibliotecaGeneral";

function App() {
  return (
    <Router>
      <Routes>

        {/* Pantalla inicial */}
        <Route path="/" element={<Inicio />} />

        {/* Resultados de búsqueda */}
        <Route path="/resultados" element={<Resultados />} />

        {/* Vista detallada de un apunte */}
        <Route path="/ficha/:id" element={<FichaTitulo />} />

        {/* Subir artículo */}
        <Route path="/subir" element={<SubirArticulo />} />
        <Route path="/subir-exito" element={<SubirExito />} />
        <Route path="/subir-otro" element={<SubirOtro />} />

        {/* Descarga/Guardado/Valoración */}
        <Route path="/descarga-exito" element={<DescargaExito />} />
        <Route path="/guardado-exito" element={<GuardadoExito />} />
        <Route path="/valorar/:id" element={<Valoracion />} />
        <Route path="/gracias" element={<GraciasFeedback />} />

        {/* Biblioteca personal */}
        <Route path="/biblioteca" element={<Biblioteca />} />

        {/* Biblioteca General (NUEVO) */}
        <Route path="/biblioteca-todos" element={<BibliotecaGeneral />} />

        {/* Perfil */}
        <Route path="/perfil" element={<Perfil />} />

        {/* Notificaciones */}
        <Route path="/notificaciones" element={<NotificacionesLista />} />
        <Route path="/notificacion-descarga" element={<NotificacionDescarga />} />
        <Route path="/notificacion-valoracion" element={<NotificacionValoracion />} />

        {/* Filtros */}
        <Route path="/filtros" element={<Filtros />} />

      </Routes>
    </Router>
  );
}

export default App;
