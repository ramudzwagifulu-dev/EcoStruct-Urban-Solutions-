import { Calendar, User, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const posts = [
  {
    title: 'Understanding SPLUMA: Its Impact on Property Development',
    excerpt: 'The Spatial Planning and Land Use Management Act (SPLUMA) has fundamentally shifted how land use rights are managed in South Africa...',
    category: 'Town Planning',
    author: 'Dr. Thabo Nkosi',
    date: 'May 10, 2026',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=2021&auto=format&fit=crop'
  },
  {
    title: '5 Trends in Sustainable Architecture for 2026',
    excerpt: 'From biophilic design to net-zero energy buildings, we explore the innovations shaping the modern South African skyline...',
    category: 'Architecture',
    author: 'Sarah van der Merwe',
    date: 'April 25, 2026',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'Navigating Environmental Legislation in Mining',
    excerpt: 'Mining operations face rigorous environmental compliance requirements. Here is our guide to managing audits and rehabilitation plans...',
    category: 'Environmental',
    author: 'Lungile Mabaso',
    date: 'April 12, 2026',
    image: 'https://images.unsplash.com/photo-1578308818056-17937397b91d?q=80&w=2072&auto=format&fit=crop'
  }
];

export default function Blog() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-charcoal py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Insights & News</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Expert perspectives on town planning, sustainable architecture, and environmental compliance in South Africa.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-charcoal group min-h-[400px] flex items-center">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1581291417006-23ca597f050b?q=80&w=2070&auto=format&fit=crop" 
                alt="Featured Post" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/40 to-transparent" />
            </div>
            <div className="relative z-10 p-8 md:p-16 max-w-2xl text-white">
              <span className="bg-primary text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full mb-6 inline-block">Featured Insight</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">The Future of Urban Planning in Post-Pandemic South Africa</h2>
              <p className="text-gray-300 mb-8 leading-relaxed">
                As our cities evolve, we analyze how spatial planning is adapting to new work-from-home realities and the increasing demand for green, pedestrian-friendly neighborhoods.
              </p>
              <button className="flex items-center gap-2 font-bold hover:gap-3 transition-all border-b border-primary pb-1">
                Read Full Article <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl font-bold text-charcoal">Recent Articles</h2>
            <div className="flex gap-4">
              <button className="text-sm font-bold text-primary hover:underline">View All Topics</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, index) => (
              <motion.article 
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col"
              >
                <div className="rounded-2xl overflow-hidden aspect-[16/10] mb-6 shadow-sm border border-gray-100">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 font-medium uppercase tracking-wider">
                  <span className="text-primary font-bold">{post.category}</span>
                  <div className="flex items-center gap-1"><Calendar size={12} /> {post.date}</div>
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-4 hover:text-primary transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 overflow-hidden">
                      <User size={16} />
                    </div>
                    {post.author}
                  </div>
                  <button className="text-primary p-2 hover:bg-primary hover:text-white rounded-full transition-all">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="bg-primary/5 rounded-3xl p-12 md:p-20 text-center border border-primary/10">
            <h2 className="text-3xl font-bold text-charcoal mb-4">Stay Informed</h2>
            <p className="text-gray-600 max-w-lg mx-auto mb-10">
              Get the latest insights on South African built environment legislation and planning trends delivered to your inbox.
            </p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-grow bg-white border border-gray-200 px-6 py-4 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
              <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-charcoal transition-all shadow-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

