import { useEffect, useState } from "react";
import * as z from "zod";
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
import { getData, patchData, postData } from "@/apiConfig/interceptors";
import { useToast } from "@/components/ui/use-toast";
import MultiSelect from "../dropdown";
import { Eye, EyeOff, Loader } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

interface RouteOption {
  id: string;
  name: string;
}

const createFormSchema = z.object({
  name: z.string().min(1, "Please enter Route Manager name"),
  email: z.string().email("Please enter a valid email").min(1, "Please enter an email"),
  password: z.string().min(1, "Please enter a password"),
  phoneNo: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be exactly 10 digits")
    .min(1, "Please enter a phone number"),
  accesedRoutes: z.array(z.string()).min(1, "Please select at least one route"),
});

const updateFormSchema = z.object({
  name: z.string().min(1, "Please enter Route Manager name"),
  phoneNo: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be exactly 10 digits")
    .min(1, "Please enter a phone number"),
  accesedRoutes: z.array(z.string()).min(1, "Please select at least one route"),
});

type CreateFormValues = z.infer<typeof createFormSchema>;
type UpdateFormValues = z.infer<typeof updateFormSchema>;

interface RouteManagerFormProps {
  id?: string | null;
}

export const RouteManagerForm: React.FC<RouteManagerFormProps> = ({ id }) => {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [togglePassword, setTogglePassword] = useState(false);

  const title = id ? "Update Route Manager" : "Create Route Manager";
  const description = id ? "Update a Route Manager" : "Add a new Route Manager";
  const action = id ? "Update" : "Create";

  const form = useForm({
    resolver: zodResolver(id ? updateFormSchema : createFormSchema),
    defaultValues: id
      ? { name: "", phoneNo: "", accesedRoutes: [] }
      : { name: "", email: "", password: "", phoneNo: "", accesedRoutes: [] },
  });

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const result = await getData(`/admin/route-manager/tracking-route/all`);
        if (result?.data?.status === 200) {
          setRoutes(result?.data?.data || []);
        }
      } catch (error) {
        console.error("Error fetching routes:", error);
      }
    };

    const fetchExistingData = async () => {
      if (id) {
        try {
          const result = await getData(`/admin/routeManager/${id}`);
          if (result?.data?.status === 200) {
            form.reset(result?.data?.data[0] || {});
          }
        } catch (error) {
          console.error("Error fetching existing data:", error);
        }
      }
    };

    fetchRoutes();
    if (id) fetchExistingData();
  }, [id, form]);

  const onSubmit = async (data: CreateFormValues | UpdateFormValues) => {
    try {
      setLoading(true);
      if (id) {
        await patchData(`/admin/routeManager/${id}`, data);
        toast({ variant: "success", title: "Updated successfully", description: "Route Manager Updated successfully!" });
      } else {
        await postData(`/admin/routeManager/create`, data);
        toast({ variant: "success", title: "Created successfully", description: "Route Manager Created successfully!" });
      }
      router.push("/dashboard/routemanager");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.response?.data?.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Heading title={title} description={description} />
      <Separator />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-2/3 mx-auto mt-12">
          {/* Name and Phone Fields */}
          <div className="grid grid-cols-2 gap-4">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Name <span className="text-red-600 text-[18px] mt-[2px] relative">*</span></FormLabel>
                <FormControl>
                  <Input disabled={loading} placeholder="Enter name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={form.control} name="phoneNo" render={({ field }) => (
              <FormItem>
                <FormLabel>Phone No <span className="text-red-600 text-[18px] mt-[2px] relative">*</span></FormLabel>
                <FormControl>
                  <Input
                    disabled={loading}
                    placeholder="Enter phone number"
                    {...field}
                    onChange={(e) => field.onChange(e.target.value.replace(/[^0-9]/g, ""))}
                    maxLength={10}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          {/* Conditional Fields */}
          {!id && (
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email <span className="text-red-600 text-[18px] mt-[2px] relative">*</span></FormLabel>
                  <FormControl>
                    <Input disabled={loading} placeholder="Enter email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel>Password <span className="text-red-600 text-[18px] mt-[2px] relative">*</span></FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        disabled={loading}
                        placeholder="Enter password"
                        type={togglePassword ? "text" : "password"}
                        {...field}
                      />
                      <div className="absolute inset-y-0 right-2 flex items-center">
                        {togglePassword ? (
                          <Eye onClick={() => setTogglePassword(false)} className="cursor-pointer max-w-[18px]" />
                        ) : (
                          <EyeOff onClick={() => setTogglePassword(true)} className="cursor-pointer max-w-[18px]" />
                        )}
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
          )}

          {/* Routes MultiSelect */}
          <FormField control={form.control} name="accesedRoutes" render={({ field }) => (
            <FormItem>
              <FormLabel>Routes <span className="text-red-600 text-[18px] mt-[2px] relative">*</span></FormLabel>
              <FormControl>
                <MultiSelect
                  options={routes}
                  value={field.value}
                  onChange={field.onChange}
                  disabled={loading}
                  placeholder="Select routes"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className="w-full flex items-center justify-end">
            <Button disabled={loading} className="ml-auto bg-bgPrimary hover:bg-bgPrimary text-white" type="submit">
              {loading ? (
                <Loader className="animate-spin pt-1 pb-1 width-[20px] mt-[2px] text-white" />
              ) : (
                action
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};
