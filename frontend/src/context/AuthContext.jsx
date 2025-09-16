import { createContext, useContext, useState, useEffect } from "react";
import { getProfile, logoutUser } from "../api/auth";


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(undefined);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    try {
      const profile = await getProfile();
      setUser(profile.user);
      console.log("Loaded user profile:", profile.user);
    } catch {
      setUser(null);
    } finally {
      setTimeout(() => setLoading(false), 0);
    }
  };
  
  const logout = async () => {
    try {
      await logoutUser(); 
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setUser(null); 
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, reloadUser: loadUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
