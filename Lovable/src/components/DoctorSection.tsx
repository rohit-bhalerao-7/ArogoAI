import { Button } from "@/components/ui/button";
import { UserCheck, Calendar, TrendingUp, Smartphone, Users, BarChart, Star, Phone } from "lucide-react";

const DoctorSection = () => {
  const doctorBenefits = [
    {
      icon: UserCheck,
      title: "Quality Pre-Screened Patients",
      description: "Receive patients with detailed pre-diagnosis reports, saving consultation time and improving patient outcomes.",
      iconColor: "text-green-600"
    },
    {
      icon: Calendar,
      title: "Optimized Scheduling",
      description: "Automated appointment booking with real-time calendar sync. Reduce no-shows by 60% with confirmed bookings.",
      iconColor: "text-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Grow Your Practice",
      description: "Expand your patient base in Tier 2 & 3 cities. Get discovered by patients who need your expertise most.",
      iconColor: "text-purple-600"
    },
    {
      icon: Smartphone,
      title: "Easy Digital Integration",
      description: "Simple onboarding process. Manage appointments, patient reports, and practice analytics from one dashboard.",
      iconColor: "text-orange-600"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Amit Patel",
      location: "Surat",
      specialty: "General Physician",
      image: "/api/placeholder/60/60",
      text: "ArogoAI has transformed my practice. Patients come prepared with detailed symptoms, making consultations more efficient.",
      rating: 5
    },
    {
      name: "Dr. Meera Singh",
      location: "Indore",
      specialty: "Internal Medicine",
      image: "/api/placeholder/60/60",
      text: "My patient volume has increased by 40% since joining ArogoAI. The pre-diagnosis reports are incredibly helpful.",
      rating: 5
    }
  ];

  return (
    <section id="for-doctors" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
            <UserCheck className="h-4 w-4" />
            For Healthcare Professionals
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Join India's Smartest Healthcare Network
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl">
            Connect with pre-screened patients, reduce no-shows, and 
            grow your practice with ArogoAI's intelligent patient referral 
            system.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Dashboard Preview */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Doctor Dashboard Preview</h3>
            <p className="text-gray-600 mb-8">Streamlined interface for healthcare professionals</p>

            {/* Dashboard Mockup */}
            <div className="bg-white rounded-xl shadow-card overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-healthcare p-4 text-white">
                <h4 className="font-semibold">Today's Schedule</h4>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="bg-white/20 px-3 py-1 rounded-full">12 Scheduled</span>
                  <span className="text-white/80">Next: 2:30 PM</span>
                </div>
              </div>

              {/* Appointments */}
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900">Priya Sharma</h5>
                      <p className="text-sm text-gray-600">Pre-diagnosis: Viral fever</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-healthcare">2:30 PM</p>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">ArogoAI Referral</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-purple-50 rounded-lg">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900">Rajesh Kumar</h5>
                      <p className="text-sm text-gray-600">Pre-diagnosis: Hypertension</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-healthcare">3:00 PM</p>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">ArogoAI Referral</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">This Month's Performance</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600">156</div>
                      <div className="text-sm text-gray-600">New Patients</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600">4.9</div>
                      <div className="text-sm text-gray-600">Avg Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Benefits & Testimonials */}
          <div>
            {/* Benefits */}
            <div className="space-y-6 mb-12">
              {doctorBenefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`h-6 w-6 ${benefit.iconColor}`} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="healthcare" size="lg" className="flex-1">
                <UserCheck className="mr-2 h-5 w-5" />
                Join as Doctor
              </Button>
              <Button variant="healthcare-outline" size="lg" className="flex-1 bg-white border-healthcare text-healthcare hover:bg-healthcare hover:text-white">
                <Phone className="mr-2 h-5 w-5" />
                Schedule Demo Call
              </Button>
            </div>

            {/* Doctor Testimonials */}
            <div className="bg-green-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">What Doctors Are Saying</h4>
              
              <div className="space-y-4">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h5 className="font-medium text-gray-900">{testimonial.name}</h5>
                          <div className="flex gap-1">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">
                          {testimonial.specialty} - {testimonial.location}
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed">"{testimonial.text}"</p>
                      </div>
                    </div>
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

export default DoctorSection;