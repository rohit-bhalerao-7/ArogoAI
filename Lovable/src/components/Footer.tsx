import { Button } from "@/components/ui/button";
import { Stethoscope, Download, Globe, Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "For Patients", href: "#for-patients" },
    { name: "For Doctors", href: "#for-doctors" },
    { name: "Privacy & Security", href: "#trust-privacy" }
  ];

  const supportLinks = [
    { name: "Help Center", href: "#" },
    { name: "Contact Us", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Medical Disclaimer", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Instagram, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Youtube, href: "#" }
  ];

  return (
    <footer className="bg-healthcare-dark text-white">
      {/* CTA Section */}
      <div className="bg-gradient-healthcare py-20">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your Healthcare Experience?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users who have already reduced their hospital waiting times 
            by 80% with ArogoAI. Download now and get your first health assessment free.
          </p>
          
          {/* App Download Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800 h-auto py-3 px-6">
              <Download className="mr-2 h-5 w-5" />
              <div className="text-left">
                <div className="text-xs opacity-80">Get it on</div>
                <div className="font-semibold">Google Play</div>
              </div>
            </Button>
            
            <Button size="lg" className="bg-black text-white hover:bg-gray-800 h-auto py-3 px-6">
              <Download className="mr-2 h-5 w-5" />
              <div className="text-left">
                <div className="text-xs opacity-80">Download on the</div>
                <div className="font-semibold">App Store</div>
              </div>
            </Button>
            
            <Button variant="healthcare-outline" size="lg" className="h-auto py-3 px-6">
              <Globe className="mr-2 h-5 w-5" />
              <div className="text-left">
                <div className="text-xs opacity-80">Try on</div>
                <div className="font-semibold">Web Browser</div>
              </div>
            </Button>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">Free</div>
              <div className="text-sm opacity-80">Pre-diagnosis & Symptom Checking</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm opacity-80">Available Anytime, Anywhere</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-1">10+</div>
              <div className="text-sm opacity-80">Regional Languages Supported</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand Section */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-healthcare rounded-xl flex items-center justify-center">
                  <Stethoscope className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">ArogoAI</h3>
                  <p className="text-sm text-gray-400">Healthcare Simplified</p>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Making quality healthcare accessible to everyone in Tier 2 
                & 3 cities of India through AI-powered pre-diagnosis and 
                smart doctor recommendations.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a 
                      key={index} 
                      href={social.href}
                      className="w-10 h-10 bg-gray-700 hover:bg-healthcare rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-healthcare-accent">Quick Links</h4>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <a 
                    key={index} 
                    href={link.href}
                    className="block text-gray-300 hover:text-healthcare-accent transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-healthcare-accent">Support</h4>
              <div className="space-y-3">
                {supportLinks.map((link, index) => (
                  <a 
                    key={index} 
                    href={link.href}
                    className="block text-gray-300 hover:text-healthcare-accent transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-healthcare-accent">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-healthcare-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-gray-300">Email</div>
                    <div className="text-sm text-gray-400">support@arogoai.com</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-healthcare-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-gray-300">Phone</div>
                    <div className="text-sm text-gray-400">+91 1800-123-4567</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-healthcare-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-gray-300">Address</div>
                    <div className="text-sm text-gray-400 leading-relaxed">
                      Bangalore, Karnataka<br />India
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2024 ArogoAI. All rights reserved. Making healthcare accessible for everyone.
            </div>
            
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-healthcare-accent transition-colors">Terms</a>
              <a href="#" className="hover:text-healthcare-accent transition-colors">Privacy</a>
              <a href="#" className="hover:text-healthcare-accent transition-colors">Cookies</a>
              <a href="#" className="hover:text-healthcare-accent transition-colors">Legal</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;