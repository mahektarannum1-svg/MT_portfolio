import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'motion/react';
import { LampContainer } from './ui/lamp';
import { CardContainer, CardBody, CardItem } from './ui/3d-card';
import { World as Globe } from './ui/globe';

import { 
  FaJava, 
  FaPython, 
  FaJs, 
  FaHtml5, 
  FaCss3Alt, 
  FaReact, 
  FaNodeJs, 
  FaGitAlt, 
  FaGithub, 
  FaDocker,
  FaTerminal
} from 'react-icons/fa';
import { 
  SiSpringboot, 
  SiHibernate, 
  SiMysql, 
  SiTailwindcss 
} from 'react-icons/si';

const RESUME_URL = '#';
const GITHUB_URL = 'https://github.com';
const LINKEDIN_URL = 'https://linkedin.com';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const skillGroups = [
  {
    title: 'Programming',
    items: [
      { name: 'Java', icon: FaJava, color: '#f89820' },
      { name: 'Python', icon: FaPython, color: '#3776ab' },
      { name: 'C', icon: FaTerminal, color: '#659ad2' },
      { name: 'JavaScript', icon: FaJs, color: '#f7df1e' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'HTML5', icon: FaHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572b6' },
      { name: 'React', icon: FaReact, color: '#61dafb' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06b6d4' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Java', icon: FaJava, color: '#f89820' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6db33f' },
      { name: 'Hibernate', icon: SiHibernate, color: '#59666c' },
      { name: 'Node.js', icon: FaNodeJs, color: '#5fa04e' },
    ],
  },
  {
    title: 'Database & Tools',
    items: [
      { name: 'MySQL', icon: SiMysql, color: '#4479a1' },
      { name: 'Git', icon: FaGitAlt, color: '#f05032' },
      { name: 'GitHub', icon: FaGithub, color: '#ffffff' },
      { name: 'Docker', icon: FaDocker, color: '#2496ed' },
    ],
  },
];

const projects = [
  {
    title: 'MediSlot',
    stack: 'Java · Spring Boot · MySQL · React',
    summary:
      'A comprehensive doctor appointment booking platform with doctor verification, authentication, role-based access control, scheduling workflows, and secure session handling.',
    details: [
      'Doctor verification workflow',
      'Appointment scheduling and slot management',
      'Role-based access and secure authentication',
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
    featured: true,
  },
  {
    title: 'Automatic Medicine Reminder System',
    stack: 'Arduino · Embedded Systems',
    summary:
      'An automated reminder system that helps users take medication on time through scheduled alerts and customizable notifications.',
    details: [
      'Scheduled reminder logic',
      'Customizable notification settings',
    ],
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop',
    featured: false,
  },
];

function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12 md:mb-16"
    >
      <p className="mb-4 text-[12px] font-arcadia uppercase tracking-[0.24em] text-mercury-blue">{eyebrow}</p>
      <h2 className="max-w-3xl text-balance text-[32px] font-arcadiadisplay font-[600] leading-[1.15] tracking-[0.01em] text-starlight md:text-[49px]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-[16px] leading-[1.5] tracking-[0.016em] text-silver font-arcadia">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

function LampDemo() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-cyan-300 to-blue-600 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl font-arcadiadisplay"
      >
        Let's Build Something <br /> Amazing Together
      </motion.h1>
    </LampContainer>
  );
}

function Fireflies() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const fireflies = [];
    const count = 40;

    for (let i = 0; i < count; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.6,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        alpha: Math.random(),
        phase: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      fireflies.forEach((f) => {
        f.x += f.speedX + Math.sin(f.phase) * 0.05;
        f.y += f.speedY + Math.cos(f.phase) * 0.05;
        f.phase += 0.005;

        if (f.x < 0) f.x = width;
        if (f.x > width) f.x = 0;
        if (f.y < 0) f.y = height;
        if (f.y > height) f.y = 0;

        const flash = (Math.sin(f.phase) + 1) / 2;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 210, 255, ${flash * 0.85})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#00d2ff';
        ctx.fill();
      });

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />;
}

function InteractiveCard({ group, index }) {
  const cardRef = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  const rotateX = useSpring(rx, { stiffness: 200, damping: 25 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 25 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    const rYVal = (mouseX / (width / 2)) * 12;
    const rXVal = -(mouseY / (height / 2)) * 12;

    rx.set(rXVal);
    ry.set(rYVal);
  };

  const handleMouseLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group relative rounded-2xl border border-white/10 bg-midnight-slate/40 p-6 md:p-8 backdrop-blur-md transition-all duration-300 hover:border-mercury-blue/40 hover:shadow-[0_0_40px_rgba(0,210,255,0.15)]"
    >
      <h3 
        style={{ transform: "translateZ(30px)" }}
        className="text-[22px] font-arcadiadisplay font-[600] text-starlight mb-6 group-hover:text-mercury-blue transition-colors"
      >
        {group.title}
      </h3>
      <div 
        style={{ transform: "translateZ(20px)" }}
        className="grid grid-cols-2 gap-4"
      >
        {group.items.map((skill) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              whileHover={{ 
                scale: 1.06, 
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                borderColor: skill.color + "60",
                boxShadow: `0 0 18px ${skill.color}25`
              }}
              className="flex flex-col items-center justify-center p-4 rounded-xl border border-white/5 bg-white/[0.01] cursor-pointer transition-all duration-300"
            >
              <div 
                className="text-3xl mb-2 transition-transform duration-300 group-hover:scale-110" 
                style={{ color: skill.color }}
              >
                <Icon />
              </div>
              <span className="text-[13px] text-silver font-medium text-center font-arcadia">{skill.name}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const textX = useSpring(x, { stiffness: 100, damping: 20 });
  const textY = useSpring(y, { stiffness: 100, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXValue = (e.clientX - rect.left - width / 2) / (width / 2);
    const mouseYValue = (e.clientY - rect.top - height / 2) / (height / 2);
    
    x.set(mouseXValue * 20);
    y.set(mouseYValue * 20);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.email.trim()) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setContactForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="min-h-screen bg-deep-space text-starlight font-arcadia antialiased selection:bg-mercury-blue/30 overflow-x-hidden">
      <header className="fixed inset-x-0 top-0 z-50 bg-deep-space/70 backdrop-blur-md border-b border-white/10">
        <div className="section-shell flex items-center justify-between h-20">
          <a href="#top" className="text-[18px] font-arcadiadisplay font-[700] tracking-[0.02em] bg-clip-text text-transparent bg-gradient-to-r from-mercury-blue to-ghost-blue hover:scale-105 transition-transform">
            Mahek Tarannum
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-[14px] text-silver hover:text-mercury-blue transition-colors font-arcadia group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mercury-blue transition-all group-hover:w-full"></span>
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-mercury-blue to-ghost-blue text-pure-white font-arcadia px-6 py-2.5 text-[14px] transition-all hover:scale-105 hover:shadow-[0_0_15px_rgba(0,210,255,0.5)] font-medium"
            >
              Let&apos;s talk
            </a>
          </nav>

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-starlight hover:bg-white/10 lg:hidden transition"
          >
            <span className="text-xl leading-none">{mobileOpen ? '×' : '≡'}</span>
          </button>
        </div>

        {mobileOpen ? (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-shell pb-6 lg:hidden"
          >
            <div className="rounded-xl border border-white/10 bg-midnight-slate p-5 backdrop-blur-xl shadow-2xl">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-white/5 pb-2 text-[15px] text-silver hover:text-mercury-blue transition"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-mercury-blue hover:bg-ghost-blue px-5 py-2.5 text-[14px] text-pure-white font-medium transition"
                >
                  Let&apos;s talk
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section ref={heroRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="relative isolate min-h-screen flex flex-col justify-center overflow-hidden">
          {/* Zooming and Parallaxing Background Image */}
          <motion.div 
            style={{ 
              scale: backgroundScale, 
              y: backgroundY, 
              opacity: backgroundOpacity 
            }}
            initial={{ scale: 1.25, opacity: 0 }}
            animate={{ scale: 1.0, opacity: 1 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="absolute inset-0 hero-atmosphere pointer-events-none z-0"
          />
          <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none z-10" />
          <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-deep-space via-deep-space/80 to-transparent pointer-events-none z-10" />

          {/* Fireflies overlay */}
          <Fireflies />

          <div className="section-shell relative pt-32 pb-20 text-center z-20">
            <motion.div 
              style={{ x: textX, y: textY }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-4xl"
            >
              <p className="mb-6 inline-block rounded-full bg-mercury-blue/10 border border-mercury-blue/20 px-4 py-1.5 text-[12px] font-arcadia uppercase tracking-[0.28em] text-mercury-blue">
                Aspiring Full Stack Java Developer
              </p>
              <h1 className="mx-auto max-w-5xl text-balance text-[42px] font-arcadiadisplay font-[700] leading-[1.1] tracking-[0.015em] text-starlight sm:text-[56px] md:text-[65px]">
                Building focused, scalable software with <span className="bg-clip-text text-transparent bg-gradient-to-r from-mercury-blue to-ghost-blue">calm precision</span>.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-[1.5] text-silver md:text-[18px] font-arcadia">
                I&apos;m Mahek Tarannum — a final-year ECE student and software developer focused on
                Java, Spring Boot, MySQL, and modern web interfaces.
              </p>

              <div className="mt-10 flex w-full max-w-md mx-auto items-center justify-center gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-gradient-to-r from-mercury-blue to-ghost-blue px-8 py-4 text-[16px] font-medium text-pure-white transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(0,210,255,0.4)]"
                >
                  View My Work
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 bg-white/5 px-8 py-4 text-[16px] font-medium text-starlight transition-all hover:bg-white/10 hover:scale-105"
                >
                  GitHub
                </a>
              </div>

              {/* Info Cards */}
              <div className="mt-20 grid gap-6 text-left sm:grid-cols-3">
                {[
                  ['Focus', 'Full Stack Java Development'],
                  ['Experience', 'Java Developer Intern at DheeCodingLab'],
                  ['Education', 'B.Tech ECE · CGPA 8.4 / 10'],
                ].map(([label, value], i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                    className="group rounded-xl border border-white/10 bg-midnight-slate/60 px-6 py-6 backdrop-blur-md hover:-translate-y-2 hover:border-mercury-blue/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)] hover:shadow-mercury-blue/10 transition-all duration-300 cursor-default"
                  >
                    <p className="text-[12px] uppercase tracking-[0.2em] text-mercury-blue font-arcadia">{label}</p>
                    <p className="mt-3 text-[16px] leading-[1.5] text-starlight font-arcadia group-hover:text-white">{value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="bg-midnight-slate py-24 md:py-32 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="section-shell">
            <SectionHeader
              eyebrow="About"
              title="A software-engineering mindset built on clarity, systems, and steady execution."
            />

            <div className="grid gap-10 pt-10 md:grid-cols-[1.2fr_1fr] items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <p className="text-[17px] leading-[1.7] text-silver font-arcadia">
                  I am a final-year Electronics and Communication Engineering student with a strong passion for software development, problem-solving, and building real-world applications. My primary focus is <strong className="text-starlight font-medium">Full Stack Java Development</strong> using Java, Spring Boot, MySQL, HTML, CSS, and React.
                </p>
                <p className="text-[17px] leading-[1.7] text-silver font-arcadia">
                  I enjoy developing scalable applications, designing clean user experiences, and continuously improving my technical skills through projects and professional certifications.
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-mercury-blue to-ghost-blue opacity-30 blur-xl"></div>
                <div className="relative rounded-2xl border border-white/10 bg-deep-space p-8 space-y-8 backdrop-blur-xl">
                  <div className="border-b border-white/10 pb-6">
                    <p className="text-[12px] uppercase tracking-[0.2em] text-mercury-blue font-arcadia">Education</p>
                    <h3 className="mt-3 text-[21px] font-arcadiadisplay font-[600] leading-8 text-starlight">
                      B.Tech in ECE
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.5] text-silver font-arcadia">
                      Poojya Doddappa Appa College of Engineering<br/>
                      Graduation 2026 · CGPA 8.4 / 10
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.2em] text-mercury-blue font-arcadia">Career Direction</p>
                    <p className="mt-3 text-[14px] leading-[1.5] text-silver font-arcadia">
                      Backend systems, REST API development, scalable architectures, and modern full-stack web applications.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION WITH ACETERNITY CARD */}
        <section id="skills" className="bg-deep-space py-24 md:py-32 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="section-shell">
            <SectionHeader
              eyebrow="Capabilities"
              title="A practical stack for building dependable applications."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
              {skillGroups.map((group, index) => (
                <InteractiveCard key={group.title} group={group} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="bg-midnight-slate py-24 md:py-32 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="section-shell">
            <SectionHeader
              eyebrow="Experience"
              title="Professional exposure grounded in real-world development."
            />

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10"
            >
              <div className="group rounded-2xl border border-white/10 bg-deep-space p-8 md:p-10 hover:border-mercury-blue/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,210,255,0.1)]">
                <div className="grid gap-8 md:grid-cols-[120px_1fr_2fr] items-start">
                  <div className="flex-shrink-0">
                    <img 
                      src="/images/mentor.png" 
                      alt="Mahek Tarannum" 
                      className="w-24 h-24 md:w-28 md:h-28 rounded-2xl object-cover border border-white/10 shadow-lg group-hover:border-mercury-blue/50 transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-white/5 px-3 py-1 text-[12px] uppercase tracking-[0.2em] text-mercury-blue font-arcadia mb-4">
                      Feb 2026 — Jun 2026
                    </span>
                    <h3 className="text-[26px] font-arcadiadisplay font-[600] leading-8 text-starlight">
                      Java Developer Intern
                    </h3>
                    <p className="mt-2 text-[16px] text-silver font-arcadia flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-mercury-blue animate-pulse"></span>
                      DheeCodingLab
                    </p>
                  </div>
                  <div className="space-y-4 text-[16px] leading-[1.6] text-silver font-arcadia">
                    <p>
                      Worked on Java-based application development and backend functionality while gaining hands-on exposure to software development workflows.
                    </p>
                    <p>
                      Collaborated on real-world development tasks, debugging, and maintenance, strengthening practical understanding of object-oriented programming and backend architecture.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="bg-deep-space py-24 md:py-32 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="section-shell">
            <SectionHeader
              eyebrow="Selected Work"
              title="Featured projects showcasing backend structures and UI."
            />

            <div className="grid gap-12 mt-10">
              {projects.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group grid gap-8 md:grid-cols-[1fr_1.2fr] items-center rounded-2xl border border-white/5 bg-white/5 p-6 md:p-8 hover:bg-white/10 hover:border-mercury-blue/30 transition-all duration-300"
                >
                  <div className="overflow-hidden rounded-xl border border-white/10 aspect-video relative">
                    <div className="absolute inset-0 bg-mercury-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex flex-col h-full justify-center">
                    {project.featured && (
                      <span className="mb-4 inline-flex w-fit rounded-full bg-mercury-blue/20 text-mercury-blue px-3 py-1 text-[11px] uppercase tracking-[0.18em] font-medium border border-mercury-blue/30">
                        Primary Project
                      </span>
                    )}
                    <h3 className="text-[28px] md:text-[34px] font-arcadiadisplay font-[600] leading-[1.15] text-starlight group-hover:text-mercury-blue transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-[13px] uppercase tracking-[0.16em] text-silver/60 font-arcadia mb-5">
                      {project.stack}
                    </p>
                    <p className="text-[16px] leading-[1.6] text-silver font-arcadia mb-6">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.details.map((detail) => (
                        <span key={detail} className="rounded-md bg-deep-space border border-white/10 px-3 py-1.5 text-[13px] text-starlight">
                          {detail}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* LAMP & CONTACT SECTION */}
        <section id="contact" className="relative bg-deep-space border-t border-white/10">
          {/* Aceternity Lamp component wrapper */}
          <LampDemo />

          <div className="section-shell pb-32 relative">
            {/* Rotating Globe Background with glassmorphism glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-40 md:opacity-50">
              <Globe className="w-[500px] h-[500px] blur-sm md:blur-none" />
            </div>

            <div className="mx-auto max-w-2xl relative z-10">
              <CardContainer className="inter-var w-full">
                <CardBody className="w-full rounded-2xl border border-white/10 bg-midnight-slate/80 backdrop-blur-xl p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-mercury-blue to-ghost-blue"></div>
                  
                  <CardItem translateZ="50" as="h3" className="text-2xl md:text-3xl font-arcadiadisplay font-semibold text-starlight mb-2">
                    Get in touch
                  </CardItem>
                  <CardItem translateZ="60" as="p" className="text-silver font-arcadia mb-8">
                    I'm open to software engineering opportunities and collaboration. Let's connect!
                  </CardItem>

                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <CardItem translateZ="80" className="w-full">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm text-silver/80 font-medium">Name</label>
                          <input 
                            type="text" 
                            required
                            value={contactForm.name}
                            onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                            className="w-full bg-deep-space border border-white/10 rounded-lg px-4 py-3 text-starlight focus:outline-none focus:border-mercury-blue focus:ring-1 focus:ring-mercury-blue transition-all"
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-silver/80 font-medium">Email</label>
                          <input 
                            type="email" 
                            required
                            value={contactForm.email}
                            onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                            className="w-full bg-deep-space border border-white/10 rounded-lg px-4 py-3 text-starlight focus:outline-none focus:border-mercury-blue focus:ring-1 focus:ring-mercury-blue transition-all"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>
                    </CardItem>
                    
                    <CardItem translateZ="85" className="w-full">
                      <div className="space-y-2">
                        <label className="text-sm text-silver/80 font-medium">Message</label>
                        <textarea 
                          required
                          rows="4"
                          value={contactForm.message}
                          onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                          className="w-full bg-deep-space border border-white/10 rounded-lg px-4 py-3 text-starlight focus:outline-none focus:border-mercury-blue focus:ring-1 focus:ring-mercury-blue transition-all resize-none"
                          placeholder="How can I help you?"
                        ></textarea>
                      </div>
                    </CardItem>

                    <CardItem translateZ="95" className="w-full">
                      <button 
                        type="submit"
                        className="w-full bg-gradient-to-r from-mercury-blue to-ghost-blue text-pure-white font-medium rounded-lg px-6 py-4 transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] disabled:opacity-70 disabled:hover:scale-100 cursor-pointer"
                        disabled={submitted}
                      >
                        {submitted ? "Message Sent!" : "Send Message"}
                      </button>
                    </CardItem>
                  </form>

                  <CardItem translateZ="50" className="w-full">
                    <div className="mt-10 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                      <a href="mailto:mahektarannum1@gmail.com" className="text-silver hover:text-mercury-blue transition-colors flex items-center gap-2">
                        mahektarannum1@gmail.com
                      </a>
                      <div className="flex items-center gap-6">
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-silver hover:text-starlight transition-colors">GitHub</a>
                        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-silver hover:text-starlight transition-colors">LinkedIn</a>
                      </div>
                    </div>
                  </CardItem>
                </CardBody>
              </CardContainer>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-deep-space border-t border-white/5 py-8 text-center text-[13px] text-silver/50">
        <div className="section-shell">
          <p>© {new Date().getFullYear()} Mahek Tarannum. Reimagined with Aceternity & Magic UI.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
