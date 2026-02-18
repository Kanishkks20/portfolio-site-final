import { motion } from "framer-motion";

const involvement = [
  {
    org: "Monash Connected Autonomous Vehicles (MCAV)",
    role: "Drivetrain & Mechanical Systems Team Member",
    overview:
      "Contributing to the design and development of performance drivetrain systems within Monash Connected Autonomous Vehicles (MCAV), a multidisciplinary engineering team focused on autonomous vehicle development.",
    points: [
      "Designed and iterated multi-stage planetary gearbox assemblies for high-torque applications",
      "Performed gear ratio analysis, torque calculations, and packaging studies under spatial constraints",
      "Modelled full assemblies in CAD (Onshape / SolidWorks) including bearing interfaces and shaft coupling systems",
      "Applied Design for Manufacture (DFM) and Design for Assembly (DFA) principles",
      "Collaborated within a cross-functional team integrating mechanical, electrical, and control subsystems",
      "Participated in technical design reviews and iterative prototyping cycles",
    ],
  },
  {
    org: "Monash Aerospace & Mechatronics Club (MAMEC)",
    role: "Student Representative",
    overview:
      "Serving as a student representative within the Monash Aerospace & Mechatronics Club (MAMEC), supporting student engagement and academic collaboration within the engineering cohort.",
    points: [
      "Acted as a liaison between students and faculty",
      "Represented student perspectives in academic discussions",
      "Assisted in organizing engineering-focused initiatives and events",
      "Supported peer communication and community engagement within the department",
    ],
  },
  {
    org: "Engineering & Mathematics Tutor",
    role: "Peer Academic Support",
    overview:
      "Provided structured academic support in engineering and mathematics, helping students strengthen conceptual understanding and problem-solving ability.",
    points: [
      "Delivered one-on-one and small group tutoring sessions",
      "Simplified complex engineering concepts into structured problem-solving approaches",
      "Developed tailored explanations based on individual learning styles",
      "Reinforced analytical thinking, methodical solution planning, and exam preparation techniques",
    ],
  },
];

const LeadershipSection = () => {
  return (
    <section id="leadership" className="py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-sm tracking-[0.2em] uppercase text-primary mb-3">
          Leadership & Engineering Involvement
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Teamwork, Ownership & Mentoring</h2>

        <div className="grid grid-cols-1 gap-6">
          {involvement.map((item, i) => (
            <motion.article
              key={item.org}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <h3 className="text-xl font-bold text-foreground mb-1">{item.org}</h3>
              <p className="text-sm font-mono text-primary mb-4">{item.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{item.overview}</p>
              <ul className="space-y-1.5">
                {item.points.map((point) => (
                  <li key={point} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
