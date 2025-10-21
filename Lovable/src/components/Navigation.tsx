import { Button } from "@/components/ui/button";
import { Stethoscope, Globe } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-healthcare rounded-lg flex items-center justify-center">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">ArogoAI</span>
              <p className="text-xs text-gray-600">Healthcare Simplified</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-healthcare transition-colors">
              Home
            </a>
            <a href="#features" className="text-gray-700 hover:text-healthcare transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-700 hover:text-healthcare transition-colors">
              How It Works
            </a>
            <a href="#for-patients" className="text-gray-700 hover:text-healthcare transition-colors">
              For Patients
            </a>
            <a href="#for-doctors" className="text-gray-700 hover:text-healthcare transition-colors">
              For Doctors
            </a>
            <a href="#trust-privacy" className="text-gray-700 hover:text-healthcare transition-colors">
              Trust & Privacy
            </a>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <Globe className="h-4 w-4 text-gray-600" />
              <select className="text-gray-700 bg-transparent border-none outline-none">
                <option>English</option>
                <option>Hindi</option>
                <option>Bengali</option>
                <option>Tamil</option>
              </select>
            </div>
            <Button variant="healthcare" size="lg" className="rounded-full">
              Start Diagnosis
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;