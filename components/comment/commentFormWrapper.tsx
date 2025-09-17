"use client";
import React from "react";
import { CommentForm } from "../forms/comment-form";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

interface CommentFormWrapperProps {
  commentId: string;
}

const CommentFormWrapper: React.FC<CommentFormWrapperProps> = ({
  commentId,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  React.useEffect(() => {
    if (commentId !== "update") {
      router.push("/dashboard/comments");
    }
  }, [commentId, router]);

  return <>{commentId === "update" && <CommentForm id={id} />}</>;
};

export default CommentFormWrapper;
