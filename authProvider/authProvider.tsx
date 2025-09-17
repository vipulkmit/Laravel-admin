"use client";;
import { useRouter } from "next/navigation";

interface AuthProviderProps {
  children: React.ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const router = useRouter();

  const accessToken = typeof window !== "undefined" && window.localStorage.getItem("accessToken");
  if (!accessToken) {
    router.push("/");
  }
  return <>{children}</>;
};

export { AuthProvider };
