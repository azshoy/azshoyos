import type {ServicePage} from "./servicePages.ts"

// English service pages. Same rules as util/fi.ts: every fact is published
// elsewhere (the portfolio API, util/site.ts or a linked public source).

// Visa Seppänen's public master's thesis (University of Oulu, 2019). The figures
// on the embedded pages are from sections 5.6 and 5.7, the device from section 3.
export const thesisUrl = "https://oulurepo.oulu.fi/handle/11111/38028"

export const enPages: ServicePage[] = [
  {
    lang: "en",
    slug: "embedded-systems",
    twin: "sulautetut-jarjestelmat",
    topic: "Embedded systems",
    name: "Embedded systems",
    title: "Embedded software development & FPGA design, Finland · az.sh",
    description: "Embedded software development in C and C++, embedded Linux with Yocto, and FPGA design in VHDL on Xilinx/AMD devices. From Oulu, Finland.",
    h1: "Embedded software and FPGA design, from the device to the cloud",
    lede: "az.sh is a software consultancy in Oulu and Helsinki, Finland. We write the software and FPGA logic inside your device: embedded software in C and C++, embedded Linux built with Yocto, and FPGA design in VHDL. The same team can build the backend, the user interface and the tests around it.",
    sections: [
      {
        heading: "When to call us",
        list: [
          "Your product needs embedded or FPGA skills that your own team does not have, or does not have enough of.",
          "The FPGA is full, or changing what it does means restarting the whole system.",
          "Your embedded Linux image is hard to build again, and only one person knows how.",
          "The device works, but the cloud service or the user interface around it is missing.",
        ],
      },
      {
        heading: "Embedded software and firmware in C and C++",
        text: ["We write the firmware that controls the hardware and the applications that run on top of it. We can start from nothing, or continue code that somebody else wrote."],
      },
      {
        heading: "Embedded Linux with Yocto",
        text: ["We use Yocto to build the Linux image for your device: the kernel, the libraries and your own software. We document the build so that your team can run it again without us, and we can set it up to run automatically on a build server."],
      },
      {
        heading: "FPGA design in VHDL",
        text: ["We design FPGA logic in VHDL and build it with Vivado for Xilinx/AMD devices. That includes partial reconfiguration, which AMD now calls Dynamic Function eXchange (DFX): one part of the FPGA gets new logic while the rest keeps running."],
      },
      {
        heading: "Tests, and the software around the device",
        list: [
          "Automated builds and tests for the device software.",
          "Backends in Go, and user interfaces in TypeScript and React.",
          "Cloud infrastructure on Kubernetes, written as code.",
        ],
      },
      {
        heading: "Software, FPGA or custom chip?",
        text: [
          "Software on a processor is the easiest to change. An FPGA suits work that a processor is too slow for, and its logic can still be changed later. A custom chip (ASIC) usually uses less energy for the same work, but it costs far more to design, and a finished chip cannot be changed.",
          "Many products need a mix. Decide early what is done in software and what in hardware, because it is expensive to change later.",
        ],
      },
    ],
    proof: {
      heading: "Example: changing a radio's waveform in seconds",
      text: [
        "A software-defined radio had to switch between waveforms quickly, without keeping all of them on the FPGA at once. In an earlier job, as part of developing a radio product, Visa Seppänen built a working proof of concept with partial reconfiguration on a Xilinx Zynq UltraScale+ device, and wrote a public master's thesis about it (University of Oulu, 2019).",
        "These results are from tests during development, not from the finished product:",
      ],
      list: [
        "Changing the waveform took a few seconds. Earlier versions needed a restart of the whole system, which could take minutes.",
        "With three waveforms, two of them running at once, the FPGA configuration files took 47 MB in total. Without partial reconfiguration they took 85 MB.",
        "The connection to the FPGA stayed up during the change. The waveform being changed was briefly off.",
      ],
      source: {url: thesisUrl},
      linkLabel: "Read the thesis (University of Oulu)",
    },
    person: {
      role: "Embedded",
      heading: "Who does the work",
      text: ["Our embedded specialist is Visa Seppänen, who has worked on devices since 2017, in product companies and as a consultant:"],
      list: [
        "Radio equipment: FPGA development and product testing.",
        "Optical measurement instruments: from the hardware to the program that controls it.",
        "Consulting: embedded development for client companies.",
        "Master of Science in Technology, Embedded Systems, University of Oulu.",
      ],
      linkLabel: "See Visa's profile",
    },
    faq: [
      {q: "Which hardware do you work with?", a: "Our FPGA experience is on AMD Xilinx devices such as the Zynq UltraScale+, which has processors and an FPGA on the same chip. If you use something else, tell us which, and we will tell you whether we are the right people for it."},
      {q: "Can you join a project that is already running?", a: "Yes. We can take one part of the device software, such as the FPGA logic or the Yocto build, or work as part of your own team."},
      {q: "What is a good first project?", a: "Something small with a result you can check yourself: a documented Yocto build that your own team can run, one block of FPGA logic with its tests, or a review of what belongs in software and what on the FPGA. After that you know how we work, and can decide whether to continue."},
      {q: "Can you also build the cloud service for the device?", a: "Yes. Our team builds and runs backends, user interfaces and Kubernetes infrastructure, for example for the online vehicle auction Huudot. The device software and the service behind it can come from the same team."},
      {q: "What should the first message say?", a: "What the device does, where it stands today (an idea, in development or already shipping), which processor or FPGA it uses if you know, and when you need help. You do not need a finished specification."},
      {q: "Which languages do you work in?", a: "English and Finnish. We are in Oulu and Helsinki."},
    ],
  },
]
