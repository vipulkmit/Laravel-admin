import { z } from "zod";

export const routeFormSchema = z.object({
    name: z.string().min(1, { message: "Please enter route name" }),
    routeData: z.any().refine((data) => {
      const fileExtension = data[0]?.name?.toLowerCase()?.endsWith(".gpx")
      return (data?.gpx || fileExtension) && Object?.keys(data)?.length && data !== undefined && data !== null;
    }, { message: "Please Choose appropriate gpx file" }),
    distance: z.string(),
    totalAscent: z.string(),
    unplaved: z.string(),
    singleTrack: z.string(),
    // averageTime: z.string(),
    heightPoint: z.string(),
    resupply: z.string(),
    technicalDifficulty: z.string(),
    climbingDifficulty: z.string(),
    sliderUrls: z.array(z.string().min(1, { message: "Please upload an image" })).min(1, { message: "Please upload at least one image" }),
    difficulty: z.string(),
    estimatedDays: z.string(),
    description: z.string(),
    shortDescription: z.string(),
    creatorName: z.string(),
    creatorInfo: z.string(),
    creatorDescription:z.string(),
    creatorPicture:z.string(),
  });

  export type RouteFormValues = z.infer<typeof routeFormSchema>;
