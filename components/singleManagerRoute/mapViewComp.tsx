"use client";
import { useEffect, useState } from "react";
import { getRouteManagerData } from "@/apiConfig/interceptors";
import Carousel from "@/components/routeSlider";
import {
  Activity,
  BadgeAlert,
  BadgeInfo,
  CalendarDays,
  Container,
  MapPin,
  Mountain,
  Route,
  TrainTrack,
  TrendingUp,
} from "lucide-react";
import ManagerWayPointClient from "../Manager-wayPoint";
import { toast } from "../ui/use-toast";
import { useRouter } from "next/navigation";

const Map = ({ routeId }: { routeId: string }) => {
  const router = useRouter();
  const [route, setRoute] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      if (!routeId) return;
      
      try {
        setIsLoading(true);
        const response = await getRouteManagerData(`/route-manager/tracking-route/${routeId}`);
        
        if (isMounted) {
          if (response?.status === 200) {
            setRoute(response?.data);
          } else if (response?.error?.status === 403) {
            toast({
              variant: "destructive",
              title: "Unauthorized",
              description: "You are not authorized to view this route.",
            });
            router.push("/routemanager/dashboard");
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [routeId, router]);

  if (Object.keys(route)?.length === 0) {
    return (
      <div className="fixed left-0 top-0 z-50 block h-full w-full bg-white opacity-75">
        {" "}
        <span className="r-4 relative top-1/2 mx-auto my-0 block h-0 w-0 text-green-500 opacity-75">
          {" "}
          <div role="status">
            {" "}
            <svg
              aria-hidden="true"
              className="mr-8 h-8 w-8 animate-spin fill-blue-600 text-gray-200 dark:text-gray-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {" "}
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />{" "}
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />{" "}
            </svg>{" "}
            <span className="sr-only">Loading...</span>{" "}
          </div>{" "}
        </span>{" "}
      </div>
    );
  }

  return (
    <>
      <div className="relative overflow-auto">
          <div
            className={`bg-cover h-[46vh] md:h-[80vh] `}
            style={{
              backgroundImage: `url(${
                route?.isOpenRoute
                  ? "/assets/logo.png"
                  : route?.sliderUrls[0]?.includes("amazonaws") ? route?.sliderUrls[0] : "/assets/logo.png"
              })`,
              backgroundPosition: "center",
            }}
          ></div>
          {/* Optional: Add overlay text directly inside this div */}
          <div
            className="absolute container bottom-4 md:bottom-9 lg:ml-4 text-3xl md:text-6xl text-white font-bold drop-shadow-2xl"
            style={{ textShadow: "black 1px 1px 30px" }}
          >
            {route?.isOpenRoute ? "Free route" : route?.name || "Default Name"}
          </div>
      </div>

      <div className="relative mb-8 md:mb-16">
        <div
          className="flex stats flex-wrap bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/bg-route.png')" }}
        >
          <div className="container mx-auto px-5 pt-4 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Route Details */}
              <div className="lg:p-8 pl-0 pr-8 rounded-xl">
                <h2 className="md:text-3xl font-bold text-[#2C2C2E] mb-8">
                  Route Statistics
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-16 gap-y-10">
                  {[
                    {
                      label: "Distance",
                      value: route?.distance ? `${route?.isOpenRoute ? "0" : route?.distance} KM` : "N/A",
                      icon: <MapPin className="w-6 h-6" />,
                    },
                    {
                      label: "Unpaved",
                      value: route?.unplaved ? `${route?.isOpenRoute ? "0" : route?.unplaved} %`: "N/A",
                      icon: <Route className="w-6 h-6" />,
                    },
                    {
                      label: "Single Track",
                      value: route?.singleTrack ? (
                        route?.isOpenRoute ? "0" : route?.singleTrack
                      ).toString().toUpperCase() === "NA" || 
                        (route?.singleTrack.toString().toUpperCase() === "N/A") || 
                        (route?.singleTrack.toString().toUpperCase() === "n/a")
                        ? "N/A" 
                        : `${route?.singleTrack} %`
                      : "N/A",                    
                      icon: <TrainTrack className="w-6 h-6" />,
                    },
                    {
                      label: "Average Time",
                      value: route?.averageTime ? `${
                        route?.isOpenRoute ? "0" : route?.averageTime
                      } Days` : "N/A",
                      icon: <Activity className="w-6 h-6" />,
                    },
                    {
                      label: "Estimated Days",
                      value: route?.estimatedDays ? `${
                        route?.isOpenRoute ? "0" : route?.estimatedDays
                      } Days` : "N/A",
                      icon: <CalendarDays className="w-6 h-6" />,
                    },
                    {
                      label: "Total Ascent",
                      value: route?.totalAscent ? `${
                        route?.isOpenRoute ? "0" : route?.totalAscent
                      } M` : "N/A",
                      icon: <TrendingUp className="w-6 h-6" />,
                    },
                    {
                      label: "Highest Point",
                      value: route?.heightPoint ? `${
                        route?.isOpenRoute ? "0" : route?.heightPoint
                      } M` : "N/A",
                      icon: <Mountain className="w-6 h-6" />,
                    },
                    {
                      label: "Resupply",
                      value: route?.resupply ? `${route?.isOpenRoute ? "N/A" : route?.resupply}` : "N/A",
                      icon: <Container className="w-6 h-6" />,
                    },
                    {
                      label: "Overall Difficulty",
                      value: route?.difficulty ? `${route?.isOpenRoute ? "0" : route?.difficulty}` : "N/A",
                      icon: <Activity className="w-6 h-6" />,
                    },
                    {
                      label: "Climbing Difficulty",
                      value: route?.climbingDifficulty ? `${route?.isOpenRoute
                        ? "N/A"
                        : route?.climbingDifficulty }` : "N/A",
                      icon: <BadgeAlert className="w-6 h-6" />,
                    },
                    {
                      label: "Technical Difficulty",
                      value: route?.technicalDifficulty ? `${route?.isOpenRoute
                        ? "0"
                        : route?.technicalDifficulty}` : "N/A",
                      icon: <BadgeInfo className="w-6 h-6" />,
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="text-[#e03973] mr-4 mt-1">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#5a5a5e] mb-1">
                          {item.label}
                        </div>
                        <div className="text-2xl font-bold text-[#2C2C2E]">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contribution Card */}

              {/* Place the Contribution Card here */}
              <div
                className="absolute md:-top-[50px] right-0 lg:left-auto lg:right-0 lg:w-[60%] w-[95%] lg:ml-[200px] text-center  px-4"
                id="chevron"
              >
                <div className="relative z-10">
                  <h2 className="text-lg font-semibold text-gray-900 mt-4 md:mt-16 mb-8">
                    <span className=" border-b-4 border-[#f5f5f6] ">
                      CONTRIBUTED BY
                    </span>
                  </h2>
                  <div className="w-[150px] h-[150px] mx-auto my-4">
                    <img
                      src={
                        route?.isOpenRoute
                          ? `/userplaceholder.jpeg`
                          : route?.creatorPicture?.includes("amazonaws") ? route?.creatorPicture : `/userplaceholder.jpeg`
                        }
                        onError={(e: any) => e.target.src = "/userplaceholder.jpeg"}
                      alt="Creator Picture"
                      width={150}
                      height={150}
                      className="rounded-full h-full w-full"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {route?.creatorName ? `${route?.isOpenRoute ? "N/A" : route?.creatorName}` : "N/A"}
                  </h3>
                  <p className="text-gray-800 text-center mt-4 md:mx-10">
                    {route?.creatorInfo ? `${route?.isOpenRoute ? "N/A" : route?.creatorInfo}` : "N/A"}
                    <br />
                    {/* Find contributor on <Link href="https://www.instagram.com/" className="hover:text-[#333] text-[#A23D3B]" target="_blank">{route?.creatorInfo}</Link>. */}
                    {route?.isOpenRoute ? "" : route?.creatorDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center w-full flex-col">
      <div className="text-justify w-[70%] my-8 pl-4 py-2 md:pt-0 border-[#e03973] border-l-4 ">
          {route?.isOpenRoute ? "" : route?.shortDescription}
        </div>
        {!route?.isOpenRoute && (
          <div className={`font-bold text-justify container ${route?.description ? "mb-6 py-2 " : ""}`}>
            {route?.isOpenRoute ? "" : route?.description}
          </div>
        )}
      </div>
      {!route?.isOpenRoute && <div className="lg:container relative pb-8">
        <div className="ribbon mx-auto ">Image Gallery</div>
         <Carousel slides={route?.sliderUrls} />
      </div>}
      <div className="lg:container pb-8 h-full">
        <ManagerWayPointClient routeId={routeId} />
      </div>
    </>
  );
};

export default Map;
