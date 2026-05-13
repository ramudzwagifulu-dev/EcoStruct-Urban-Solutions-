import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowRight } from 'lucide-react';

const categories = ['All', 'Town Planning', 'Architecture', 'Environmental', 'Mining Projects'];

const projects = [
  {
    title: 'Green Valley Estate',
    category: 'Town Planning',
    location: 'Pretoria, Gauteng',
    image: 'https://images.unsplash.com/photo-1545324418-f1d3ac157320?q=80&w=2070&auto=format&fit=crop',
    description: 'Comprehensive township establishment and rezoning for a 500-unit residential estate.'
  },
  {
    title: 'Nexus Corporate Park',
    category: 'Architecture',
    location: 'Sandton, Johannesburg',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    description: 'Modern, sustainable commercial office development with LEED-equivalent features.'
  },
  {
    title: 'Limpopo Mining Audit',
    category: 'Environmental',
    location: 'Polokwane, Limpopo',
    image: 'https://images.unsplash.com/photo-1578308818056-17937397b91d?q=80&w=2072&auto=format&fit=crop',
    description: 'Environmental audit and management programme update for a major platinum mine.'
  },
  {
    title: 'Durban Waterfront Plaza',
    category: 'Architecture',
    location: 'Durban, KZN',
    image: 'https://images.unsplash.com/photo-1449156059431-7899554bf56b?q=80&w=2070&auto=format&fit=crop',
    description: 'Urban revitalization project focused on public spaces and retail integration.'
  },
  {
    title: 'Coastal Rehabilitation',
    category: 'Environmental',
    location: 'George, Western Cape',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
    description: 'Rehabilitation plan for coastal dune systems affected by nearby development.'
  },
  {
    title: 'West Rand Industrial Hub',
    category: 'Mining Projects',
    location: 'Krugersdorp, Gauteng',
    image: 'https://images.unsplash.com/photo-1516937622178-745583720b9c?q=80&w=2070&auto=format&fit=crop',
    description: 'Strategic planning for industrial development on rehabilitated mining land.'
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-charcoal py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Portfolio</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Showcasing our commitment to technical excellence and sustainable development across South Africa.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-gray-50 border-b border-gray-100 sticky top-[73px] z-30">
        <div className="container-custom flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-primary text-white shadow-lg' 
                : 'bg-white text-gray-500 hover:text-primary border border-transparent hover:border-primary/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-24 bg-white min-h-[600px]">
        <div className="container-custom">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                      <MapPin size={14} />
                      {project.location}
                    </div>
                    <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    <button className="flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all">
                      View Project Details <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-400 text-lg">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

