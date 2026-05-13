import { Link } from 'react-router-dom';
import { COMPANY_NAME, COMPANY_TAGLINE } from '../constants';
import { ArrowRight, MapPin, Building2, Leaf, LineChart, ShieldCheck, Users } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Town Planning',
    description: 'Expert guidance on rezoning, SPLUMA applications, and township establishment.',
    icon: MapPin,
    href: '/services#town-planning'
  },
  {
    title: 'Architecture',
    description: 'Sustainable design solutions for residential, commercial, and industrial projects.',
    icon: Building2,
    href: '/services#architecture'
  },
  {
    title: 'Environmental',
    description: 'Specialists in EIA, BAR, and environmental management programmes.',
    icon: Leaf,
    href: '/services#environmental'
  }
];

const features = [
  { title: 'Technical Competence', description: 'Deep expertise in SA land use and environmental legislation.', icon: ShieldCheck },
  { title: 'Sustainable Focus', description: 'Prioritizing long-term ecological balance in every project.', icon: Leaf },
  { title: 'Client-Centric', description: 'Tailored solutions that meet specific development goals.', icon: Users },
  { title: 'Innovation', description: 'Using GIS and 3D visualization for better decision-making.', icon: LineChart },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop" 
            alt="Modern Sustainable Architecture" 
            className="w-full h-full object-cover opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/60 to-transparent" />
        </div>

        <div className="container-custom relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded mb-6">
              Leading Built Environment Consultancy
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              {COMPANY_TAGLINE}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              Sustainable development solutions tailored for South Africa's evolving built environment. We integrate planning, design, and compliance to build the future.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-primary text-white px-8 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all shadow-lg flex items-center gap-2">
                Request Consultation <ArrowRight size={18} />
              </Link>
              <Link to="/services" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-md font-bold hover:bg-white hover:text-charcoal transition-all">
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
            <p className="text-3xl md:text-4xl font-bold text-charcoal">Multidisciplinary Professional Services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 border border-gray-100 rounded-xl hover:border-primary/20 hover:shadow-xl transition-all bg-white"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link to={service.href} className="text-primary font-bold inline-flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Company Info */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">About the Company</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-charcoal leading-tight">
              Pioneering Sustainable Urban Development in South Africa
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              EcoStruct Urban Solutions was founded on the principle that urban development must be harmonious with the environment. Our team of town planners, architects, and environmental scientists work collaboratively to ensure every project is technically sound, aesthetically remarkable, and environmentally responsible.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {features.map((feat) => (
                <div key={feat.title} className="flex gap-4">
                  <div className="text-primary mt-1"><feat.icon size={20} /></div>
                  <div>
                    <h4 className="font-bold text-charcoal mb-1">{feat.title}</h4>
                    <p className="text-sm text-gray-500">{feat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=2069&auto=format&fit=crop" 
              alt="Architecture Detail" 
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary p-8 rounded-xl shadow-xl text-white hidden md:block">
              <span className="text-4xl font-bold block mb-1">10+</span>
              <span className="text-sm uppercase tracking-widest font-medium opacity-80 underline underline-offset-4 decoration-white/30">Years Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2" />
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 max-w-3xl mx-auto">
            Ready to Start Your Sustainability-Driven Project?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Contact our multidisciplinary team today for a comprehensive consultation on your next urban or industrial development.
          </p>
          <Link to="/contact" className="inline-block bg-white text-primary px-10 py-4 rounded-md font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all">
            Get in Touch Now
          </Link>
        </div>
      </section>
    </div>
  );
}

