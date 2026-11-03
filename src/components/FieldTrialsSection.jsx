import { motion } from 'framer-motion';

const countries = [
  { country: 'USA', crops: 'Wheat, Cotton', emoji: '🇺🇸', color: 'from-blue-500 to-blue-700' },
  { country: 'Ireland', crops: 'Wheat, Ryegrass', emoji: '🇮🇪', color: 'from-green-500 to-emerald-700' },
  { country: 'UK', crops: 'Wheat', emoji: '🇬🇧', color: 'from-red-500 to-red-700' },
  { country: 'Bolivia', crops: 'Wheat, Sunflower, Sorghum', emoji: '🇧🇴', color: 'from-amber-500 to-orange-600' },
  { country: 'South Africa', crops: 'Corn, Soybeans', emoji: '🇿🇦', color: 'from-orange-500 to-amber-600' },
  { country: 'Serbia', crops: 'Tomatoes', emoji: '🇷🇸', color: 'from-red-500 to-red-700' },
  { country: 'Spain', crops: 'Barley', emoji: '🇪🇸', color: 'from-amber-500 to-yellow-600' },
  { country: 'Vietnam', crops: 'Rice', emoji: '🇻🇳', color: 'from-red-500 to-red-700' },
  { country: 'Israel', crops: 'Microalgae', emoji: '🇮🇱', color: 'from-blue-500 to-blue-700' },
  { country: 'Uzbekistan', crops: 'Cotton', emoji: '🇺🇿', color: 'from-sky-500 to-blue-600' },
];

export default function FieldTrialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Field Trials in Progress</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-text-900 md:text-5xl">
            Field-Tested & Farmer-Approved
          </h2>
          <p className="mt-4 text-lg text-text-600">
            Our technology is in the field today, across multiple continents. The goal — a single fertilizer platform farmers can trust, anywhere in the world.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            <motion.div
              className="aspect-square relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="text-6xl mb-2">🌍</div>
                  <div className="font-display text-xl font-bold text-text-900">4</div>
                  <div className="text-sm text-text-500">continents tested</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="aspect-square relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="text-6xl mb-2">🚛</div>
                  <div className="font-display text-xl font-bold text-text-900">100x</div>
                  <div className="text-sm text-text-500">lower transport cost</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="aspect-square relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="text-6xl mb-2">🌍</div>
                  <div className="font-display text-xl font-bold text-text-900">½ ton</div>
                  <div className="text-sm text-text-500">CO₂e saved per acre</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="aspect-square relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-50 to-primary-50"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="text-6xl mb-2">🌿</div>
                  <div className="font-display text-xl font-bold text-text-900">99%</div>
                  <div className="text-sm text-text-500">uptake path</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Country Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl font-bold text-text-900 mb-8 text-center"
          >
            Currently Testing Across the Globe
          </motion.h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {countries.map((country, index) => (
              <motion.div
                key={country.country}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1 }}
                className="card group relative overflow-hidden"
                whileHover={{ y: -4 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${country.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{country.emoji}</span>
                    <h3 className="font-display text-lg font-bold text-text-900 group-hover:text-primary-600 transition-colors">
                      {country.country}
                    </h3>
                  </div>
                  <p className="text-sm text-text-600">{country.crops}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl font-bold text-text-900 mb-8 text-center"
          >
            Trial Timeline
          </motion.h3>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200" />
            <div className="relative space-y-8">
              {[
                { date: 'OCTOBER 2025', label: 'Next update — full-season biomass and ROI data' },
                { date: 'AUGUST 2026', label: 'Next update — full-season biomass and ROI data' },
              ].map((item, index) => (
                <motion.div
                  key={item.date}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`flex items-center gap-6 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <motion.div
                    className="relative w-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className={`text-right pr-6 ${index % 2 === 0 ? '' : 'text-left pl-6 pr-0'}`}>
                      <span className="font-display text-lg font-bold text-primary-600">{item.date}</span>
                      <p className="mt-1 text-text-600">{item.label}</p>
                    </div>
                  </motion.div>
                  <motion.div
                    className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary-500 text-white z-10"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
                  >
                    {index + 1}
                  </motion.div>
                  <div className="w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}