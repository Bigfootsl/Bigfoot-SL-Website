import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { useContact } from "@/hooks/use-contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import logo from "@assets/Final_Bigfoot_Logo_Content_1771724702076.png";
import { motion } from "framer-motion";

export function Footer() {
  const { mutate, isPending } = useContact();
  
  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertContactMessage) => {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <footer id="contact" className="bg-slate-50 dark:bg-slate-900 border-t border-border/50 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <img src={logo} alt="Bigfoot Strategy Labs" className="h-12 w-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Ready to find your <span className="text-cyan-500">Bigfoot?</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-md">
                Let's discuss how we can help your business uncover hidden opportunities and stride confidently into the future.
              </p>
            </div>

            <div className="space-y-6 mt-10">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Email Us</h4>
                  <a href="mailto:hello@bigfootstrategylabs.com" className="text-muted-foreground hover:text-cyan-500 transition-colors">
                    hello@bigfootstrategylabs.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Call Us</h4>
                  <a href="tel:+15551234567" className="text-muted-foreground hover:text-cyan-500 transition-colors">
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Visit Us</h4>
                  <p className="text-muted-foreground">
                    123 Innovation Drive, Suite 400<br />
                    Seattle, WA 98101
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-border/50"
          >
            <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <Input 
                  id="name" 
                  placeholder="Your full name" 
                  className="bg-slate-50 dark:bg-slate-900 border-border focus:ring-cyan-500"
                  {...form.register("name")}
                />
                {form.formState.errors.name && (
                  <span className="text-xs text-red-500">{form.formState.errors.name.message}</span>
                )}
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@company.com" 
                  className="bg-slate-50 dark:bg-slate-900 border-border focus:ring-cyan-500"
                  {...form.register("email")}
                />
                {form.formState.errors.email && (
                  <span className="text-xs text-red-500">{form.formState.errors.email.message}</span>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="How can we help you?" 
                  rows={4}
                  className="bg-slate-50 dark:bg-slate-900 border-border focus:ring-cyan-500 resize-none"
                  {...form.register("message")}
                />
                {form.formState.errors.message && (
                  <span className="text-xs text-red-500">{form.formState.errors.message.message}</span>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-lg bg-primary hover:bg-cyan-600 text-white transition-all duration-300 shadow-lg shadow-cyan-900/10"
                disabled={isPending}
              >
                {isPending ? "Sending..." : (
                  <span className="flex items-center gap-2">
                    Send Message <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Bigfoot Strategy Labs. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-cyan-500 transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-cyan-500 transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-cyan-500 transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-cyan-500 transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
