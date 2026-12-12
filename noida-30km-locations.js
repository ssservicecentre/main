(function () {
  const noidaSectors = Array.from({ length: 168 }, (_, idx) => idx + 1)
    .filter((n) => n !== 13)
    .map((n) => `Sector ${n}`);

  const subSectors = [
    "Sector 14A", "Sector 15A", "Sector 16A", "Sector 16B", "Sector 25A", "Sector 38A",
    "Sector 62A", "Sector 63A", "Sector 93A", "Sector 93B", "Sector 140A", "Sector 143A", "Sector 143B", "Sector 167B"
  ];

  const gnoidaSectors = [
    "Alpha 1", "Alpha 2", "Beta 1", "Beta 2", "Gamma 1", "Gamma 2",
    "Delta 1", "Delta 2", "Delta 3", "Eta 1", "Eta 2", "Zeta 1", "Zeta 2",
    "Theta 1", "Theta 2", "Mu 1", "Mu 2", "Omicron 1", "Omicron 1A", "Omicron 2", "Omicron 3",
    "Pi 1", "Pi 2", "Rho 1", "Rho 2", "Sigma 1", "Sigma 2", "Sigma 3", "Sigma 4",
    "Chi 1", "Chi 2", "Chi 3", "Chi 4", "Chi 5", "Phi 1", "Phi 2", "Phi 3", "Phi 4",
    "Psi 1", "Psi 2", "Omega 1", "Omega 2", "Knowledge Park 1", "Knowledge Park 2",
    "Knowledge Park 3", "Knowledge Park 4", "Knowledge Park 5",
    "Techzone 2", "Techzone 4", "Techzone 7",
    "Ecotech 1", "Ecotech 2", "Ecotech 3", "Ecotech 6", "Ecotech 7", "Ecotech 8",
    "Ecotech 9", "Ecotech 10", "Ecotech 11", "Ecotech 12"
  ];

  const hubs = [
    "Harola", "Nithari", "Morna", "Gijhore", "Hoshiarpur", "Mamura", "Chhijarsi", "Bhangel",
    "Salarpur", "Barola", "Chhalera", "Sadarpur", "Agahpur", "Sarfabad", "Sorkha", "Kakrala",
    "Garhi Chaukhandi", "Chaukhandi", "Behlolpur", "Yusufpur Chak Saberi", "Shahberi",
    "Atta Market", "Botanical Garden", "Noida City Centre", "Film City", "Gaur City 1", "Gaur City 2",
    "Gaur Chowk", "Char Murti Chowk", "Ek Murti Chowk", "Iteda", "Bisrakh", "Chhapraula",
    "Dhoom Manikpur", "Badalpur", "Achheja", "Patwari", "Haibatpur", "Surajpur", "Kasna",
    "Pari Chowk", "Swarn Nagri", "Jagat Farm", "Dadri", "Luharli", "Dujana", "Dankaur",
    "Khora Colony", "Indirapuram", "Vaishali", "Vasundhara", "Kaushambi", "Raj Nagar Extension",
    "Raj Nagar", "Kavi Nagar", "Vijay Nagar", "Pratap Vihar", "Siddharth Vihar", "Sahibabad",
    "Mohan Nagar", "Loni", "Ankur Vihar", "Govindpuram", "Crossings Republik",
    "Mayur Vihar Phase 1", "Mayur Vihar Phase 2", "Mayur Vihar Phase 3", "Patparganj", "IP Extension",
    "Laxmi Nagar", "Preet Vihar", "Anand Vihar", "Vivek Vihar", "Dilshad Garden", "Shahdara",
    "Noida Extension", "Gejha", "Yakubpur", "Basi Bahuddin Nagar", "Parthala Chowk", "Kulesara",
    "Rajat Vihar", "Shramik Kunj", "Shatabdi Vihar", "Kendriya Vihar", "Jalvayu Vihar", "Arun Vihar",
    "Naya Bans", "Jhundpura", "Nagla Nagli", "Nagla Charandas", "Asagarpur", "Wajidpur", "Sultanpur",
    "Raipur Khadar", "Tilapta", "Malakpur", "Devla", "Aimnabad", "Jalpura", "Chauganpur",
    "Dabra", "Junpat", "Makoda", "Pali", "Bhola Rawal", "Sunpura", "Girdharpur", "Kheda Dharampura",
    "Duryai", "Milak Lachhi", "Sadopur", "Roza Jalalpur", "Roza Yakubpur", "Chipiyana",
    "Chithera", "Beel Akbarpur", "Kathera", "Kot", "Bishnuli", "Palla", "Bodaki", "Ajaibpur",
    "Chholas", "Jarcha", "Bilaspur Greater Noida", "Rabupura", "Murshadpur", "Ghanghola",
    "Sirsa", "Luksar", "Khanpur", "Ghori Bachhera", "Sakipur", "Aichhar", "Rampur", "Dhanda"
  ];

  const bases = Array.from(new Set([...noidaSectors, ...subSectors, ...gnoidaSectors, ...hubs]));

  const suffixes = [
    "", "Block A", "Block B", "Block C", "Block D", "Block E", "Block F", "Block G", "Block H",
    "Pocket 1", "Pocket 2", "Pocket 3", "Pocket 4", "Main Market", "Near Metro Station",
    "Phase 1", "Phase 2", "Extension", "RWA Society", "Service Lane", "Industrial Area",
    "Residential Enclave", "Green Belt", "Chowk", "Bus Stand", "Main Road", "C-Block Market",
    "D-Block Market", "A-Block", "B-Block", "E-Block", "F-Block", "G-Block", "H-Block",
    "Sector Road", "Inner Marg", "Outer Marg", "Pocket A", "Pocket B", "Pocket C", "Pocket D"
  ];

  const seen = new Set();
  const result = [];

  for (const base of bases) {
    for (const sfx of suffixes) {
      const label = `${base} ${sfx}`.trim();
      if (!seen.has(label)) {
        seen.add(label);
        result.push(label);
      }
    }
  }

  window.NOIDA_30KM_LOCATIONS = result;
})();
