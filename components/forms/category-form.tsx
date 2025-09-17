"use client";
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
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import { useToast } from "../ui/use-toast";
import { getData, patchData, postData } from "@/apiConfig/interceptors";

const formSchema = z.object({
  name: z.string().min(1, { message: "Please enter Category name" }),
  // description: z.string().min(1, { message: "Please enter Description" }),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  id?: string | null
}

export const CategoryForm: React.FC<ProductFormProps> = ({
  id
}) => {
  const router = useRouter();
  const { toast } = useToast();
  const [categoryData, setCategoryData] = useState<any>({})
  const [loading, setLoading] = useState(false);
  const title = id ? "Update category" : "Create category";
  const description = id ? "Edit a category" : "Add a new category";
  const action = id ? "Update" : "Create";

  async function fetchData() {
    try {
      const result = await getData(`/admin/way-categories/${id}`);
      if (result.data.status === 200) {
        setCategoryData(result.data?.data?.wayCategories)
      } else if (result?.data?.status === 400) {

      }
    } catch (error) {
      console.log("error >>>", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [id]);

  const defaultValues = {
      name: "",
    };

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const onSubmit = async (data: ProductFormValues) => {
    try {
      if (!id) {
        setLoading(true);
        const result = await postData("/admin/way-categories/create", data);
        router.push('/dashboard/category')
        toast({
          variant: "success",
          title: "Category Created",
          description: "The category created successfully",

        });
      }
      else {
        setLoading(true);
        const result = await patchData(`/admin/way-categories/${id}`, data);
        router.push('/dashboard/category')
        toast({
          variant: "success",
          title: "Category Updated",
          description: "The category updated successfully",

        });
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

  useEffect(() => {
    if (categoryData) {
      form.setValue("name", categoryData?.name)
      // form.setValue("description", categoryData?.description)
    }
  }, [categoryData])
  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
      </div>
      <Separator />
      <div className="w-full flex justify-center items-center">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 w-1/2 flex flex-col"
          >
            <div className="gap-4 flex flex-col space-y-1">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name <span className="text-red-600 text-[18px] mt-[2px] relative">*</span></FormLabel>
                    <FormControl>
                      <Input
                        disabled={loading}
                        placeholder="Enter Category name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* <FormField
                control={form.control}
                name="description"
                render={({ field }) => {
                  return (
                    <FormItem>
                      <FormLabel>Description <span className="text-[#FF0000] ">*</span></FormLabel>
                      <FormControl>

                        <Textarea
                          disabled={loading}
                          placeholder="Enter Description"
                          {...field}>
                        </Textarea>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              /> */}
            </div>
            <Button disabled={loading} className="ml-auto bg-bgPrimary hover:bg-bgPrimary text-white" type="submit">
              {action}
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
};
