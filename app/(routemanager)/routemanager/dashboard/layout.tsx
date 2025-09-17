import { ManagerAuthProvider } from "@/authProvider/managerAuthProvider";
import HeaderManager from "@/components/layout/header-manager";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rolling Around | Route Manager",
  description: "Basic dashboard with Next.js and Shadcn",
};

export default function RouteManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ManagerAuthProvider>
        <HeaderManager />
        <div className="flex h-screen pt-14">
          <main className="w-full overflow-y-auto ">{children}</main>
        </div>
      </ManagerAuthProvider>
    </>
  );
}
