import { motion, useMotionValue } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ScrollToTop from '../components/ScrollToTop';

const team = [
  {
    name: 'Neer Jain',
    role: 'Co-Founder',
    bio: 'Full-stack developer & product builder. Passionate about using technology to solve real-world agricultural challenges.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&auto=format&fit=crop',
    linkedin: '#',
  },
  {
    name: 'Danish Khan',
    role: 'Co-Founder',
    bio: 'AI/ML engineer specializing in computer vision for agriculture. Building smart grading and yield prediction systems.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80&auto=format&fit=crop',
    linkedin: '#',
  },
  {
    name: 'Arpit Mathur',
    role: 'Co-Founder',
    bio: 'Agriculture domain expert. Bridging the gap between traditional farming practices and digital marketplaces.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&auto=format&fit=crop',
    linkedin: '#',
  },
  {
    name: 'Rani Rathore',
    role: 'Co-Founder',
    bio: 'Operations & logistics specialist. Designing efficient supply chains to connect farms directly to consumers.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&auto=format&fit=crop',
    linkedin: '#',
  },
];

function CTAGradientOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute rounded-full blur-3xl opacity-20"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, #43a047 0%, transparent 70%)',
          top: '-200px',
          left: '-200px',
        }}
        animate={{
          scale: [1, 1.15, 1],
          translateX: [0, 50, -30, 0],
          translateY: [0, -30, 40, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl opacity-15"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, #10b981 0%, transparent 70%)',
          bottom: '-150px',
          right: '-150px',
        }}
        animate={{
          scale: [1, 1.1, 1],
          translateX: [0, -40, 30, 0],
          translateY: [0, 30, -20, 0],
        }}
        transition={{ duration: 20, delay: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl opacity-10"
        style={{
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, #fbbf24 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function CTAFloatingShapes() {
  const shapes = [
    { size: 100, top: '10%', left: '5%', delay: 0, duration: 20 },
    { size: 60, top: '20%', right: '8%', delay: 2, duration: 25 },
    { size: 120, bottom: '15%', left: '3%', delay: 4, duration: 18 },
    { size: 50, top: '40%', right: '15%', delay: 1, duration: 30 },
    { size: 80, bottom: '30%', right: '5%', delay: 3, duration: 22 },
    { size: 55, top: '60%', left: '10%', delay: 5, duration: 28 },
  ];

  return (
    <>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-10 pointer-events-none"
          style={{
            width: shape.size,
            height: shape.size,
            background: i % 2 === 0 
              ? 'linear-gradient(135deg, #43a047, #1b5e20)' 
              : 'linear-gradient(135deg, #10b981, #059669)',
            top: shape.top,
            bottom: shape.bottom,
            left: shape.left,
            right: shape.right,
          }}
          animate={{
            translateX: [0, 30, -20, 0],
            translateY: [0, -20, 30, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  );
}

function CTAParticleField() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 10,
    duration: Math.random() * 15 + 15,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.id % 2 === 0 ? '#43a047' : '#fbbf24',
            opacity: 0.4,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [-50, 0],
            x: [0, (Math.random() - 0.5) * 100],
            opacity: [0, 0.4, 0.8, 0.4, 0],
            scale: [0.5, 1, 1.2, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function CTAMouseParallax() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) / 40);
      y.set((e.clientY - centerY) / 40);
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="absolute inset-0 pointer-events-none"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-amber-500/5" />
    </motion.div>
  );
}

const values = [
  {
    icon: '🤝',
    title: 'Fair Trade',
    desc: 'Farmers set their prices. Buyers pay fair rates. No hidden fees, no exploitation.',
  },
  {
    icon: '🌱',
    title: 'Sustainability',
    desc: 'Promoting organic farming, reducing food miles, and minimizing waste at every step.',
  },
  {
    icon: '🔬',
    title: 'Innovation',
    desc: 'AI-powered quality grading, predictive pricing, and smart logistics optimization.',
  },
  {
    icon: '👥',
    title: 'Community First',
    desc: 'Every decision prioritizes farmer welfare and consumer health over short-term profits.',
  },
];

function HeroGradientOrbs() {
  const blobs = [
    { 
      size: 500, 
      top: '-150px', 
      left: '-150px',
      colors: ['#43a047', '#1b5e20', '#10b981', '#059669'],
      delay: 0,
    },
    { 
      size: 450, 
      bottom: '-120px', 
      right: '-120px',
      colors: ['#10b981', '#059669', '#43a047', '#1b5e20'],
      delay: 3,
    },
    { 
      size: 350, 
      top: '40%', 
      left: '50%',
      transform: 'translate(-50%, -50%)',
      colors: ['#fbbf24', '#f59e0b', '#43a047', '#10b981'],
      delay: 6,
    },
    { 
      size: 400, 
      top: '10%', 
      right: '5%',
      colors: ['#1b5e20', '#43a047', '#10b981', '#059669'],
      delay: 9,
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl opacity-15"
          style={{
            width: blob.size,
            height: blob.size,
            background: `linear-gradient(135deg, ${blob.colors[0]}, ${blob.colors[1]}, ${blob.colors[2]}, ${blob.colors[3]})`,
            backgroundSize: '400% 400%',
            top: blob.top,
            bottom: blob.bottom,
            left: blob.left,
            right: blob.right,
            transform: blob.transform,
          }}
          animate={{
            borderRadius: [
              '60% 40% 30% 70% / 60% 30% 70% 40%',
              '40% 60% 70% 30% / 40% 70% 30% 60%',
              '50% 50% 50% 50% / 50% 50% 50% 50%',
              '60% 40% 30% 70% / 60% 30% 70% 40%',
            ],
            scale: [1, 1.15, 1],
            rotate: [0, 5, -5, 0],
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 20 + i * 3,
            delay: blob.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function HeroGeometricMorph() {
  const shapes = [
    { 
      size: 180, 
      top: '8%', 
      left: '3%', 
      delay: 0, 
      duration: 18,
      type: 'polygon',
      sides: 6,
    },
    { 
      size: 140, 
      top: '15%', 
      right: '5%', 
      delay: 2, 
      duration: 22,
      type: 'polygon',
      sides: 5,
    },
    { 
      size: 200, 
      bottom: '10%', 
      left: '2%', 
      delay: 4, 
      duration: 16,
      type: 'polygon',
      sides: 8,
    },
    { 
      size: 120, 
      top: '35%', 
      right: '10%', 
      delay: 1, 
      duration: 25,
      type: 'polygon',
      sides: 7,
    },
    { 
      size: 160, 
      bottom: '20%', 
      right: '3%', 
      delay: 3, 
      duration: 20,
      type: 'polygon',
      sides: 4,
    },
    { 
      size: 150, 
      top: '55%', 
      left: '6%', 
      delay: 5, 
      duration: 24,
      type: 'polygon',
      sides: 6,
    },
    { 
      size: 100, 
      top: '60%', 
      right: '15%', 
      delay: 2.5, 
      duration: 28,
      type: 'polygon',
      sides: 3,
    },
    { 
      size: 130, 
      bottom: '30%', 
      left: '15%', 
      delay: 4.5, 
      duration: 19,
      type: 'polygon',
      sides: 5,
    },
  ];

  const getClipPath = (sides, progress) => {
    const angle = (2 * Math.PI) / sides;
    const radius = 50;
    const centerX = 50;
    const centerY = 50;
    const variance = 15 * Math.sin(progress * Math.PI * 2);
    const currentRadius = radius + variance;
    
    return `polygon(${Array.from({ length: sides }, (_, i) => {
      const a = angle * i - Math.PI / 2 + progress * 0.1;
      const r = currentRadius + Math.sin(progress * Math.PI * 4 + i) * 8;
      return `${centerX + r * Math.cos(a)}% ${centerY + r * Math.sin(a)}%`;
    }).join(', ')})`;
  };

  return (
    <>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            width: shape.size,
            height: shape.size,
            background: `linear-gradient(${135 + i * 30}deg, 
              ${i % 3 === 0 ? '#43a047' : i % 3 === 1 ? '#10b981' : '#fbbf24'}, 
              ${i % 3 === 0 ? '#1b5e20' : i % 3 === 1 ? '#059669' : '#f59e0b'})`,
            opacity: 0.12,
            top: shape.top,
            bottom: shape.bottom,
            left: shape.left,
            right: shape.right,
            clipPath: getClipPath(shape.sides, 0),
          }}
          animate={{
            clipPath: [
              getClipPath(shape.sides, 0),
              getClipPath(shape.sides, 0.5),
              getClipPath(shape.sides, 1),
            ],
            rotate: [0, 360],
            scale: [1, 1.2, 0.8, 1],
            translateX: [0, 20, -15, 0],
            translateY: [0, -15, 20, 0],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  );
}

function HeroFlowingLines() {
  const lines = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    top: `${5 + i * 7.5}%`,
    delay: i * 0.5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
      {lines.map((line) => (
        <motion.div
          key={line.id}
          className="absolute left-0 right-0 h-px"
          style={{
            top: line.top,
            background: 'linear-gradient(90deg, transparent, #43a047, #10b981, #fbbf24, transparent)',
            backgroundSize: '200% 100%',
          }}
          animate={{
            backgroundPositionX: ['-100%', '200%'],
            scaleX: [0.3, 1, 0.3],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 8,
            delay: line.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function HeroParticleField() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    delay: Math.random() * 12,
    duration: Math.random() * 18 + 12,
    color: Math.random() > 0.5 ? '#43a047' : Math.random() > 0.5 ? '#10b981' : '#fbbf24',
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: 0.6,
            left: `${p.x}%`,
            top: `${p.y}%`,
            filter: 'blur(1px)',
          }}
          animate={{
            y: [-80, 0],
            x: [0, (Math.random() - 0.5) * 150],
            opacity: [0, 0.6, 1, 0.6, 0],
            scale: [0.3, 1, 1.5, 1, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function HeroMouseParallax() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) / 30);
      y.set((e.clientY - centerY) / 30);
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="absolute inset-0 pointer-events-none"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-amber-500/10" />
    </motion.div>
  );
}

export default function About() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main className="min-h-screen">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-earth-50 via-white to-primary-50 overflow-hidden"
        >
          <div className="absolute inset-0">
            <HeroGradientOrbs />
            <HeroGeometricMorph />
            <HeroFlowingLines />
            <HeroParticleField />
            <HeroMouseParallax />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 mx-auto max-w-5xl px-6 text-center"
          >
            <motion.span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-primary-700 text-sm font-semibold border border-primary-200 shadow-lg">
              <span className="relative flex h-2 w-2">
                <motion.span className="absolute inset-0 rounded-full bg-primary-400 animate-pulse" />
                <span className="relative rounded-full bg-primary-400 h-2 w-2" />
              </span>
              Our Story
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-900 leading-tight"
            >
              Building a Fairer{' '}
              <span className="gradient-text">Food System</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-text-600 leading-relaxed"
            >
              AgriLink AI was born from a simple belief: farmers deserve fair prices for their hard work, 
              and consumers deserve fresh, chemical-free food at honest prices. We're using technology to make that happen.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link to="/marketplace" className="btn-primary group shadow-xl shadow-primary-500/30">
                Explore Produce
                <motion.svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></motion.svg>
              </Link>
              <Link to="/contact" className="btn-secondary bg-white/80 backdrop-blur-sm text-text-900 hover:bg-white border-border-200 shadow-lg">
                Contact Us
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
          >
            <motion.svg className="h-6 w-6 text-text-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </motion.svg>
          </motion.div>
        </motion.section>

        {/* Mission Section */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <motion.span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold border border-primary-200">Our Mission</motion.span>
              <motion.h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
                Direct from Farm, Fair for All
              </motion.h2>
              <motion.p className="mt-4 text-lg text-text-600 leading-relaxed">
                We're eliminating the 5-7 middlemen that typically stand between a farmer and your plate. 
                Our platform connects you directly with verified farmers, ensuring they earn more while you pay less.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-8 md:grid-cols-4"
            >
              {values.map((value, index) => (
                <motion.article
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8 }}
                  className="card group p-6 text-center"
                >
                  <motion.div
                    className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-3xl group-hover:scale-110 transition-transform"
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    {value.icon}
                  </motion.div>
                  <h3 className="font-display text-xl font-bold text-text-900">{value.title}</h3>
                  <p className="mt-2 text-text-600">{value.desc}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 bg-background-100">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <motion.span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold border border-primary-200">Founders</motion.span>
              <motion.h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
                The Founding Team
              </motion.h2>
              <motion.p className="mt-4 text-lg text-text-600">
                Four equal co-founders united by a mission to build a fairer food system
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
            >
              {team.map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8 }}
                  className="card group"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mx-auto w-10 h-10 flex items-center justify-center rounded-full bg-white text-primary-600 hover:bg-primary-50 transition-colors"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 24 22.222 24h.003z"/></svg>
                      </a>
                    </div>
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-display text-lg font-bold text-text-900">{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-primary-600">{member.role}</p>
                    <p className="mt-3 text-sm text-text-600 leading-relaxed">{member.bio}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-emerald-900" />
            <CTAGradientOrbs />
            <CTAFloatingShapes />
            <CTAParticleField />
            <CTAMouseParallax />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 mx-auto max-w-3xl px-6 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-semibold border border-white/20 backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <motion.span className="absolute inset-0 rounded-full bg-primary-300 animate-pulse" />
                <span className="relative rounded-full bg-primary-300 h-2 w-2" />
              </span>
              Join the Movement
            </motion.div>

<motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 max-w-3xl mx-auto px-6 py-16 rounded-3xl bg-black/60 backdrop-blur-xl border border-white/20 shadow-2xl shadow-black/50"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
              >
                Join Us in Revolutionizing Agriculture
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mt-6 text-lg md:text-xl text-white/95 leading-relaxed"
              >
                Whether you're a farmer looking for fair prices, a buyer seeking quality produce, 
                or a logistics partner wanting efficient routes — there's a place for you here.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-10 flex flex-wrap items-center justify-center gap-4"
              >
                <Link to="/signup" className="group btn-primary bg-white text-primary-900 hover:bg-primary-50 shadow-xl shadow-white/20 text-lg px-8 py-4">
                  Get Started
                  <motion.svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></motion.svg>
                </Link>
                <Link to="/contact" className="btn-secondary bg-white/90 border-white/50 text-primary-900 hover:bg-white hover:text-primary-900 text-lg px-8 py-4 font-semibold">
                  Contact Us
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm"
              >
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-primary-600">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <span className="font-medium">No hidden fees</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-primary-600">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <span className="font-medium">Direct farmer connection</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-primary-600">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14" /></svg>
                  </div>
                  <span className="font-medium">Transparent pricing</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

      </main>
    </>
  );
}