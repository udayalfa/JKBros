import useAuth from "../hooks/useAuth";
import AdminLogin from "./AdminLogin";
import TrophyAdminPanel from "./TrophyAdminPanel";


export default function Admin() {
  const {isAuthenticated, user , setIsAuthenticated,setUser } = useAuth();
  
  return (
    <>
      {isAuthenticated && user?.role == "admin" ? (
        <TrophyAdminPanel />
      ) : (
        <AdminLogin setIsAuthenticated={setIsAuthenticated} setUser={setUser} />
      )}
    </>
  );
}
