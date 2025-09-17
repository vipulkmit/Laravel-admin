'use client'
import React, { useState } from 'react';
import { AlertTriangle, Eye, EyeOff,Mail, Lock } from 'lucide-react';
import { toast } from "@/components/ui/use-toast";
import { postData } from '@/apiConfig/interceptors';

type AlertModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    loading: boolean;
};
type FormData = {
    email: string;
    password: string;
};

type FormErrors = {
    email?: string;
    password?: string;
};

const AlertModal: React.FC<AlertModalProps> = ({ isOpen, onClose, onConfirm, loading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4 py-8">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
                onClick={!loading ? onClose : undefined} // prevent close on backdrop click if loading
            />
            <div className="relative bg-white rounded-3xl shadow-2xl max-w-md mx-4 w-full">
                <div className="p-8">
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-50 rounded-full flex items-center justify-center">
                            <AlertTriangle className="w-8 h-8 text-red-500" />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                            Confirm Account Deletion
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            This action is permanent and cannot be undone.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            disabled={loading}
                            className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors duration-200 disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onConfirm}
                            disabled={loading}
                            className="flex-1 py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Deleting...' : 'Delete Account'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function DeleteAccountPage() {
    const [formData, setFormData] = useState<FormData>({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateForm = () => {
        const newErrors: FormErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = 'Email address is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name as keyof FormErrors]) {
            setErrors(prev => ({
                ...prev,
                [name]: undefined
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLButtonElement>) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setShowModal(true);
    };

    const handleConfirmDelete = async () => {
        setLoading(true);
        setShowModal(false); // Close modal immediately

        try {
            const response = await postData(`/users/delete`, {
                email: formData.email,
                password: formData.password,
            });

            const data = await response.data;
            console.log({ data })
            toast({
                title: "Account Deleted",
                description: data?.message || "Your account has been successfully removed.",
                variant: "success",
            });

            // Optional: reset form or redirect
        } catch (error: any) {
            const apiMessage = error?.response?.data?.message;

            toast({
                title: "Deletion Failed",
                description: apiMessage || "Something went wrong. Please try again.",
                variant: "destructive",
            });

        } finally {
            setLoading(false);
            setFormData({
                email: '',
                password: ''
            })
        }
    };

    return (
        <div className="h-screen overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-slate-100 relative">
            {/* Background Elements */}
            <div className="absolute pointer-events-none">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-pink-100/20 to-purple-100/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-tr from-blue-100/20 to-cyan-100/20 rounded-full blur-3xl" />
            </div>

            <AlertModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onConfirm={handleConfirmDelete}
                loading={loading}
            />

            <div className="relative flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    {/* Main Card */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-3xl blur-xl opacity-25 group-hover:opacity-40 transition-opacity duration-500" />

                        <div className="relative bg-white/80 backdrop-blur-xl py-10 px-8 shadow-2xl rounded-3xl border border-white/20">
                            <div className="flex justify-center mb-8">
                                <div className="relative group cursor-pointer">
                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300" />
                                    <div className="relative w-20 h-20 bg-gradient-to-br from-white to-gray-50 rounded-2xl flex items-center justify-center shadow-xl   overflow-hidden">
                                        <img
                                            src="/assets/RALogo.png"
                                            alt="Logo"
                                            className="w-18 h-18 "
                                        />
                                    </div>
                                </div>
                            </div>
                            {/* Header */}
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
                                    Delete Your Account
                                </h1>
                                <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                                    We are sorry to see you go. This action will permanently remove your account and all associated data.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {/* Email Field */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-pink-500 transition-colors duration-200" />
                                        </div>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            disabled={loading}
                                            autoComplete="email"
                                            required
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className={`w-full pl-12 pr-4 py-3 bg-white border-2 rounded-2xl shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-4 focus:ring-pink-500/20 transition-all duration-200 ${errors.email
                                                ? 'border-red-300 focus:border-red-500'
                                                : 'border-gray-200 focus:border-pink-500 hover:border-gray-300'
                                                }`}
                                            placeholder="Enter your email address"
                                        />
                                        {errors.email && (
                                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                                <AlertTriangle className="h-5 w-5 text-red-500" />
                                            </div>
                                        )}
                                    </div>
                                    {errors.email && (
                                        <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                                            <AlertTriangle className="h-4 w-4" />
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                {/* Password Field */}
                                <div className="space-y-2">
                                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                                        Current Password
                                    </label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-pink-500 transition-colors duration-200" />
                                        </div>
                                        <input
                                            id="password"
                                            name="password"
                                            disabled={loading}
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete="current-password"
                                            required
                                            value={formData.password}
                                            onChange={handleInputChange}
                                            className={`w-full pl-12 pr-12 py-3 bg-white border-2 rounded-2xl shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-4 focus:ring-pink-500/20 transition-all duration-200 ${errors.password
                                                ? 'border-red-300 focus:border-red-500'
                                                : 'border-gray-200 focus:border-pink-500 hover:border-gray-300'
                                                }`}
                                            placeholder="Enter your current password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-4 focus:outline-none"
                                        >
                                            {!showPassword ? (
                                                <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors duration-200" />
                                            ) : (
                                                <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors duration-200" />
                                            )}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                                            <AlertTriangle className="h-4 w-4" />
                                            {errors.password}
                                        </p>
                                    )}
                                </div>

                                {/* Warning Notice */}
                                <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200/50 rounded-2xl p-4">
                                    <div className="">
                                        <div className="flex flex-col gap-4">
                                            <div className="flex items-start gap-3">
                                                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                                                <div>
                                                    <p className="text-sm font-medium text-red-800 mb-1">
                                                        Permanent Action
                                                    </p>
                                                    <p className="text-sm text-red-700">
                                                        This will permanently delete your account, data, and settings. This action cannot be undone.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                {/* Use invisible AlertTriangle for alignment */}
                                                <AlertTriangle className="h-5 w-5 invisible mt-0.5 flex-shrink-0" />
                                                <div>
                                                    <p className="text-sm font-medium text-red-800 mb-1">
                                                        Note
                                                    </p>
                                                    <p className="text-sm text-red-700">
                                                        User data is deleted automatically when an account is deleted.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="pt-2">
                                    <button
                                        type="button"
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className="w-full relative group py-4 px-6 border border-transparent rounded-2xl shadow-xl text-white font-semibold bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-4 focus:ring-red-500/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                                    >
                                        <span className="relative z-10">
                                            {loading ? 'Processing...' : 'Delete Account'}
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}