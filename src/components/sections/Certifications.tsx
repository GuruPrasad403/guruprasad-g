import { Award, Calendar, CheckCircle } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { useInView } from "react-intersection-observer";
import Reveal3D from "../ui/Reveal3D";
import SectionAccent from "../three/SectionAccent";
import { portfolioData } from "../../data/portfolioData";

export default function Certifications() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40, rotateX: -14, scale: 0.97, transformPerspective: 1100 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="certifications"
      ref={ref}
      className="relative py-24 px-6 bg-transparent border-t border-slate-200/10 dark:border-slate-800/20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <Reveal3D>
        <div className="mb-16 flex items-start justify-between gap-6">
          <div>
          <span className="text-xs font-bold font-mono tracking-widest text-violet-500 uppercase block mb-3">
            [ 06 / CERTIFICATIONS ]
          </span>
          <h2 className="text-[1.65rem] sm:text-6xl font-black tracking-tight uppercase text-slate-900 dark:text-white">
            Professional Accreditation
          </h2>
          </div>
          <SectionAccent variant={2} />
        </div>
        </Reveal3D>

        {/* Certifications list */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {portfolioData.certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              className="p-6 rounded-2xl bg-slate-100/40 dark:bg-slate-900/30 border border-slate-200/10 dark:border-slate-800/80 backdrop-blur-md relative group overflow-hidden hover:border-violet-500/20 dark:hover:border-violet-500/20 transition-all duration-300"
              whileHover={{ y: -3 }}
            >
              {cert.image && (
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mb-4 rounded-xl overflow-hidden border border-slate-200/20 dark:border-slate-800/80"
                  title="View certificate"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                </a>
              )}
              <div className="flex items-start gap-4">
                {/* Icon wrapper */}
                <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:bg-violet-500/20 transition-all duration-300">
                  <Award className="w-5 h-5 text-violet-400" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-violet-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono">
                    {cert.issuer}
                  </p>
                  
                  {/* Date badge */}
                  <div className="pt-2 flex items-center gap-1.5 text-[10px] font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-600" />
                    <span>Issued: {cert.date}</span>
                    <span className="text-slate-700">•</span>
                    <span className="text-emerald-500 flex items-center gap-0.5">
                      <CheckCircle className="w-3 h-3 text-emerald-500" /> Verifiable
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
