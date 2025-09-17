import CommentsClient from "@/components/comment/commentsClient";
import BreadCrumb from "@/components/breadcrumb";

function Comments() {
  const breadcrumbItems = [{ title: "Comment", link: "/dashboard/comments" }];

  return (
    <>
      <div className="flex-1 space-y-4  p-4 md:p-8 pt-6">
        <BreadCrumb items={breadcrumbItems} />
        <CommentsClient />
      </div>
    </>
  );
}

export default Comments;
