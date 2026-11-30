import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const AuthContext = createContext(null);

// DEMO AUTHENTICATION ONLY.
// Passwords are stored as plain text in LocalStorage. This is NOT secure
// and must never be used in a real production application.
export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage("fixnear_users", []);
  const [currentUser, setCurrentUser] = useLocalStorage("fixnear_current_user", null);

  const signup = ({ name, email, phone, password }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, message: "An account with this email already exists." };
    const newUser = { id: Date.now(), name, email, phone, password, addresses: [] };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return { ok: true };
  };

  const login = (email, password) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, message: "Invalid email or password." };
    setCurrentUser(user);
    return { ok: true };
  };

  const logout = () => setCurrentUser(null);

  const updateProfile = (changes) => {
    const updated = { ...currentUser, ...changes };
    setCurrentUser(updated);
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
  };

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);