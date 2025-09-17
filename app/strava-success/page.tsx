"use client";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function StravaSuccessPage() {
   const [currentImage, setCurrentImage] = useState(0);

   useEffect(() => {
      const interval = setInterval(() => {
         setCurrentImage((prev) => (prev + 1) % 4);
      }, 3000);

      return () => clearInterval(interval);
   }, []);

   return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4 sm:p-6">
         <div className="w-full max-w-sm sm:max-w-md bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl overflow-hidden">
            {/* App Logo with Primary Color Background */}
            <div className="bg-bgPrimary p-3 sm:p-4 flex items-center justify-center">
               <Image
                  src="/assets/logo.svg"
                  alt="Rolling Around Logo"
                  width={300}
                  height={120}
                  className="h-16 sm:h-20 md:h-24 w-auto object-contain"
                  priority
               />
            </div>

            {/* Content Section with Full Carousel Background */}
            <div className="relative h-96 sm:h-[500px]">
               {/* Image Carousel - Full Background */}
               <div className="absolute inset-0">
                  <div className="relative overflow-hidden h-full">
                     <div
                        className="flex transition-transform duration-500 ease-in-out h-full"
                        style={{ transform: `translateX(-${currentImage * 100}%)` }}
                     >
                        <Image
                           src="/assets/image1.png"
                           alt="Carousel Image 1"
                           width={400}
                           height={500}
                           className="w-full h-full object-cover flex-shrink-0"
                        />
                        <Image
                           src="/assets/image2.png"
                           alt="Carousel Image 2"
                           width={400}
                           height={500}
                           className="w-full h-full object-cover flex-shrink-0"
                        />
                        <Image
                           src="/assets/image3.png"
                           alt="Carousel Image 3"
                           width={400}
                           height={500}
                           className="w-full h-full object-cover flex-shrink-0"
                        />
                        <Image
                           src="/assets/image4.png"
                           alt="Carousel Image 4"
                           width={400}
                           height={500}
                           className="w-full h-full object-cover flex-shrink-0"
                        />
                     </div>
                  </div>
               </div>

               {/* Overlay Content */}
               <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <div className="text-center text-white p-6">
                     {/* Success Icon with Progress Animation */}
                     <div className="mb-6 sm:mb-8">
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto">
                           {/* Progress Circle */}
                           <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                              {/* Background Circle */}
                              <circle
                                 cx="50"
                                 cy="50"
                                 r="45"
                                 fill="none"
                                 stroke="rgba(255,255,255,0.3)"
                                 strokeWidth="4"
                              />
                              {/* Progress Circle */}
                              <circle
                                 cx="50"
                                 cy="50"
                                 r="45"
                                 fill="none"
                                 stroke="white"
                                 strokeWidth="4"
                                 strokeLinecap="round"
                                 className="animate-border-progress"
                                 style={{ strokeDasharray: "0 283" }}
                              />
                           </svg>

                           {/* Checkmark */}
                           <div className="absolute inset-0 flex items-center justify-center">
                              <svg className="w-20 h-20 sm:w-24 sm:h-24 text-white" viewBox="0 0 24 24" fill="none">
                                 <path
                                    d="M9 12l2 2 4-4"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="animate-checkmark"
                                    style={{ strokeDasharray: "0 30" }}
                                 />
                              </svg>
                           </div>
                        </div>
                     </div>

                     {/* Success Message */}
                     <div className="mb-6 sm:mb-8">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
                           Success!
                        </h1>
                        <p className="text-lg sm:text-xl text-white leading-relaxed px-2 sm:px-0 mb-4">
                           You have successfully signed up
                        </p>
                        <p className="text-lg sm:text-xl md:text-2xl text-white font-bold px-2 sm:px-0 mb-4 animate-typewriter">
                           Thanks for using Strava!
                        </p>
                        <p className="text-xs sm:text-sm text-gray-200 px-2 sm:px-0 mb-2">
                           You can now access all features of the application
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
} 