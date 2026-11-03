import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

const floatingItems = [
  { id: 1, emoji: '🌾', delay: 0, depth: -100, size: 80, startX: -300, startY: -200 },
  { id: 2, emoji: '🍅', delay: 0.5, depth: -50, size: 60, startX: 300, startY: -150 },
  { id: 3, emoji: '🧅', delay: 1, depth: -150, size: 50, startX: -200, startY: 200 },
  { id: 4, emoji: '🌽', delay: 1.5, depth: -80, size: 70, startX: 250, startY: 250 },
  { id: 5, emoji: '🥔', delay: 2, depth: -120, size: 55, startX: -350, startY: 100 },
  { id: 6, emoji: '🍞', delay: 2.5, depth: -30, size: 45, startX: 350, startY: -50 },
  { id: 7, emoji: '🥕', delay: 3, depth: -200, size: 65, startX: 150, startY: -250 },
  { id: 8, emoji: '🌰', delay: 3.5, depth: -60, size: 40, startX: -100, startY: -300 },
];

const stats = [
  { value: '2,500+', label: 'Partner Farmers', icon: '👨‍🌾' },
  { value: '50K+', label: 'Happy Customers', icon: '😊' },
  { value: '120+', label: 'Products Available', icon: '📦' },
  { value: '98%', label: 'Satisfaction Rate', icon: '⭐' },
];

export default function Hero3D() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      if (containerRef.current) {
        containerRef.current.style.transform = `translateZ(0) translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-earth-900" ref={containerRef}>
      {/* 3D Background Canvas */}
      <div 
        className="absolute inset-0"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px',
        }}
      >
        {/* Far Background Layer */}
        <motion.div
          className="absolute inset-0"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translateZ(-500px) scale(1.5)`,
          }}
          animate={{
            rotateY: [0, 2, 0],
            rotateX: [0, 1, 0],
          }}
          transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, #1a3a2e 0%, #0d1f16 50%, #051008 100%)',
              transform: 'translateZ(0)',
            }}
          />
          {/* Floating particles */}
          <motion.div
            className="absolute inset-0"
            style={{ pointerEvents: 'none' }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-primary-400/20"
                style={{
                  width: Math.random() * 4 + 1,
                  height: Math.random() * 4 + 1,
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                  transform: `translateZ(${Math.random() * 200}px)`,
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Mid Ground - Floating 3D Elements */}
        {floatingItems.map((item) => (
          <Floating3DItem
            key={item.id}
            item={item}
            mousePosition={mousePosition}
            scrollY={scrollY}
          />
        ))}

        {/* Ground Layer */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1/3"
          style={{
            transform: 'translateZ(-100px)',
            background: 'linear-gradient(to top, #0d1f16, transparent)',
          }}
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
        />

        {/* Foreground Light Rays */}
        <motion.div
          className="absolute inset-0"
          style={{
            transform: 'translateZ(100px)',
            pointerEvents: 'none',
          }}
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(180deg, transparent 40%, rgba(34, 197, 94, 0.05) 100%)',
          }} />
        </motion.div>
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-earth-900/90 via-earth-900/60 to-earth-900/95" />

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 md:mt-20 inline-flex items-center gap-3 rounded-full bg-primary-500/15 px-6 py-3 text-sm font-semibold text-primary-300 border border-primary-500/30 backdrop-blur-sm"
        >
          <motion.div
            className="relative flex h-2.5 w-2.5"
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <motion.div className="absolute inset-0 rounded-full bg-primary-400" animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }} transition={{ duration: 2, repeat: Infinity }} />
            <div className="relative rounded-full bg-primary-400 h-2.5 w-2.5" />
          </motion.div>
          <span className="tracking-wide">AgriLink AI • 3D Farm-to-Table Experience</span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: -15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.3, type: 'spring', stiffness: 100, damping: 15 }}
          className="mt-8 text-center"
        >
          <motion.h1
            className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold leading-[1.05] tracking-tight text-white"
            style={{
              textShadow: '0 0 60px rgba(34, 197, 94, 0.4), 0 30px 60px rgba(0, 0, 0, 0.4)',
            }}
          >
            <span className="block">Fresh Harvest,</span>
            <span className="block gradient-text" style={{ fontSize: '1.1em' }}>Delivered Direct</span>
            <span className="block text-2xl md:text-3xl lg:text-4xl font-medium text-primary-300/80 mt-2" style={{ fontWeight: 400 }}>
              in Stunning 3D
            </span>
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-earth-200/80 leading-relaxed px-4"
        >
          Experience agriculture like never before. Immerse yourself in a 3D journey from farm to table — 
          where AI meets agriculture, and every crop tells a story in three dimensions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, type: 'spring', stiffness: 100, damping: 15 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/marketplace" className="btn-primary group relative overflow-hidden" style={{ padding: '18px 40px', fontSize: '1.1rem' }}>
            <span className="relative z-10 flex items-center gap-3">
              Explore Marketplace
              <motion.svg
                className="h-6 w-6 transition-transform group-hover:translate-x-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-400 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
          </Link>
          <Link to="/how-it-works" className="btn-secondary group relative overflow-hidden" style={{ padding: '18px 40px', fontSize: '1.1rem' }}>
            <span className="relative z-10 flex items-center gap-3">
              How It Works
              <motion.svg
                className="h-6 w-6 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </motion.svg>
            </span>
          </Link>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-6 md:gap-10 px-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 + i * 0.1, type: 'spring', stiffness: 100, damping: 15 }}
              className="flex flex-col items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-4xl"
                whileHover={{ rotate: 12, scale: 1.1 }}
              >
                {stat.icon}
              </motion.div>
              <div className="text-center">
                <p className="font-display text-2xl md:text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="text-sm text-earth-300/70">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            className="flex flex-col items-center gap-3 text-earth-300/60"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xs uppercase tracking-widest font-medium">Scroll to Explore</span>
            <motion.svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </motion.svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Floating3DItem({ item, mousePosition, scrollY }) {
  const [position, setPosition] = useState({ x: item.startX, y: item.startY });

  useEffect(() => {
    let frame;
    const animate = () => {
      const time = Date.now() * 0.001;
      const floatX = Math.sin(time * 0.5 + item.delay) * 80;
      const floatY = Math.cos(time * 0.3 + item.delay) * 60;
      const parallaxX = mousePosition.x * (100 + Math.abs(item.depth) * 0.5);
      const parallaxY = mousePosition.y * (100 + Math.abs(item.depth) * 0.5);
      const scrollOffset = scrollY * (0.1 + Math.abs(item.depth) * 0.002);

      setPosition({
        x: item.startX + floatX + parallaxX,
        y: item.startY + floatY + parallaxY + scrollOffset,
      });
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, [mousePosition, scrollY]);

  const scale = 1 + Math.abs(item.depth) / 500;
  const opacity = 0.6 + Math.abs(item.depth) / 1000;
  const blur = Math.max(0, (Math.abs(item.depth) - 50) / 50);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, ${item.depth}px) scale(${scale})`,
        filter: `blur(${blur}px)`,
        opacity: Math.min(opacity, 1),
        zIndex: 10 + Math.floor(Math.abs(item.depth) / 50),
        transition: 'transform 0.1s linear',
      }}
      animate={{}}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: item.size,
          height: item.size,
          fontSize: item.size * 0.7,
          textShadow: '0 10px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(34, 197, 94, 0.3)',
          filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4))',
        }}
      >
        {item.emoji}
      </div>
    </motion.div>
  );
}