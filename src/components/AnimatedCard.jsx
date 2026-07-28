import { motion } from 'framer-motion'

const AnimatedCard = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -6, scale: 1.01, rotateX: 2, rotateY: -2 }}
    className={`rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_0_80px_rgba(56,189,248,0.08)] backdrop-blur-xl ${className}`}
  >
    {children}
  </motion.div>
)

export default AnimatedCard
