import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { createHmac } from 'https://deno.land/std@0.177.0/node/crypto.ts';
import { Resend } from 'https://esm.sh/resend@2.0.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-paystack-signature',
};

// Helper function to send confirmation email
async function sendPaymentConfirmationEmail(
  resend: Resend,
  email: string,
  planName: string,
  amount: number,
  currency: string,
  reference: string
) {
  const formattedAmount = new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: currency,
  }).format(amount);

  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Payment Confirmation</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0a0a0f;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 40px;">
          <h1 style="color: #a855f7; font-size: 28px; margin: 0;">Codexal Ghana Technology</h1>
          <p style="color: #71717a; font-size: 14px; margin-top: 8px;">We Are The Dux of Positive Technology</p>
        </div>
        
        <!-- Main Content -->
        <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16162a 100%); border-radius: 16px; padding: 40px; border: 1px solid #2a2a4a;">
          <div style="text-align: center; margin-bottom: 30px;">
            <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #a855f7, #06b6d4); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
              <span style="font-size: 30px;">✓</span>
            </div>
            <h2 style="color: #ffffff; font-size: 24px; margin: 0 0 10px;">Payment Successful!</h2>
            <p style="color: #a1a1aa; margin: 0;">Thank you for your purchase</p>
          </div>
          
          <!-- Payment Details -->
          <div style="background: rgba(168, 85, 247, 0.1); border-radius: 12px; padding: 24px; margin-bottom: 30px;">
            <h3 style="color: #a855f7; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px;">Order Details</h3>
            
            <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
              <span style="color: #a1a1aa;">Plan</span>
              <span style="color: #ffffff; font-weight: 600;">${planName}</span>
            </div>
            
            <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
              <span style="color: #a1a1aa;">Amount</span>
              <span style="color: #22c55e; font-weight: 600;">${formattedAmount}</span>
            </div>
            
            <div style="display: flex; justify-content: space-between; padding: 12px 0;">
              <span style="color: #a1a1aa;">Reference</span>
              <span style="color: #ffffff; font-family: monospace; font-size: 12px;">${reference}</span>
            </div>
          </div>
          
          <!-- Next Steps -->
          <div style="text-align: center;">
            <p style="color: #a1a1aa; font-size: 14px; line-height: 1.6; margin: 0 0 20px;">
              Our team will reach out to you within 24 hours to begin your project. 
              If you have any questions, feel free to contact us.
            </p>
            
            <a href="mailto:codexalghana@gmail.com" style="display: inline-block; background: linear-gradient(135deg, #a855f7, #06b6d4); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 14px;">
              Contact Support
            </a>
          </div>
        </div>
        
        <!-- Footer -->
        <div style="text-align: center; margin-top: 40px;">
          <p style="color: #71717a; font-size: 12px; margin: 0;">
            © ${new Date().getFullYear()} Codexal Ghana Technology. All rights reserved.
          </p>
          <p style="color: #52525b; font-size: 11px; margin-top: 8px;">
            Accra, Ghana | codexalghana@gmail.com
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  try {
    const response = await resend.emails.send({
      from: 'Codexal Ghana Technology <codexalghana@gmail.com>',
      to: [email],
      subject: `Payment Confirmed - ${planName} Plan`,
      html: emailHtml,
    });
    console.log('Confirmation email sent:', response);
    return response;
  } catch (error) {
    console.error('Failed to send confirmation email:', error);
    throw error;
  }
}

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

    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    const resend = resendApiKey ? new Resend(resendApiKey) : null;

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
      const customerEmail = data.customer.email;
      const planName = data.metadata?.plan_name || 'Unknown';
      const amount = data.amount / 100; // Convert from kobo to GHS
      const currency = data.currency;
      const reference = data.reference;
      
      // Update or insert transaction record
      const { error: upsertError } = await supabase
        .from('transactions')
        .upsert({
          reference: reference,
          email: customerEmail,
          amount: amount,
          currency: currency,
          plan: planName,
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

      console.log('Transaction saved successfully:', reference);

      // Send confirmation email
      if (resend) {
        try {
          await sendPaymentConfirmationEmail(
            resend,
            customerEmail,
            planName,
            amount,
            currency,
            reference
          );
          console.log('Payment confirmation email sent to:', customerEmail);
        } catch (emailError) {
          console.error('Failed to send email, but transaction was saved:', emailError);
          // Don't throw - transaction is saved, email failure is non-critical
        }
      } else {
        console.warn('RESEND_API_KEY not configured, skipping email');
      }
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
