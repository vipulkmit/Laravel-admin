'use client';
import { useEffect, useState } from "react";
import { Heading } from "@/components/ui/heading";
import { getData } from "@/apiConfig/interceptors";
import { CommentState, useCommentStore, useWayPointStore, WayPointState } from "@/lib/store";
import { Separator } from "../ui/separator";
import { MessageSquare, ThumbsDown, ThumbsUp, User } from "lucide-react";
import { Avatar, AvatarImage } from "../ui/avatar";
import { ScrollArea } from "../ui/scroll-area";
import { timeAgo } from "../../lib/utils";

const WayPointClient = () => {
  const { getComment }: any = useCommentStore(
    (state: CommentState) => ({
      getComment: state.getComment,
    }),
  );
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const { pathname } = window.location;
    const segments = pathname.split('/');
    const lastSegment = segments.pop();
    setId(lastSegment || null);
  }, []);

  const { waypoints, getWaypoints }: any = useWayPointStore((state: WayPointState) => ({
    waypoints: state.waypoints,
    getWaypoints: state.getWaypoints,
  }));

  async function fetchWayPoint() {
    if (id === null) return;

    try {
      const result = await getData(`/admin/way-points/single/${id}`);
      if (result.data.status === 200) {
        getWaypoints(result?.data?.data?.wayPoint);
        getComment(result?.data?.data?.wayPoint?.comments);
      } else if (result?.data?.status === 400) {
        getWaypoints([]);
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  useEffect(() => {
    fetchWayPoint();
  }, [id]); // Only fetch waypoints when id changes

  return (
    <div className="lg:flex gap-6 lg:h-[80vh] p-2 md:p-6 bg-muted/70 rounded-lg">
      <ScrollArea className="rounded-lg overflow-auto bg-white dark:bg-[#09090b] shadow-lg lg:w-1/3 mb-6 lg:mb-0">
        <div className="p-4 space-y-6">
          {/* Waypoint Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <img
                src={waypoints?.way_types?.iconUrl || "/placeholder.webp"}
                alt="way type"
                className="h-16 w-16 rounded-full object-cover border-4 border-gray-200 dark:border-gray-700"
              />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white truncate">
                {waypoints?.name}
              </h2>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-200 leading-relaxed">
              {waypoints?.description}
            </p>

            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-center">
                <ThumbsUp className="h-5 w-5 mr-2 text-blue-500" />
                <span>{waypoints?.likes || 0} Likes</span>
              </div>
              <div className="flex items-center">
                <ThumbsDown className="h-5 w-5 mr-2 text-red-500" />
                <span>{waypoints?.dislikes || 0} Dislikes</span>
              </div>
              <div className="flex items-center">
                <MessageSquare className="h-5 w-5 mr-2 text-green-500" />
                <span>{waypoints?.comments?.length || 0} Comments</span>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Creator Information */}
          <div className="bg-muted/70 rounded-lg p-4 shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <User className="h-5 w-5 mr-2" />
              Creator Information
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex">
                <span className="w-1/4 font-medium text-gray-700 dark:text-gray-100">Name:</span>
                <span className="w-3/4 text-gray-600 dark:text-gray-200 ml-[15px] md:ml-0">
                  {waypoints?.user?.name || 'N/A'}
                </span>
              </div>
              <div className="flex">
                <span className="w-1/4 font-medium text-gray-700 dark:text-gray-100">Address:</span>
                <span className="w-3/4 text-gray-600 dark:text-gray-200 ml-[15px] md:ml-0">
                  {waypoints?.user?.address || 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>

      <div className="rounded-lg lg:w-2/3 bg-white dark:bg-[#080808] shadow-lg p-4">
        <Heading title="Comments" description="Manage Comments"  />
        <Separator className="mb-4 mt-2" />
        <ScrollArea className="h-[calc(100%-80px)] ">
          {waypoints?.comments?.length > 0 ? (
            waypoints.comments.map((comment: any, index: any) => (
              <div key={index} className="mb-4 last:mb-0">
                <div className="bg-muted/70 rounded-lg p-4 shadow">
                  <div className="flex items-start space-x-4">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={comment?.user?.profileImageUrl?.includes("amazonaws") ? comment?.user?.profileImageUrl : "/userplaceholder.jpeg"} />
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-900 dark:text-white">{comment?.user?.name || "NA"}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{timeAgo(comment?.createdAt)}</span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 text-sm">{comment?.comment}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-[55vh] flex items-center justify-center">
              <p className="text-gray-500 dark:text-gray-300">No comments yet</p>
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
};

export default WayPointClient;
