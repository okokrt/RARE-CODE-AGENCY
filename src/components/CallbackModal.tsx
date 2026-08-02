import React, { useState } from 'react';
import { X, Phone, CheckCircle2, Send } from 'lucide-react';
import { useOwner } from '../context/OwnerContext';

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CallbackModal: React.FC<CallbackModalProps> = ({ isOpen, onClose }) => {
  const { data, submitEnquiry } = useOwner();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('Immediate (Next 15 Mins)');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    submitEnquiry({
      name,
      phone,
      notes: `Preferred Time: ${preferredTime}`,
      source: 'VIP Callback Modal',
      category: 'Callback'
    });

    const msg = `*CALLBACK REQUEST - ${data.contact.companyName.toUpperCase()}*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n⏰ Preferred Time: ${preferredTime}\n\n_Sent via Callback Request Portal_`;
    setTimeout(() => {
      window.open(`https://wa.me/${data.contact.whatsappRawNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-[#050b14] border border-cyan-500/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(0,240,255,0.25)]">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-gray-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
              <Phone className="w-4 h-4 text-cyan-300 animate-pulse" />
              DIRECT PHONE CALLBACK
            </div>

            <h3 className="text-xl font-bold text-white">
              Request VIP Callback
            </h3>

            <p className="text-xs text-gray-400">
              Enter your details and a Rare Code Agency senior architect will call you directly.
            </p>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Vikram Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-900 border border-cyan-500/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number</label>
              <input
                type="tel"
                required
                placeholder="e.g. +91 9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-900 border border-cyan-500/30 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Preferred Time Window</label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-900 border border-cyan-500/30 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="Immediate (Next 15 Mins)">Immediate (Next 15 Mins)</option>
                <option value="Today Afternoon (2 PM - 5 PM)">Today Afternoon (2 PM - 5 PM)</option>
                <option value="Today Evening (6 PM - 9 PM)">Today Evening (6 PM - 9 PM)</option>
                <option value="Tomorrow Morning (10 AM - 1 PM)">Tomorrow Morning (10 AM - 1 PM)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold text-xs text-black bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
              Request Instant Callback
            </button>
          </form>
        ) : (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <h3 className="text-lg font-bold text-white">Callback Scheduled!</h3>
            <p className="text-xs text-gray-300">
              Connecting you with our senior architect on WhatsApp...
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-xl text-xs font-bold bg-slate-800 text-white hover:bg-slate-700"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
