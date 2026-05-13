import { COMPANY_NAME } from '../constants';
import { Target, Eye, Heart, Shield, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const values = [
  { title: 'Sustainability', description: 'Incorporating green building principles and environmental stewardship in every project.', icon: Eye },
  { title: 'Integrity', description: 'Maintaining the highest professional ethics and transparency with all stakeholders.', icon: Shield },
  { title: 'Innovation', description: 'Utilizing modern technology and creative thinking to solve complex urban challenges.', icon: Target },
  { title: 'Collaboration', description: 'Working together across disciplines to achieve integrated, best-of-breed results.', icon: Heart },
];

const team = [
  { name: 'Dr. Thabo Nkosi', role: 'Principal Town Planner', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop' },
  { name: 'Sarah van der Merwe', role: 'Lead Architect', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop' },
  { name: 'Lungile Mabaso', role: 'Environmental Scientist', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop' },
];

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-charcoal py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" alt="Office Background" className="w-full h-full object-cover" />
        </div>
        <div className="container-custom relative z-10 text-white text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            A South African multidisciplinary consultancy dedicated to shaping sustainable and functional urban environments.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4 text-primary">
              <Eye size={32} />
              <h2 className="text-3xl font-bold text-charcoal">Our Vision</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg italic border-l-4 border-primary pl-6">
              "To be the leading catalyst for sustainable development and innovative spatial transformation across the African continent."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4 text-primary">
              <Target size={32} />
              <h2 className="text-3xl font-bold text-charcoal">Our Mission</h2>
            </div>
            <p className="text-gray-600 leading-relaxed text-lg">
              To provide integrated, high-quality professional services in town planning, architecture, and environmental consulting that balance human needs with ecological preservation and regulatory compliance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-charcoal mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The principles that guide our work, our relationships, and our commitment to the built environment.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <v.icon size={24} />
                </div>
                <h3 className="font-bold text-charcoal mb-3 text-xl">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-charcoal mb-4">Meet Our Experts</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Driven by passion, guided by expertise. Our leadership team brings decades of experience to your projects.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col group">
                <div className="overflow-hidden rounded-2xl mb-6 relative aspect-[4/5]">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <p className="text-white text-sm font-medium italic">Leading {member.role} at {COMPANY_NAME}</p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-charcoal">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliations */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container-custom">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">Professional Affiliations & Registrations</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
            {['SACPLAN', 'SACAP', 'SAPI', 'EAPASA', 'GBCSA'].map((tag) => (
              <span key={tag} className="text-2xl font-black text-gray-400 hover:text-charcoal cursor-default transition-colors">{tag}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

