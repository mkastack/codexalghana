import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface PaystackOptions {
  email: string;
  amount: number;
  plan: string;
  metadata?: Record<string, string>;
}

export const usePaystack = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const initializePayment = async ({ email, amount, plan, metadata }: PaystackOptions) => {
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('paystack-initialize', {
        body: { email, amount, plan, metadata },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (data.authorization_url) {
        // Redirect to Paystack checkout
        window.location.href = data.authorization_url;
      } else {
        throw new Error('No authorization URL received');
      }
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Failed",
        description: error instanceof Error ? error.message : "Failed to initialize payment",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return { initializePayment, isLoading };
};
