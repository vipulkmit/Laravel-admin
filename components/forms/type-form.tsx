import * as z from "zod";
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { useToast } from "@/components/ui/use-toast";
import { getData, patchData, postData } from "@/apiConfig/interceptors";
import { Pencil, Plus, Loader, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

const formSchema = z.object({
  name: z.string().min(1, { message: "Please enter Type name" }),
  wayCategoriesId: z.string().min(1, { message: "Please enter Way Categories Id" }),
  iconUrl: z.string().nullable().optional(),
  definition: z.string().nullable().optional(),
  commonUses: z.string().nullable().optional(),
  keyTraits: z.array(z.string()).default([]),
  descriptionTitle: z.string().default(""),
  isEyeIcon: z.boolean().default(false),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  id?: string | null;
}

export const TypeForm: React.FC<ProductFormProps> = ({
  id,
}) => {
  const router = useRouter();
  const { toast } = useToast();
  const [typeData, setTypeData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [categoryData, setCategoryData] = useState<any>({})
  const [categories, setCategories] = useState<any[]>([]);
  const [imgUrl, setImgUrl] = useState<string>("")
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [fullImageUrl, setFullImageUrl] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [isImageChanged, setIsImageChanged] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const title = id ? "Update type" : "Create type";
  const description = id ? "Edit a type" : "Add a new type";
  const action = id ? "Update" : "Create";

  async function fetchData() {
    try {
      const result = await getData(`/admin/way-types/${id}`);
      if (result.data.status === 200) {
        setTypeData(result.data?.data?.wayType);
        setCategoryData(result.data?.data?.wayCategories)
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }
  async function fetchCategories() {
    try {
      const result = await getData(`/admin/way-categories/all`);
      if (result.data.status === 200) {
        setCategories(result?.data?.data?.wayCategories);
      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  useEffect(() => {
    if (typeData) {
      form.setValue("name", typeData?.name)
      setSelectedCategoryId(typeData?.wayCategories?.id)
      setImgUrl(typeData?.iconUrl)
      setFullImageUrl(typeData?.iconUrl)
      form.setValue("definition", typeData?.definition || null)
      form.setValue("commonUses", typeData?.commonUses || null)
      form.setValue("keyTraits", typeData?.keyTraits || [])
      form.setValue("descriptionTitle", typeData?.descriptionTitle || "")
      form.setValue("isEyeIcon", typeData?.isEyeIcon || false)
    }
  }, [typeData])

  const changeImage = (data: File) => {
    setImageUploading(true);
    setIsImageChanged(true);
    async function postMedia() {
      try {
        // Use the file directly instead of creating a new blob
        const imageUrl = URL.createObjectURL(data);
        setFullImageUrl(imageUrl);

        const formData = new FormData();
        formData.append('file', data, data.name);

        const imageData = await postData(`/upload/media`, formData);
        setImgUrl(imageData?.data?.data?.iconUrl);
      } catch (error) {
        console.error("Error uploading image:", error);
      } finally {
        setImageUploading(false);
      }
    }
    postMedia();
  };

  useEffect(() => {
    if (imgUrl && isImageChanged) {
      form.setValue("iconUrl", imgUrl)
    }
  }, [imgUrl, isImageChanged])

  useEffect(() => {
    fetchCategories();
  }, []);


  const defaultValues = {
    name: "",
    wayCategoriesId: "",
    definition: null,
    commonUses: null,
    keyTraits: [],
    descriptionTitle: "",
    isEyeIcon: false,
  };

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const onSubmit = async (data: ProductFormValues) => {
    try {
      setLoading(true);

      const payload = {
        name: data.name,
        wayCategoriesId: data.wayCategoriesId,
        definition: data.definition,
        commonUses: data.commonUses,
        keyTraits: data.keyTraits,
        descriptionTitle: data.descriptionTitle,
        isEyeIcon: data.isEyeIcon,
        ...(isImageChanged && imgUrl ? { iconUrl: imgUrl } : {})
      };

      if (!id) {
        const result = await postData("/admin/way-types/create", payload);
        router.push("/dashboard/type");
        toast({
          variant: "success",
          title: "Type Created",
          description: "The type created successfully",
        });
      } else {
        const result = await patchData(`/admin/way/types/${id}`, payload);
        router.push("/dashboard/type");
        toast({
          variant: "success",
          title: "Type Updated",
          description: "The type updated successfully",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeData) {
      form.setValue("name", typeData?.name);
      form.setValue("wayCategoriesId", typeData?.wayCategoriesId);
      form.setValue("definition", typeData?.definition || null);
      form.setValue("commonUses", typeData?.commonUses || null);
      form.setValue("keyTraits", typeData?.keyTraits || []);
      form.setValue("descriptionTitle", typeData?.descriptionTitle || "");
      form.setValue("isEyeIcon", typeData?.isEyeIcon || false);
    }
  }, [typeData, form]);
  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
      </div>
      <Separator />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10 w-full flex flex-col items-center ">
          <div className="md:grid md:grid-row-1 gap-4 lg:flex lg:flex-col w-full md:w-1/2 ">
            <FormField
              control={form.control}
              name="iconUrl"
              render={({ field }) => (
                <FormItem>
                  <div className="w-full text-center">
                    <FormLabel>Upload Image <span className="text-red-600 text-[18px] top-[2px] relative">*</span></FormLabel>
                  </div>
                  <FormControl>
                    <div className="!mt-2 flex rounded-lg">
                      <div className="avatar-upload max-w-205 mx-auto relative">
                        <div className="avatar-edit absolute top-0 z-10 right-0">
                          <input
                            type='file'
                            id="imageUpload"
                            accept=".png, .jpg, .jpeg"
                            className="hidden"
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                changeImage(file);
                              }
                            }}
                          />
                          <label
                            htmlFor="imageUpload"
                            className="inline-block w-[30px] h-[30px] rounded-full bg-white border border-transparent shadow-md cursor-pointer transition duration-200 ease-in-out hover:bg-gray-200  "
                          >
                            <div className='flex justify-center items-center '>
                              {imageUploading ? (
                                <Loader className="animate-spin pt-1 pb-1 width-[20px] mt-[2px] text-black" />
                              ) : title === "Create type" ? (
                                <Plus className="pt-1 pb-1 width-[20px] mt-[2px] text-black" />
                              ) : (
                                <Pencil className="pt-1 pb-1 width-[20px] mt-[2px] text-black" />
                              )}
                            </div>
                          </label>
                        </div>
                        <div className="avatar-preview w-[80px] h-[80px] rounded-full relative border-4 border-gray-200 shadow-md">
                          <label htmlFor="imageUpload">
                            <div
                              id="imagePreview"
                              className="rounded-full bg-cover bg-center w-full h-full cursor-pointer"
                              style={{ backgroundImage: `url(${fullImageUrl ? fullImageUrl : '/placeholder.webp'})` }}
                            ></div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </FormControl>
                  <div className="text-center w-full">
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            <div className="flex justify-center items-center flex-col gap-4 ">
              <div className="w-full ">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Type Name <span className="text-red-600 text-[18px] top-[2px] relative">*</span></FormLabel>
                      <FormControl>
                        <Input className="mt-2" disabled={loading} placeholder="Enter Type name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <div className="w-full ">
              <FormField
                control={form.control}
                name="wayCategoriesId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Select Category <span className="text-red-600 text-[18px] top-[2px] relative">*</span></FormLabel>
                    <Select onValueChange={(i) => {
                      form.setValue("wayCategoriesId", i)
                      form.trigger("wayCategoriesId")
                    }}>
                      <SelectTrigger>
                        <SelectValue placeholder={selectedCategoryId ? categories?.find(i => i.id === selectedCategoryId)?.name : "Select Category"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {categories?.map((i: any) => {
                            return (
                              <SelectItem value={i?.id} key={i?.id}>{i?.name}</SelectItem>
                            )
                          })}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="w-full ">
              <FormField
                control={form.control}
                name="definition"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Definition</FormLabel>
                    <FormControl>
                      <Input className="mt-2" disabled={loading} placeholder="Enter definition" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="w-full ">
              <FormField
                control={form.control}
                name="commonUses"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Common Uses</FormLabel>
                    <FormControl>
                      <Input className="mt-2" disabled={loading} placeholder="Enter common uses" {...field} value={field.value || ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="w-full ">
              <FormField
                control={form.control}
                name="keyTraits"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Key Traits</FormLabel>
                    <FormControl>
                      <div className="mt-2">
                        <div className="flex flex-wrap gap-2 mb-2 min-h-[42px] p-2 border rounded-md">
                          {field.value && field.value.length > 0 ? (
                            field.value.map((trait, index) => (
                              <Badge key={index} variant="secondary" className="flex items-center gap-1">
                                {trait}
                                <X
                                  className="h-3 w-3 cursor-pointer hover:text-red-500"
                                  onClick={() => {
                                    const newTraits = field.value.filter((_, i) => i !== index);
                                    field.onChange(newTraits);
                                  }}
                                />
                              </Badge>
                            ))
                          ) : (
                            <span className="text-gray-500 text-sm">No traits added yet</span>
                          )}
                        </div>
                        <Input
                          disabled={loading}
                          placeholder="Type and press Enter to add a trait"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && tagInput.trim()) {
                              e.preventDefault();
                              const newTraits = [...(field.value || []), tagInput.trim()];
                              field.onChange(newTraits);
                              setTagInput("");
                            }
                          }}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="w-full ">
              <FormField
                control={form.control}
                name="descriptionTitle"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Description Title</FormLabel>
                    <FormControl>
                      <Input className="mt-2" disabled={loading} placeholder="Enter description title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="w-full ">
              <FormField
                control={form.control}
                name="isEyeIcon"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Eye Icon</FormLabel>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={loading}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="w-full flex flex-end">
            <div className="md:w-[75%] w-full flex">
              <Button
                disabled={loading || imageUploading}
                className="ml-auto bg-bgPrimary hover:bg-bgPrimary text-white"
                type="submit"
              >
                {action}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
};
