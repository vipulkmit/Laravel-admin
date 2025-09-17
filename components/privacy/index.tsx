'use client'
import { useEffect, useState } from "react";
import { getData } from "@/apiConfig/interceptors";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "../ui/use-toast";
import * as z from "zod";

const formSchema = z.object({
  privacyPolicyHtmlText: z
    .string()
    .min(1, { message: "Please enter Terms and Conditions" }),
});

interface PrivacyData {
  id?: string;
  privacyPolicyHtmlText: string;
}

const Privacy = () => {
  const [terms, setTerms] = useState<PrivacyData>({ privacyPolicyHtmlText: "" });
  const [termsId, setTermsId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const form = useForm<PrivacyData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      privacyPolicyHtmlText: "",
    },
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await getData("/terms-privacy-policy");
        if (result.status === 200 && result.data?.data?.termsPrivacyPolicy) {
          const policy = result?.data?.data?.termsPrivacyPolicy;

          // Update HTML to open links in a new tab and add mailto: to links with @ in href
          let updatedHtml = policy.privacyPolicyHtmlText.replace(
            /<a /g,
            '<a target="" rel="noopener noreferrer" '
          );

          updatedHtml = updatedHtml.replace(
            /<a\s+[^>]*href="([^"]+@[^"]+)"/g,
            (match: string, p1: string) => {
              return match.replace(p1, `mailto:${p1}`);
            }
          );

          setTerms({ privacyPolicyHtmlText: updatedHtml });
          setTermsId(policy.id || null);
          form.setValue("privacyPolicyHtmlText", updatedHtml);
        } else {
          setTerms({ privacyPolicyHtmlText: "" });
          setTermsId(null);
        }
      } catch (error) {
        console.error("Fetch error >>>", error);
        setTerms({ privacyPolicyHtmlText: "" });
        setTermsId(null);
        toast({
          variant: "destructive",
          title: "Fetch Error",
          description: "An error occurred while fetching data.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [form]);

  return (
    <div className="container terms-container bg-white text-black">
      <h1 className="w-full text-center text-5xl">Privacy Policy</h1>
      {loading ? (
        <div className="flex justify-center items-center py-10">
          {/* Simple Loader */}
          <div className="loader animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
        </div>
      ) : (
        <div className="terms-container mx-auto p-4 border bg-muted rounded-xl bg-slate-200">
          <div
            dangerouslySetInnerHTML={{ __html: terms?.privacyPolicyHtmlText }}
            style={{ whiteSpace: "pre-wrap" }}
            className="bg-slate-200"
          />
        </div>
      )}
    </div>
  );
};

export default Privacy;
