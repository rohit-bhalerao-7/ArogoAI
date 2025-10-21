import { MessageCircle, Brain, FileText, Calendar, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const HowItWorksSection = () => {
  const steps = [
    {
      number: 1,
      title: "Start Conversation",
      description: "Open the app and start talking to our AI assistant in your preferred language - Hindi, English, or any regional language.",
      icon: MessageCircle,
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      example: "मुझे सिर दर्द और बुखार है"
    },
    {
      number: 2,
      title: "AI Analysis",
      description: "Our advanced AI asks relevant follow-up questions and analyzes your symptoms using medical knowledge databases.",
      icon: Brain,
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      example: "Analyzing symptoms..."
    },
    {
      number: 3,
      title: "Get Report",
      description: "Receive a comprehensive pre-diagnosis report with possible conditions, severity assessment, and recommended next steps.",
      icon: FileText,
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      example: "Report ready: Viral fever likely"
    },
    {
      number: 4,
      title: "Book Appointment",
      description: "Find nearby qualified doctors, check their availability, and book appointments instantly without waiting in queues.",
      icon: Calendar,
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600",
      example: "3 doctors available nearby"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            How ArogoAI Works
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Get healthcare assistance in just 4 simple steps. Our AI-powered platform makes 
            healthcare accessible and efficient for everyone.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mb-20">
          {/* Progress Line */}
          <div className="absolute top-20 left-0 right-0 h-1 bg-gray-200 hidden lg:block">
            <div className="h-full bg-gradient-healthcare w-full rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Step Circle */}
                  <div className="relative z-10 mb-8">
                    <div className={`w-20 h-20 ${step.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg`}>
                      <Icon className={`h-10 w-10 ${step.iconColor}`} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-healthcare text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{step.description}</p>
                    
                    {/* Example */}
                    <div className="bg-white rounded-lg p-3 border-2 border-gray-100">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-gray-500">
                          {step.number === 2 ? "Processing..." : step.number === 3 ? "Report Status" : "Live Example"}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-healthcare">{step.example}</p>
                    </div>
                  </div>

                  {/* Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 right-0 transform translate-x-1/2">
                      <ArrowRight className="h-6 w-6 text-healthcare" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Demo Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Try Interactive Demo</h3>
          <p className="text-lg text-gray-600 mb-8">Experience how ArogoAI works with a live demo</p>
          
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-healthcare rounded-full flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-gray-900">ArogoAI Demo</h4>
                <p className="text-sm text-gray-600">Interactive Mode</p>
              </div>
              <div className="ml-auto flex gap-2">
                <button className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  हिन्दी
                </button>
                <button className="bg-healthcare text-white px-3 py-1 rounded-full text-sm">
                  English
                </button>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <p className="text-gray-700 text-sm mb-3">
                Hello! I'm your AI health assistant. How can I help you today?
              </p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-healthcare rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">AI is typing...</span>
              </div>
            </div>
            
            <Button variant="healthcare" size="lg" className="w-full">
              <Play className="mr-2 h-5 w-5" />
              Start Demo Conversation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;