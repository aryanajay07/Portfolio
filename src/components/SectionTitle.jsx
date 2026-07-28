import { motion } from 'framer-motion'

const SectionTitle = ({ eyebrow, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
    className="mb-10 max-w-2xl"
  >
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">{eyebrow}</p>
    <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
    <p className="mt-4 text-base leading-7 text-slate-400">{description}</p>
  </motion.div>
)

export default SectionTitle
