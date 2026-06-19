'use client';

import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Failed to send');

      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm border border-gray-200/50 rounded-2xl p-6">

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="mb-2">
            <h1 className="text-2xl font-bold text-black mb-1.5">Contact Me</h1>
            <p className="text-gray-400 text-sm">
              Have a question or want to work together? Send me a message.
            </p>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Your Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
              className="w-full border border-gray-200 text-black placeholder-gray-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
              className="w-full border border-gray-200 text-black placeholder-gray-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Subject (Optional)</label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              className="w-full border border-gray-200 text-black placeholder-gray-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Your Message</label>
            <textarea
              name="message"
              placeholder="Tell me what's on your mind..."
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 text-black placeholder-gray-400 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-black transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="bg-black text-white rounded-lg py-2.5 text-sm font-semibold mt-1 hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'sent' && (
            <p className="text-sm text-green-600 text-center">Message sent! I'll get back to you soon.</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-500 text-center">Something went wrong. Try again?</p>
          )}
        </form>

      </div>
    </main>
  );
}