"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { getData } from "@/apiConfig/interceptors";
import { timeAgo } from "../../lib/utils";
import SpinnerLoader from "../ui/spinnerLoader";
import { Loader } from "lucide-react";

interface Feedback {
  id: string;
  userId: string;
  user: {
    name: string;
    profileImageUrl: string;
  };
  feedback: string;
  createdAt: string;
}

interface FeedbackResponse {
  total: number;
  feedbacks: Feedback[];
}

const TestimonialSection: React.FC = React.memo(() => {
  const parentRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [isFetching, setIsFetching] = useState(true);
  const [allFeedBacks, setAllFeedBacks] = useState<FeedbackResponse>({
    total: 0,
    feedbacks: [],
  });
  const [expandedFeedbackId, setExpandedFeedbackId] = useState<string | null>(null);

  const fetchData = useCallback(async (currentPage: number) => {
    try {
      setIsFetching(true);
      const result = await getData(`/admin/feedback/all?limit=${limit}&page=${currentPage}`);
      if (result.data.status === 200) {
        const fetchedFeedbacks = result?.data?.data.feedbacks;
        setAllFeedBacks(prev => ({
          total: result?.data?.data.total,
          feedbacks: currentPage === 1 ? fetchedFeedbacks : [...prev.feedbacks, ...fetchedFeedbacks],
        }));
      } else if (result?.data?.status === 400) {
        setAllFeedBacks({ total: 0, feedbacks: [] });
      }
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
      setAllFeedBacks({ total: 0, feedbacks: [] });
    } finally {
      setIsFetching(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchData(page);
  }, [fetchData, page]);

  useEffect(() => {
    if (allFeedBacks?.feedbacks?.length > 20 && parentRef.current) {
      parentRef.current.scrollTo({ behavior: 'smooth', top: parentRef.current.scrollHeight });
    }
  }, [allFeedBacks]);

  const handleCardClick = useCallback((id: string) => {
    setExpandedFeedbackId(prev => (prev === id ? null : id));
  }, []);

  const handleLoadMore = useCallback(() => {
    if (allFeedBacks?.feedbacks?.length < allFeedBacks.total) {
      setPage(prevPage => prevPage + 1);
    }
  }, [allFeedBacks?.feedbacks?.length, allFeedBacks.total]);

  return (
    <div className="h-[100%] overflow-auto mt-[-16px] hide-scrollbar">
      <div style={{ width: "100%", position: "relative", zoom: "90%" }}>
        <section className="py-2 relative">
          <div>
            <div className="sticky top-0 text-center z-10 py-4">
              <h2 className="text-3xl font-bold text-primary">
                {allFeedBacks?.total > 1 ? "Feedbacks" : "Feedback"}
                {allFeedBacks?.total > 0 && ` (${allFeedBacks?.total})`}
              </h2>
            </div>
            <div className="custom-scrollbar overflow-auto" ref={parentRef}>
              <div className={`space-y-6 pb-8 h-[73vh]`}>
                {isFetching ? (
                  <div className="flex justify-center items-center h-full">
                    <Loader className="animate-spin h-8 w-8 text-gray-800" />
                  </div>
                ) : allFeedBacks?.feedbacks?.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-1 p-4">
                    {allFeedBacks?.feedbacks?.map(
                      (item: Feedback, index: number) => (
                        <div
                          key={index}
                          className={`bg-white rounded-lg shadow-lg p-4 m-2 min-h-[100px] cursor-pointer border border-gray-200 ${
                            expandedFeedbackId === item?.id
                              ? "h-auto"
                              : "h-[100px]"
                          }`}
                        >
                          <div className="flex items-center">
                            <div className="rounded-full h-10 w-10 flex items-center justify-center">
                              {
                                <img
                                  src={
                                    item?.user?.profileImageUrl?.includes(
                                      "amazonaws",
                                    )
                                      ? item?.user?.profileImageUrl
                                      : "/userplaceholder.jpeg"
                                  }
                                  alt="profile"
                                  className="w-6 h-6 rounded-full text-gray-500"
                                />
                              }
                            </div>
                            <div className="ml-4 flex flex-row justify-between w-full">
                              <h3 className="text-lg font-bold text-gray-800">
                                {item?.userId ? item?.user?.name || "NA" : "Deleted User"}
                              </h3>
                              <div className="flex items-center mt-1 text-black">
                                <p className="text-black">
                                  {item?.userId ? timeAgo(item?.createdAt) : ""}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-start space-x-2 justify-between w-full">
                            <p
                              className={`text-gray-600 max-w-[98%] w-[85%] text-sm text-justify mt-2 text-ellipsis overflow-hidden ${
                                expandedFeedbackId === item?.id
                                  ? "whitespace-normal"
                                  : "whitespace-nowrap"
                              } w-[85%] md:w-[100%]`}
                            >
                              {item?.feedback}
                              {item?.feedback?.length > 50 &&
                                expandedFeedbackId === item?.id && (
                                  <button
                                    onClick={() => handleCardClick(item?.id)}
                                    className="text-bgPrimary text-sm inline-block ml-3 text-right"
                                  >
                                    {expandedFeedbackId === item?.id
                                      ? "Show Less"
                                      : "Read More"}
                                  </button>
                                )}
                            </p>
                            {item?.feedback?.length > 50 &&
                              expandedFeedbackId !== item?.id && (
                                <button
                                  onClick={() => handleCardClick(item?.id)}
                                  className="text-bgPrimary text-sm mt-2 inline-block min-w-[15%] w-[129px] ml-auto text-right"
                                >
                                  {expandedFeedbackId === item?.id
                                    ? "Show Less"
                                    : "Read More"}
                                </button>
                              )}
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                ) : (
                  <div className="flex justify-center items-center h-full text-gray-500">
                    No feedback found
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        {!isFetching &&
          allFeedBacks?.feedbacks?.length < allFeedBacks?.total && (
            <div className="flex justify-center">
              <button
                onClick={handleLoadMore}
                className="px-4 py-2 bg-slate-800 text-white rounded-lg"
              >
                Load More
              </button>
            </div>
          )}
      </div>
    </div>
  );
});

TestimonialSection.displayName = 'TestimonialSection';

export default TestimonialSection;