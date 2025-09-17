"use client";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { useToast } from "../ui/use-toast";
import { getData, patchData, postData } from "@/apiConfig/interceptors";
import xml2js from "xml2js";
import { RouteFormValues, routeFormSchema } from "./form-schemas";
import { updateRouteFormSchema } from "./update-route-form";
import { Textarea } from "../ui/textarea";
import { ImageUploader } from "../imageUploader/index";
import SpinnerLoader from "../ui/spinnerLoader";
import { handleOnlyNumbersEnter } from "@/lib/utils";

export const IMG_MAX_LIMIT = 3;

interface ProductFormProps {
  initialData: any | null;
  routeId?: string;
}

export const RouteForm: React.FC<ProductFormProps> = ({
  initialData,
  routeId,
}) => {
  const router = useRouter();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [routeData, setRouteData] = useState<File | undefined>();
  const [loading, setLoading] = useState(false);
  const [parsedData, setParsedData] = useState<any>(null);
  const [creatorImgUrl, setCreatorImgUrl] = useState<string>("");
  const title = routeId !== "new" ? "Edit route" : "Create route";
  const description = routeId !== "new" ? "Edit a route." : "Add a new route";
  const action = routeId !== "new" ? "Save changes" : "Create";
  const [fullImageUrl, setFullImageUrl] = useState("");
  const [techDifficulty, setTechDifficulty] = useState<any>();
  const [climbDifficulty, setClimbDifficulty] = useState<any>();
  const [showRouteDataError, setShowRouteDataError] = useState(false);
  const [images, setImages] = useState<any>([]);
  const [apiImages, setApiImages] = useState<any>([]);
  const [imageUploading, setImageUploading] = useState(false);
  const [isImageChanged, setIsImageChanged] = useState(false);

  const defaultValues = {
    name: "",
    routeData: {},
    sliderUrls: [],
    difficulty: "",
    distance: "",
    estimatedDays: "",
    totalAscent: "",
    unplaved: "",
    singleTrack: "",
    //  averageTime: "",
    heightPoint: "",
    resupply: "",
    technicalDifficulty: "",
    climbingDifficulty: "",
    description: "",
    shortDescription: "",
    creatorName: "",
    creatorInfo: "",
    creatorDescription: "",
    creatorPicture: ""
  };

  useEffect(() => {
    if (Object.keys(initialData).length) {
      form.setValue("name", initialData?.name);
      form.setValue("routeData", initialData?.routeData);
      form.setValue("difficulty", initialData?.difficulty?.toString());
      form.setValue("estimatedDays", initialData?.estimatedDays?.toString());
      form.setValue("totalAscent", initialData?.totalAscent?.toString());
      form.setValue("unplaved", initialData?.unplaved);
      form.setValue("distance", initialData?.distance?.toString());
      form.setValue("singleTrack", initialData?.singleTrack);
      //form.setValue("averageTime", initialData?.averageTime?.toString());
      form.setValue("heightPoint", initialData?.heightPoint?.toString());
      form.setValue("resupply", initialData?.resupply);
      form.setValue("description", initialData?.description);
      form.setValue("technicalDifficulty", initialData?.technicalDifficulty?.toString());
      form.setValue("climbingDifficulty", initialData?.climbingDifficulty);
      form.setValue("shortDescription", initialData?.shortDescription);
      setTechDifficulty(initialData?.technicalDifficulty);
      setClimbDifficulty(initialData?.climbingDifficulty);
      form.setValue("creatorName", initialData?.creatorName);
      form.setValue("creatorInfo", initialData?.creatorInfo);
      form.setValue("creatorDescription", initialData?.creatorDescription);
      setCreatorImgUrl(initialData?.creatorPicture);
      // form.setValue("creatorPicture", initialData?.creatorPicture);
    }
  }, [initialData]);

  const form = useForm<any>({
    resolver: zodResolver(
      Object.keys(initialData).length ? updateRouteFormSchema : routeFormSchema,
    ),
    defaultValues,
    mode: "onChange",
  });

  useEffect(() => {
    if (form?.formState?.errors?.routeData) {
      setShowRouteDataError(true);
    } else {
      setShowRouteDataError(false);
    }
  }, [form?.formState?.errors]);

  async function fetchData() {
    try {
      const result = await getData(`/admin/tracking-route/${routeId}`);
      if (result.data.status === 200) {
        setRouteData(result.data?.data);
      } else if (result?.data?.status === 400) {
        // Handle error case
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  const onSubmit = async (data: RouteFormValues) => {
    if (!parsedData && !initialData) {
      toast({
        variant: "destructive",
        title: "Please select gpx file",
        description: "There was a problem with your request.",
      });
      return false;
    }
    const updateData = {
      ...data,
      routeData: parsedData,
      distance: parseFloat(data.distance as any),
      totalAscent: parseFloat(data.totalAscent as any),
      difficulty: parseFloat(data.difficulty as any),
      estimatedDays: parseInt(data.estimatedDays as any, 10),
      heightPoint: parseInt(data.heightPoint as any, 10),
    };
    if (isImageChanged) {
      updateData.creatorPicture = creatorImgUrl;
    }

    try {
      setLoading(true);
      if (initialData && routeId !== "new") {
        const updatedRecord: { [key: string]: any } = {};
        updatedRecord.name = updateData.name;
        if (routeData && updateData?.routeData) {
          updatedRecord.routeData = updateData.routeData;
        }

        updatedRecord.distance = updateData.distance;
        updatedRecord.totalAscent = updateData.totalAscent;
        updatedRecord.unplaved = updateData.unplaved;
        updatedRecord.singleTrack = updateData.singleTrack;
        // updatedRecord.averageTime = updateData.averageTime;
        updatedRecord.heightPoint = updateData.heightPoint;
        updatedRecord.resupply = updateData.resupply;
        updatedRecord.technicalDifficulty = updateData.technicalDifficulty;
        updatedRecord.climbingDifficulty = updateData.climbingDifficulty;
        updatedRecord.sliderUrls = updateData.sliderUrls;
        updatedRecord.difficulty = updateData.difficulty;
        updatedRecord.estimatedDays = updateData.estimatedDays;
        updatedRecord.description = updateData.description;
        updatedRecord.shortDescription = updateData?.shortDescription;
        updatedRecord.creatorName = updateData.creatorName;
        updatedRecord.creatorInfo = updateData.creatorInfo;
        updatedRecord.creatorDescription = updateData.creatorDescription;
        updatedRecord.creatorPicture = updateData.creatorPicture;
        if (isImageChanged) {
          updatedRecord.creatorPicture = updateData.creatorPicture;
        }
        const result = await patchData(
          `/admin/tracking-route/${routeId}`,
          updatedRecord,
        );
        if (result?.data?.status) {
          toast({
            variant: "success",
            title: "Route Updated",
            description: "The route updated successfully",
          });
          router.push("/dashboard/route");
        }
      } else {
        const result = await postData(
          `/admin/tracking-route/create`,
          updateData,
        );
        if (result?.data?.status === 200) {
          toast({
            variant: "success",
            title: result?.data?.message,
            description: "",
          });
          router.push(`/dashboard/route`);
        } else {
          toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "There was a problem with your request.",
          });
        }
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
      });
    } finally {
      setLoading(false);
    }
  };

  const changeCreatorImage = async (file: File) => {
    setIsImageChanged(true);
    try {
      const blobData = new Blob([file], { type: file.type });
      const formData = new FormData();
      formData.append('file', blobData, file.name);

      const imageData = await postData(`/upload/media`, formData);
      const imageUrl = imageData?.data?.data?.iconUrl;
      setCreatorImgUrl(imageUrl);
      form.setValue("creatorPicture", imageUrl.split('/').pop()); // Set only the filename
      form.trigger("creatorPicture");
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setImageUploading(false);
    }
  };

  const changeMultiImage = (data: File) => {
    setImageUploading(true); // Start the loader
    async function postMedia() {
      try {
        const images = [...apiImages];
        const blobData = new Blob([data], { type: data.type });
        const imageUrl = URL.createObjectURL(blobData);
        setImages((prevImages: any) => [...prevImages, imageUrl]);

        const formData = new FormData();
        formData.append("file", blobData, data.name);
        const imageData: any = await postData(`/upload/media`, formData);
        setApiImages((prevImages: any) => [
          ...prevImages,
          imageData?.data?.data?.iconUrl,
        ]);
        form.setValue("sliderUrls", [
          ...images,
          imageData?.data?.data?.iconUrl,
        ]);
      } catch (error) {
        console.error("Error uploading image:", error);
      }
      finally {
        setImageUploading(false); // Stop the loader
      }
    }
    postMedia();
  };
  useEffect(() => {
    if (apiImages) {
      form.setValue("sliderUrls", [...apiImages]);
    }
  }, [apiImages]);
  useEffect(() => {
    if (initialData) {
      if (initialData?.sliderUrls) {
        const fileNames = initialData.sliderUrls.map((image: string) => {
          // You can change this logic based on your actual requirement
          return image; // This will just use the full URL without splitting
        });
        setImages(initialData?.sliderUrls);
        setApiImages(fileNames);
        form.setValue("sliderUrls", fileNames);
      }
    }
  }, [initialData]);


  useEffect(() => {
    if (initialData) {
      const fileSplitArray: any = initialData?.creatorPicture;
      if (fileSplitArray) {
        const fileName: any = fileSplitArray[fileSplitArray?.length - 1]
        form.setValue("creatorPicture", fileName);
      }
    }
  }, [initialData])

  useEffect(() => {
    fetchData();
  }, []);

  const handleFileRead = (fileData: string | ArrayBuffer | null) => {
    if (fileData) {
      xml2js.parseString(fileData, (err: any, result: any) => {
        if (err) {
          toast({
            variant: "destructive",
            title: "Please add appropriate file",
            description: "There was a problem with your file",
          });
          setParsedData(null);
          setShowRouteDataError(true);
        } else {
          setParsedData(result);
          setShowRouteDataError(false);
        }
      });
    }
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
      </div>
      <Separator />
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 w-full"
        >
          <div className="flex max-[767px]:flex-col">
            <div className="w-[65%] border-r-2 pr-[20px] max-[767px]:border-none max-[767px]:w-full max-[767px]:pr-0">
              <div className="md:grid md:grid-cols-3 gap-2 lg:gap-8 mb-[15px]">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Name <sup className="text-red-600 text-[18px] top-[2px]">*</sup>
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Enter route name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="routeData"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Gpx File <sup className="text-red-600 text-[18px] top-[2px]">*</sup>{" "}
                        <span className="text-green-400 text-xs">
                          {title === "Edit route" &&
                            routeData &&
                            "Already have a file"}
                        </span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          type="file"
                          accept=".gpx"
                          onChange={(
                            e: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const file = e.target.files?.[0];

                            if (file) {
                              setRouteData(file);
                              form.setValue("routeData", [
                                {
                                  name: file.name,
                                  coordinates: { lat: 0, lon: 0 },
                                },
                              ]);
                              const reader = new FileReader();
                              reader.onload = (event: any) => {
                                handleFileRead(event.target.result);
                              };
                              reader.readAsText(file);
                            }
                          }}
                        />
                      </FormControl>
                      {showRouteDataError && (
                        <FormMessage>
                          Please choose a valid GPX file.
                        </FormMessage>
                      )}
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="distance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Distance (KM)
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Enter Distance"
                          {...field}
                          type="text"
                          inputMode="decimal"
                          onKeyDown={(e: any) => handleOnlyNumbersEnter(e)}
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="md:grid md:grid-cols-3 gap-2 lg:gap-8  mb-[15px]">
                <FormField
                  control={form.control}
                  name="totalAscent"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Total Ascent (M){" "}
                        {/* <sup className="text-destructive">*</sup> */}
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          inputMode="decimal"
                          onKeyDown={(e: any) => handleOnlyNumbersEnter(e)}
                          placeholder="Ascent"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="unplaved"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Unpaved (%)
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Unpaved"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="singleTrack"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Single Track (%){" "}
                        {/* <sup className="text-destructive">*</sup> */}
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Single track"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="md:grid md:grid-cols-3 gap-2 lg:gap-8 mb-[15px]">
                <FormField
                  control={form.control}
                  name="difficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Overall Difficulty
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Difficulty"
                          {...field}
                          onKeyDown={(e: any) => handleOnlyNumbersEnter(e)}
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="heightPoint"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Highest Point (M){" "}
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Highest point"
                          {...field}
                          onKeyDown={(e: any) => handleOnlyNumbersEnter(e)}
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="resupply"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Resupply
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Resupply"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="md:grid md:grid-cols-3 gap-2 lg:gap-8 mb-[15px]">
                <FormField
                  control={form.control}
                  name="climbingDifficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Climbing Difficulty{" "}
                        {/* <sup className="text-destructive">*</sup> */}
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Climbing Difficulty"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />


                <FormField
                  name="technicalDifficulty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Technical Difficulty{" "}
                        {/* <sup className="text-destructive">*</sup> */}
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Technical Difficulty"
                          {...field}
                          onKeyDown={(e: any) => handleOnlyNumbersEnter(e)}
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  name="estimatedDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Esimated Days{" "}
                        {/* <sup className="text-destructive">*</sup> */}
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Esimated Days"
                          {...field}
                          onKeyDown={(e: any) => handleOnlyNumbersEnter(e)}
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="md:grid md:grid-cols-3 gap-2 lg:gap-8  mb-[15px]">

                <FormField
                  control={form.control}
                  name="creatorName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Route Creator
                      </FormLabel>
                      <FormControl>
                        <Input
                          disabled={loading}
                          placeholder="Enter your Name"
                          {...field}
                          type="text"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="creatorPicture"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Creator Picture
                        <span className="text-green-400 text-xs ml-1.5">
                          {title === "Edit route" &&
                            creatorImgUrl &&
                            "Already have picture"}
                        </span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type='file'
                          accept=".png, .jpg, .jpeg"
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              changeCreatorImage(file);
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

              </div>
              <div className="w-full md:flex md:flex-row gap-8 max-[767px]:w-full max-[767px]:pl-0">
                <div className="w-full md:w-[50%]">
                  <FormField
                    control={form.control}
                    name="creatorInfo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Creator Information{" "}
                          {/* <sup className="text-destructive">*</sup> */}
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            disabled={loading}
                            placeholder="Enter your information"
                            {...field}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-[100%] md:w-[50%] mb-[15px]">
                  <FormField
                    control={form.control}
                    name="creatorDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Creator Description
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            disabled={loading}
                            placeholder="Enter your description"
                            {...field}
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className="w-[100%] md:w-[100%]  mb-[15px]">
                <FormField
                  control={form.control}
                  name="sliderUrls"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Images <sup className="text-red-600 text-[18px] top-[2px]">*</sup>
                      </FormLabel>
                      <FormControl>
                        <div className="flex">
                          <ImageUploader
                            changeImage={changeMultiImage}
                            form={form}
                            toast={toast}
                            fullImageUrl={fullImageUrl}
                            multiple={true}
                            images={images}
                            setImages={setImages}
                            apiImages={apiImages}
                            setApiImages={setApiImages}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <div className="w-[35%] pl-[20px] max-[767px]:w-full max-[767px]:pl-0">
              <div className="w-[100%] md:w-[100%]">
                <FormField
                  control={form.control}
                  name="shortDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Short Description{" "}
                        {/* <sup className="text-destructive">*</sup> */}
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          disabled={loading}
                          placeholder="Short Description"
                          {...field}
                          rows={4}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-[100%] md:w-[100%] mt-[15px]">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Description
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          disabled={loading}
                          placeholder="Description"
                          {...field}
                          rows={8}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </div>

          <Button
            disabled={loading || showRouteDataError || imageUploading}
            className="ml-auto bg-bgPrimary hover:bg-bgPrimary text-white w-[130px]"
            type="submit"
          >
            {loading ? <SpinnerLoader /> : action}
          </Button>
        </form >
      </Form >
    </>
  );
};
