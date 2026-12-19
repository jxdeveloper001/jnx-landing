import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE } from '../lib/motion';

const PRODUCTS = [
  {
    name: 'Jexave',
    type: 'Expense Tracker',
    url: 'https://jexave.vercel.app/',
    text: 'Track every taka — income, expenses, wallets, budgets and savings goals, built for Bangladesh with bKash, Nagad and Rocket.',
  },
  {
    name: 'TechNova',
    type: 'Smartphone Store',
    url: 'https://monic-beta.vercel.app/',
    text: 'Better tech, brighter tomorrow — browse phones by budget, compare devices and find your next smartphone.',
  },
  {
    name: 'Lifey Fashion',
    type: 'Fashion Store',
    url: 'https://lifey-fashion.vercel.app/',
    text: 'A fashion shopping experience designed and built by JNX.',
  },
];

export default function Products() {
  return (
    <section id="products" aria-labelledby="products-heading" className="container-x py-16 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7950B5]">JNX Products</p>
        <h2 id="products-heading" className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Products built by JNX
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mute sm:text-base">
          Live websites and apps from the JNX team — explore Jexave, TechNova and Lifey Fashion.
        </p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p, i) => (
          <motion.a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: i * 0.09, ease: EASE }}
            className="group rounded-3xl bg-gradient-to-b from-[#EEEAF7] to-[#E4DFF1] p-6 shadow-card transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7950B5]"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#35145B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7950B5]" />
              {p.type}
            </span>
            <h3 className="mt-4 flex items-center gap-1.5 text-xl font-bold text-ink">
              {p.name}
              <ArrowUpRight size={18} className="text-[#7950B5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">{p.text}</p>
            <span className="mt-4 block text-xs font-semibold text-[#7950B5]">{p.url.replace('https://', '').replace(/\/$/, '')}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
