import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Cpu, Globe, Mail, Mountain, Rocket, Shield, Users, Plane, Bot, Snowflake, Wrench, Megaphone } from 'lucide-react';
import { translations, SupportedLang } from './locales';

export default function App() {
  const [lang, setLang] = useState<SupportedLang>('ja');
  const t = translations[lang];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center origin-left scale-[0.7]">
            <div className="flex flex-col items-center justify-center">
              <div className="font-heading text-2xl leading-none tracking-tight font-black text-brand-accent">
                MachEdge
              </div>
              <div className="font-heading tracking-[0.25em] pl-[0.25em] text-[0.55rem] text-brand-accent mt-1 text-center">
                ENGINEERING
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <button onClick={() => scrollToSection('tech')} className="hover:text-brand-accent transition-colors">{t.nav.technology}</button>
            <button onClick={() => scrollToSection('story')} className="hover:text-brand-accent transition-colors">{t.nav.story}</button>
            <button onClick={() => scrollToSection('team')} className="hover:text-brand-accent transition-colors">{t.nav.team}</button>
            <button onClick={() => scrollToSection('contact')} className="px-5 py-2 bg-brand-accent text-brand-bg font-bold rounded-sm hover:bg-white transition-colors transform -skew-x-12">
              <span className="block transform skew-x-12">{t.nav.joinUs}</span>
            </button>
            <div className="flex items-center space-x-2 border border-white/20 rounded-full px-3 py-1">
              <button onClick={() => setLang('ja')} className={`text-xs ${lang === 'ja' ? 'text-brand-accent font-bold' : 'text-gray-400 hover:text-white'}`}>JP</button>
              <span className="text-gray-600 text-xs">/</span>
              <button onClick={() => setLang('en')} className={`text-xs ${lang === 'en' ? 'text-brand-accent font-bold' : 'text-gray-400 hover:text-white'}`}>EN</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=2070&auto=format&fit=crop" 
            alt="Alpine Snowboarding" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/50 via-brand-bg/80 to-brand-bg"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl">
            <motion.p variants={fadeUp} className="text-brand-accent font-bold tracking-widest mb-4 text-lg md:text-xl">
              {t.hero.subtitle}
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight tracking-tight">
              {t.hero.titleLine1}<br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">{t.hero.titleLine2}</span>
            </motion.h1>
            <motion.div variants={fadeUp} className="flex justify-center mb-10 w-full">
              <p className="text-[17px] md:text-lg text-gray-300 max-w-[500px] leading-loose text-left inline-block">
                {t.hero.description}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => scrollToSection('tech')} className="group w-full sm:w-auto px-8 py-4 bg-brand-accent text-brand-bg font-bold rounded-sm hover:bg-white transition-all flex items-center justify-center gap-2 transform -skew-x-12">
                <span className="block transform skew-x-12 flex items-center gap-2">
                  {t.hero.cta} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 animate-bounce cursor-pointer"
          onClick={() => scrollToSection('intro')}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Intro Section */}
      <section id="intro" className="py-24 bg-brand-bg relative">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">{t.intro.title}</h2>
            <div className="flex justify-center mb-16">
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose text-left inline-block">
                {t.intro.description1}
                <br className="hidden md:block" />
                {t.intro.description2}
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid md:grid-cols-3 gap-8 text-left">
            <motion.div variants={fadeUp} className="p-6 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors cursor-pointer" onClick={() => scrollToSection('tech')}>
              <Cpu className="w-14 h-14 text-brand-accent mb-4" />
              <h3 className="text-xl font-bold mb-3">{t.intro.techTitle}</h3>
              <p className="text-[15px] text-gray-400 leading-relaxed mb-4">{t.intro.techDesc}</p>
              <span className="text-brand-accent text-sm font-bold flex items-center gap-1">{t.intro.techLink} <ArrowRight className="w-4 h-4" /></span>
            </motion.div>
            <motion.div variants={fadeUp} className="p-6 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors cursor-pointer" onClick={() => scrollToSection('story')}>
              <Mountain className="w-14 h-14 text-brand-accent mb-4" />
              <h3 className="text-xl font-bold mb-3">{t.intro.storyTitle}</h3>
              <p className="text-[15px] text-gray-400 leading-relaxed mb-4">{t.intro.storyDesc}</p>
              <span className="text-brand-accent text-sm font-bold flex items-center gap-1">{t.intro.storyLink} <ArrowRight className="w-4 h-4" /></span>
            </motion.div>
            <motion.div variants={fadeUp} className="p-6 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors cursor-pointer" onClick={() => scrollToSection('contact')}>
              <Users className="w-14 h-14 text-brand-accent mb-4" />
              <h3 className="text-xl font-bold mb-3">{t.intro.joinTitle}</h3>
              <p className="text-[15px] text-gray-400 leading-relaxed mb-4">{t.intro.joinDesc}</p>
              <span className="text-brand-accent text-sm font-bold flex items-center gap-1">{t.intro.joinLink} <ArrowRight className="w-4 h-4" /></span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="tech" className="py-24 bg-[#0d1829] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16">
            <span className="text-brand-accent font-bold tracking-widest text-sm block mb-2">{t.technology.section}</span>
            <h2 className="text-3xl md:text-4xl font-bold">{t.technology.title}</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">{t.technology.problemTitle}</h3>
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose mb-6">
                {t.technology.problemDesc1}
              </p>
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose">
                {t.technology.problemDesc2}
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative">
              <div className="aspect-video rounded-lg overflow-hidden border border-white/10 relative">
                <img 
                  src="/cad-simulation.png.png" 
                  alt="CAE Simulation Analysis" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-bg/80 via-transparent to-transparent"></div>
              </div>
            </motion.div>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mb-24">
            <h3 className="text-3xl md:text-4xl font-bold mb-10 text-center">{t.technology.innovationTitle}</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div variants={fadeUp} className="bg-brand-bg p-8 rounded-lg border border-white/5">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <span className="text-brand-accent font-black text-3xl">01</span>
                </div>
                <h4 className="text-xl font-bold mb-4">{t.technology.feature1Title}</h4>
                <p className="text-[15px] text-gray-400 leading-relaxed">{t.technology.feature1Desc}</p>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-brand-bg p-8 rounded-lg border border-white/5">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <span className="text-brand-accent font-black text-3xl">02</span>
                </div>
                <h4 className="text-xl font-bold mb-4">{t.technology.feature2Title}</h4>
                <p className="text-[15px] text-gray-400 leading-relaxed">{t.technology.feature2Desc}</p>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-brand-bg p-8 rounded-lg border border-white/5">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <span className="text-brand-accent font-black text-3xl">03</span>
                </div>
                <h4 className="text-xl font-bold mb-4">{t.technology.feature3Title}</h4>
                <p className="text-[15px] text-gray-400 leading-relaxed">{t.technology.feature3Desc}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Vision / Future Tech */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="p-10 md:p-16">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">{t.technology.visionTitle}</h3>
              <div className="flex justify-center">
                <p className="text-gray-300 text-[17px] md:text-lg leading-loose text-left inline-block">
                  {t.technology.visionDesc}
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-left bg-brand-bg/50 p-6 rounded-lg border border-white/5">
                <Plane className="w-16 h-16 text-brand-accent mb-4" />
                <h4 className="text-xl font-bold mb-3">{t.technology.visionAirTitle}</h4>
                <p className="text-[15px] text-gray-400 leading-relaxed">{t.technology.visionAirDesc}</p>
              </div>
              <div className="text-left bg-brand-bg/50 p-6 rounded-lg border border-white/5">
                <Rocket className="w-16 h-16 text-brand-accent mb-4" />
                <h4 className="text-xl font-bold mb-3">{t.technology.visionSpaceTitle}</h4>
                <p className="text-[15px] text-gray-400 leading-relaxed">{t.technology.visionSpaceDesc}</p>
              </div>
              <div className="text-left bg-brand-bg/50 p-6 rounded-lg border border-white/5">
                <Bot className="w-16 h-16 text-brand-accent mb-4" />
                <h4 className="text-xl font-bold mb-3">{t.technology.visionRoboTitle}</h4>
                <p className="text-[15px] text-gray-400 leading-relaxed">{t.technology.visionRoboDesc}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24 bg-brand-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-accent to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16">
            <span className="text-brand-accent font-bold tracking-widest text-sm block mb-2">{t.story.section}</span>
            <h2 className="text-3xl md:text-4xl font-bold">{t.story.title}</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="order-2 lg:order-1">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">{t.story.historyTitle}</h3>
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose mb-6">
                {t.story.historyDesc1}
              </p>
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose">
                {t.story.historyDesc2}
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="order-1 lg:order-2">
              <div className="aspect-square md:aspect-video lg:aspect-square rounded-lg overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2070" 
                  alt="Welding safely with gloves" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="aspect-video rounded-lg overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&q=80&w=2070" 
                  alt="Stopped Clock" 
                  className="w-full h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">{t.story.futureTitle}</h3>
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose mb-6">
                {t.story.futureDesc1}
              </p>
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose">
                {t.story.futureDesc2}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team & Contact Section */}
      <section id="team" className="py-24 bg-[#0d1829] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.team.title}</h2>
            <p className="text-gray-300 text-[17px] md:text-lg leading-loose">{t.team.subtitle}</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-32">
            <motion.div variants={fadeUp} className="bg-white/5 p-8 rounded-lg border border-white/10">
              <h3 className="text-2xl font-bold mb-2">{t.team.member1Name}</h3>
              <p className="text-brand-accent text-sm font-bold mb-6">{t.team.member1Role}</p>
              <p className="text-gray-300 leading-relaxed">
                {t.team.member1Desc}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} className="bg-white/5 p-8 rounded-lg border border-white/10">
              <h3 className="text-2xl font-bold mb-2">{t.team.member2Name}</h3>
              <p className="text-brand-accent text-sm font-bold mb-6">{t.team.member2Role}</p>
              <p className="text-gray-300 leading-relaxed">
                {t.team.member2Desc}
              </p>
            </motion.div>
          </motion.div>

          {/* Contact / CTA */}
          <div id="contact" className="bg-gradient-to-b from-brand-accent/10 to-transparent border border-brand-accent/20 rounded-2xl p-8 md:p-16 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.contact.title}</h2>
              <p className="text-gray-300 text-[17px] md:text-lg leading-loose mb-12">
                {t.contact.description}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12 text-left">
                <div className="bg-brand-bg/50 p-6 rounded-lg border border-white/5">
                  <Snowflake className="w-10 h-10 text-brand-accent mb-4" />
                  <h4 className="font-bold mb-2">{t.contact.item1Title}</h4>
                  <p className="text-[15px] text-gray-400 leading-relaxed">{t.contact.item1Desc}</p>
                </div>
                <div className="bg-brand-bg/50 p-6 rounded-lg border border-white/5">
                  <Wrench className="w-10 h-10 text-brand-accent mb-4" />
                  <h4 className="font-bold mb-2">{t.contact.item2Title}</h4>
                  <p className="text-[15px] text-gray-400 leading-relaxed">{t.contact.item2Desc}</p>
                </div>
                <div className="bg-brand-bg/50 p-6 rounded-lg border border-white/5">
                  <Megaphone className="w-10 h-10 text-brand-accent mb-4" />
                  <h4 className="font-bold mb-2">{t.contact.item3Title}</h4>
                  <p className="text-[15px] text-gray-400 leading-relaxed">{t.contact.item3Desc}</p>
                </div>
                <div className="bg-brand-bg/50 p-6 rounded-lg border border-white/5">
                  <Users className="w-10 h-10 text-brand-accent mb-4" />
                  <h4 className="font-bold mb-2">{t.contact.item4Title}</h4>
                  <p className="text-[15px] text-gray-400 leading-relaxed">{t.contact.item4Desc}</p>
                </div>
              </div>

              <a 
                href="https://forms.gle/Uz6RBmJzhZYydjkL8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-brand-accent text-brand-bg font-bold rounded-sm hover:bg-white transition-all inline-flex items-center justify-center gap-2 transform -skew-x-12 text-lg"
              >
                <span className="block transform skew-x-12 flex items-center gap-2">
                  <Mail className="w-5 h-5" /> {t.contact.button}
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050910] py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center origin-center md:origin-left scale-[0.7]">
            <div className="flex flex-col items-center justify-center">
              <div className="font-heading text-2xl leading-none tracking-tight font-black text-brand-accent">
                MachEdge
              </div>
              <div className="font-heading tracking-[0.25em] pl-[0.25em] text-[0.55rem] text-brand-accent mt-1 text-center">
                ENGINEERING
              </div>
            </div>
          </div>
          <div className="text-center md:text-right text-sm text-gray-500">
            <p className="mb-2 text-gray-400 font-bold">{t.footer.company}</p>
            <p>{t.footer.addressCenter}</p>
            <p>{t.footer.addressTokyo}</p>
            <p className="mt-4">&copy; {new Date().getFullYear()} {t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
