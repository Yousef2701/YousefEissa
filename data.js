// Edit your content here. Empty contact values are simply not shown.
const DATA = {
  // Contact details go here. phone and whatsapp: with country code, e.g. "+20 ...". linkedin and github: full URL.
  profile: { email: "yousefibrahemmahmoud@gmail.com", phone: "+966 574826953", whatsapp: "+966 574826953", linkedin: "https://www.linkedin.com/in/yousef-ibrahem-222bba288/", github: "", location: "", cvUrl: "" },
  // Empty channels show as "Not added yet". Set to false to hide them.
  showEmptyContacts: false,

  skills: [
    ["Network Technologies", "Addressing, segmentation and connectivity.", "IPv4,Subnetting,VLANs,Switching,Wireless,DHCP,Troubleshooting"],
    ["Low Current Systems", "Integrated systems for buildings.", "CCTV,IPTV,Sound,IP telephony,Access control,Smart home,Guest room systems"],
    ["IT & System Administration", "Users, servers and daily operations.", [["Windows Server & Infrastructure", ["Windows Server Administration", "Active Directory Domain Services (AD DS)", "Group Policy Management (GPO)", "DNS Server Management", "DHCP Server Management", "File Server Management", "Print Server Management", "Windows Server Roles & Features"]], ["Microsoft Infrastructure & Services", ["Microsoft Exchange Server Administration", "Microsoft 365 Administration", "User & Group Management", "Organizational Units (OU) Management", "Identity & Access Management"]], ["Backup & Disaster Recovery", ["Backup Management", "Backup & Restore Operations", "Disaster Recovery Fundamentals", "Data Recovery & Business Continuity"]], ["System Administration & Maintenance", ["Server Monitoring & Maintenance", "Server Troubleshooting", "User Account Administration", "Permissions & Access Control", "Windows Client Administration", "Remote Server Management"]], ["Virtualization & Automation", ["VMware Virtualization", "PowerShell"]]]],
    ["Network Design, Planning & Documentation", "Clear records for maintenance and handover.", [["Network Design & Architecture", ["LAN Network Design", "Network Topology Design", "Structured Cabling Design", "Network Device Placement"]], ["IP Addressing & Network Segmentation", ["IPv4 Addressing & Subnetting", "IP Addressing Plans", "VLAN Design & Segmentation"]], ["Network Documentation", ["Logical & Physical Network Diagrams", "Switch Port Mapping", "Rack Layout Documentation", "Cable Labeling & Documentation", "As-Built Network Documentation"]], ["Wireless Network Planning", ["Wi-Fi Network Planning", "Wireless Access Point Placement", "SSID Design & Configuration Planning", "Wi-Fi Coverage Planning", "Wireless Capacity Planning", "Wi-Fi Heatmap Design"]]]],
    ["Programming & Database", "Earlier work with business software.", "C#,ASP.NET Core,SQL,Entity Framework,Microsoft SQL Server,LINQ"]
  ],

  // Oldest first. After the start date, remove "upcoming" and update the wording.
  experience: [{"role": "ICT / Network & Low Current Engineer", "company": "Kayanat Real Estate Development", "dates": "July 2025 – December 2026", "summary": "Worked on the implementation and deployment of ICT infrastructure, Low Current Systems, and Smart Home solutions across multiple residential and hospitality projects.", "projects": [{"name": "Hotel Plaza", "main": true, "duties": ["Established network infrastructure, including structured cabling, network rack organization, cable labeling, VLAN segmentation, and IP addressing plans.", "Coordinated the deployment of Low Current Systems, including CCTV, Sound Systems, IPTV, IP Telephony, and Wireless Access Points.", "Implemented Smart Home Systems and Electronic Door Access solutions for hotel guest rooms."]}, {"name": "Villa 04", "duties": ["Implemented Smart Home Systems and Electronic Door Access solutions for residential villas.", "Assisted in deploying the CCTV surveillance system."]}, {"name": "Jarat El-Wadi Compound", "duties": ["Implemented the CCTV surveillance system across residential buildings, parking areas, and shared facilities throughout the compound."]}]}, {"role": "IT Supervisor", "company": "Ramada by Wyndham Hotel", "dates": "Upcoming position – starting January 2027", "upcoming": true, "summary": "Upcoming role: will be responsible for overseeing and managing the hotel’s entire IT department, ensuring the reliability, security, and efficient operation of its technology infrastructure and business systems.", "duties": ["Overall supervision and management of the hotel’s IT department.", "Managing IT infrastructure, network operations, and system administration.", "Overseeing Property Management System (PMS) operations and support.", "Supervising Point of Sale (POS) systems and related integrations.", "Managing hotel technology systems and IT services.", "Ensuring system availability, operational continuity, and technical support.", "Coordinating IT operations with hotel management and relevant departments.", "Supervising IT team activities and technical support operations."]}],

  // Real photos: put the file beside index.html and set image, e.g. image: "hotel-plaza.jpg" (16:10 works best).
  projects: [
  {
    "title": "Hotel Plaza",
    "tags": ["Network Infrastructure", "VLAN & IP Planning", "CCTV", "IPTV", "Smart Home"],
    "category": "Hospitality | ICT Infrastructure | Low Current Systems | Smart Home",
    "featured": true,
    "filters": [
      "Networking",
      "Low current",
      "Smart home",
      "CCTV"
    ],
    "description": "Implementation and deployment of ICT infrastructure, Low Current Systems, and Smart Home solutions for a hospitality project.",
    "scope": [
      "Established network infrastructure, including structured cabling, network rack organization, cable labeling, VLAN segmentation, and IP addressing plans.",
      "Coordinated the deployment of CCTV surveillance systems.",
      "Coordinated the deployment of Sound Systems and IPTV infrastructure.",
      "Coordinated IP Telephony and Wireless Access Point deployment.",
      "Implemented Smart Home Systems for hotel guest rooms.",
      "Implemented Electronic Door Access solutions for guest rooms."
    ],
    "importance": "The main and most comprehensive project in my experience at Kayanat Real Estate Development.",
    "image": ""
  },
  {
    "title": "Villa 04",
    "tags": ["Smart Home", "Door Access", "CCTV"],
    "category": "Residential | Smart Home | Security Systems",
    "filters": [
      "Low current",
      "Smart home",
      "CCTV"
    ],
    "description": "Deployment of Smart Home and Electronic Door Access solutions for residential villas.",
    "scope": [
      "Implemented Smart Home Systems.",
      "Implemented Electronic Door Access solutions.",
      "Assisted in deploying the CCTV surveillance system."
    ],
    "image": ""
  },
  {
    "title": "Jarat El-Wadi Compound",
    "tags": ["CCTV", "Parking Areas", "Common Facilities"],
    "category": "Residential Compound | CCTV | Security Systems",
    "filters": [
      "Low current",
      "CCTV"
    ],
    "description": "Implementation of a CCTV surveillance system covering residential buildings, parking areas, and shared facilities throughout the compound.",
    "scope": [
      "Implemented CCTV surveillance coverage across residential buildings.",
      "Deployed surveillance coverage for parking areas.",
      "Implemented surveillance coverage for shared and common facilities."
    ],
    "image": ""
  }
],

  services: [
    ["Network diagram design", "Clear physical and logical diagrams.", "Topology,Device relationships,Visio files"],
    ["IP addressing plan", "Structured subnet and VLAN allocation.", "Allocation tables,Gateways,DHCP and reservations"],
    ["Switch port mapping", "Documented ports for easier maintenance.", "Port tables,VLAN assignments,Labeling plan"],
    ["Wi-Fi coverage improvement", "Review coverage and access point placement.", "Assessment,Placement advice,Heatmaps where data allows"],
    ["VLAN segmentation planning", "Separate users, devices and systems.", "VLAN tables,Logical diagram,Inter-VLAN rules"],
    ["Network documentation", "Records for support and handover.", "Inventory,Rack records,Handover report"]
  ]
};
