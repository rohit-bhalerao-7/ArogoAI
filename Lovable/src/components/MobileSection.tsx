import { Smartphone, MapPin, MessageCircle, FileText, UserCheck, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const MobileSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Experience ArogoAI on Mobile
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Our mobile app is designed specifically for users in Tier 2 & 3 cities, with voice-first interaction and offline capabilities.
          </p>
        </div>

        {/* Mobile Screens */}
        <div className="flex justify-center items-center gap-8 overflow-x-auto pb-8">
          {/* Screen 1: App Launch */}
          <div className="relative flex-shrink-0">
            <div className="w-64 h-[480px] bg-gray-900 rounded-[2.5rem] p-2">
              <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-300 rounded-full"></div>
                
                <div className="p-8 flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 bg-gradient-healthcare rounded-2xl flex items-center justify-center mb-6">
                    <Smartphone className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">ArogoAI</h3>
                  <p className="text-gray-600 mb-2">Skip the Queue.</p>
                  <p className="text-gray-600 mb-2">Smarter Pre-Diagnosis.</p>
                  <p className="text-gray-600 mb-8">Faster Care.</p>
                  
                  <div className="w-12 h-12 border-4 border-healthcare border-t-transparent rounded-full animate-spin"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Screen 2: Location */}
          <div className="relative flex-shrink-0">
            <div className="w-64 h-[480px] bg-gray-900 rounded-[2.5rem] p-2">
              <div className="w-full h-full bg-gradient-to-b from-blue-50 to-white rounded-[2rem] overflow-hidden relative">
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-300 rounded-full"></div>
                
                <div className="p-6 pt-12">
                  <div className="w-3 h-3 bg-healthcare rounded-full mx-auto mb-8"></div>
                  
                  <div className="bg-blue-100 rounded-full w-48 h-48 mx-auto mb-8 flex items-center justify-center">
                    <MapPin className="h-16 w-16 text-healthcare" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-center mb-4">Find Nearby Doctors</h3>
                  <p className="text-gray-600 text-center text-sm mb-8">
                    Allow location access to find the best doctors near you
                  </p>
                  
                  <Button className="w-full bg-healthcare text-white mb-4">
                    Allow Location Access
                  </Button>
                  <button className="w-full text-gray-500 text-sm">Skip for now</button>
                </div>
              </div>
            </div>
          </div>

          {/* Screen 3: Chat Interface */}
          <div className="relative flex-shrink-0 transform scale-110 z-10">
            <div className="w-64 h-[480px] bg-gray-900 rounded-[2.5rem] p-2">
              <div className="w-full h-full bg-gradient-healthcare rounded-[2rem] overflow-hidden relative">
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-white/30 rounded-full"></div>
                
                {/* Header */}
                <div className="p-4 pt-12 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">ArogoAI Assistant</h3>
                      <p className="text-white/70 text-sm">हिन्दी में बात करें</p>
                    </div>
                    <div className="ml-auto bg-white/20 rounded-full px-2 py-1 text-xs text-white">हिन्दी</div>
                  </div>
                </div>

                {/* Messages */}
                <div className="p-4 space-y-4 flex-1">
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="text-white text-sm">
                      नमस्ते! आज आप कैसा महसूस कर रहे हैं? आपकी मदद करने के लिए यहाँ हूँ।
                    </p>
                  </div>
                  
                  <div className="bg-white rounded-lg p-3 ml-8">
                    <p className="text-healthcare text-sm">
                      सिर दर्द और बुखार है
                    </p>
                  </div>
                </div>

                {/* Input */}
                <div className="p-4">
                  <div className="bg-white/10 rounded-full flex items-center p-2">
                    <input 
                      placeholder="अपने लक्षण बताएं..."
                      className="flex-1 bg-transparent text-white placeholder-white/70 px-3 py-1 outline-none text-sm"
                    />
                    <div className="bg-white/20 rounded-full p-2">
                      <MessageCircle className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Screen 4: Report */}
          <div className="relative flex-shrink-0">
            <div className="w-64 h-[480px] bg-gray-900 rounded-[2.5rem] p-2">
              <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-300 rounded-full"></div>
                
                <div className="p-6 pt-12">
                  <div className="flex items-center gap-2 mb-6">
                    <FileText className="h-5 w-5 text-gray-600" />
                    <span className="text-lg font-semibold">Pre-Diagnosis Report</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="font-medium text-red-800">Possible Conditions</span>
                      </div>
                      <p className="text-red-700 text-sm">Viral Fever</p>
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">High Match</span>
                      <p className="text-red-700 text-sm mt-1">Common Cold</p>
                      <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded">Medium</span>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <h4 className="font-medium text-blue-800 mb-2">Recommended Actions</h4>
                      <ul className="space-y-1 text-sm text-blue-700">
                        <li>• Rest and stay hydrated</li>
                        <li>• Monitor temperature</li>
                        <li>• Consult a doctor if symptoms worsen</li>
                      </ul>
                    </div>
                  </div>
                  
                  <Button className="w-full mt-6 bg-healthcare text-white">
                    Find Nearby Doctors
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Screen 5: Doctor List */}
          <div className="relative flex-shrink-0">
            <div className="w-64 h-[480px] bg-gray-900 rounded-[2.5rem] p-2">
              <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-300 rounded-full"></div>
                
                <div className="p-6 pt-12">
                  <div className="flex items-center gap-2 mb-6">
                    <UserCheck className="h-5 w-5 text-gray-600" />
                    <span className="text-lg font-semibold">Nearby Doctors</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-4 bg-gray-100 rounded-lg p-2">
                    <Search className="h-4 w-4 text-gray-500" />
                    <input 
                      placeholder="Search doctors..."
                      className="flex-1 bg-transparent outline-none text-sm"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="border rounded-lg p-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                        <div className="flex-1">
                          <h4 className="font-medium">Dr. Priya Sharma</h4>
                          <p className="text-sm text-gray-600">General Physician</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>⭐ 4.8 (124 reviews)</span>
                        <span>📍 2.3 km • Available now</span>
                      </div>
                    </div>
                    
                    <div className="border rounded-lg p-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                        <div className="flex-1">
                          <h4 className="font-medium">Dr. Rajesh Kumar</h4>
                          <p className="text-sm text-gray-600">Internal Medicine</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>⭐ 4.5 (89 reviews)</span>
                        <span>📍 3.1 km • Next: 2:30 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileSection;