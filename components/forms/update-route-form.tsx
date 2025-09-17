import { z } from "zod";

export const updateRouteFormSchema = z.object({
  name: z.string().min(1, { message: "Please enter route name" }),
  routeData: z.any().optional(),
  distance: z.string().optional(),
  totalAscent: z.string().optional(),
  unplaved: z.string(),
  singleTrack: z.string(),
  // averageTime: z.string(),
  heightPoint: z.string().optional(),
  resupply: z.string(),
  technicalDifficulty: z.string(),
  climbingDifficulty: z.string(),
  sliderUrls: z.array(z.string().min(1, { message: "Please upload an image" })).min(1, { message: "Please upload at least one image" }),
  difficulty: z.string().optional(),
  estimatedDays: z.string().optional(),
  description: z.string(),
  shortDescription: z.string(),
  creatorName: z.string(),
  creatorInfo: z.string(),
  creatorDescription: z.string(),
});

export type UpdateRouteFormValues = z.infer<typeof updateRouteFormSchema>;
