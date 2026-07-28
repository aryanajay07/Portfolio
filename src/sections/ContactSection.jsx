import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'

const ContactSection = () => {
  const formRef = useRef(null)
  const [loading, setLoading] = useState(false)

  const sendEmail = (event) => {
    event.preventDefault()
    setLoading(true)

    emailjs
      .sendForm('service_id', 'template_id', formRef.current, 'public_key')
      .then(() => {
        toast.success('Message sent successfully!')
        formRef.current.reset()
      })
      .catch(() => {
        toast.error('Unable to send the message. Please email me directly.')
      })
      .finally(() => setLoading(false))
  }

  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Contact" title="Let’s build something ambitious together" description="I’m available for collaboration, internships, and opportunities that value thoughtful engineering." />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <AnimatedCard>
            <div className="space-y-6">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
                <div className="flex items-center gap-3 text-cyan-300"><Mail size={18} /> <span>Email</span></div>
                <p className="mt-3 text-slate-300">ajay@example.com</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
                <div className="flex items-center gap-3 text-cyan-300"><MapPin size={18} /> <span>Location</span></div>
                <p className="mt-3 text-slate-300">Pokhara, Nepal</p>
              </div>
            </div>
          </AnimatedCard>
          <AnimatedCard>
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0" name="from_name" placeholder="Your Name" required />
                <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0" name="reply_to" type="email" placeholder="Email Address" required />
              </div>
              <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0" name="subject" placeholder="Subject" required />
              <textarea className="min-h-[180px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0" name="message" placeholder="Message" required />
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950">
                {loading ? 'Sending...' : 'Send Message'} <Send size={16} />
              </motion.button>
            </form>
          </AnimatedCard>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </section>
  )
}

export default ContactSection
