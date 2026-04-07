import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, BarChart3, Users, TrendingUp, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * OmniVital Pitch Website
 * Design Philosophy: Dark Premium Aesthetic
 * - Deep blacks with subtle teal/emerald gradients
 * - Smooth scroll animations and fade-in effects
 * - Mobile-first responsive design
 * - Bold typography with Playfair Display headings
 */

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true, margin: "0px 0px -100px 0px" },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  viewport: { once: true },
};

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
        {/* Background with parallax effect */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663245242551/7PtcGfF3PKpKA3SdDovQGo/hero-ai-wellness-g9x8Rv5z6zcrNiFhmDRRtx.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />

        <div className="container relative z-20 max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-block mb-6 px-4 py-2 rounded-full border border-accent/30 bg-accent/5">
              <p className="text-sm font-medium text-accent">AI-Powered Wellness Platform</p>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Your Personal
              <br />
              <span className="bg-gradient-to-r from-accent via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Wellness Companion
              </span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              OmniVital transforms personalized wellness through AI-powered guidance, quantitative ritual tracking, and a supportive community—all designed to build lasting habits and measurable results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group"
              >
                Get Early Access
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-accent/30 hover:bg-accent/10"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* THE PROBLEM SECTION */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-card/30">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">The Problem</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              The wellness industry is broken. Consumers abandon supplements because they can't measure efficacy, lack personalized guidance, and struggle with retention.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Confusion Over Efficacy",
                desc: "Consumers can't objectively measure if supplements are working, leading to high churn rates.",
              },
              {
                title: "Static Personalization",
                desc: "Most brands offer one-time quizzes with no dynamic adjustments based on real-time feedback.",
              },
              {
                title: "Lack of Expert Support",
                desc: "Affordable, ongoing expert guidance is unavailable at scale. Personal nutritionists are expensive.",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-6 rounded-lg border border-accent/20 bg-card/50 backdrop-blur hover:border-accent/40 transition-colors"
              >
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-foreground/70">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* THE SOLUTION SECTION */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">The OmniVital Solution</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              We've built a subscription-first ecosystem that combines AI-powered personalization, quantitative tracking, and community support to create lasting wellness habits.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-xl overflow-hidden border border-accent/20"
          >
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663245242551/7PtcGfF3PKpKA3SdDovQGo/feature-ritual-dashboard-btRVGexpqBmbL2wG2N9s6o.webp"
              alt="Ritual Dashboard"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* KEY FEATURES SECTION */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-card/20">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Key Features</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Three core innovations that set OmniVital apart from traditional wellness brands.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Zap,
                title: "Voice-First AI",
                desc: "Meet 'OV'—your personalized AI confidant. Voice-guided onboarding, real-time recommendations, and always-available expert support.",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663245242551/7PtcGfF3PKpKA3SdDovQGo/feature-voice-ai-GbncYTL9gudwW2udcuhDpc.webp",
              },
              {
                icon: BarChart3,
                title: "Ritual Dashboard",
                desc: "Track supplement intake, log subjective 'feeling scores,' visualize progress with 7-day streaks, and prove efficacy through data.",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663245242551/7PtcGfF3PKpKA3SdDovQGo/feature-ritual-dashboard-btRVGexpqBmbL2wG2N9s6o.webp",
              },
              {
                icon: Users,
                title: "Privacy-Preserving Community",
                desc: "Connect with peers who share similar wellness goals—without compromising personal health data. Accountability, without exposure.",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663245242551/7PtcGfF3PKpKA3SdDovQGo/hero-ai-wellness-g9x8Rv5z6zcrNiFhmDRRtx.webp",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="group rounded-lg overflow-hidden border border-accent/20 bg-card/50 backdrop-blur hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-6 h-6 text-accent" />
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                    </div>
                    <p className="text-foreground/70">{feature.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MARKET OPPORTUNITY SECTION */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Market Opportunity</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              The wellness market is experiencing unprecedented growth, with AI-powered personalization at the forefront.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-xl overflow-hidden border border-accent/20 mb-12"
          >
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663245242551/7PtcGfF3PKpKA3SdDovQGo/market-opportunity-ELDaQm5rfPVqDp94qJmXH3.webp"
              alt="Market Growth"
              className="w-full h-auto object-cover"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              { label: "Global Wellness Economy", value: "$6.3T", subtext: "2023 → $9T by 2028" },
              { label: "Personalized Nutrition Market", value: "$48.6B", subtext: "Projected by 2033 (15% CAGR)" },
              { label: "AI in Personalized Nutrition", value: "$8.5B", subtext: "By 2028 (23.5% CAGR)" },
              { label: "Dietary Supplements Market", value: "$188B", subtext: "2024 → $414B by 2033" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-8 rounded-lg border border-accent/20 bg-card/50 backdrop-blur"
              >
                <p className="text-foreground/60 text-sm font-medium mb-2">{stat.label}</p>
                <h3 className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</h3>
                <p className="text-foreground/70 text-sm">{stat.subtext}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRODUCT STRATEGY SECTION */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-card/20">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Product Strategy</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              A phased launch approach targeting the largest addressable markets with clear pain points.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                phase: "Phase 1",
                title: "Daily Foundational Health",
                products: "Multivitamins, Omega-3s, Vitamin D",
                pricing: "$40-60/month",
                desc: "Largest addressable market. Entry point for most users. Demonstrate core value proposition.",
              },
              {
                phase: "Phase 2",
                title: "Stress & Sleep Support",
                products: "Adaptogens, Magnesium, L-Theanine",
                pricing: "$70-100/month",
                desc: "Cross-sell to existing users. High consumer interest in mental wellness solutions.",
              },
              {
                phase: "Phase 3",
                title: "Gut Health",
                products: "Probiotics, Prebiotics, Digestive Enzymes",
                pricing: "$100+/month",
                desc: "Premium tier for biohackers. Leverage mature AI system and user data.",
              },
            ].map((product, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-8 rounded-lg border border-accent/20 bg-card/50 backdrop-blur hover:border-accent/40 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-accent font-semibold text-sm mb-1">{product.phase}</p>
                    <h3 className="text-2xl font-bold">{product.title}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-accent font-semibold">{product.pricing}</p>
                  </div>
                </div>
                <p className="text-foreground/70 mb-3">{product.products}</p>
                <p className="text-foreground/60 text-sm">{product.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* COMPETITIVE ADVANTAGE SECTION */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-5xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Competitive Advantage</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              What makes OmniVital different from traditional wellness brands.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                title: "Dynamic Personalization",
                desc: "Unlike competitors offering static quizzes, OmniVital continuously learns and adapts recommendations based on real-time user feedback and feeling scores.",
              },
              {
                title: "Scalable Expert Guidance",
                desc: "Voice-first AI acts as a hyper-personalized wellness confidant, providing always-available expert support without the high cost of human nutritionists.",
              },
              {
                title: "Habituation & Retention",
                desc: "Gamification through 7-day streaks and quantitative tracking transforms supplement consumption from a chore into an engaging, data-driven journey.",
              },
              {
                title: "Privacy-Preserving Community",
                desc: "Connect users with similar wellness goals through color-gradient matching—accountability without compromising sensitive health data.",
              },
            ].map((advantage, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-8 rounded-lg border border-accent/20 bg-card/50 backdrop-blur"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{advantage.title}</h3>
                    <p className="text-foreground/70">{advantage.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background via-card/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container max-w-4xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Wellness?</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-10">
              Join the early access list and be among the first to experience AI-powered personalized wellness.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group"
              >
                Get Early Access
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-accent/30 hover:bg-accent/10"
              >
                Schedule Demo
              </Button>
            </div>

            <p className="text-foreground/50 text-sm mt-8">
              Limited spots available for our beta launch. Early adopters get lifetime premium benefits.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-accent/10 bg-background py-12">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">OmniVital</h3>
              <p className="text-foreground/60 text-sm">AI-powered personalized wellness platform.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-accent transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-accent transition-colors">About</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-accent transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-accent/10 pt-8">
            <p className="text-center text-foreground/50 text-sm">
              © 2026 OmniVital. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
