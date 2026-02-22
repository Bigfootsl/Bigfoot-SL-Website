import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Lightbulb, TrendingUp, CheckCircle, Target, Users } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -z-10 w-full h-full overflow-hidden opacity-30 dark:opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-cyan-400/20 blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[120px]" />
        </div>

        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6 leading-[1.1]">
                Uncover the <br className="hidden md:block" />
                <span className="text-gradient">Unknown Strategy</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Bigfoot Strategy Labs helps businesses discover elusive growth opportunities with data-driven insights and legendary execution.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  onClick={scrollToContact}
                  className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-cyan-600 text-white shadow-lg shadow-primary/25 hover:shadow-cyan-500/30 transition-all duration-300 w-full sm:w-auto"
                >
                  Start Your Expedition <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                  className="h-14 px-8 text-lg rounded-full border-2 border-primary/10 hover:bg-primary/5 hover:text-primary transition-all duration-300 w-full sm:w-auto"
                >
                  Explore Services
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hero Image / Graphic Placeholder */}
        <div className="container mx-auto px-6 mt-16 md:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 aspect-video max-w-5xl mx-auto group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
            {/* Using a tech/abstract/business strategy image from Unsplash */}
            {/* business meeting strategy planning modern office glass */}
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2940" 
              alt="Strategy Planning Session" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 p-8 z-20">
              <div className="flex items-center gap-2 text-cyan-400 mb-2 font-medium">
                <TrendingUp className="h-5 w-5" />
                <span>Proven Results</span>
              </div>
              <h3 className="text-white text-2xl font-bold font-display">Data-Driven Growth Strategies</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900/50 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We provide comprehensive strategic solutions to help your business navigate complex landscapes.
            </p>
          </div>

          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Service 1 */}
            <motion.div variants={fadeIn} className="group relative bg-background rounded-2xl p-8 shadow-lg hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 border border-border hover:border-cyan-500/30">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-t-2xl" />
              <div className="h-14 w-14 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">Strategic Planning</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Develop robust roadmaps that align your vision with actionable steps. We help you define where to go and how to get there efficiently.
              </p>
              <ul className="space-y-2">
                {['Market Analysis', 'Competitive Intelligence', 'Growth Roadmaps'].map((item) => (
                  <li key={item} className="flex items-center text-sm font-medium text-foreground/80">
                    <CheckCircle className="h-4 w-4 text-cyan-500 mr-2" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Service 2 */}
            <motion.div variants={fadeIn} className="group relative bg-background rounded-2xl p-8 shadow-lg hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 border border-border hover:border-cyan-500/30">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-emerald-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-t-2xl" />
              <div className="h-14 w-14 rounded-xl bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">Innovation Consulting</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Break through stagnation with creative solutions. We identify untapped potential in your processes and product offerings.
              </p>
              <ul className="space-y-2">
                {['Product Ideation', 'Digital Transformation', 'Process Optimization'].map((item) => (
                  <li key={item} className="flex items-center text-sm font-medium text-foreground/80">
                    <CheckCircle className="h-4 w-4 text-cyan-500 mr-2" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Service 3 */}
            <motion.div variants={fadeIn} className="group relative bg-background rounded-2xl p-8 shadow-lg hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 border border-border hover:border-cyan-500/30">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-t-2xl" />
              <div className="h-14 w-14 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BarChart2 className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">Performance Analytics</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Turn data into decision-making power. We implement systems to track, measure, and improve your key performance indicators.
              </p>
              <ul className="space-y-2">
                {['KPI Dashboards', 'Customer Insights', 'Conversion Optimization'].map((item) => (
                  <li key={item} className="flex items-center text-sm font-medium text-foreground/80">
                    <CheckCircle className="h-4 w-4 text-cyan-500 mr-2" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-dots-pattern opacity-20" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
                {/* teamwork meeting diverse group office */}
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
                  alt="Our Team" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl border border-border max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600">
                    <Users className="h-5 w-5" />
                  </div>
                  <span className="font-bold text-lg">Client Focused</span>
                </div>
                <p className="text-sm text-muted-foreground">We believe in building partnerships, not just vendor relationships.</p>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Why <span className="text-cyan-600 dark:text-cyan-400">Bigfoot?</span></h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Like the legendary creature, a truly transformative strategy is often talked about but rarely seen in the wild. We exist to change that.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Bigfoot Strategy Labs combines deep analytical rigor with creative problem-solving to help your business leave a massive footprint in your industry. We don't just follow trails—we blaze them.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-4 border-cyan-500 pl-4">
                  <h4 className="font-bold text-2xl mb-1">10+</h4>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h4 className="font-bold text-2xl mb-1">500+</h4>
                  <p className="text-sm text-muted-foreground">Projects Delivered</p>
                </div>
              </div>

              <div className="mt-10">
                <Button 
                  variant="link" 
                  className="text-cyan-600 dark:text-cyan-400 font-semibold p-0 hover:no-underline group"
                >
                  Read our success stories <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Ready to make your mark?</h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
            Join the forward-thinking companies that have discovered their path to exponential growth with Bigfoot Strategy Labs.
          </p>
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="h-14 px-10 text-lg bg-white text-primary hover:bg-cyan-50 transition-colors shadow-2xl font-bold"
          >
            Schedule a Consultation
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
