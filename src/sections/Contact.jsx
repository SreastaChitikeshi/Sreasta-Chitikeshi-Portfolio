import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Smartphone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending email
    setTimeout(() => {
      setLoading(false);
      alert('Thank you. I will get back to you as soon as possible.');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 sm:px-16 py-24 w-full">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-gray-400 text-[18px] uppercase tracking-wider text-center">Get in touch</p>
        <h2 className="text-white font-bold md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mb-12 text-center">Contact.</h2>
        
        <div className="flex flex-col-reverse md:flex-row gap-10 overflow-hidden">
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 glass p-8 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <label className="flex flex-col">
                <span className="text-white font-medium mb-4">Your Name</span>
                <input 
                  type="text" 
                  name="name" 
                  value={form.name} 
                  onChange={handleChange} 
                  placeholder="What's your good name?" 
                  className="bg-black/30 py-4 px-6 text-white rounded-xl outline-none border border-white/10 focus:border-neonBlue transition-colors"
                  required
                />
              </label>
              <label className="flex flex-col">
                <span className="text-white font-medium mb-4">Your Email</span>
                <input 
                  type="email" 
                  name="email" 
                  value={form.email} 
                  onChange={handleChange} 
                  placeholder="What's your web address?" 
                  className="bg-black/30 py-4 px-6 text-white rounded-xl outline-none border border-white/10 focus:border-neonPurple transition-colors"
                  required
                />
              </label>
              <label className="flex flex-col">
                <span className="text-white font-medium mb-4">Your Message</span>
                <textarea 
                  rows={6}
                  name="message" 
                  value={form.message} 
                  onChange={handleChange} 
                  placeholder="What you want to say?" 
                  className="bg-black/30 py-4 px-6 text-white rounded-xl outline-none border border-white/10 focus:border-neonBlue transition-colors resize-none"
                  required
                />
              </label>
              
              <button 
                type="submit" 
                className="bg-neonBlue/10 py-4 px-8 rounded-xl outline-none w-fit text-neonBlue font-bold shadow-md border border-neonBlue/30 hover:bg-neonBlue/20 transition-all flex items-center gap-2"
              >
                {loading ? 'Sending...' : 'Send Message'}
                <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 flex flex-col justify-center gap-8 glass p-8 rounded-3xl md:bg-transparent md:border-none md:p-0 md:backdrop-filter-none"
          >
            <div className="flex items-start gap-4">
              <div className="p-4 bg-neonBlue/10 rounded-full border border-neonBlue/30 shadow-[0_0_15px_rgba(0,243,255,0.2)]">
                <Mail className="text-neonBlue" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Email</h3>
                <p className="text-gray-400">sreastachitikeshi66@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-4 bg-neonPurple/10 rounded-full border border-neonPurple/30 shadow-[0_0_15px_rgba(188,19,254,0.2)]">
                <Smartphone className="text-neonPurple" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Phone</h3>
                <p className="text-gray-400">+91 8341072062</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-4 bg-neonBlue/10 rounded-full border border-neonBlue/30 shadow-[0_0_15px_rgba(0,243,255,0.2)]">
                <MapPin className="text-neonBlue" size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Location</h3>
                <p className="text-gray-400">Hyderabad, India</p>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
