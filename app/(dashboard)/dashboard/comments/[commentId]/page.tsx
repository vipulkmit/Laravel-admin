import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import CommentFormWrapper from "@/components/comment/commentFormWrapper";

interface SingleCommentProps {
  params: { commentId: string };
}

const SingleComment: React.FC<SingleCommentProps> = ({ params }) => {
  return (
    <>
      <ScrollArea className="h-full">
        <div className="flex-1 space-y-4 p-5">
          {/* <BreadCrumb items={breadcrumbItems} /> */}
          <CommentFormWrapper commentId={params.commentId} />
        </div>
      </ScrollArea>
    </>
  );
};

export default SingleComment;
