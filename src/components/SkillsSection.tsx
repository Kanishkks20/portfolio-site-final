import { motion } from "framer-motion";
import { Award } from "lucide-react";

const skillGroups = [
  {
    title: "CAD & Design",
    items: ["SolidWorks", "Onshape", "Fusion 360"],
  },
  {
    title: "Embedded & Programming",
    items: ["C (STM32)", "C++ (Arduino)", "Python", "Java", "MIPS", "HDL", "Verilog (FPGA)"],
  },
  {
    title: "Electronics & Debugging",
    items: ["Oscilloscope", "Multimeter", "UART Validation", "GPIO & ADC Config"],
  },
  {
    title: "Fabrication",
    items: ["FDM 3D Printing", "PCB Soldering", "Mechanical Assembly", "Technical Drawings"],
  },
];

const certifications = [
  {
    title: "Certified SolidWorks Associate",
    subtitle: "CSWA Certification",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    subtitle: "DeepLearning.AI",
    link: "https://www.linkedin.com/in/kanishksaravanan/",
    linkLabel: "More information on LinkedIn",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-sm tracking-[0.2em] uppercase text-primary mb-3">Skills</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Tools & Technologies
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wider">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-muted-foreground font-mono px-3 py-2 bg-secondary rounded-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-4 bg-card border border-border rounded-lg p-5"
            >
              <Award className="w-10 h-10 text-accent shrink-0" />
              <div>
                <p className="font-semibold text-foreground">{cert.title}</p>
                <p className="text-sm text-muted-foreground">{cert.subtitle}</p>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    {cert.linkLabel}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
