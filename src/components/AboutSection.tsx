import { motion } from "framer-motion";
import { Cpu, Cog, Code, Wrench } from "lucide-react";

const domains = [
  { icon: Cog, label: "Mechanical Design", desc: "CAD, gearbox design, DFM" },
  { icon: Cpu, label: "Embedded Systems", desc: "STM32, ADC, UART, GPIO" },
  { icon: Code, label: "Programming", desc: "C, C++, Python, Verilog" },
  { icon: Wrench, label: "Prototyping", desc: "3D printing, soldering, testing" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm tracking-[0.2em] uppercase text-primary mb-3">About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Engineering Student &<br />
            <span className="text-muted-foreground">Multidisciplinary Builder</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mb-14">
            I am a Mechatronics Engineering student with hands-on experience in mechanical design,
            embedded systems, and rapid prototyping. My work spans CAD modelling, STM32 embedded
            development, firmware debugging, FPGA-based digital design, and mechanical system
            integration through university and team-based engineering projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {domains.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/40 transition-colors group"
            >
              <d.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-foreground mb-1">{d.label}</h3>
              <p className="text-sm text-muted-foreground">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
