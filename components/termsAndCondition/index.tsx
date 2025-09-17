'use client';
import * as z from 'zod';
import { useEffect, useState } from 'react';
import { getData, patchData, postData } from '@/apiConfig/interceptors';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import {
    BtnBold,
    BtnBulletList,
    BtnItalic,
    BtnLink,
    BtnNumberedList,
    BtnStrikeThrough,
    BtnStyles,
    BtnUnderline,
    Editor,
    EditorProvider,
    HtmlButton,
    Separator,
    Toolbar,
} from 'react-simple-wysiwyg';
import { Form, FormField, FormMessage } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { toast } from '../ui/use-toast';

const formSchema = z.object({
    termsConditionHtmlText: z.string().min(1, { message: 'Please enter Terms and Conditions' }),
});

interface TermsData {
    id?: string;
    termsConditionHtmlText: string;
}

const TermsAndConditions = () => {
    const [terms, setTerms] = useState<TermsData>({ termsConditionHtmlText: '' });
    const [termsId, setTermsId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true); // Added loading state
    const router = useRouter();

    const form = useForm<TermsData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            termsConditionHtmlText: '',
        },
    });

    // Fetch data from the API
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true); // Start loading
            try {
                const result = await getData('/admin/terms-privacy-policy');
                if (result.status === 200 && result.data?.data?.termsPrivacyPolicy) {
                    const policy = result.data.data.termsPrivacyPolicy;
                    setTerms(policy);
                    setTermsId(policy.id || null);
                    form.setValue('termsConditionHtmlText', policy.termsConditionHtmlText);
                } else {
                    setTerms({ termsConditionHtmlText: '' });
                    setTermsId(null);
                }
            } catch (error) {
                console.error('Fetch error >>>', error);
                setTerms({ termsConditionHtmlText: '' });
                setTermsId(null);
                toast({
                    variant: 'destructive',
                    title: 'Fetch Error',
                    description: 'An error occurred while fetching data.',
                });
            } finally {
                setLoading(false); // End loading
            }
        };

        fetchData();
    }, [form]);

    // Handle form submission
    const onSubmit = async (data: TermsData) => {
        try {
            let result;
            if (termsId) {
                result = await patchData(`/admin/terms-privacy-policy/${termsId}`, data);
                if (result.data?.status === 200) {
                    const policy = result.data.data.termsPrivacyPolicy;
                    setTerms(policy);
                    toast({
                        variant: 'success',
                        title: 'Updated',
                        description: 'Terms and Conditions updated successfully.',
                    });
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Update Error',
                        description: 'Failed to update Terms and Conditions.',
                    });
                }
            } else {
                result = await postData('/admin/terms-privacy-policy/create', data);
                if (result.data?.status === 200) {
                    const policy = result.data.data.termsPrivacyPolicy;
                    setTerms(policy);
                    toast({
                        variant: 'success',
                        title: 'Created',
                        description: 'Terms and Conditions created successfully.',
                    });
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Create Error',
                        description: 'Failed to create Terms and Conditions.',
                    });
                }
            }
            router.push('/dashboard/termsandcondition');
        } catch (error) {
            console.error('Submit error >>>', error);
            toast({
                variant: 'destructive',
                title: 'Submit Error',
                description: 'An error occurred while submitting data.',
            });
        }
    };

    // Determine action based on whether termsId is present
    const action = loading ? 'Loading...' : (termsId ? 'Update' : 'Create');

    return (
        <div className="container mx-auto p-4">
            <div className="max-w-6xl mx-auto border rounded-xl drop-shadow-lg p-8 dark:bg-[#18181B]">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-100">Terms and Conditions</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {loading ? 'Loading...' : `${action} your application's terms and conditions here.`}
                    </p>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col">
                        <div className="border rounded-md md:p-2 bg-gray-50 dark:bg-[#1F1F23]">
                            <div className="flex items-start gap-10 h-1/2 md:my-1">
                                <FormField
                                    control={form.control}
                                    name="termsConditionHtmlText"
                                    render={({ field }) => (
                                        <Controller
                                            name="termsConditionHtmlText"
                                            control={form.control}
                                            render={({ field: { onChange, value } }) => (
                                                <EditorProvider>
                                                    <Editor value={value} onChange={onChange} className="">
                                                        <Toolbar>
                                                            <BtnBold />
                                                            <BtnItalic />
                                                            <BtnUnderline />
                                                            <BtnStrikeThrough />
                                                            <Separator />
                                                            <BtnNumberedList />
                                                            <BtnBulletList />
                                                            <Separator />
                                                            <BtnLink />
                                                            <HtmlButton />
                                                            <Separator />
                                                            <BtnStyles />
                                                        </Toolbar>
                                                    </Editor>
                                                </EditorProvider>
                                            )}
                                        />
                                    )}
                                />
                                <FormMessage />
                            </div>
                        </div>
                        <Button
                            className="ml-auto bg-bgPrimary hover:bg-bgPrimary text-white py-4"
                            type="submit"
                        >
                            {action}
                        </Button>
                    </form>
                </Form>
            </div>
        </div>
    );
};

export default TermsAndConditions;
