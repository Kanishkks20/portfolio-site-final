import ProjectCard from "./ProjectCard";

const projects = [
  {
    number: "01",
    title: "Dual STM32 Audio Processing & Ultrasonic Sensing System",
    subtitle: "Embedded Systems + Hardware",
    overview:
      "Built an embedded system for real-time audio processing and ultrasonic distance sensing using two STM32 boards with UART communication, ADC sampling, timers, and digital filtering.",
    techTags: ["STM32", "C", "UART", "ADC", "GPIO", "Timers", "STM32CubeIDE", "Python"],
    highlights: [
      "Configured STM32 peripherals (ADC, UART, GPIO, Timers)",
      "Interrupt-driven UART communication between boards",
      "Implemented ultrasonic trigger/echo pulse measurement for distance sensing",
      "Validated echo pulse width and signal timing with oscilloscope",
      "Signal validation with oscilloscope and Python data logging",
      "Solved buffer overflow and ADC noise challenges",
    ],
    link: {
      url: "https://github.com/vic-bart/ECE2071-TeamB14/tree/main",
      label: "View GitHub",
    },
    imageLayout: "stack",
    images: [
      {
        src: "/images/project-1-functional-block-diagram.png",
        alt: "Functional block diagram for Dual STM32 audio processing and ultrasonic sensing system",
      },
      {
        src: "/images/project-1-cli-distance-mode.png",
        alt: "CLI and distance mode implementation for Dual STM32 audio processing and ultrasonic sensing system",
      },
    ],
  },
  {
    number: "02",
    title: "20:1 Gearbox Design — RC Vehicle",
    subtitle: "Mechanical Design + DFM",
    overview:
      "Designed a 20:1 gearbox for an RC vehicle platform, providing torque multiplication for incline climbing within compact packaging constraints.",
    techTags: ["SolidWorks", "Onshape", "3D Printing", "DFM"],
    highlights: [
      "Full gearbox assembly with exploded views in CAD",
      "Gear ratio calculations and shaft interface design",
      "Evaluated tolerances for 3D printed prototypes",
      "Created dimensioned production drawings",
    ],
    images: [
      {
        src: "/images/project-2-gearbox-closeup.png",
        alt: "Close-up of 20:1 gearbox prototype assembly",
      },
      {
        src: "/images/project-2-rc-chassis-integration.png",
        alt: "20:1 gearbox integrated with RC vehicle chassis and electronics",
      },
    ],
  },
  {
    number: "03",
    title: "64:1 Planetary Gearbox — MCAV",
    subtitle: "Current Project • ESDA",
    overview:
      "Designing a 64:1 planetary gearbox for Monash Connected Autonomous Vehicles (MCAV), delivering high torque multiplication in a compact envelope.",
    techTags: ["Onshape", "SolidWorks", "FDM", "DFA", "DFM"],
    highlights: [
      "Multi-stage planetary configuration with sun, planet, ring gears",
      "Carrier plate, bearing interfaces, and shaft coupling design",
      "FDM prototyping for fit validation, planned machined revision",
      "Backlash measurement and torque loading validation",
    ],
    link: {
      url: "https://cad.onshape.com/documents/1c2064faa60ef0c69edbe264/w/adafaec70e46fffb1d9aac8f/e/8ec07c1e6b3f920dc8e3d970?renderMode=0&uiState=69943a922cc6b009fe6ee0e2",
      label: "View CAD Files",
    },
    images: [
      {
        src: "/images/project-3-planetary-gearbox-1.png",
        alt: "64:1 planetary gearbox CAD view 1",
      },
      {
        src: "/images/project-3-planetary-gearbox-2.png",
        alt: "64:1 planetary gearbox CAD view 2",
      },
      {
        src: "/images/project-3-planetary-gearbox-3.png",
        alt: "64:1 planetary gearbox CAD view 3",
      },
    ],
  },
  {
    number: "04",
    title: "FPGA-Based Digital Systems & Processor Design",
    subtitle: "Verilog | Hardware Architecture | FPGA Implementation",
    overview:
      "Designed and implemented synthesizable digital systems in Verilog on FPGA development hardware, progressing from modular arithmetic units to sequential logic systems and custom processor components. The work emphasized hardware abstraction, timing-aware design, simulation-driven verification, and deployment onto physical FPGA hardware for functional validation.",
    techTags: ["Verilog", "Hardware Architecture", "FPGA", "Processor Design", "Timing Analysis", "Simulation"],
    highlights: [
      "4-bit ripple carry adder with structural module instantiation",
      "Wallace tree multiplier using parallel partial product reduction",
      "Combinational optimization for reduced propagation delay",
      "Multi-state sequence detector with overlapping detection",
      "Moore and Mealy finite state machine implementations",
      "Edge-triggered synchronous state transitions",
      "Modular datapath elements, ALU building blocks, and sign-extension modules",
      "Tick-based control FSM with register interface integration",
      "Structural vs behavioral modelling and synthesizable Verilog practices",
      "Timing/resource awareness, simulation-driven debugging, and FPGA hardware validation",
    ],
    link: {
      url: "https://github.com/Kanishkks20/ece_2072project",
      label: "View GitHub",
    },
  },
  {
    number: "05",
    title: "Rapid Prototyping & Fabrication",
    subtitle: "Hands-on Manufacturing",
    overview:
      "Extensive experience with FDM 3D printing, PCB soldering, electronic module assembly, and iterative mechanical component testing.",
    techTags: ["3D Printing", "Soldering", "PCB", "Oscilloscope", "Multimeter"],
    highlights: [
      "Electronic module assembly and PCB debugging",
      "Mechanical assembly and iterative print testing",
      "BOM generation with revision tracking",
      "Step-by-step assembly and test documentation",
    ],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-sm tracking-[0.2em] uppercase text-primary mb-3">Projects</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Engineering Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {projects.map((p) => (
            <ProjectCard key={p.number} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
