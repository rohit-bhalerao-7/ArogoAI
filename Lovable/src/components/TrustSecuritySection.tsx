import { Shield, Lock, FileCheck, UserCheck, Award, Building, CheckCircle } from "lucide-react";

const TrustSecuritySection = () => {
  const securityFeatures = [
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description: "All your conversations and health data are encrypted using military-grade AES-256 encryption. Even we cannot access your personal information.",
      features: ["256-bit encryption", "Zero-knowledge architecture", "Secure data transmission"],
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: FileCheck,
      title: "Regulatory Compliance",
      description: "Fully compliant with Indian healthcare regulations, DPDP Act 2023, and international standards like HIPAA and GDPR.",
      features: ["DPDP Act 2023 compliant", "HIPAA standards", "ISO 27001 certified"],
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: UserCheck,
      title: "Data Ownership",
      description: "You own your health data completely. Delete your account anytime and all your data is permanently removed from our systems.",
      features: ["Complete data control", "Right to deletion", "Data portability"],
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    }
  ];

  const partnerships = [
    {
      icon: Building,
      title: "AIIMS Partnership",
      subtitle: "Clinical validation with AIIMS New Delhi",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      icon: Award,
      title: "ISO 27001",
      subtitle: "Information security management certified",
      bgColor: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      icon: Shield,
      title: "SOC 2 Type II",
      subtitle: "Security and availability audited",
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600"
    },
    {
      icon: CheckCircle,
      title: "MeitY Recognized",
      subtitle: "Ministry of Electronics & IT approved",
      bgColor: "bg-orange-100",
      iconColor: "text-orange-600"
    }
  ];

  const advisoryBoard = [
    {
      name: "Dr. Rajesh Malhotra",
      designation: "Chief of Orthopedics, AIIMS Delhi",
      image: "/api/placeholder/80/80"
    },
    {
      name: "Dr. Sunita Maheshwari",
      designation: "Senior Physician, PGI Chandigarh",
      image: "/api/placeholder/80/80"
    },
    {
      name: "Dr. Arun Kumar",
      designation: "Digital Health Expert, NIMHANS",
      image: "/api/placeholder/80/80"
    }
  ];

  return (
    <section id="trust-privacy" className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <Shield className="h-4 w-4" />
            Trust & Security
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Health Data is Safe with Us
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            We understand the sensitivity of health information. ArogoAI is built with 
            enterprise-grade security and follows all Indian healthcare data protection 
            regulations.
          </p>
        </div>

        {/* Security Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-card">
                <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={`h-8 w-8 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <div className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Partnerships & Certifications */}
        <div className="bg-white rounded-2xl p-8 shadow-card mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Trusted Partnerships & Certifications
          </h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {partnerships.map((partnership, index) => {
              const Icon = partnership.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`w-20 h-20 ${partnership.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`h-10 w-10 ${partnership.iconColor}`} />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{partnership.title}</h4>
                  <p className="text-sm text-gray-600">{partnership.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Medical Advisory Board */}
        <div className="bg-white rounded-2xl p-8 shadow-card">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Medical Advisory Board
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {advisoryBoard.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h4 className="font-bold text-gray-900 mb-2">{member.name}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{member.designation}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our medical advisory board comprises leading healthcare professionals from top 
              institutions across India, ensuring clinical accuracy and ethical healthcare practices 
              in everything we do.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSecuritySection;