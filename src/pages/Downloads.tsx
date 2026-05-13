import { FileText, Download, FileSpreadsheet, FileBox } from 'lucide-react';

const resources = [
  { title: 'Company Profile 2026', type: 'PDF', size: '4.2 MB', icon: FileText, category: 'Corporate' },
  { title: 'Capability Statement', type: 'PDF', size: '2.8 MB', icon: FileBox, category: 'Corporate' },
  { title: 'Town Planning Services Brochure', type: 'PDF', size: '1.5 MB', icon: FileText, category: 'Services' },
  { title: 'Architectural Portfolio', type: 'PDF', size: '8.4 MB', icon: FileBox, category: 'Services' },
  { title: 'Environmental Consulting Overview', type: 'PDF', size: '1.2 MB', icon: FileText, category: 'Services' },
  { title: 'Sustainable Development Framework', type: 'PDF', size: '3.1 MB', icon: FileSpreadsheet, category: 'Technical' },
];

export default function Downloads() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-charcoal py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Resources & Downloads</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Access our latest company profiles, service sheets, and technical frameworks.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((res) => (
              <div key={res.title} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col group hover:bg-white hover:shadow-xl transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <res.icon size={24} />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white px-2 py-1 rounded border border-gray-100">
                    {res.type} • {res.size}
                  </span>
                </div>
                <span className="text-primary text-[10px] font-black uppercase mb-2">{res.category}</span>
                <h3 className="text-lg font-bold text-charcoal mb-8 leading-tight group-hover:text-primary transition-colors">
                  {res.title}
                </h3>
                <button className="mt-auto flex items-center justify-center gap-2 w-full bg-white border border-gray-200 py-3 rounded-lg text-sm font-bold text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <Download size={16} /> Download File
                </button>
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 rounded-3xl bg-charcoal text-white flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h2>
              <p className="text-gray-400">
                Our multidisciplinary team can provide specific capacity statements tailored to your sector or project requirements. Contact us for a specialized profile.
              </p>
            </div>
            <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:scale-105 transition-all shrink-0">
              Request Custom Info
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

