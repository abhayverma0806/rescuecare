import { FileText, CheckCircle, AlertCircle, Users, Shield, Clock } from 'lucide-react';

export function Terms() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <FileText className="w-16 h-16 text-purple-400 mx-auto mb-4" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Terms of Service
        </h1>
        <p className="text-white/60 mt-2">Effective: April 2025</p>
      </div>

      <div className="space-y-6">
        <TermsSection 
          icon={<Users />}
          title="1. Acceptance of Terms"
          content="By accessing or using RescueCore, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the platform."
        />

        <TermsSection 
          icon={<CheckCircle />}
          title="2. Volunteer Responsibilities"
          content="As a volunteer, you agree to: (a) Provide accurate information about your skills and availability; (b) Respond to tasks you accept; (c) Follow safety guidelines during disaster response; (d) Report task completion accurately; (e) Not misuse the platform or harass other users."
        />

        <TermsSection 
          icon={<Shield />}
          title="3. Task Coordinator Responsibilities"
          content="Task coordinators agree to: (a) Create accurate task descriptions with realistic requirements; (b) Not assign volunteers to dangerous tasks without proper training; (c) Provide necessary equipment and instructions; (d) Respect volunteer time and effort."
        />

        <TermsSection 
          icon={<AlertCircle />}
          title="4. Liability Disclaimer"
          content="RescueCore is a coordination platform only. We are not responsible for volunteer actions, task outcomes, or injuries sustained during disaster response. Volunteers participate at their own risk. We strongly recommend volunteers have appropriate training and insurance."
        />

        <TermsSection 
          icon={<Clock />}
          title="5. Account Termination"
          content="We reserve the right to suspend or terminate accounts that violate these terms, provide false information, or engage in harmful behavior. You may delete your account at any time through profile settings."
        />

        <div className="p-6 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
          <h3 className="font-semibold text-yellow-400 mb-2 flex items-center gap-2">
            <AlertCircle size={18} />
            Emergency Disclaimer
          </h3>
          <p className="text-white/60 text-sm">
            In emergency situations, prioritize official emergency services. 
            RescueCore is a supplementary coordination tool and not a replacement 
            for professional emergency response systems.
          </p>
        </div>
      </div>
    </div>
  );
}

function TermsSection({ icon, title, content }: { icon: React.ReactNode; title: string; content: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:border-purple-500/30 transition-all">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-purple-400">{icon}</div>
        <h2 className="text-xl font-semibold text-white">{title}</h2>
      </div>
      <p className="text-white/60 leading-relaxed">{content}</p>
    </div>
  );
}
