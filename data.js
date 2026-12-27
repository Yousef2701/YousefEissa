// Edit your content here. Empty contact values are simply not shown.
const DATA = {
  profile: { email: "", linkedin: "", whatsapp: "", github: "", location: "", cvUrl: "" },
  formEndpoint: "", // e.g. your Formspree URL. Never put secret keys here.

  skills: [
    ["Network infrastructure", "Addressing, segmentation and connectivity.", "IPv4,Subnetting,VLANs,Switching,Wireless,DHCP,Troubleshooting"],
    ["Low current systems", "Integrated systems for buildings.", "CCTV,IPTV,Sound,IP telephony,Access control,Smart home,Guest room systems"],
    ["IT and system administration", "Users, servers and daily operations.", "Windows Server,Active Directory,Microsoft 365,Virtualization,Backup"],
    ["Network design and documentation", "Clear records for maintenance and handover.", "Visio,Network diagrams,IP plans,Port mapping,Rack documentation,Labeling"],
    ["Development background", "Earlier work with business software.", "C#,ASP.NET Core,SQL,Entity Framework,Odoo,LINQ"]
  ],

  // Oldest first. Replace with verified records. dates: "Month YYYY – Month YYYY"
  experience: ["Software development", "Odoo development", "IT and system administration", "ICT, network and low current engineering"].map(role => ({
    role, company: "Company name (to add)", dates: "Dates to add", summary: "Summary to add.", duties: [], tech: []
  })),

  // Optional photo per project: image: "hotel.jpg" (licensed, representative).
  // "scope" is the areas to confirm, not a claim of sole ownership.
  projects: [
    { title: "Hotel Plaza", description: "Network infrastructure and integrated low current systems for a hotel.",
      image: "https://images.pexels.com/photos/2425567/pexels-photo-2425567.jpeg?auto=compress&cs=tinysrgb&w=1200", imageAlt: "Network cables plugged into a patch panel", category: "Network infrastructure and low current systems", filters: ["Networking", "Low current", "Smart home", "CCTV"], featured: true,
      scope: ["Network setup and cable pulling", "Rack organization and labeling", "VLANs and IP addressing", "CCTV, sound, IPTV and IP telephony", "Wireless access points", "Smart home and guest room access", "Technical coordination"] },
    { title: "Villa 04", description: "Smart home and villa access systems, with CCTV assistance.",
      image: "https://images.pexels.com/photos/16423103/pexels-photo-16423103.jpeg?auto=compress&cs=tinysrgb&w=1200", imageAlt: "A hand using a tablet to control a smart home system", category: "Smart home and access control", filters: ["Low current", "Smart home", "CCTV"], scope: ["Smart home systems", "Villa access systems", "CCTV assistance"] },
    { title: "Jarat El-Wadi Compound", description: "CCTV setup and camera infrastructure for a compound.",
      image: "https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=1200", imageAlt: "Two surveillance cameras on a concrete wall", category: "CCTV infrastructure", filters: ["Low current", "CCTV"], scope: ["CCTV setup", "Camera infrastructure"] }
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
