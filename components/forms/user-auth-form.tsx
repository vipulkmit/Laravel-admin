"use client";;
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { postData } from "@/apiConfig/interceptors";
import { useToast } from "../ui/use-toast";
import SpinnerLoader from "../ui/spinnerLoader";
import { Eye } from "lucide-react";
import { EyeOff } from "lucide-react";

const formSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Enter a valid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});

type UserFormValue = z.infer<typeof formSchema>;

export default function UserAuthForm() {
  const [loading, setLoading] = useState(false);
  const [togglePassword, setTogglePassword] = useState(false);
  const defaultValues = {
    email: "",
    password: "",
  };
  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });
  const router = useRouter();
  const { toast } = useToast();

    const isLogin = typeof window !== "undefined" ? localStorage.getItem("accessToken"):null;
    if (isLogin) {
      router.push("/dashboard/user");
    }

  const onSubmit = async (data: UserFormValue) => {
    setLoading(true);
    try {
      const result = await postData("/users/login", data);
      if (result?.data?.status === 200) {
        const { access_token, name, email, isAdmin } = result?.data?.data;
        if (!isAdmin) {
          toast({
            variant: "destructive",
            title: "You are not authorized to login here",
            description: "",
          });
          return false;
        }
        localStorage.setItem("accessToken", JSON.stringify(access_token));
        localStorage.setItem(
          "userData",
          JSON.stringify({ email: email, name: name }),
        );
        toast({
          variant: "success",
          title: result?.data?.message,
          // description: "Logged In successfully",
        });
        router.push("/dashboard/user");
      } else {
        toast({
          variant: "destructive",
          title: result?.data?.message,
          description: "",
        });
      }
    } catch (error) {
      console.log("error", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => setTogglePassword(!togglePassword);

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-2 w-full"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    disabled={loading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative flex items-center justify-start w-full">
                    <Input
                      className="relative"
                      type={togglePassword ? "text" : "password"}
                      placeholder="Enter your password"
                      disabled={loading}
                      {...field}
                    />
                      {togglePassword ? (
                        <Eye onClick={handleToggle} className="absolute right-2 max-w-[18px] cursor-pointer"/>
                      ) : (
                        <EyeOff onClick={handleToggle} className="absolute right-2 max-w-[18px] cursor-pointer" />
                      )}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button disabled={loading} className="ml-auto w-full text-white bg-bgPrimary hover:bg-buttonprimary" type="submit">
            {loading ? <SpinnerLoader /> : "Login"}
          </Button>
        </form>
      </Form>
    </>
  );
}
