import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "I used to sell through three agents before this reached the mandi. Now buyers order directly and I keep 28% more of what I earn. AgriLink AI changed everything for my family.",
    name: "Ramesh Patil",
    role: "Nashik FPO Leader",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "The route planning cut our empty-return trips almost in half. Deliveries are faster, produce is fresher, and our fuel costs dropped significantly. This is logistics done right.",
    name: "Suresh Yadav",
    role: "Logistics Partner, Mumbai",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "Prices are transparent and produce arrives the same day it's picked. As a restaurant owner, consistency matters. AgriLink AI delivers quality I can depend on every single time.",
    name: "Priya Sharma",
    role: "Owner, Spice Route Kitchen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "Finally, a platform that cares about organic certification. I can trace every vegetable back to its farm. My customers trust me because I can show them exactly where their food comes from.",
    name: "Dr. Arjun Mehta",
    role: "Nutritionist & Wellness Coach",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "The AI forecasting is incredible. It predicted a spike in barley demand before the festive season and we adjusted our planting. Result: 40% higher revenue that quarter.",
    name: "Lakshmi Reddy",
    role: "Farmer Collective, Karnataka",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop",
    rating: 5,
  },
  {
    quote: "As a busy parent, I love the subscription box. Fresh, seasonal vegetables delivered weekly. My kids now eat vegetables they used to refuse because they're so much tastier!",
    name: "Anita Krishnan",
    role: "Software Engineer, Bangalore",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80&auto=format&fit=crop",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-earth-50">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Testimonials</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-earth-900 md:text-5xl">
            Trusted by Farmers & Families Alike
          </h2>
          <p className="mt-4 text-lg text-earth-600">
            Real stories from our community of farmers, partners, and happy customers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group"
              whileHover={{ y: -4 }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-earth-700 leading-relaxed mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-primary-200"
                />
                <div>
                  <p className="font-semibold text-earth-900">{testimonial.name}</p>
                  <p className="text-sm text-earth-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}