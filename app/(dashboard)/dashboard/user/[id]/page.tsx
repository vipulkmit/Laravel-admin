"use client";
import BreadCrumb from "@/components/breadcrumb";
import { ScrollArea } from "@/components/ui/scroll-area";
import React, { useEffect, useState } from "react";
import { getData } from "../../../../../apiConfig/interceptors";
import Image from "next/image";
import { X, MapPin, Calendar, User, Mail } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface UserPageProps {
  params: { id: string };
}

const Page: React.FC<UserPageProps> = ({ params }) => {
  const breadcrumbItems = [
    { title: "Users", link: "/dashboard/user" },
    { title: "Information", link: `/dashboard/user/${params?.id}` },
  ];

  const [user, setUser] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const [imageModal, setImageModal] = useState<{
    isOpen: boolean;
    imageUrl: string;
    alt: string;
  }>({
    isOpen: false,
    imageUrl: '',
    alt: '',
  });
  const [isModalImageLoading, setIsModalImageLoading] = useState(false);
  const [profileImageLoading, setProfileImageLoading] = useState(true);
  const [coverImageLoading, setCoverImageLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const result = await getData(`/admin/user/profile/${params?.id}`);
        if (result.data.status === 200) {
          setUser(result?.data?.data?.userProfile);
        }
      } catch (error) {
        console.log("error >>>", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [params?.id]);

  const openImageModal = (imageUrl: string, altText: string) => {
    setImageModal({ isOpen: true, imageUrl, alt: altText });
    setIsModalImageLoading(true);
  };

  const closeImageModal = () => {
    setImageModal({ isOpen: false, imageUrl: '', alt: '' });
    setIsModalImageLoading(false);
  };

  const handleModalImageLoad = () => {
    setIsModalImageLoading(false);
  };

  const handleModalImageError = (e: any) => {
    e.target.src = "/userplaceholder.jpeg";
    setIsModalImageLoading(false);
  };

  return (
    <div className="">
      <ScrollArea className="h-full">
        <div className="flex-1 space-y-6 p-4 sm:p-6">
          <BreadCrumb items={breadcrumbItems} />

          <div className="flex justify-center">
            {isLoading ? (
              <ProfileSkeleton />
            ) : (
              <div className="bg-slate-50 dark:bg-[#87909db8] text-card-foreground rounded-2xl overflow-hidden shadow-lg w-full max-w-4xl border">
                {/* Cover Image Section */}
                <div className="relative h-48 sm:h-56 opacity-90 md:h-64">
                  {user?.coverImageUrl && user.coverImageUrl.includes("amazonaws") ? (
                    <div className="w-full h-full cursor-pointer relative" onClick={() =>
                      openImageModal(
                        user.coverImageUrl,
                        ""
                      )
                    }>
                      {coverImageLoading && (
                        <div className="absolute inset-0">
                          <Skeleton className="w-full h-full" />
                        </div>
                      )}
                      <Image
                        src={user.coverImageUrl}
                        alt="Cover"
                        fill
                        className={`object-cover transition-opacity duration-300 ${coverImageLoading ? 'opacity-0' : 'opacity-100'
                          }`}
                        onLoad={() => setCoverImageLoading(false)}
                        onError={() => setCoverImageLoading(false)}
                      />
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,_#e72583_0%,_#dd4a65_100%)] flex items-center justify-center">
                      <Image
                        src="/assets/logo.svg"
                        alt="Default Cover"
                        width={700}
                        height={80}
                        className="object-contain opacity-70"
                        onLoad={() => setCoverImageLoading(false)}
                      />
                    </div>
                  )}

                  {/* Profile Image */}
                  <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                    <div
                      className="relative group cursor-pointer"
                      onClick={() =>
                        openImageModal(
                          user?.profileImageUrl?.includes("amazonaws") ? user?.profileImageUrl : "/userplaceholder.jpeg",
                          user?.name || "User"
                        )
                      }
                    >
                      {profileImageLoading && (
                        <div className="absolute inset-0 h-32 w-32 rounded-full border-4 border-background">
                          <Skeleton className="h-full w-full rounded-full" />
                        </div>
                      )}
                      <Image
                        className={`h-32 w-32 rounded-full border-4 border-background shadow-xl object-cover bg-background transition-all duration-300 group-hover:scale-105 ${profileImageLoading ? 'opacity-0' : 'opacity-100'
                          }`}
                        src={user?.profileImageUrl?.includes("amazonaws") ? user?.profileImageUrl : '/userplaceholder.jpeg'}
                        alt={user?.name || 'User'}
                        width={128}
                        height={128}
                        onLoad={() => setProfileImageLoading(false)}
                        onError={(e: any) => {
                          e.target.src = "/userplaceholder.jpeg";
                          setProfileImageLoading(false);
                        }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-full transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-background/90 rounded-full p-2">
                            <User className="h-4 w-4 text-foreground" /> 
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile Content */}
                <div className="px-6 sm:px-8 pt-20 pb-8">
                  {/* User Basic Info */}
                  <div className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                      {user?.name || 'User Name'}
                    </h1>
                    <div className="flex items-center justify-center text-muted-foreground mb-2">
                      <Mail className="h-4 w-4 mr-2" />
                      <span className="text-md dark:text-gray-100">{user?.email}</span>
                    </div>
                    {user?.userStatus && <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      {user?.userStatus}
                    </div>}
                  </div>

                  {/* Profile Information Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Personal Information */}
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-semibold mb-4 flex items-center">
                          <User className="h-5 w-5 mr-2 text-blue-600 dark:text-blue-400" />
                          Personal Information
                        </h2>
                        <div className="space-y-4">
                          <div className="flex items-center p-4 bg-muted dark:bg-muted/50 rounded-xl">
                            <div className="bg-red-100 dark:bg-red-200 p-2 rounded-lg mr-4">
                              <Calendar className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                              <p className="text-lg font-medium text-muted-foreground">Age</p>
                              <p className="text-md font-medium">{user?.age || 'N/A'}</p>
                            </div>
                          </div>

                          <div className="flex items-center p-4 bg-muted dark:bg-muted/50 rounded-xl">
                            <div className="bg-red-100 dark:bg-red-200 p-2 rounded-lg mr-4">
                              <User className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                              <p className="text-lg font-medium text-muted-foreground">Status</p>
                              <p className="text-md font-medium">{user?.status || 'N/A'}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Location Information */}
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-semibold mb-4 flex items-center">
                          <MapPin className="h-5 w-5 mr-2 text-purple-600 dark:text-purple-400" />
                          Location Details
                        </h2>
                        <div className="space-y-4">
                          <div className="flex items-center p-4 bg-muted dark:bg-muted/50 rounded-xl">
                            <div className="bg-red-100 dark:bg-red-200 p-2 rounded-lg mr-4">
                              <MapPin className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                              <p className="text-lg font-medium text-muted-foreground">From</p>
                              <p className="text-md font-medium">{user?.from || 'N/A'}</p>
                            </div>
                          </div>

                          <div className="flex items-center p-4 bg-muted dark:bg-muted/50 rounded-xl">
                            <div className="bg-red-100 dark:bg-red-200 p-2 rounded-lg mr-4">
                              <MapPin className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                              <p className="text-lg font-medium text-muted-foreground">Current Location</p>
                              <p className="text-md font-medium">{user?.address || 'N/A'}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="bg-muted/30 dark:bg-[#4d585f] border-t px-6 sm:px-8 py-6">
                  <div className="flex flex-row justify-between items-center text-sm text-muted-foreground space-y-2 sm:space-y-0">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="dark:text-gray-100">
                        Profile Created: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : 'N/A'}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span className="dark:text-gray-100">
                        Last Updated: {user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </ScrollArea>

      {imageModal.isOpen && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={closeImageModal}
        >
          <div className="relative max-w-3xl max-h-full" onClick={(e) => e.stopPropagation()}>
            {isModalImageLoading && (
              <div className="bg-background rounded-2xl shadow-lg overflow-hidden">
                <Skeleton className="w-[800px] h-[500px] rounded-xl" />
              </div>
            )}

            {!isModalImageLoading && (
              <button
                onClick={closeImageModal}
                className="absolute -right-2 -top-2 bg-background hover:bg-muted rounded-full p-2 shadow-lg dark:bg-gray-500 transition-all duration-200 hover:scale-110 z-10"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            )}

            <div className="hidden">
              <Image
                src={imageModal.imageUrl || "/userplaceholder.jpeg"}
                alt={imageModal.alt}
                width={1000}
                height={600}
                onLoad={handleModalImageLoad}
                onError={handleModalImageError}
                priority
              />
            </div>

            {!isModalImageLoading && (
              <div className="bg-background rounded-2xl shadow-lg overflow-hidden">
                <Image
                  src={imageModal.imageUrl || "/userplaceholder.jpeg"}
                  alt={imageModal.alt}
                  width={1000}
                  height={600}
                  className="rounded-xl object-cover max-h-[80vh] w-auto"
                />
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

// Skeleton Component
const ProfileSkeleton = () => {
  return (
    <div className="bg-card text-card-foreground rounded-2xl overflow-hidden shadow-lg w-full max-w-4xl border">
      {/* Cover Image Skeleton */}
      <div className="relative h-48 sm:h-56 md:h-64">
        <Skeleton className="w-full h-full" />

        {/* Profile Image Skeleton */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
          <Skeleton className="h-32 w-32 rounded-full border-4 border-background" />
        </div>
      </div>

      {/* Profile Content Skeleton */}
      <div className="px-6 sm:px-8 pt-20 pb-8">
        {/* User Basic Info Skeleton */}
        <div className="text-center mb-8 space-y-3">
          <Skeleton className="h-8 w-48 mx-auto" />
          <Skeleton className="h-5 w-64 mx-auto" />
          <Skeleton className="h-6 w-20 mx-auto rounded-full" />
        </div>

        {/* Profile Information Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Personal Information Skeleton */}
          <div className="space-y-6">
            <div>
              <Skeleton className="h-6 w-48 mb-4" />
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-muted/50 rounded-xl">
                  <Skeleton className="h-10 w-10 rounded-lg mr-4" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-12" />
                    <Skeleton className="h-5 w-16" />
                  </div>
                </div>

                <div className="flex items-center p-4 bg-muted/50 rounded-xl">
                  <Skeleton className="h-10 w-10 rounded-lg mr-4" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-12" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Location Information Skeleton */}
          <div className="space-y-6">
            <div>
              <Skeleton className="h-6 w-40 mb-4" />
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-muted/50 rounded-xl">
                  <Skeleton className="h-10 w-10 rounded-lg mr-4" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-10" />
                    <Skeleton className="h-5 w-24" />
                  </div>
                </div>

                <div className="flex items-center p-4 bg-muted/50 rounded-xl">
                  <Skeleton className="h-10 w-10 rounded-lg mr-4" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-5 w-32" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section Skeleton */}
      <div className="bg-muted/30 border-t px-6 sm:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-44" />
        </div>
      </div>
    </div>
  );
};

export default Page;