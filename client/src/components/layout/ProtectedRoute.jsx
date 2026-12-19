import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import LoadingSpinner from "../LoadingSpinner";

export default function ProtectedRoute({ children }) {
  const { status } = useAuth();
  const location = useLocation();

  if (status === "loading") return <LoadingSpinner />;
  if (status === "guest") {
    // remember where the user was going so login can send them back
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}
