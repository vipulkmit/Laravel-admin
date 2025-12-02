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
import { getData, patchData, postData, deleteData } from "@/apiConfig/interceptors";
import { Textarea } from "@/components/ui/textarea";
import { AlertModal } from "@/components/modal/alert-modal";
import { Trash } from "lucide-react";

const formSchema = z.object({
   title: z.string().min(1, { message: "Please enter title" }),
   description: z.string().optional(),
});

type CreditFormValues = z.infer<typeof formSchema>;

interface CreditFormProps {
   id?: string | null;
}

export const CreditForm: React.FC<CreditFormProps> = ({
   id,
}) => {
   const router = useRouter();
   const { toast } = useToast();
   const [creditData, setCreditData] = useState<any>({});
   const [loading, setLoading] = useState(false);
   const [open, setOpen] = useState(false);
   const [deleteLoading, setDeleteLoading] = useState(false);

   const title = id ? "Update credit" : "Create credit";
   const description = id ? "Edit a credit" : "Add a new credit";
   const action = id ? "Update" : "Create";

   async function fetchData() {
      try {
         const result = await getData(`/admin/credits/${id}`);
         if (result.data.status === 200) {
            // Handle different possible response structures
            const data = result.data?.data;
            if (data?.credit) {
               setCreditData(data.credit);
            } else {
               setCreditData(data);
            }
         } else if (result?.data?.status === 400) {
            // Handle error case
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

   const defaultValues = {
      title: "",
      description: "",
   };

   const form = useForm<CreditFormValues>({
      resolver: zodResolver(formSchema),
      defaultValues,
   });

   const onSubmit = async (data: CreditFormValues) => {
      try {
         setLoading(true);
         if (!id) {
            const result = await postData("/admin/credits", data);
            router.push('/dashboard/credits');
            toast({
               variant: "success",
               title: "Credit Created",
               description: "The credit created successfully",
            });
         } else {
            const result = await patchData(`/admin/credits/${id}`, data);
            router.push('/dashboard/credits');
            toast({
               variant: "success",
               title: "Credit Updated",
               description: "The credit updated successfully",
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

   const onDelete = async () => {
      try {
         setDeleteLoading(true);
         const result = await deleteData(`/admin/credits/${id}`);
         if (result?.data?.status === 200 || result?.status === 200) {
            toast({
               variant: "success",
               title: "Credit Deleted",
               description: "The credit deleted successfully",
            });
            setOpen(false);
            router.push('/dashboard/credits');
         } else {
            toast({
               variant: "destructive",
               title: "Error",
               description: "There was a problem with your request.",
            });
         }
      } catch (error) {
         toast({
            variant: "destructive",
            title: "Error",
            description: "There was a problem with your request.",
         });
      } finally {
         setDeleteLoading(false);
      }
   };

   useEffect(() => {
      if (creditData && Object.keys(creditData).length > 0) {
         form.setValue("title", creditData?.name || creditData?.title || "");
         form.setValue("description", creditData?.description || "");
      }
   }, [creditData]);

   return (
      <>
         <AlertModal
            isOpen={open}
            onClose={() => setOpen(false)}
            onConfirm={onDelete}
            loading={deleteLoading}
            title="Are you sure you want to delete this credit?"
            description={creditData?.name || creditData?.title ? `This will delete the credit for "${creditData?.name || creditData?.title}".` : ""}
         />
         <div className="flex items-center justify-between">
            <Heading title={title} description={description} />
            {id && (
               <Button
                  disabled={loading || deleteLoading}
                  variant="destructive"
                  size="sm"
                  onClick={() => setOpen(true)}
               >
                  <Trash className="h-4 w-4" />
               </Button>
            )}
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
                        name="title"
                        render={({ field }) => (
                           <FormItem>
                              <FormLabel>Name <span className="text-red-600 text-[18px] mt-[2px] relative">*</span></FormLabel>
                              <FormControl>
                                 <Input
                                    disabled={loading}
                                    placeholder="Enter name"
                                    {...field}
                                 />
                              </FormControl>
                              <FormMessage />
                           </FormItem>
                        )}
                     />
                     <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                           <FormItem>
                              <FormLabel>Reason for credit</FormLabel>
                              <FormControl>
                                 <Textarea
                                    disabled={loading}
                                    placeholder="Enter reason for credit"
                                    {...field}
                                    rows={4}
                                 />
                              </FormControl>
                              <FormMessage />
                           </FormItem>
                        )}
                     />
                  </div>
                  <Button disabled={loading || deleteLoading} className="ml-auto bg-bgPrimary hover:bg-bgPrimary text-white" type="submit">
                     {action}
                  </Button>
               </form>
            </Form>
         </div>
      </>
   );
};

