import { Button } from "@/components/ui/button";
import { Play, Shield, Globe2, Clock, MessageCircle, User, Mic, Send, CircleDot } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gradient-healthcare overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2523ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            {/* AI Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
              <CircleDot className="h-4 w-4 text-cyan-300" />
              AI-Powered Healthcare
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Skip the Queue.
              </h1>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-yellow-300">
                Smarter Pre-Diagnosis.
              </h1>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Faster Care.
              </h1>
            </div>

            {/* Description */}
            <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
              Get instant AI-powered health assessments and connect with 
              nearby doctors in your local language. Reducing waiting 
              times for healthcare in Tier 2 & 3 cities across India.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-white text-healthcare hover:bg-white/90 text-lg px-8 py-4 h-auto">
                <Link to="/chatbot">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Start Free Diagnosis
                </Link>
              </Button>
              <Button variant="healthcare-outline" size="lg" className="text-lg px-8 py-4 h-auto">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-8 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                100% Private & Secure
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="h-5 w-5" />
                10+ Regional Languages
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                24/7 Available
              </div>
            </div>
          </div>

          {/* Right Content - Chat Interface Mockup */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md mx-auto">
              {/* Chat Header */}
              <div className="bg-gradient-healthcare p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">ArogoAI Assistant</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-white/80 text-sm">Online</span>
                  </div>
                </div>
                <div className="ml-auto flex gap-2">
                  <Mic className="h-5 w-5 text-white/80" />
                  <div className="bg-white/20 rounded-full px-2 py-1 text-xs text-white">हिन्दी</div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-4 space-y-4 min-h-[400px] bg-gray-50">
                {/* AI Message */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-healthcare rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-xs shadow-sm">
                    <p className="text-sm text-gray-700">
                      नमस्ते! मैं आपका स्वास्थ्य सहायक हूँ। आप कैसा महसूस कर रहे हैं?
                    </p>
                  </div>
                </div>

                {/* User Message */}
                <div className="flex gap-3 justify-end">
                  <div className="bg-healthcare text-white rounded-lg p-3 max-w-xs">
                    <p className="text-sm">
                      I have been having headaches and fever since yesterday
                    </p>
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-healthcare rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-xs shadow-sm">
                    <p className="text-sm text-gray-700">
                      I understand. Let me ask a few more questions to help assess your condition...
                    </p>
                  </div>
                </div>

                {/* Input Area */}
                <div className="flex items-center gap-2 bg-white rounded-full p-2 border">
                  <input 
                    type="text" 
                    placeholder="Type your symptoms..."
                    className="flex-1 px-3 py-2 bg-transparent outline-none text-sm"
                  />
                  <button className="p-2 bg-healthcare text-white rounded-full">
                    <Mic className="h-4 w-4" />
                  </button>
                  <button className="p-2 bg-healthcare text-white rounded-full">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Yellow Circle */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg transform translate-x-4 -translate-y-4">
              <Clock className="h-8 w-8 text-healthcare" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;