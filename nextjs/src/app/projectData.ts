export const github = "https://github.com/ViduraVijerathne";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  images: [file: string, caption: string][];
  repo?: string;
};

export const engineering: Project[] = [
  {
    id: "robotic-arm",
    title: "3-Axis Robotic Arm",
    category: "Mechatronics",
    description: "I programmed a Raspberry Pi to calculate joint angles for pick-and-place movements. It sends commands over Modbus to Arduino boards that drive the motors and read the sensors.",
    stack: ["Raspberry Pi", "Python", "Arduino", "Modbus"],
    images: [["robot-arm.jpg", "Robotic arm and control station"]],
  },
  {
    id: "pid-controller",
    title: "Precision PID Motor Controller",
    category: "Embedded systems",
    description: "A rotary encoder feeds the motor angle back to an ESP32. I built a Flutter app to tune the PID gains over Bluetooth and plot the measured angle against the target in real time.",
    stack: ["ESP32", "C++", "Flutter", "Bluetooth LE"],
    images: [
      ["pid-dial.jpg", "Motor shaft and angle dial"],
      ["pid-internal.jpg", "Motor driver and control circuitry"],
      ["pid-app.png", "Live angle tracking in the Flutter app"],
    ],
  },
];

export const industrial: Project[] = [
  {
    id: "ready-mix",
    title: "Thennakoon Ready Mix",
    category: "Enterprise resource planning",
    description: "An ERP system for Thennakoon Ready Mix Pvt Ltd. Staff can track material stocks, review low-stock alerts and coordinate deliveries from one dashboard.",
    stack: ["Next.js", "React", "Supabase", "JWT"],
    images: [
      ["erp-1.png", "Operations dashboard"],
      ["erp-2.png", "Stock management in light mode"],
      ["erp-3.png", "Stock management in dark mode"],
    ],
  },
  {
    id: "bring-me",
    title: "Bring Me",
    category: "Food delivery",
    description: "A mobile app for finding restaurants, ordering food and following deliveries on a map. Firebase keeps order updates in sync between customers, vendors and drivers.",
    stack: ["Flutter", "Spring Boot", "Firebase", "Google Maps"],
    images: [["bring-me.png", "Onboarding, restaurant listings and order screens"]],
  },
  {
    id: "gymfit",
    title: "GymFit",
    category: "Gym management",
    description: "Gym staff can register members, log attendance and ring up sales. The same Flutter interface brings daily revenue and membership reports to phones, tablets and desktops.",
    stack: ["Flutter", "Dart", "Point of sale"],
    images: [["gymfit-1.png", "Membership and revenue trends"], ["gymfit-2.png", "Point of sale and shopping cart"]],
  },
  {
    id: "nexpos",
    title: "NexPOS",
    category: "Retail software",
    description: "A supermarket checkout system that keeps recording sales when the network goes down. It syncs transactions with Firebase once the connection returns.",
    stack: ["Flutter", "Firebase", "Offline sync"],
    images: [["nexpos-1.png", "Business insights dashboard"], ["nexpos-2.png", "Checkout and payment panel"]],
  },
];

export const recent: Project[] = [
  {
    id: "ariva",
    title: "ARIVA",
    category: "Travel planning",
    description: "A trip planner for Sri Lanka with 21 destinations. Travellers can explore the island through scrolling photo stories, choose activities and save a custom itinerary in their browser.",
    stack: ["React", "TypeScript", "Vite"],
    images: [["ariva.webp", "ARIVA travel planner home page"]],
    repo: "ariva2",
  },
  {
    id: "sol-futures",
    title: "SOL Futures Dashboard",
    category: "Machine learning",
    description: "A testnet dashboard for exploring SOL futures signals. I connected a React interface to a Python model so users can backtest strategies with different fees, intervals and risk settings.",
    stack: ["Python", "FastAPI", "React", "TypeScript"],
    images: [["sol.png", "Backtesting controls for SOL futures on the Binance testnet"]],
    repo: "ML-trading",
  },
];

export const experiments: Project[] = [
  {
    id: "youtube-downloader",
    title: "YouTube Downloader",
    category: "Command line",
    description: "A Python utility for downloading video streams from the command line using Pytube.",
    stack: ["Python", "Pytube"],
    images: [["opensource-python.webp", "Python video downloader illustration"]],
    repo: "youtube-downloader-python",
  },
  {
    id: "image2json",
    title: "Image2Json",
    category: "Java library",
    description: "A library that encodes images as Base64 strings for storage and transfer in JSON payloads.",
    stack: ["Java", "JSON", "Base64"],
    images: [["opensource-java.webp", "Java image conversion illustration"]],
    repo: "Image2Json-JAVA",
  },
  {
    id: "self-driving",
    title: "Self-Driving AI Model",
    category: "Computer vision",
    description: "An experimental neural network that uses visual input and reinforcement learning to navigate a simulated driving environment.",
    stack: ["Python", "Computer vision"],
    images: [["opensource-ai.webp", "Autonomous driving model illustration"]],
  },
];
