import "./App.css";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Home from "./views/Home/Home";
import Navbar from "./components/navBar/NavBar";
import Swal from "sweetalert2";
import { MisTurnos } from "./views/misTurnos/misTurnos";
import { Register } from "./views/register/register";
import { Login } from "./views/login/login";
import { CreateTurno } from "./views/CrearTurno/createTurno";
import { useUser } from "./context/UserContext";

function App() {
  const { user, logout, isLoading } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/");
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Sesión cerrada correctamente",
      timer: 1500,
      toast: true,
    });
  };

  if (isLoading) return <div>Cargando usuario...</div>;

  return (
    <>
      <Navbar isLoggedIn={!!user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLoginSuccess={() => {}} />} />

        {user ? (
          <>
            <Route path="/appointments" element={<MisTurnos />} />
            <Route path="/createTurn" element={<CreateTurno />} />
          </>
        ) : (
          <Route path="/appointments" element={<Navigate to="/" />} />
        )}

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
