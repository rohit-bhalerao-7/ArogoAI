import { Star, Clock, MessageSquare, Shield, IndianRupee } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sunita Devi",
      location: "Kanpur, Uttar Pradesh",
      image: "/api/placeholder/60/60",
      rating: 5,
      text: "ArogoAI ने मेरी जिंदगी आसान बना दी है। अब मुझे घंटों अस्पताल में इंतजार नहीं करना पड़ता। घर बैठे ही पता चल जाता है कि डॉक्टर से मिलना जरूरी है या नहीं।"
    },
    {
      name: "Ramesh Kumar",
      location: "Patna, Bihar",
      image: "/api/placeholder/60/60",
      rating: 5,
      text: "बहुत अच्छा ऐप है। हिंदी में बात कर सकते हैं और तुरंत पता चल जाता है कि क्या समस्या हो सकती है। डॉक्टर भी मिल जाते हैं पास में।"
    },
    {
      name: "Lakshmi Reddy",
      location: "Vizag, Andhra Pradesh",
      image: "/api/placeholder/60/60",
      rating: 5,
      text: "Very helpful app! I can speak in Telugu and it understands everything. My children also use it when they're not feeling well. Great for our family."
    }
  ];

  const stats = [
    { value: "50K+", label: "Happy Patients" },
    { value: "2.5L+", label: "Consultations" },
    { value: "95%", label: "Accuracy Rate" }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Save Hours of Waiting",
      description: "No more long queues at hospitals. Get instant health assessments and skip directly to confirmed appointments.",
      iconColor: "text-blue-600"
    },
    {
      icon: MessageSquare,
      title: "Speak Your Language",
      description: "Communicate comfortably in Hindi, Bengali, Tamil, Telugu, or any regional language you prefer.",
      iconColor: "text-green-600"
    },
    {
      icon: Shield,
      title: "100% Private & Secure",
      description: "Your health information is encrypted and never shared. Complete privacy guaranteed with every interaction.",
      iconColor: "text-purple-600"
    },
    {
      icon: IndianRupee,
      title: "Affordable Healthcare",
      description: "Free pre-diagnosis and symptom checking. Pay only when you book actual doctor appointments.",
      iconColor: "text-orange-600"
    }
  ];

  return (
    <section id="for-patients" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <MessageSquare className="h-4 w-4" />
            For Patients
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Healthcare Made Simple for Everyone
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl">
            ArogoAI is designed specifically for patients in Tier 2 & 3 
            cities who need quick, reliable healthcare guidance without 
            the complexity.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className={`h-8 w-8 ${benefit.iconColor}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Chat Interface & Benefits */}
          <div>
            {/* Chat Demo */}
            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Chat Header */}
                <div className="bg-gradient-healthcare p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">ArogoAI Assistant</h4>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-white/80 text-sm">Online</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="p-4 space-y-3">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <p className="text-sm text-gray-700">
                      Hello! I'm your AI health assistant. How can I help you today?
                    </p>
                  </div>
                  
                  <div className="bg-healthcare text-white rounded-lg p-3 ml-8">
                    <p className="text-sm">
                      I have been feeling tired and having headaches
                    </p>
                  </div>
                  
                  <div className="bg-gray-100 rounded-lg p-3">
                    <p className="text-sm text-gray-700">
                      I understand. Can you tell me how long you've been experiencing these symptoms?
                    </p>
                  </div>

                  <div className="flex items-center gap-2 bg-gray-50 rounded-full p-2">
                    <input 
                      placeholder="Type your response..."
                      className="flex-1 bg-transparent text-sm outline-none px-3"
                    />
                    <div className="flex gap-1">
                      <button className="p-2 bg-healthcare text-white rounded-full">
                        <MessageSquare className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Testimonials */}
          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-card border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <div className="flex gap-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{testimonial.location}</p>
                    <p className="text-gray-700 leading-relaxed text-sm">"{testimonial.text}"</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Stats */}
            <div className="bg-gradient-healthcare rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Trusted by Thousands</h3>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-white/80 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;