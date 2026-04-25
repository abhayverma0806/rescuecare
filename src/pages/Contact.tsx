import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Shield } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate sending (in production, connect to backend)
    setTimeout(() => {
      toast.success('Message sent! We\'ll respond within 24 hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <MessageCircle className="w-16 h-16 text-purple-400 mx-auto mb-4" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="text-white/60 mt-2">We're here to help. Reach out anytime.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Contact Information Cards */}
        <div className="md:col-span-1 space-y-4">
          <ContactCard 
            icon={<Mail />}
            title="Email"
            info="support@rescuecore.com"
            subtext="Response within 24 hours"
          />
          <ContactCard 
            icon={<Phone />}
            title="Emergency Hotline"
            info="+1 (800) 555-0123"
            subtext="24/7 for disaster coordinators"
          />
          <ContactCard 
            icon={<MapPin />}
            title="Headquarters"
            info="San Francisco, CA"
            subtext="Remote-first organization"
          />
        </div>

        {/* Contact Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">Send us a message</h2>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-2">Subject *</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="How can we help?"
              />
            </div>

            <div className="mb-6">
              <label className="block text-white/70 text-sm mb-2">Message *</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                placeholder="Describe your question or concern..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
              <Send size={18} />
            </button>

            <p className="text-white/40 text-xs text-center mt-4 flex items-center justify-center gap-1">
              <Shield size={12} />
              We'll never share your information
            </p>
          </form>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-12 p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10">
        <h2 className="text-xl font-semibold text-white text-center mb-6">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <FaqItem 
            question="How do I become a volunteer?"
            answer="Simply create an account, add your skills, and set your availability. You'll then see tasks matching your profile."
          />
          <FaqItem 
            question="Is there a mobile app?"
            answer="Currently we have a web app optimized for mobile. Native mobile apps are coming soon!"
          />
          <FaqItem 
            question="How are tasks assigned?"
            answer="Tasks can be self-assigned by volunteers or assigned by coordinators based on skills and location."
          />
          <FaqItem 
            question="Is my data secure?"
            answer="Yes! We use industry-standard encryption and never share your personal information without consent."
          />
        </div>
      </div>
    </div>
  );
}

function ContactCard({ icon, title, info, subtext }: { icon: React.ReactNode; title: string; info: string; subtext: string }) {
  return (
    <div className="p-5 rounded-2xl bg-white/5 backdrop-blur border border-white/10 text-center hover:border-purple-500/30 transition-all">
      <div className="text-purple-400 flex justify-center mb-3">{icon}</div>
      <h3 className="font-semibold text-white mb-1">{title}</h3>
      <p className="text-purple-400 text-sm mb-1">{info}</p>
      <p className="text-white/40 text-xs">{subtext}</p>
    </div>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div>
      <h4 className="font-medium text-white mb-1">{question}</h4>
      <p className="text-white/50 text-sm">{answer}</p>
    </div>
  );
}
