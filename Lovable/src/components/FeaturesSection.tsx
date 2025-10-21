import { Brain, FileText, MapPin, Calendar, Globe, Mic, Wifi } from "lucide-react";

const FeaturesSection = () => {
  const mainFeatures = [
    {
      icon: Brain,
      title: "AI Symptom Checker",
      description: "Advanced AI analyzes your symptoms in real-time, providing accurate preliminary assessments in your local language.",
      features: ["Multi-language support", "Voice recognition", "Instant results"],
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: FileText,
      title: "Smart Pre-Diagnosis Reports",
      description: "Comprehensive reports with patient-friendly summaries and detailed medical information for healthcare providers.",
      features: ["Easy-to-understand format", "Shareable with doctors", "Treatment recommendations"],
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: MapPin,
      title: "Nearby Doctor Finder",
      description: "Find qualified doctors near you with real-time availability, ratings, and instant booking capabilities.",
      features: ["GPS-based search", "Real-time availability", "One-tap booking"],
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      icon: Calendar,
      title: "Instant Booking",
      description: "Book appointments instantly without long waits or complex procedures. Get confirmed slots in seconds.",
      features: ["No waiting in queues", "Instant confirmation", "Reminder notifications"],
      bgColor: "bg-yellow-50",
      iconColor: "text-yellow-600"
    }
  ];

  const additionalFeatures = [
    {
      icon: Globe,
      title: "Regional Language Support",
      description: "Communicate in Hindi, Bengali, Tamil, Telugu, Marathi, and 8+ other regional languages with automatic detection.",
      languages: ["हिन्दी", "বাংলা", "தமிழ்", "తెలుగు"],
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: Mic,
      title: "Voice-First Interface",
      description: "Designed for users who prefer speaking over typing. Advanced voice recognition works even with regional accents.",
      features: ["Accent recognition", "Offline capable"],
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: Wifi,
      title: "Works on Slow Networks",
      description: "Optimized for 2G/3G networks common in Tier 2 & 3 cities. Core features work even offline.",
      features: ["Low bandwidth", "Offline mode"],
      bgColor: "bg-red-50",
      iconColor: "text-red-600"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Powerful Features for Better Healthcare
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            ArogoAI combines cutting-edge AI technology with deep understanding of Indian 
            healthcare needs to deliver exceptional patient experiences.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mb-20">
          {mainFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-card hover:shadow-healthcare transition-all duration-300 border border-gray-100">
                <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={`h-8 w-8 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <div className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {additionalFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className={`${feature.bgColor} rounded-2xl p-8`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 bg-white rounded-lg flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">{feature.description}</p>
                
                {feature.languages && (
                  <div className="flex gap-2 mb-4">
                    {feature.languages.map((lang, idx) => (
                      <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                        {lang}
                      </span>
                    ))}
                  </div>
                )}
                
                {feature.features && (
                  <div className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;