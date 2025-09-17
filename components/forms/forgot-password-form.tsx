import React, { useState } from 'react';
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
import { useForm } from "react-hook-form";
import * as z from "zod";
import { postRouteManagerData } from "@/apiConfig/interceptors";
import { useToast } from "../ui/use-toast";
import SpinnerLoader from "../ui/spinnerLoader";
import { Eye, EyeOff } from "lucide-react";
import InputOtp from "../InputOtp";

// Common password validation schema
const passwordSchema = z.string()
    .min(1, { message: "Password is required" })

// Separate schemas for different steps
const sendOtpSchema = z.object({
    email: z
        .string()
        .min(1, { message: "Email is required" })
        .email({ message: "Enter a valid email address" }),
    password: passwordSchema,
    confirm_password: z.string().min(1, { message: "Confirm password is required" }),
}).refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
});

const resetPasswordSchema = z.object({
    email: z
        .string()
        .min(1, { message: "Email is required" })
        .email({ message: "Enter a valid email address" }),
    password: passwordSchema,
    confirm_password: z
        .string()
        .min(1, { message: "Confirm password is required" }),
    otp: z.string().min(1, { message: "OTP is required" }),
}).refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
});

type UserFormValue = z.infer<typeof resetPasswordSchema>;

export default function ForgotPasswordForm() {
    const [loading, setLoading] = useState(false);
    const [togglePassword, setTogglePassword] = useState(false);
    const [toggleConfirmPassword, setToggleConfirmPassword] = useState(false);
    const [showOtp, setShowOtp] = useState(false);

    const defaultValues = {
        email: "",
        password: "",
        confirm_password: "",
        otp: ""
    };

    const form = useForm<UserFormValue>({
        resolver: zodResolver(showOtp ? resetPasswordSchema : sendOtpSchema),
        defaultValues,
    });

    const router = useRouter();
    const { toast } = useToast();

    const sendResetRequest = async (data: UserFormValue) => {
        if (!showOtp) {
            setLoading(true);
            try {
                const result = await postRouteManagerData("/route-manager/forgotPassword", {
                    email: data.email,
                });
                if (result?.status === 200) {
                    setShowOtp(true);
                    toast({
                        variant: "success",
                        title: "OTP sent successfully",
                        description: "Please enter the OTP sent to your email",
                    });
                } else {
                    toast({
                        variant: "destructive",
                        title: result?.message || "Failed to send OTP",
                    });
                }
            } catch (error) {
                toast({
                    variant: "destructive",
                    title: "Error sending OTP",
                    description: "Please try again",
                });
            } finally {
                setLoading(false);
            }
        } else {
            setLoading(true);
            try {
                const result = await postRouteManagerData("/route-manager/resetPassword", {
                    email: data.email,
                    password: data.password,
                    otp: data.otp,
                });
                if (result?.status === 200) {
                    toast({
                        variant: "success",
                        title: "Password reset successfully",
                    });
                    router.push("/routemanager");
                } else {
                    toast({
                        variant: "destructive",
                        title: result?.message || "Failed to reset password",
                    });
                }
            } catch (error) {
                toast({
                    variant: "destructive",
                    title: "Error resetting password",
                    description: "Please try again",
                });
            } finally {
                setLoading(false);
            }
        }
    };

    const handleToggle = () => setTogglePassword(!togglePassword);
    const handleConfirmToggle = () => setToggleConfirmPassword(!toggleConfirmPassword);

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(sendResetRequest)} className="space-y-2 w-full">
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
                                    disabled={loading || showOtp}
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
                            <FormLabel>New Password</FormLabel>
                            <FormControl>
                                <div className="relative flex items-center justify-start w-full">
                                    <Input
                                        className="relative"
                                        type={togglePassword ? "text" : "password"}
                                        placeholder="Enter new password"
                                        disabled={loading}
                                        {...field}
                                    />
                                    {togglePassword ? (
                                        <Eye onClick={handleToggle} className="absolute right-2 max-w-[18px] cursor-pointer" />
                                    ) : (
                                        <EyeOff onClick={handleToggle} className="absolute right-2 max-w-[18px] cursor-pointer" />
                                    )}
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="confirm_password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                                <div className="relative flex items-center justify-start w-full">
                                    <Input
                                        className="relative"
                                        type={toggleConfirmPassword ? "text" : "password"}
                                        placeholder="Confirm new password"
                                        disabled={loading}
                                        {...field}
                                    />
                                    {toggleConfirmPassword ? (
                                        <Eye onClick={handleConfirmToggle} className="absolute right-2 max-w-[18px] cursor-pointer" />
                                    ) : (
                                        <EyeOff onClick={handleConfirmToggle} className="absolute right-2 max-w-[18px] cursor-pointer" />
                                    )}
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {showOtp && (
                    <FormField
                        control={form.control}
                        name="otp"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>OTP</FormLabel>
                                <FormControl >
                                    <InputOtp
                                        value={field.value}
                                        onChange={field.onChange}
                                        disabled={loading}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}

                <div className='!mt-4'>
                    <Button
                        disabled={loading}
                        className="ml-auto w-full text-white bg-bgPrimary hover:bg-buttonprimary"
                        type="submit"
                    >
                        {loading ? <SpinnerLoader /> : showOtp ? "Reset Password" : "Send OTP"}
                    </Button>
                </div>
            </form>
        </Form>
    );
}
