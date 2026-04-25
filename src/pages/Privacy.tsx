import { Shield, Lock, Database, Eye, Globe, FileText } from 'lucide-react';

export function Privacy() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <Shield className="w-16 h-16 text-purple-400 mx-auto mb-4" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Privacy Policy
        </h1>
        <p className="text-white/60 mt-2">Last updated: April 2025</p>
      </div>

      <div className="space-y-8">
        <Section 
          icon={<Database />}
          title="Information We Collect"
          content="We collect information you provide directly to us, such as when you create an account, update your profile, or volunteer for tasks. This includes your name, email address, phone number, location, skills, and task history."
        />

        <Section 
          icon={<Eye />}
          title="How We Use Your Information"
          content="We use your information to match volunteers with disaster response tasks, communicate about assignments, track task completion, and improve our platform. Your location helps us suggest nearby tasks that match your skills."
        />

        <Section 
          icon={<Lock />}
          title="Data Security"
          content="We implement industry-standard security measures to protect your personal information. Your data is encrypted in transit and at rest. We regularly update our security practices to safeguard against unauthorized access."
        />

        <Section 
          icon={<Globe />}
          title="Information Sharing"
          content="We do not sell your personal information. Your profile information (name, skills, availability) is visible to disaster response coordinators to facilitate task assignments. Your contact information is only shared with task organizers when necessary."
        />

        <Section 
          icon={<FileText />}
          title="Your Rights"
          content="You can access, update, or delete your personal information at any time through your profile settings. You may also request a copy of your data or ask us to stop processing your information by contacting our support team."
        />

        <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20">
          <h3 className="font-semibold text-white mb-2">Contact Us</h3>
          <p className="text-white/60 text-sm">
            If you have questions about this Privacy Policy, please contact us at:
            <br />
            <span className="text-purple-400">privacy@rescuecore.com</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Section({ icon, title, content }: { icon: React.ReactNode; title: string; content: string }) {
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
