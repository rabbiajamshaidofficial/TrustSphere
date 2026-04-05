import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValue, animate, useInView } from 'framer-motion';
import { 
  Globe, MoveRight, ChevronDown, 
  Users, TrendingUp, Shield, Eye,
  HeartHandshake, Search, ClipboardCheck, FileBarChart,
  Target, Users as UsersIcon, Award, ShieldCheck
} from 'lucide-react';
import { useBeneficiaries } from '../context/BeneficiaryContext';

// Improved Helper component with Scroll-Triggered Animation
const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const numericValue = parseFloat(value.replace(/,/g, ''));
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (numericValue % 1 !== 0) {
      return latest.toFixed(1) + suffix;
    }
    return Math.round(latest).toLocaleString() + suffix;
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, numericValue, { 
        duration: 2, 
        ease: "easeOut",
        delay: 0.2 
      });
      return controls.stop;
    }
  }, [isInView, numericValue, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const Landing = () => {
  const { darkMode } = useBeneficiaries();

  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const scrollToContent = (e) => {
    e.preventDefault();
    const element = document.getElementById('impact-stats');
    if (!element) return;

    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - 100;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1100;

    let startTime = null;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const run = startPosition + distance * ease;

      window.scrollTo(0, run);
      if (progress < 1) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
  };

  const revealVariants = {
    hidden: { y: 80, opacity: 0, filter: "blur(10px)" },
    visible: { 
      y: 0, 
      opacity: 1, 
      filter: "blur(0px)",
      transition: { duration: 1.1, ease: [0.215, 0.61, 0.355, 1] } 
    }
  };

  const statVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.8, ease: "backOut" } }
  };

  return (
    <div className="relative w-full bg-[#f8fafc] dark:bg-slate-950 overflow-hidden transition-colors duration-300">
      
      {/* Cinematic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div style={{ y: yParallax }} className="absolute top-[-15%] left-[-15%] w-[55vw] h-[55vw] bg-blue-500/15 blur-[140px] rounded-full" />
        <motion.div style={{ y: yParallax }} className="absolute bottom-[-20%] right-[-12%] w-[48vw] h-[48vw] bg-emerald-500/15 blur-[140px] rounded-full" />
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-20 px-6 z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center"
        >
          <motion.div variants={revealVariants} className="inline-flex items-center gap-2.5 rounded-2xl border border-blue-100 dark:border-blue-800 bg-white/70 dark:bg-slate-900/70 px-5 py-2 mb-10 backdrop-blur-lg shadow-sm">
            <Globe size={16} className="text-blue-600" />
            <span className="text-xs font-semibold tracking-[2px] text-blue-700 dark:text-blue-400 uppercase">Global Transparency Initiative</span>
          </motion.div>

          <motion.h1 variants={revealVariants} className="text-[clamp(2.75rem,8vw,5rem)] font-black text-slate-950 dark:text-white tracking-tighter leading-[1.02] mb-8">
            Empowering Humanity.<br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500 bg-clip-text text-transparent">With Absolute Trust.</span>
          </motion.h1>

          <motion.p variants={revealVariants} className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-14 font-light">
            Bridging radical generosity and profound need through transparent, 
            end-to-end contribution tracking and verifiable accountability.
          </motion.p>

          <motion.div variants={revealVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/impact"
              className="group relative px-10 py-4 bg-slate-950 hover:bg-black text-white font-semibold rounded-2xl shadow-2xl shadow-slate-900/30 flex items-center gap-3 text-base transition-all active:scale-[0.985]"
            >
              <span className="relative z-10">View Our Impact</span>
              <MoveRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            <button 
              onClick={scrollToContent}
              className="group px-10 py-4 text-slate-700 dark:text-slate-300 font-semibold rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-white/70 dark:hover:bg-slate-800 flex items-center gap-3 transition-all active:scale-[0.985] backdrop-blur-sm"
            >
              Discover How It Works
              <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* IMPACT STATS SECTION */}
      <section id="impact-stats" className="py-24 px-6 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4"
            >
              Real Impact, Real Time
            </motion.h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Every donation is tracked from donor to beneficiary with full transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "12.4", suffix: "M", label: "USD Delivered", icon: TrendingUp },
              { number: "48291", suffix: "", label: "Verified Beneficiaries", icon: Users },
              { number: "100", suffix: "%", label: "Funds Tracked", icon: Shield },
              { number: "3872", suffix: "", label: "Public Reports", icon: Eye },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={statVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-3xl p-10 text-center shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="mx-auto w-16 h-16 flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="text-5xl font-black tracking-tighter text-slate-900 dark:text-white mb-2">
                  <Counter value={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white">How TrustSphere Works</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">From donation to impact — every step is visible and verifiable.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {[
              { title: "Donate", icon: HeartHandshake, desc: "Choose a project or let us allocate optimally. All donations are recorded on a transparent ledger." },
              { title: "Track", icon: Search, desc: "Watch your contribution move in real-time through our public dashboard." },
              { title: "Verify", icon: ClipboardCheck, desc: "Field partners upload proof of delivery — photos, receipts, and beneficiary confirmations." },
              { title: "Impact Report", icon: FileBarChart, desc: "Receive personalized, verifiable impact reports with blockchain-backed receipts." },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 relative group hover:border-blue-200 transition-colors"
              >
                <div className="mb-6">
                  <div className="w-14 h-14 flex items-center justify-center bg-blue-50 dark:bg-blue-900/30 rounded-2xl text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <item.icon size={28} />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE PROJECTS */}
      <section className="py-24 px-6 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Live Projects Making a Difference</h2>
              <p className="text-slate-600 dark:text-slate-400 mt-3">See where your support is creating change right now.</p>
            </div>
            <Link to="/projects" className="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              View All Projects <MoveRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Clean Water for 240 Families", location: "Pakistan", progress: "78%", raised: "$12,450", color: "from-blue-100 to-emerald-100" },
              { title: "Emergency Medical Supplies", location: "Sudan", progress: "45%", raised: "$8,200", color: "from-rose-100 to-orange-100" },
              { title: "Solar Power for Rural Schools", location: "Kenya", progress: "92%", raised: "$15,100", color: "from-amber-100 to-yellow-100" }
            ].map((project, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-700 group hover:shadow-2xl transition-all">
                <div className={`h-56 bg-gradient-to-br ${project.color} relative`}>
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Live
                  </div>
                </div>
                <div className="p-8">
                  <div className="font-semibold mb-2 text-slate-900 dark:text-white">{project.title} • {project.location}</div>
                  <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-4">{project.progress} Funded • {project.raised} raised</div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-6">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-emerald-500" style={{ width: project.progress }} />
                  </div>
                  <button className="w-full py-3.5 text-sm font-semibold border border-slate-200 dark:border-slate-700 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-900 dark:text-white">
                    Contribute Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-900/30 px-4 py-1.5 mb-6">
                <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-semibold text-blue-700 dark:text-blue-400 tracking-widest">OUR MISSION</span>
              </div>
              
              <h2 className="text-5xl font-bold tracking-tighter text-slate-900 dark:text-white leading-[1.05] mb-8">
                Trust is the foundation.<br />
                Transparency is our promise.
              </h2>

              <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  TrustSphere was born from a simple belief: every act of generosity deserves complete visibility. 
                  In a world where trust in charitable giving has eroded, we are rebuilding it through radical transparency.
                </p>
                <p>
                  We don't just collect donations — we create an unbreakable chain of accountability from the moment 
                  you give until the impact reaches those who need it most.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-8">
                {[
                  { number: "100%", label: "Funds Delivered" },
                  { number: "48k+", label: "Lives Touched" },
                  { number: "92%", label: "Donor Retention" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="text-4xl font-black text-blue-600 dark:text-blue-400">{item.number}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              {[
                {
                  icon: ShieldCheck,
                  title: "Unbreakable Accountability",
                  desc: "Every transaction is recorded on a public ledger with verifiable proof at every step."
                },
                {
                  icon: UsersIcon,
                  title: "Community Driven",
                  desc: "We work directly with local field partners who understand the real needs on the ground."
                },
                {
                  icon: Award,
                  title: "Verified Impact",
                  desc: "Independent audits and beneficiary feedback ensure your donation creates real change."
                }
              ].map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-6 bg-white dark:bg-slate-800 p-8 rounded-3xl group shadow-sm"
                >
                  <div className="w-12 h-12 flex-shrink-0 bg-blue-50 dark:bg-slate-700 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <value.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-2 text-slate-900 dark:text-white">{value.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{value.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION - UPDATED WITH CONSISTENT BACKGROUND */}
      <section className="py-24 px-6 bg-white dark:bg-slate-900 relative">
        {/* Subtle Decorative Glow to match the theme */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/5 dark:bg-blue-500/10 blur-[100px] rounded-full" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-8 text-slate-950 dark:text-white">
              Ready to Give with <br />
              <span className="text-blue-600">Absolute Confidence?</span>
            </h2>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join a global community of donors who demand transparency and receive 
              verifiable impact for every contribution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link 
                to="/dashboard" 
                className="w-full sm:w-auto px-12 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Start Donating Today
              </Link>
              <Link 
                to="/signup" 
                className="w-full sm:w-auto px-12 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Create Free Account
              </Link>
            </div>
            
            <div className="mt-12 flex flex-col items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500">
                    ID
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                  +2k
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-500">
                No hidden fees • 100% transparency guaranteed
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;