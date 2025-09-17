"use client";;
import { useRouter } from "next/navigation";

interface AuthProviderProps {
  children: React.ReactNode;
}

const ManagerAuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const router = useRouter();

  const accessTokenRoute = typeof window !== "undefined" && window.localStorage.getItem("accessTokenRoute");
  if (!accessTokenRoute) {
    router.push("/routemanager");
  }
  return <>{children}</>;
};

export { ManagerAuthProvider };
