import { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext();
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("sl_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("sl_user", JSON.stringify(user));
    else localStorage.removeItem("sl_user");
  }, [user]);

  const signOut = () => setUser(null);

  return (
    <AuthCtx.Provider value={{ user, setUser, signOut }}>
      {children}
    </AuthCtx.Provider>
  );
}
