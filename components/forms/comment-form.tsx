import * as z from "zod";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation"; // corrected import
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
import { useToast } from "@/components/ui/use-toast";
import { getData, patchData } from "@/apiConfig/interceptors";
import { Textarea } from "../ui/textarea";

const formSchema = z.object({
  comment: z.string().min(1, { message: "Please enter comment" }),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  id?: string | null;
}

export const CommentForm: React.FC<ProductFormProps> = ({ id }) => {
  const router = useRouter();
  const { toast } = useToast();
  const [commentData, setCommentData] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const defaultValues = {
    comment: "",
  };

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  async function fetchData() {
    try {
      const result = await getData(`/admin/comments/all`);
      if (result.data.status === 200) {
        setCommentData(result.data?.data?.comments);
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

  useEffect(() => {
    if (commentData) {
      const filteredComment = commentData.filter((item: any) => item.id === id);
      if (filteredComment) {
        form.setValue("comment", filteredComment[0]?.comment);
      }
    }
  }, [commentData]);

  const onSubmit = async (data: ProductFormValues) => {
    try {
      setLoading(true);
      if (id) {
        const result = await patchData(`/admin/comments/${id}`, data);
        if (result?.status === 200) {
          // router.push(`/dashboard/route/view/waypoint/${id}`);
          router.back()
          toast({
            variant: "success",
            title: "Comment Updated",
            description: "The Comment was updated successfully",
          });
        } else {
          toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "There was a problem with your request.",
          });
        }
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

  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title="Update Comment" description="Edit a comment" />
      </div>
      <Separator />
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-10 w-full"
        >
          <div className="md:grid md:grid-cols-3 gap-8 ">
            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Comment <span className="text-[#FF0000]">*</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      disabled={loading}
                      rows={3}
                      placeholder="Enter comment"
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
            className="ml-auto bg-bgPrimary hover:bg-bgPrimary text-white"
            type="submit"
          >
            Update
          </Button>
        </form>
      </Form>
    </>
  );
};
