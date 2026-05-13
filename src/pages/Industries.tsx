import { Building, Landmark, HardHat, Factory, Home, Zap } from 'lucide-react';

const industries = [
  {
    title: 'Government and Municipalities',
    description: 'Supporting public sector entities with spatial planning, land use management, and infrastructure project compliance.',
    icon: Landmark
  },
  {
    title: 'Mining Sector',
    description: 'Providing critical environmental impact assessments, rehabilitation plans, and regulatory environmental auditing.',
    icon: HardHat
  },
  {
    title: 'Residential Developments',
    description: 'From affordable housing to luxury estates, we handle everything from site selection to architectural design.',
    icon: Home
  },
  {
    title: 'Commercial Developments',
    description: 'Designing and planning high-traffic retail spaces and corporate office parks with a focus on sustainability.',
    icon: Building
  },
  {
    title: 'Industrial Sector',
    description: 'Planning industrial hubs and warehousing facilities that prioritize efficient logistics and environmental safety.',
    icon: Factory
  },
  {
    title: 'Infrastructure Projects',
    description: 'Consulting on large-scale infrastructure including transport routes, energy facilities, and water systems.',
    icon: Zap
  }
];

export default function Industries() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-charcoal py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Industries Served</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Multidisciplinary expertise across key sectors driving South Africa's growth and development.
          </p>
        </div>
      </section>

      {/* Industry Grid */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <div key={ind.title} className="p-10 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-primary/20 transition-all group">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <ind.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-4">{ind.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {ind.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Expertise Note */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" 
              alt="Sector Expertise" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-charcoal/20" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-charcoal mb-6">Expertise Beyond Borders</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              While our primary focus is the South African market, EcoStruct Urban Solutions provides specialized consulting services across the SADC region. We understand the unique challenges of developing in African urban centers and mining heartlands.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our multidisciplinary approach allows us to see connections other consultants miss—bridging the gap between environmental necessity and architectural innovation.
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-md font-bold hover:bg-charcoal transition-all">
              Request Sector-Specific Profile
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

