import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const reference = searchParams.get("reference");

  useEffect(() => {
    // You can verify the payment here if needed
    console.log("Payment reference:", reference);
  }, [reference]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-secondary/5" />
        <motion.div
          className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
            >
              <CheckCircle className="w-12 h-12 text-primary" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Payment Successful</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Thank You for Your <span className="gradient-text">Order!</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-4">
                Your payment has been successfully processed. Our team will reach out to you within 24 hours to discuss your project requirements.
              </p>

              {reference && (
                <p className="text-sm text-muted-foreground mb-8">
                  Reference: <span className="font-mono text-foreground">{reference}</span>
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="hero"
                  size="lg"
                  onClick={() => navigate("/")}
                >
                  Back to Home
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  variant="heroOutline"
                  size="lg"
                  onClick={() => navigate("/contact")}
                >
                  Contact Us
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default PaymentSuccess;
