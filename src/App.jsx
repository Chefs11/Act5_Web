import { Routes, Route, Navigate } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Access from "./pages/Access";
import Panel from "./pages/Panel";
import NotFound from "./pages/NotFound";
import FindAccount from "./pages/accounts/FindAccount";
import AccountList from "./pages/accounts/AccountList";
import Accounts from "./pages/accounts/Accounts";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import { useAuth } from "./security/authContext";
import CreateAccount from "./pages/accounts/CreateAccount";

// Componente principal de la aplicación
function App() {
  const { isLogged: hasAccess } = useAuth();

  return (
    <>
      {hasAccess ? (
        <Routes>
          {/* Redirigir al panel si intenta acceder al acceso estando autenticado */}
          <Route path="/access" element={<Navigate to="/panel" />} />

          {/* Rutas protegidas */}
          <Route element={<ProtectedRoutes hasAccess={hasAccess} />}>
            <Route path="/panel" element={<Panel />} />
          </Route>

          {/* Rutas de gestión de miembros */}
          <Route path="/accounts" element={<Accounts />}>
            <Route path="create" element={<CreateAccount />} />
            <Route path="list" element={<AccountList />} />
            <Route path=":id" element={<FindAccount />} />
          </Route>

          {/* Redirigir a panel por defecto */}
          <Route path="/" element={<Navigate to='/panel' />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      ) : (
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Welcome />} />
          <Route path="/access" element={<Access />} />
          <Route path="*" element={<Navigate to='/' />} />
        </Routes>
      )}
    </>
  );
}

export default App;
