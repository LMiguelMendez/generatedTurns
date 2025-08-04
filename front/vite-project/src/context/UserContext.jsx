import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserAppointments = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:3000/users/${userId}`);
      if (res.data && res.data.appointments) {
        setAppointments(res.data.appointments);
      }
    } catch (err) {
      console.error("Error al cargar turnos:", err);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const res = await axios.put(
        `http://localhost:3000/appointments/cancel/${appointmentId}`,
        {
          status: "cancelled",
        }
      );
      if (res.status === 200) {
        if (user) {
          await fetchUserAppointments(user.id);
        }
        return true;
      }
      return false;
    } catch (err) {
      console.error("Error al cancelar turno:", err);
      return false;
    }
  };

  const loginUser = async (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    await fetchUserAppointments(userData.id);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setAppointments([]);
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Sesión cerrada correctamente",
      timer: 1500,
      toast: true,
    });
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchUserAppointments(parsedUser.id);
    }
    setIsLoading(false);
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        appointments,
        setAppointments,
        logout,
        loginUser,
        fetchUserAppointments,
        cancelAppointment,
        isLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
