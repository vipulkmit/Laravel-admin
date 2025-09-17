import BreadCrumb from "@/components/breadcrumb";
import TestimonialSection from "@/components/feedbackCard";

const breadcrumbItems = [{ title: "Feedback", link: "/dashboard/feedback" }];

const Types = () => {
  return (
    <>
       <div className="flex-1 space-y-4  p-4 md:p-8 pt-6 h-[100%] overflow-hidden">
        <BreadCrumb items={breadcrumbItems} />
        <TestimonialSection />
      </div>
    </>
  );
};

export default Types;
