import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import RouteFormWrapper from "@/components/route/routeFormWrapper";

interface SingleRouteProps {
  params: { routeId: string }
}

const SingleRoute : React.FC<SingleRouteProps> = ({ params }) => {
  

  return (
    <>
      <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-5">
        <RouteFormWrapper 
          routeId={params.routeId}
        />
      </div>
    </ScrollArea>
    </>
  );
};

export default SingleRoute;
