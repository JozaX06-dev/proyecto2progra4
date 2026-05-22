import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MenuPartePublica from './pages/menuPublico/MenuPartePublica';
import BuscarPuestos from './pages/menuPublico/BuscarPuestos';
import Login from './pages/menuPublico/Login';
import RegistroEmpresa from './pages/menuPublico/RegistroEmpresa';
import RegistroOferente from './pages/menuPublico/RegistroOferente';
import MenuOferente from './pages/oferente/MenuOferente';
import MisHabilidades from './pages/oferente/MisHabilidades';
import MiCV from './pages/oferente/MiCV';
import RutaProtegida from './components/ProtectedRoute';
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MenuPartePublica />} />
                <Route path="/buscar" element={<BuscarPuestos />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro/empresa" element={<RegistroEmpresa />} />
                <Route path="/registro/oferente" element={<RegistroOferente />} />
                <Route path="/oferente/dashboard" element={<ProtectedRoute><MenuOferente /></ProtectedRoute>} />
                <Route path="/oferente/misHabilidades" element={<ProtectedRoute><MisHabilidades /></ProtectedRoute>} />
                <Route path="/oferente/miCV" element={<ProtectedRoute><MiCV /></ProtectedRoute>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;