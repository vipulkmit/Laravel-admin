import { AuthProvider } from "@/authProvider/authProvider";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rolling Around | Dashboard",
  description: "Basic dashboard with Next.js and Shadcn",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AuthProvider>
        <Header />
        <div className="flex h-screen">
          <Sidebar />
          <main className="w-full overflow-y-auto pt-16">{children}</main>
        </div>
      </AuthProvider>
    </>
  );
}
