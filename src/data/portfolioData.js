export const portfolioData = {
  personal: {
    name: "LIVIN RAJ P",
    title: "Data Analyst",
    subtitle: "Data Analyst | CSE Graduate",
    tagline: "Turning data into meaningful insights through Python, SQL, Power BI and data visualization.",
    location: "Tamil Nadu, India",
    educationShort: "B.E. Computer Science and Engineering",
    availability: "Available for Data Analyst roles",
    summary: "Detail-oriented Data Analyst with experience in Python, SQL, and Power BI. Skilled in data cleaning, visualization, and real-time data analysis using IoT systems to deliver actionable insight."
  },

  about: {
    title: "About Me",
    description: "I am a detail-oriented Data Analyst with a strong technical foundation in Computer Science and Engineering. My focus centers on transforming complex raw data into clear, actionable business intelligence through data cleaning, transformation, and visual reporting.",
    specialties: [
      {
        title: "Data Analytics",
        description: "Transforming raw data into actionable decision-making metrics through end-to-end analysis."
      },
      {
        title: "Python & SQL",
        description: "Querying relational databases, structuring data pipelines, and performing statistical data processing."
      },
      {
        title: "Power BI & Excel",
        description: "Designing dynamic visual dashboards, KPI reporting tools, and trend analysis charts."
      },
      {
        title: "IoT & Real-Time Data",
        description: "Connecting embedded sensors (ESP32) for live data collection, monitoring, and remote tracking."
      }
    ]
  },

  skills: {
    categories: [
      {
        id: "programming",
        name: "Programming",
        description: "Core languages used for data extraction, scripting, and pipeline processing.",
        skills: [
          { name: "Python", icon: "Code2", level: "Proficient", highlight: "Data cleaning, scripts & processing" },
          { name: "SQL", icon: "Database", level: "Proficient", highlight: "Relational queries & data extraction" }
        ]
      },
      {
        id: "analytics",
        name: "Analytics & BI",
        description: "Industry-standard business intelligence and dashboard reporting tools.",
        skills: [
          { name: "Power BI", icon: "BarChart3", level: "Proficient", highlight: "Interactive dashboard creation" },
          { name: "Excel", icon: "FileSpreadsheet", level: "Proficient", highlight: "Spreadsheet modeling & insights" }
        ]
      },
      {
        id: "techniques",
        name: "Techniques",
        description: "Key methodologies applied across analytical workflows.",
        skills: [
          { name: "Data Cleaning", icon: "Filter", level: "Specialized", highlight: "Sanitizing, filtering & handling missing data" },
          { name: "Data Visualization", icon: "PieChart", level: "Specialized", highlight: "Trend analysis, visual charts & reporting" }
        ]
      },
      {
        id: "technology",
        name: "Technology",
        description: "Hardware interfacing and telemetry data acquisition.",
        skills: [
          { name: "IoT", icon: "Cpu", level: "Applied", highlight: "Real-time telemetry & remote monitoring" },
          { name: "Embedded Systems", icon: "CircuitBoard", level: "Applied", highlight: "Microcontroller integration & sensor telemetry" }
        ]
      }
    ]
  },

  experience: [
    {
      id: "j-click",
      role: "Data Analytics Intern",
      company: "J Click Solutions",
      location: "Nagercoil",
      period: "Jan 2026 – Apr 2026",
      type: "Internship",
      current: false,
      responsibilities: [
        "Data cleaning",
        "Data transformation",
        "Dashboard creation using Power BI and Excel",
        "Generated insights to support business decisions"
      ],
      technologies: ["Power BI", "Excel", "Data Cleaning", "Data Transformation"]
    },
    {
      id: "tansam",
      role: "Data Analytics Intern",
      company: "TANSAM (Tamilnadu Smart and Advanced Manufacturing)",
      location: "Chennai",
      period: "Internship Experience",
      type: "Internship",
      current: false,
      responsibilities: [
        "Data analytics internship engagement with Tamilnadu Smart and Advanced Manufacturing (TANSAM), Chennai."
      ],
      technologies: ["Data Analytics", "Data Processing", "Industry 4.0"]
    }
  ],

  projects: [
    {
      id: "sales-data-analysis",
      title: "Sales Data Analysis",
      category: "Data Analytics & BI",
      tagline: "End-to-end dataset processing and trend reporting",
      description: "Analyzed datasets using Python and SQL and built dashboards and reports for trend analysis.",
      keyPoints: [
        "Processed and cleaned datasets using Python & SQL",
        "Built dynamic dashboards and analytical reports for trend analysis",
        "Derived actionable insights to identify patterns and performance indicators"
      ],
      technologies: ["Python", "SQL", "Power BI", "Excel"],
      demoType: "sales-dashboard",
      sampleMetrics: [
        { label: "Data Pipeline", value: "Python & SQL" },
        { label: "Dashboarding", value: "Power BI" },
        { label: "Focus", value: "Trend Analysis" }
      ]
    },
    {
      id: "water-level-monitoring",
      title: "Water Level Monitoring System",
      category: "IoT & Real-Time Analytics",
      tagline: "Live telemetry and sensor data processing",
      description: "Real-time water level monitoring using ESP32 and an ultrasonic sensor, with live data collection and analysis for remote tracking.",
      keyPoints: [
        "Real-time water level monitoring using ESP32 microcontroller and ultrasonic sensor",
        "Collected and analyzed live sensor data for remote tracking and metrics",
        "Engineered sensor data logging for continuous live tracking"
      ],
      technologies: ["ESP32", "Ultrasonic Sensor", "IoT", "Embedded Systems"],
      demoType: "iot-monitor",
      sampleMetrics: [
        { label: "Controller", value: "ESP32" },
        { label: "Sensor", value: "Ultrasonic" },
        { label: "Monitoring", value: "Real-Time" }
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Computer Science and Engineering",
      institution: "Annai Vailankanni College of Engineering",
      location: "Kanniyakumari",
      period: "2022–2026",
      score: "8.78% (8.78 CGPA)",
      highlights: [
        "Recognized for strong academic performance in Computer Science and Engineering",
        "Core coursework in Database Management, Python Programming, Data Structures, and IoT Systems",
        "Recipient of Best Outgoing Student Award (2022–2026)"
      ]
    }
  ],

  achievements: [
    {
      title: "Best Outgoing Student Award",
      period: "2022–2026",
      institution: "Annai Vailankanni College of Engineering",
      description: "Recognized for academic excellence and overall performance across the 2022–2026 Computer Science & Engineering degree program."
    }
  ],

  contact: {
    title: "Let's Work Together",
    subtitle: "Have a project, opportunity, or collaboration in mind? Feel free to get in touch.",
    location: "Kanniyakumari / Tamil Nadu, India",
    whatsappNumber: "919345084535",
    availabilityBadge: "Open to Data Analyst Roles",
    note: "Feel free to submit a message or connect directly via WhatsApp."
  }
};
