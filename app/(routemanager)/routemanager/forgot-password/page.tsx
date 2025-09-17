"use client";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { signInImages } from "@/constants";
import ForgotPasswordForm from "@/components/forms/forgot-password-form";

export default function AuthenticationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const accessTokenRoute =
    typeof window !== "undefined" && localStorage.getItem("accessTokenRoute");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % signInImages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  if (accessTokenRoute) {
    return redirect("/routemanager/dashboard");
  }

  return (
    <div className="relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <Link
        href="/examples/authentication"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute right-4 hidden top-4 md:right-8 md:top-8"
        )}
      >
        Login
      </Link>
      <div
        className="relative h-full flex-col bg-muted p-10 text-white dark:border-r hidden lg:flex"
        style={{
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          transition: 'background-image 1s ease-in-out',
        }}
      >
        <Image
          className="absolute h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex transition-opacity duration-1000"
          src={signInImages[currentSlide]}
          alt="okok"
          width={500}
          height={800}
          id="background-image-auth"
        />

        <div className="absolute top-[50%] w-[90%] left-[50%] flex flex-col items-center justify-center" style={{ transform: "translate(-50%, -50%)" }}>
          <Image
            src="/assets/logo.svg"
            alt="logo"
            width={700}
            height={100}
            priority
            className="mb-4"
          />
          <div className="text-center text-4xl font-bold">Route Manager</div>
        </div>
      </div>

      <div className="p-4 lg:p-8 h-full flex items-center">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[600px] lg:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">Forgot Password</h1>
            <p className="text-sm text-muted-foreground">
              Enter your Email and confirm your Password to reset to your <span className="font-bold">Route Manager</span> account
            </p>
          </div>
          <ForgotPasswordForm />
        </div>
      </div>
    </div>
  );
}
