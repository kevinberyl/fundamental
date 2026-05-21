import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const team = [
  { name: 'Amanda Clarke', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80' },
  { name: 'Marcus Lee', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80' },
  { name: 'Sophia Patel', role: 'Lead Interior Consultant', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80' },
  { name: 'James Watson', role: 'Operations Manager', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
];

const milestones = [
  { year: '2010', event: 'Furni founded in New York City with a small showroom.' },
  { year: '2013', event: 'Expanded to 5 stores across the East Coast.' },
  { year: '2016', event: 'Launched online store reaching customers nationwide.' },
  { year: '2019', event: 'Crossed 10,000 happy customers milestone.' },
  { year: '2022', event: 'Introduced sustainable furniture collection.' },
  { year: '2025', event: 'Serving 50,000+ customers in 20+ countries.' },
];

export default function About() {
  return (
    <main>
      <PageBanner
        title="About Furni"
        subtitle="Our story, mission and the people behind the brand"
        breadcrumbs={['Home', 'About']}
      />

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="section-subtitle">Our Story</span>
            <h2 className="section-title">Crafting Beautiful Homes Since 2010</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Furni was born from a simple belief: everyone deserves a beautiful home. Founded in 2010 
              in New York City, we started with a small showroom and a passionate team committed to 
              bringing quality furniture to everyday people.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4">
              Over 15 years, we've grown into one of the most trusted furniture brands, serving 
              thousands of customers across the globe. Our furniture is designed with a focus on 
              sustainability, durability, and timeless design.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              From the first sketch to the final delivery, every piece of furniture that leaves 
              our warehouse has been carefully crafted to exceed your expectations.
            </p>
            <Link to="/shop" className="btn-primary rounded-lg px-8 py-3.5">
              Shop Our Collection
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" alt="Showroom" className="rounded-2xl shadow-lg h-56 w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80" alt="Chair" className="rounded-2xl shadow-lg h-56 w-full object-cover mt-8" />
              <img src="https://images.unsplash.com/photo-1549497538-303791108f95?w=400&q=80" alt="Table" className="rounded-2xl shadow-lg h-56 w-full object-cover -mt-8" />
              <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80" alt="Bedroom" className="rounded-2xl shadow-lg h-56 w-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '50K+', label: 'Happy Customers' },
            { num: '500+', label: 'Products' },
            { num: '15+', label: 'Years Experience' },
            { num: '20+', label: 'Countries Served' },
          ].map(s => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="text-4xl font-bold font-display mb-2">{s.num}</div>
              <div className="text-green-200 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-subtitle">Our Journey</span>
            <h2 className="section-title">Milestones That Define Us</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gray-200" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-center gap-8 mb-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-1/2 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className="inline-block bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <span className="text-primary font-bold">{m.year}</span>
                    <p className="text-gray-600 text-sm mt-1">{m.event}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-md z-10" />
                <div className="w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-subtitle">Our Team</span>
            <h2 className="section-title">Meet The People Behind Furni</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4 shadow-md">
                  <img src={member.img} alt={member.name} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                <p className="text-primary text-sm font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
