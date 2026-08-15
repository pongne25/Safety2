import { User } from '@/types/user';
import React, {
  createContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";
import { getUser } from "@/services/user/getUser";
import { logout as firebaseLogout, logout } from "@/services/auth/logout";


export interface AuthContextType {
  user: User | null;
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType,
);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
const [loading, setLoading] = useState(true);
useEffect(() => {

  const unsubscribe = onAuthStateChanged(
    auth,
    async (firebaseUser) => {

if (firebaseUser) {

  console.log("Firebase UID:", firebaseUser.uid);
  const profile =
    await getUser(firebaseUser.uid);

  console.log("Firestore profile:", profile);

  setUser(profile);

} else {

        setUser(null);

      }

      setLoading(false);

    }
  );
async function logout() {
  await firebaseLogout();
  setUser(null);
}

  return unsubscribe;

}, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        setUser,
        logout,
      }}>
      {children}
    </AuthContext.Provider>

    
  );
}