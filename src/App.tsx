/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'motion/react';
import { 
  Terminal as TerminalIcon, 
  Skull, 
  Lock, 
  Cpu, 
  Code2, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight, 
  Download,
  Menu,
  X,
  Search,
  Zap,
  Globe,
  Database,
  Bug,
  Crosshair,
  Bomb,
  Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

import * as THREE from 'three';

// --- Types ---

interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  category: 'WebApp' | 'Reverse' | 'Network' | 'Hardware';
}

interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Offensive' | 'Defensive' | 'Development' | 'Tools';
}

// --- Mock Data ---

const PROJECTS: Project[] = [
  {
    title: "VulnScanner Pro",
    description: "An automated web application vulnerability scanner built with Python and Go. Detects SQLi, XSS, and SSRF with high precision.",
    tags: ["Python", "Go", "Web Security", "Automation"],
    category: "WebApp",
    github: "#"
  },
  {
    title: "Kernel Rootkit Analysis",
    description: "Deep dive into Linux kernel rootkits. Reverse engineered several samples to understand persistence mechanisms and stealth techniques.",
    tags: ["C", "Assembly", "Reverse Engineering", "Linux"],
    category: "Reverse",
    github: "#"
  },
  {
    title: "IoT Security Auditor",
    description: "A hardware-focused tool for auditing firmware on embedded devices via UART/JTAG interfaces.",
    tags: ["Electronics", "Hardware", "Firmware", "Security"],
    category: "Hardware",
    github: "#"
  },
  {
    title: "CTF Framework",
    description: "A custom framework for hosting and managing Capture The Flag competitions with real-time scoring and dynamic challenges.",
    tags: ["React", "Node.js", "Docker", "CTF"],
    category: "Network",
    github: "#"
  }
];

const SKILLS: Skill[] = [
  { name: "Web App Pentesting", level: 95, category: "Offensive" },
  { name: "Reverse Engineering", level: 85, category: "Offensive" },
  { name: "Network Security", level: 90, category: "Offensive" },
  { name: "Incident Response", level: 75, category: "Defensive" },
  { name: "Malware Analysis", level: 80, category: "Offensive" },
  { name: "Python / Bash", level: 90, category: "Development" },
  { name: "C / Assembly", level: 70, category: "Development" },
  { name: "React / Node.js", level: 85, category: "Development" },
  { name: "Docker / K8s", level: 80, category: "Tools" },
  { name: "Burp Suite", level: 98, category: "Tools" },
  { name: "Metasploit", level: 90, category: "Tools" },
  { name: "Wireshark", level: 92, category: "Tools" },
];

// --- Components ---

const ThreeStarfield = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const mouse = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    if (!containerRef.current) return;

    // Use window.THREE if available from CDN, otherwise use imported THREE
    const T = (window as any).THREE || THREE;

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 1); // Solid black background for the scene
    containerRef.current.appendChild(renderer.domElement);

    // --- Debug Cube (Visual Confirmation) ---
    const cubeGeometry = new T.BoxGeometry(0.2, 0.2, 0.2);
    const cubeMaterial = new T.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    const debugCube = new T.Mesh(cubeGeometry, cubeMaterial);
    debugCube.position.set(0, 0, 4); // Close to camera
    scene.add(debugCube);

    // --- Stars ---
    const starCount = 3000;
    const starGeometry = new T.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 20;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 20;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 20;
    }

    starGeometry.setAttribute('position', new T.BufferAttribute(starPositions, 3));

    const starMaterial = new T.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });

    const stars = new T.Points(starGeometry, starMaterial);
    scene.add(stars);

    // --- Subtle Nebula Gradient (as a background plane or scene background) ---
    // Instead of a plane, we'll just rely on the clear color and stars for now to ensure visibility.

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      
      // Gentle Rotation
      stars.rotation.y += 0.0002;
      stars.rotation.x += 0.0001;
      
      debugCube.rotation.x += 0.01;
      debugCube.rotation.y += 0.01;

      // Mouse Parallax
      camera.position.x += (mouse.current.x - camera.position.x) * 0.05;
      camera.position.y += (-mouse.current.y - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      cubeGeometry.dispose();
      cubeMaterial.dispose();
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 z-[-1]" />;
};

const Terminal = () => {
  const [lines, setLines] = React.useState<string[]>([
    "Initializing offensive toolkit...",
    "Exploit payloads loaded.",
    "Welcome back, Operator Ray.",
    "Target system: LOCALHOST",
    "Type 'help' for available commands."
  ]);
  const [input, setInput] = React.useState("");
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newLines = [...lines, `> ${input}`];
    
    switch (input.toLowerCase()) {
      case 'help':
        newLines.push("Available commands: about, skills, projects, clear, contact, exploit");
        break;
      case 'about':
        newLines.push("Ray: Offensive security specialist. Specializing in breaking high-security environments.");
        break;
      case 'skills':
        newLines.push("Primary: WebApp Pentest, Reverse Eng, Crypto, Hardware Hacking.");
        break;
      case 'projects':
        newLines.push("Current projects: VulnScanner Pro, Kernel Analysis, IoT Auditor.");
        break;
      case 'exploit':
        newLines.push("[!] Attempting remote execution...");
        newLines.push("[+] Shell access granted.");
        break;
      case 'clear':
        setLines([]);
        setInput("");
        return;
      case 'contact':
        newLines.push("Email: ray@example.com (Placeholder)");
        break;
      default:
        newLines.push(`Command not found: ${input}`);
    }

    setLines(newLines);
    setInput("");
  };

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <Card className="bg-black/90 border-cyber-red/30 font-mono text-sm overflow-hidden cyber-glow-red">
      <div className="bg-muted/50 px-4 py-2 flex items-center justify-between border-b border-cyber-red/20">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-cyber-red/50" />
          <div className="w-3 h-3 rounded-full bg-cyber-green/50" />
          <div className="w-3 h-3 rounded-full bg-white/10" />
        </div>
        <div className="text-xs text-muted-foreground flex items-center gap-2">
          <TerminalIcon size={14} />
          <span>ray@offensive-vps: ~</span>
        </div>
      </div>
      <CardContent className="p-4 h-64 overflow-hidden flex flex-col">
        <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
          <div className="space-y-1">
            {lines.map((line, i) => (
              <div key={i} className={line.startsWith('>') ? "text-cyber-red" : line.startsWith('[+]') ? "text-cyber-green" : "text-cyber-green/80"}>
                {line}
              </div>
            ))}
          </div>
        </ScrollArea>
        <form onSubmit={handleCommand} className="mt-2 flex items-center gap-2">
          <span className="text-cyber-red font-bold">#</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent border-none outline-none flex-1 text-cyber-red caret-cyber-red"
            autoFocus
          />
        </form>
      </CardContent>
    </Card>
  );
};

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-4"
    >
      <div className="h-px w-12 bg-cyber-red" />
      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl cyber-text-glow-red uppercase italic">
        {title}
      </h2>
    </motion.div>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-2 text-muted-foreground font-mono text-sm"
      >
        // {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col selection:bg-cyber-red/30 selection:text-cyber-red relative">
      <ThreeStarfield />
      
      {/* Animated Background Layers */}
      <div className="fixed inset-0 pointer-events-none z-0" />

      {/* --- Navigation --- */}
      <header className="sticky top-0 z-50 w-full border-b border-cyber-red/10 bg-black/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 font-mono font-bold text-xl cyber-text-glow-red"
          >
            <Skull className="text-cyber-red" />
            <span>RAY<span className="text-cyber-red">_</span></span>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-mono uppercase tracking-widest">
            {['About', 'Skills', 'Work', 'Blog', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="hover:text-cyber-red transition-all duration-300 relative group hover-glow"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyber-red transition-all group-hover:w-full" />
              </a>
            ))}
            <Button variant="outline" className="border-cyber-red/50 text-cyber-red hover:bg-cyber-red/10 font-mono transition-all duration-300 hover:scale-105">
              <Download size={16} className="mr-2" />
              RESUME
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-cyber-red" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-cyber-red/10 bg-black/95 backdrop-blur-lg"
            >
              <div className="container mx-auto px-4 py-8 flex flex-col gap-6 font-mono uppercase text-center">
                {['About', 'Skills', 'Work', 'Blog', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg hover:text-cyber-red"
                  >
                    {item}
                  </a>
                ))}
                <Button variant="outline" className="border-cyber-red/50 text-cyber-red">
                  RESUME
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 z-10">
        {/* --- Hero Section --- */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="outline" className="mb-4 border-cyber-red/50 text-cyber-red font-mono animate-pulse">
                <Activity size={14} className="mr-2" />
                OFFENSIVE MODE ACTIVE
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-6 italic uppercase leading-none hover-glow transition-all duration-500">
                ATTACK TO <span className="text-cyber-red cyber-text-glow-red glitch-hover cursor-default">DEFEND</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg font-mono leading-relaxed">
                I am <span className="text-foreground font-bold glitch-hover cursor-default">Ray</span>, a cybersecurity researcher and offensive security specialist. I break things to help build them stronger.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-cyber-red text-white hover:bg-cyber-red/90 font-bold cyber-glow-red transition-all duration-300 hover:scale-105">
                  VIEW EXPLOITS
                </Button>
                <Button size="lg" variant="outline" className="border-cyber-red/30 hover:bg-cyber-red/5 font-mono text-cyber-red transition-all duration-300 hover:scale-105">
                  CONTACT_OPERATOR
                </Button>
              </div>
              <div className="mt-12 flex gap-6 text-muted-foreground">
                <a href="#" className="hover:text-cyber-red transition-all duration-300 hover:scale-125"><Github size={24} /></a>
                <a href="#" className="hover:text-cyber-red transition-all duration-300 hover:scale-125"><Linkedin size={24} /></a>
                <a href="#" className="hover:text-cyber-red transition-all duration-300 hover:scale-125"><Mail size={24} /></a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Terminal />
            </motion.div>
          </div>
          
          {/* Background Accents */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-cyber-red/10 blur-[120px] rounded-full -z-10" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyber-green/5 blur-[150px] rounded-full -z-10" />
        </section>

        {/* --- About Section --- */}
        <motion.section 
          id="about" 
          className="py-24 bg-black/40 border-y border-cyber-red/5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-4">
            <SectionTitle title="About Me" subtitle="whoami" />
            <div className="grid md:grid-cols-3 gap-12 items-start">
              <div className="md:col-span-2 space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p>
                  With a deep passion for electronics and complex systems, I've dedicated my career to understanding the intricate dance between hardware and software security. My journey started with reverse engineering old game consoles, which eventually led me to the world of professional penetration testing and red teaming.
                </p>
                <p>
                  I specialize in <span className="text-cyber-red">Web Application Pentesting</span>, <span className="text-cyber-red">Reverse Engineering</span>, and <span className="text-cyber-red">Cryptography</span>. Whether it's finding a critical zero-day in a web framework or auditing the firmware of an IoT device, I thrive on the challenge of the "impossible" exploit.
                </p>
                <p>
                  When I'm not hunting vulnerabilities, you can find me competing in global CTFs, contributing to open-source security tools, or tinkering with SDR and hardware hacking projects.
                </p>
              </div>
              <div className="space-y-6">
                <Card className="bg-black/60 border-cyber-red/20 card-3d-hover">
                  <CardHeader>
                    <CardTitle className="text-sm font-mono uppercase text-cyber-red">Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 font-mono text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">CTF Rank:</span>
                      <span className="text-cyber-green">Top 1% (Global)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">CVEs Found:</span>
                      <span className="text-cyber-green">12+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experience:</span>
                      <span className="text-cyber-green">5+ Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="text-cyber-green">Remote / Global</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </motion.section>

        {/* --- Skills Section --- */}
        <motion.section 
          id="skills" 
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-4">
            <SectionTitle title="Technical Arsenal" subtitle="ls /bin/skills" />
            <Tabs defaultValue="Offensive" className="w-full">
              <TabsList className="bg-black/60 border border-cyber-red/20 p-1 mb-8">
                {['Offensive', 'Defensive', 'Development', 'Tools'].map((cat) => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="data-[state=active]:bg-cyber-red data-[state=active]:text-white font-mono uppercase text-xs px-6"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
              {['Offensive', 'Defensive', 'Development', 'Tools'].map((cat) => (
                <TabsContent key={cat} value={cat} className="mt-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SKILLS.filter(s => s.category === cat).map((skill, i) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Card className="bg-black/40 border-cyber-red/10 hover:border-cyber-red/40 transition-all duration-300 group card-3d-hover">
                          <CardContent className="p-6">
                            <div className="flex justify-between items-center mb-4">
                              <h3 className="font-mono font-bold group-hover:text-cyber-red transition-colors">{skill.name}</h3>
                              <span className="text-xs text-cyber-red font-mono">{skill.level}%</span>
                            </div>
                            <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="h-full bg-cyber-red cyber-glow-red"
                              />
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </motion.section>

        {/* --- Work Section --- */}
        <motion.section 
          id="work" 
          className="py-24 bg-black/40 border-y border-cyber-red/5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-4">
            <SectionTitle title="Selected Exploits" subtitle="cat projects.json" />
            <div className="grid md:grid-cols-2 gap-8">
              {PROJECTS.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card className="h-full bg-black/60 border-cyber-red/20 hover:border-cyber-red/50 transition-all duration-500 group overflow-hidden flex flex-col card-3d-hover">
                    <div className="h-48 bg-muted relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                        {project.category === 'WebApp' && <Globe size={80} className="text-cyber-red" />}
                        {project.category === 'Reverse' && <Bug size={80} className="text-cyber-red" />}
                        {project.category === 'Network' && <Database size={80} className="text-cyber-red" />}
                        {project.category === 'Hardware' && <Cpu size={80} className="text-cyber-red" />}
                      </div>
                      <div className="absolute bottom-4 left-4 z-20">
                        <Badge className="bg-cyber-red text-white font-mono uppercase text-[10px]">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-2xl group-hover:text-cyber-red transition-colors italic uppercase tracking-tight">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground font-mono text-sm">
                        {project.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="bg-muted/50 text-[10px] font-mono text-cyber-green">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="border-t border-cyber-red/10 pt-6 flex gap-4">
                      {project.github && (
                        <Button variant="ghost" size="sm" className="hover:text-cyber-red">
                          <Github size={18} className="mr-2" />
                          Source
                        </Button>
                      )}
                      {project.link && (
                        <Button variant="ghost" size="sm" className="hover:text-cyber-red">
                          <ExternalLink size={18} className="mr-2" />
                          Live Demo
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* --- Blog Placeholder --- */}
        <motion.section 
          id="blog" 
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-4 text-center">
            <SectionTitle title="Intelligence" subtitle="tail -f blog.log" />
            <div className="py-20 border-2 border-dashed border-cyber-red/20 rounded-3xl bg-black/40">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 bg-cyber-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Bomb className="text-cyber-red" size={32} />
                </div>
                <h3 className="text-2xl font-bold italic uppercase">Transmission Pending</h3>
                <p className="text-muted-foreground font-mono text-sm">
                  I'm currently documenting my latest research on zero-day vulnerabilities and hardware hacking. Stay tuned for the first drop.
                </p>
                <div className="pt-6">
                  <Button variant="outline" className="border-cyber-red/30 text-cyber-red font-mono">
                    NOTIFY_ME
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* --- Contact Section --- */}
        <motion.section 
          id="contact" 
          className="py-24 bg-black/40 border-y border-cyber-red/5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-4">
            <SectionTitle title="Establish Link" subtitle="ping -c 1 ray" />
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <p className="text-xl text-muted-foreground font-mono leading-relaxed">
                  Have a project that needs a security audit? Or just want to talk about the latest exploit? Drop me a message.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-cyber-red/10 flex items-center justify-center text-cyber-red group-hover:bg-cyber-red group-hover:text-white transition-all duration-300 hover:scale-110">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase">Email</p>
                      <p className="text-lg font-bold hover-glow transition-all">ray@example.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-cyber-red/10 flex items-center justify-center text-cyber-red group-hover:bg-cyber-red group-hover:text-white transition-all duration-300 hover:scale-110">
                      <Lock size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase">PGP Key</p>
                      <p className="text-lg font-bold font-mono text-xs truncate max-w-[200px] hover-glow transition-all">0x7F8E...A9B2</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Card className="bg-black/60 border-cyber-red/20 cyber-glow-red card-3d-hover">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase text-muted-foreground">Name</label>
                        <Input placeholder="John Doe" className="bg-black/50 border-cyber-red/20 focus:border-cyber-red transition-colors text-cyber-green" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono uppercase text-muted-foreground">Email</label>
                        <Input type="email" placeholder="john@example.com" className="bg-black/50 border-cyber-red/20 focus:border-cyber-red transition-colors text-cyber-green" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase text-muted-foreground">Subject</label>
                      <Input placeholder="Security Audit Request" className="bg-black/50 border-cyber-red/20 focus:border-cyber-red transition-colors text-cyber-green" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase text-muted-foreground">Message</label>
                      <Textarea placeholder="Tell me about your project..." className="min-h-[150px] bg-black/50 border-cyber-red/20 focus:border-cyber-red transition-colors text-cyber-green" />
                    </div>
                    <Button className="w-full bg-cyber-red text-white hover:bg-cyber-red/90 font-bold uppercase tracking-widest">
                      SEND_MESSAGE
                    </Button>
                  </form>
                </CardContent>
              </Card>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* --- Footer --- */}
      <footer className="py-12 border-t border-cyber-red/10 bg-black z-10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-mono font-bold text-xl cyber-text-glow-red">
            <Skull className="text-cyber-red" />
            <span>RAY<span className="text-cyber-red">_</span></span>
          </div>
          
          <p className="text-muted-foreground font-mono text-xs">
            © {new Date().getFullYear()} RAY. ALL RIGHTS RESERVED. // ENCRYPTED_CONNECTION_ESTABLISHED
          </p>

          <div className="flex gap-6 text-muted-foreground">
            <a href="#" className="hover:text-cyber-red transition-colors"><Github size={20} /></a>
            <a href="#" className="hover:text-cyber-red transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-cyber-red transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-cyber-red text-white rounded-full flex items-center justify-center cyber-glow-red z-50 hover:scale-110 transition-transform"
      >
        <ChevronRight className="-rotate-90" />
      </motion.button>
    </div>
  );
}
