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
import { useForm } from 'react-hook-form';
import { toast } from '../ui/use-toast';

const formSchema = z.object({
    privacyPolicyHtmlText: z.string().min(1, { message: 'Please enter Privacy Policy' }),
});

interface TermsData {
    id?: string;
    privacyPolicyHtmlText: string;
}

const PrivacyPolicy = () => {
    const [terms, setTerms] = useState<TermsData>({ privacyPolicyHtmlText: '' });
    const [termsId, setTermsId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true); // State to manage loading status
    const router = useRouter();

    const form = useForm<TermsData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            privacyPolicyHtmlText: '',
        },
    });

    // Fetch data from the API on component mount
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true); // Set loading to true when fetching starts
            try {
                const result = await getData('/admin/terms-privacy-policy');
                if (result.status === 200 && result.data?.data?.termsPrivacyPolicy) {
                    const policy = result.data.data.termsPrivacyPolicy;
                    setTerms(policy);
                    setTermsId(policy.id || null);
                    form.setValue('privacyPolicyHtmlText', policy.privacyPolicyHtmlText);
                } else {
                    setTerms({ privacyPolicyHtmlText: '' });
                    setTermsId(null);
                }
            } catch (error) {
                console.error('Fetch error >>>', error);
                setTerms({ privacyPolicyHtmlText: '' });
                setTermsId(null);
                toast({
                    variant: 'destructive',
                    title: 'Fetch Error',
                    description: 'An error occurred while fetching data.',
                });
            } finally {
                setLoading(false); // Set loading to false when fetching is done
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
            } else {
                result = await postData('/admin/terms-privacy-policy/create', data);
            }

            if (result.data?.status === 200) {
                const policy = result.data.data.termsPrivacyPolicy;
                setTerms(policy);
                toast({
                    variant: 'success',
                    title: termsId ? 'Updated' : 'Created',
                    description: `Privacy Policy ${termsId ? 'updated' : 'created'} successfully.`,
                });
                router.push('/dashboard/privacypolicy');
            } else {
                throw new Error('Failed to update/create Privacy Policy.');
            }
        } catch (error) {
            console.error('Submit error >>>', error);
            toast({
                variant: 'destructive',
                title: 'Submit Error',
                description: 'An error occurred while submitting data.',
            });
        }
    };

    // Determine the action based on whether termsId is present
    const action = loading ? 'Loading...' : (termsId ? 'Update' : 'Create');

    return (
        <div className="container mx-auto p-4">
            <div className="max-w-6xl mx-auto border rounded-xl drop-shadow-lg p-8 dark:bg-[#18181B]">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-100">
                        Privacy Policy
                    </h1>
                    <p className="!text-gray-600 dark:!text-gray-400">
                        {loading ? 'Loading...' : `${action} your application’s privacy policy here.`}
                    </p>
                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex flex-col">
                        <div className="border rounded-md md:p-2 bg-gray-50 dark:bg-[#1F1F23]">
                            <div className="flex items-start gap-10 h-1/2 md:my-1">
                                <FormField
                                    control={form.control}
                                    name="privacyPolicyHtmlText"
                                    render={({ field }) => (
                                        <EditorProvider>
                                            <Editor
                                                value={field.value}
                                                onChange={field.onChange}
                                                className=""
                                            >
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

export default PrivacyPolicy;
