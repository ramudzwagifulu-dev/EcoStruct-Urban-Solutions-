import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry. A representative from EcoStruct Urban Solutions will contact you shortly.');
  };

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-charcoal py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Have a project in mind? Contact our professional team for a consultation on town planning, architecture, or environmental consulting.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Details */}
            <div className="flex flex-col gap-12">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-8">Contact Information</h2>
                <div className="flex flex-col gap-8">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-charcoal mb-1 text-lg">Office Address</h4>
                      <p className="text-gray-500 leading-relaxed">{CONTACT_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-charcoal mb-1 text-lg">Phone Number</h4>
                      <p className="text-gray-500 leading-relaxed">{CONTACT_INFO.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-charcoal mb-1 text-lg">Email Address</h4>
                      <p className="text-gray-500 leading-relaxed">{CONTACT_INFO.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-charcoal mb-1 text-lg">Business Hours</h4>
                      <p className="text-gray-500 leading-relaxed">{CONTACT_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-charcoal mb-4 flex items-center gap-2">
                  <MessageCircle className="text-[#25D366]" /> Chat with us now
                </h3>
                <p className="text-sm text-gray-500 mb-6">Need an immediate response? Our team is available on WhatsApp during office hours.</p>
                <a 
                  href={`https://wa.me/${CONTACT_INFO.whatsapp.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#25D366] text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all text-center"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
              <h3 className="text-2xl font-bold text-charcoal mb-8">Send an Inquiry</h3>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-gray-600">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe" 
                      className="bg-gray-50 border border-gray-200 px-5 py-3 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-gray-600">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com" 
                      className="bg-gray-50 border border-gray-200 px-5 py-3 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-600">Interest Service</label>
                  <select className="bg-gray-50 border border-gray-200 px-5 py-3 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all">
                    <option>Town Planning</option>
                    <option>Architecture</option>
                    <option>Environmental Consulting</option>
                    <option>Mining Projects</option>
                    <option>Other / General Inquiry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-600">Message</label>
                  <textarea 
                    required
                    rows={5} 
                    placeholder="Tell us about your project..." 
                    className="bg-gray-50 border border-gray-200 px-5 py-3 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-charcoal transition-all shadow-lg flex items-center justify-center gap-3"
                >
                  <Send size={18} /> Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-gray-100 relative grayscale hover:grayscale-0 transition-all duration-700">
        <iframe 
          title="EcoStruct Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114584.73356!2d28.005165!3d-26.107567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95738848c66e7b%3A0x6b455b55022ed645!2sSandton%2C%20Johannesburg!5e0!3m2!1sen!2sza!4v1715628991234!5m2!1sen!2sza" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}

