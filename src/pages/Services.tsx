import { MapPin, Building2, Leaf, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const serviceCategories = [
  {
    id: 'town-planning',
    title: 'Town Planning Services',
    icon: MapPin,
    image: 'https://images.unsplash.com/photo-1573164067507-406adcd377b6?q=80&w=2070&auto=format&fit=crop',
    services: [
      'Rezoning applications',
      'SPLUMA applications',
      'Township establishment',
      'Subdivision and consolidation',
      'Consent use applications',
      'Spatial planning',
      'Land use management'
    ]
  },
  {
    id: 'architecture',
    title: 'Architectural Services',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    services: [
      'Building design',
      'Site development plans',
      'Municipal submission drawings',
      'Residential and commercial design',
      '3D visualization',
      'Sustainable architecture'
    ]
  },
  {
    id: 'environmental',
    title: 'Environmental Consulting',
    icon: Leaf,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
    services: [
      'Basic Assessment Reports (BAR)',
      'Environmental Impact Assessments (EIA)',
      'Environmental Management Programmes (EMPr)',
      'Mining environmental compliance',
      'Rehabilitation plans',
      'Environmental audits',
      'Public participation processes'
    ]
  }
];

export default function Services() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="container-custom relative z-10 text-white text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Comprehensive, multidisciplinary professional solutions for the South African built environment.
          </p>
        </div>
      </section>

      {/* Services Sections */}
      <section className="py-24 bg-white">
        <div className="container-custom flex flex-col gap-24">
          {serviceCategories.map((cat, index) => (
            <div 
              key={cat.id} 
              id={cat.id}
              className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="lg:w-1/2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl"
                >
                  <img src={cat.image} alt={cat.title} className="w-full h-auto" />
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-primary/10">
                    <cat.icon className="text-primary w-8 h-8" />
                  </div>
                </motion.div>
              </div>

              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-charcoal mb-6 flex items-center gap-3">
                  {cat.title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cat.services.map((item) => (
                    <div key={item} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <CheckCircle2 className="text-primary w-5 h-5 shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <button className="bg-charcoal text-white px-8 py-3 rounded-md font-bold hover:bg-primary transition-all">
                    Enquire About {cat.title.split(' ')[0]}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-charcoal mb-16">Our Technical Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Initial project analysis and objectives alignment.' },
              { step: '02', title: 'Analysis', desc: 'GIS mapping, site visits, and legal due diligence.' },
              { step: '03', title: 'Strategy', desc: 'Development of detailed planning or design proposals.' },
              { step: '04', title: 'Execution', desc: 'Submission, oversight, and final project delivery.' },
            ].map((s) => (
              <div key={s.step} className="relative p-8 bg-white rounded-xl shadow-sm border border-gray-100">
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-5xl font-black text-primary/10">
                  {s.step}
                </span>
                <h3 className="text-xl font-bold mb-3 relative z-10">{s.title}</h3>
                <p className="text-sm text-gray-500 relative z-10">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

