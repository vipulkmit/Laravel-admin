'use client'
import { deleteUser, postData } from '@/apiConfig/interceptors';
import { AlertModal } from '@/components/modal/alert-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

const DeleteAccount = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [togglePassword, setTogglePassword] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        try {
            const loginResponse = await postData("/users/login", { email, password });

            if (loginResponse.data.status === 200) {
                const token = loginResponse.data.data.access_token;
                localStorage.setItem("accessToken", JSON.stringify(token));
                setOpen(true);
            } else {
                localStorage.removeItem("accessToken");
                toast({
                    variant: "destructive",
                    title: "Incorrect Credentials",
                    description: "Please check your email or password, then try again.",
                });
            }
        } catch (error) {
            console.error("Login Error >>>", error);
            toast({
                variant: "destructive",
                title: "Login Error",
                description: "An error occurred during login.",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        setLoading(true);
        try {
            const accessToken = localStorage.getItem("accessToken");
            if (!accessToken) {
                throw new Error("Access token not found");
            }

            const result = await deleteUser("/users", { email, password }, JSON.parse(accessToken));
            console.log({ result })
            if (result.data.code === "P2014") {
                toast({
                    variant: "destructive",
                    title: "Delete Failed",
                    description: `You have created ${result.data.meta.model_a_name} in the app, Please delete it first.`,
                });
            }
            else if (result.status === 200) {
                toast({
                    variant: "success",
                    title: "Account Deleted",
                    description: "Your account has been deleted successfully.",
                });
                localStorage.removeItem("accessToken");
                setEmail("")
                setPassword("")
            } else {
                toast({
                    variant: "destructive",
                    title: "Delete Failed",
                    description: "Failed to delete your account.",
                });
            }
        } catch (error) {
            console.error("Delete Error >>>", error);
            toast({
                variant: "destructive",
                title: "Delete Error",
                description: "An error occurred during account deletion.",
            });
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleLogin();
    };
    const handleToggle = () => setTogglePassword(!togglePassword);

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#fff]">
            <AlertModal
                isOpen={open}
                onClose={() => setOpen(false)}
                onConfirm={handleDelete}
                loading={loading}
            />
            <div className="lg:w-3/5 mx-auto px-4 text-black">
                <p className="text-center mb-8">
                    <strong className="font-medium text-xl ">Delete Your Account</strong>
                    <br /><br />
                    To delete your <span className='font-bold '>Rolling Around</span> account, please enter your email and password below.
                </p>
                <form onSubmit={handleSubmit} className="text-center ">
                    <div className="mb-6">
                        <label htmlFor="email" className=" text-left mb-2 ">Email:</label>
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            placeholder='Enter your email'
                            value={email}
                            autoComplete='off'
                            onChange={(e) => setEmail(e.target.value)}
                            className="mx-auto lg:w-1/3 p-2 rounded-md border !text-black  mt-1"
                        />
                    </div>
                    <div className="mb-6">
                        <div className="relative mx-auto lg:w-1/3">
                            <label htmlFor="password" className=" text-left mb-2">Password:</label>
                            <Input
                                type={togglePassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder='Enter your password'
                                value={password}
                                autoComplete='off'
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full p-2 rounded-md border mt-1"
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 top-6">
                                {togglePassword ? (
                                    <Eye onClick={handleToggle} className="text-gray-500 cursor-pointer w-[20px] mt-1" />
                                ) : (
                                    <EyeOff onClick={handleToggle} className="text-gray-500 cursor-pointer w-[20px] mt-1" />
                                )}
                            </div>
                        </div>
                    </div>
                    <Button
                        type="submit"
                        className="mx-auto lg:w-1/4 mt-8 p-3 rounded-md text-white bg-bgPrimary hover:bg-buttonprimary cursor-pointer"
                        disabled={!email || !password}
                    >
                        {loading ? 'Processing...' : 'Delete Account'}
                    </Button>
                </form>
            </div>

        </div>
    );
};

export default DeleteAccount;