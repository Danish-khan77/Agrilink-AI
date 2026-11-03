import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function Counter({ value, suffix = '', delay = 0, duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * value));
        if (progress < 1) requestAnimationFrame(animate);
      };
      setTimeout(animate, delay * 1000);
    }
  }, [isInView, value, delay, duration]);

  return (
    <motion.span
      ref={ref}
      className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-900"
    >
      {count.toLocaleString()}{suffix}
    </motion.span>
  );
}

function StatCard({ 
  icon, 
  value, 
  suffix, 
  label, 
  bgColor, 
  iconBgColor,
  delay = 0,
  index,
  total
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  
  useEffect(() => {
    if (isInView) {
      x.set(0);
    } else {
      x.set(index < total / 2 ? -50 : 50);
    }
  }, [isInView, index, total, x]);

  return (
    <motion.div
      ref={containerRef}
      className="text-center group relative"
      style={{ x: springX }}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.3 + delay, duration: 0.6, type: 'spring', stiffness: 120, damping: 18 }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3 }
      }}
    >
      <div className="relative mb-6">
        <motion.div
          className="relative flex h-24 w-24 items-center justify-center rounded-2xl mx-auto shadow-xl"
          style={{ backgroundColor: iconBgColor }}
          whileHover={{
            scale: 1.1,
            rotate: [0, -3, 3, -3, 0],
            transition: { duration: 0.5 }
          }}
          animate={{
            boxShadow: [
              '0 10px 30px -10px rgba(0,0,0,0.1)',
              '0 20px 50px -10px rgba(0,0,0,0.15)',
              '0 10px 30px -10px rgba(0,0,0,0.1)'
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-5xl" style={{ filter: 'dropShadow(0 4px 8px rgba(0,0,0,0.15))' }}>{icon}</span>
          
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
            style={{ backgroundColor: bgColor }}
            transition={{ duration: 0.3 }}
          />
          
          <motion.div
            className="absolute -inset-2 rounded-2xl opacity-30"
            style={{ backgroundColor: bgColor, border: `2px solid ${bgColor}` }}
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
          />
        </motion.div>
      </div>

      <Counter value={value} suffix={suffix} delay={0.3 + delay} duration={1.8} />
      
      <motion.p
        className="mt-3 text-text-600 leading-relaxed max-w-xs mx-auto"
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8 + delay, duration: 0.5 }}
      >
        {label}
      </motion.p>
    </motion.div>
  );
}

function ConnectingLine({ delay, isVisible }) {
  return (
    <motion.div
      className="hidden lg:flex h-24 w-px flex-col items-center justify-center"
      initial={{ scaleY: 0, opacity: 0 }}
      animate={isVisible ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
      transition={{ delay: 0.6 + delay, duration: 0.8, type: 'spring', stiffness: 100, damping: 15 }}
      style={{ willChange: 'transform' }}
    >
      <div className="relative h-full w-full flex items-center justify-center">
        <div 
          className="absolute top-0 bottom-0 w-px"
          style={{ 
            background: 'linear-gradient(to bottom, transparent, #43a047, #fbbf24, #43a047, transparent)',
            backgroundSize: '100% 400%'
          }}
        />
        <motion.div
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: '#43a047', boxShadow: '0 0 8px 2px #43a047' }}
          animate={{ 
            y: ['-100%', '100%'],
            scale: [0.5, 1, 0.5],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            ease: 'easeInOut',
            delay: 0.5
          }}
        />
      </div>
    </motion.div>
  );
}

function FlowingParticles({ delay }) {
  const particles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    delay: delay + i * 0.3,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-2 h-2 rounded-full"
          style={{ 
            background: p.id % 2 === 0 ? '#43a047' : '#fbbf24',
            opacity: 0.6,
            filter: 'blur(1px)'
          }}
          initial={{ x: -100, y: 50, scale: 0, opacity: 0 }}
          animate={{ 
            x: [0, 120, 240, 360],
            y: [50, -20, 60, 10],
            scale: [0, 1, 1.5, 1, 0],
            opacity: [0, 0.6, 0.8, 0.4, 0]
          }}
          transition={{ 
            duration: 3, 
            delay: p.delay,
            repeat: Infinity, 
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  );
}

export default function ProblemSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setStatsVisible(true), 300);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const stats = [
    {
      icon: '📈',
      value: 4,
      suffix: 'x',
      label: 'price markup by middlemen',
      bgColor: '#43a047',
      iconBgColor: '#dcfce7',
      delay: 0,
    },
    {
      icon: '⏱️',
      value: 6,
      suffix: ' days',
      label: 'from harvest to your plate',
      bgColor: '#fbbf24',
      iconBgColor: '#fef3c7',
      delay: 0.15,
    },
    {
      icon: '💰',
      value: 60,
      suffix: '%',
      label: 'farmer\'s share lost to middlemen',
      bgColor: '#ef4444',
      iconBgColor: '#fef2f2',
      delay: 0.3,
    },
  ];

  return (
    <section className="py-24 bg-background-100 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2, delay: 1 }}
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%2343a047\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: '120px 120px',
        }}
      />
      
      <div className="mx-auto max-w-7xl px-6 md:px-10 relative z-10">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.span
            className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-700 border border-primary-200"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <span className="relative flex h-2 w-2">
              <motion.span 
                className="absolute inset-0 rounded-full bg-primary-400" 
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} 
                transition={{ duration: 1.5, repeat: Infinity }} 
              />
              <span className="relative rounded-full bg-primary-400 h-2 w-2" />
            </span>
            The Problem
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl lg:text-6xl"
          >
            Too many middlemen{' '}
            <span className="gradient-text">inflate prices</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 max-w-2xl mx-auto text-lg text-text-600 leading-relaxed md:text-xl"
          >
            Your food passes through 5-7 middlemen before reaching you. Each adds cost, time, and distance — farmers earn less, you pay more, and produce loses freshness.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={statsVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-16 relative"
        >
          <FlowingParticles delay={0.5} />
          
          <div className="relative max-w-5xl mx-auto">
            <div className="relative lg:flex items-center justify-center gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.icon}
                  initial={{ opacity: 0 }}
                  animate={statsVisible ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.2 + index * 0.15 }}
                >
                  <StatCard 
                    {...stat} 
                    index={index} 
                    total={stats.length} 
                  />
                </motion.div>
              ))}
              
              {stats.slice(0, -1).map((_, index) => (
                <ConnectingLine 
                  key={`line-${index}`} 
                  delay={index * 0.15} 
                  isVisible={statsVisible}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}