import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { createHmac } from 'https://deno.land/std@0.177.0/node/crypto.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-paystack-signature',
};

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const paystackSecretKey = Deno.env.get('PAYSTACK_SECRET_KEY');
    if (!paystackSecretKey) {
      throw new Error('PAYSTACK_SECRET_KEY not configured');
    }

    // Verify webhook signature
    const signature = req.headers.get('x-paystack-signature');
    const body = await req.text();
    
    const hash = createHmac('sha512', paystackSecretKey)
      .update(body)
      .digest('hex');

    if (signature !== hash) {
      console.error('Invalid webhook signature');
      return new Response(
        JSON.stringify({ error: 'Invalid signature' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const event = JSON.parse(body);
    console.log('Received Paystack event:', event.event);

    // Initialize Supabase client with service role
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Handle different event types
    if (event.event === 'charge.success') {
      const data = event.data;
      
      // Update or insert transaction record
      const { error: upsertError } = await supabase
        .from('transactions')
        .upsert({
          reference: data.reference,
          email: data.customer.email,
          amount: data.amount / 100, // Convert from kobo to GHS
          currency: data.currency,
          plan: data.metadata?.plan_name || 'Unknown',
          status: 'success',
          paystack_transaction_id: data.id.toString(),
          channel: data.channel,
          paid_at: data.paid_at,
          metadata: data.metadata || {},
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'reference',
        });

      if (upsertError) {
        console.error('Error saving transaction:', upsertError);
        throw upsertError;
      }

      console.log('Transaction saved successfully:', data.reference);
    } else if (event.event === 'charge.failed') {
      const data = event.data;
      
      // Update transaction as failed
      const { error: updateError } = await supabase
        .from('transactions')
        .upsert({
          reference: data.reference,
          email: data.customer?.email || 'unknown',
          amount: data.amount / 100,
          currency: data.currency || 'GHS',
          plan: data.metadata?.plan_name || 'Unknown',
          status: 'failed',
          paystack_transaction_id: data.id?.toString(),
          metadata: data.metadata || {},
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'reference',
        });

      if (updateError) {
        console.error('Error updating failed transaction:', updateError);
      }
    }

    return new Response(
      JSON.stringify({ received: true }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: unknown) {
    console.error('Webhook error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
