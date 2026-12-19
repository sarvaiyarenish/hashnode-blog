import { createContext, useEffect, useState } from "react";
import api from "../api/axios";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [status, setStatus] = useState("loading"); // loading | authenticated | guest

  // On every page load, validate the saved token with the server.
  useEffect(() => {
    if (!token) {
      setStatus("guest");
      return;
    }
    api
      .get("/auth/me")
      .then(({ data }) => {
        setUser(data.user);
        setStatus("authenticated");
      })
      .catch(() => {
        // token expired or invalid
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
        setStatus("guest");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveSession = (data) => {
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setUser(data.user);
    setStatus("authenticated");
  };

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    saveSession(data);
  };

  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
    });
    saveSession(data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setStatus("guest");
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, token, status, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
