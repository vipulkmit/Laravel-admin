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
import { patchData, postData } from "@/apiConfig/interceptors";
import { Loader } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(1, { message: "Please enter Airline name" }),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  id?: string | null;
  name?: string | null;
}

export const AirlineForm: React.FC<ProductFormProps> = ({
  id,
  name, // Receive name as a prop
}) => {
  const router = useRouter();
  const { toast } = useToast();
  const [airlineData, setAirlineData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const title = id ? "Update Airline" : "Create Airline";
  const description = id ? "Edit a Airline" : "Add a new Airline";
  const action = id ? "Update" : "Create";

  const defaultValues = {
    name: name || "",
  };

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const onSubmit = async (data: ProductFormValues) => {
    try {
      setLoading(true);
      if (!id && !name) {
        const result = await postData("/admin/airlines/create", data);
        router.push('/dashboard/airlines');
        toast({
          variant: "success",
          title: "Airline Created",
          description: "The Airline created successfully",
        });
      } else {
        const result = await patchData(`/admin/airlines/${id}`, data);
        router.push('/dashboard/airlines');
        toast({
          variant: "success",
          title: "Airline Updated",
          description: "The airline updated successfully",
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
    if (airlineData?.name) {
      form.setValue("name", airlineData.name);
    }
  }, [airlineData, form]);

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
                    <FormLabel>
                      Name{" "}
                      <span className="text-red-600 text-[18px] mt-[2px] relative">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        disabled={loading}
                        placeholder="Enter Airline name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button
              disabled={loading}
              className="ml-auto w-[75px] bg-bgPrimary hover:bg-bgPrimary text-white"
              type="submit"
            >
              {loading ? (
                <Loader className="animate-spin pt-1 pb-1 width-[20px] mt-[2px] text-white" />
              ) : (
                action
              )}
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
};
