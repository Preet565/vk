// Mock data for Virat Kohli Portfolio

export const heroData = {
  name: "Virat Kohli",
  title: "Cricket Legend | Former Indian Captain",
  tagline: "Chase Your Dreams with Passion",
  heroImage: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=1920&q=80",
  stats: {
    runs: 26000,
    centuries: 80,
    followers: 260,
    awards: 50
  }
};

export const careerTimeline = [
  {
    id: 1,
    year: "2008",
    title: "International Debut",
    description: "Made ODI debut against Sri Lanka, marking the beginning of a legendary career.",
    image: "https://images.unsplash.com/photo-1709134800864-15d9d04bc1f2?w=600&q=80",
    type: "milestone"
  },
  {
    id: 2,
    year: "2011",
    title: "World Cup Victory",
    description: "Part of the team that won the ICC Cricket World Cup, fulfilling a childhood dream.",
    image: "https://images.unsplash.com/photo-1685541000847-f764510e2175?w=600&q=80",
    type: "achievement"
  },
  {
    id: 3,
    year: "2013",
    title: "Rise to Stardom",
    description: "Established as one of the best batsmen with consistent performances across formats.",
    image: "https://images.unsplash.com/photo-1709134800935-d00e89d5b8e3?w=600&q=80",
    type: "milestone"
  },
  {
    id: 4,
    year: "2017",
    title: "Captain of India",
    description: "Became full-time captain across all formats, leading India to new heights.",
    image: "https://images.unsplash.com/photo-1659081427664-be2a556ea019?w=600&q=80",
    type: "leadership"
  },
  {
    id: 5,
    year: "2019",
    title: "Records Galore",
    description: "Fastest to 20,000 international runs and multiple batting records.",
    image: "https://images.unsplash.com/photo-1709134800927-6c0ba3c65919?w=600&q=80",
    type: "achievement"
  },
  {
    id: 6,
    year: "2023",
    title: "Continuing Legacy",
    description: "Breaking records and inspiring millions with dedication and excellence.",
    image: "https://images.pexels.com/photos/10469894/pexels-photo-10469894.jpeg?w=600&q=80",
    type: "milestone"
  }
];

export const achievements = [
  {
    id: 1,
    title: "ICC ODI Player of the Year",
    year: "2012, 2017, 2018",
    icon: "Trophy"
  },
  {
    id: 2,
    title: "Sir Garfield Sobers Trophy",
    year: "2017, 2018",
    icon: "Award"
  },
  {
    id: 3,
    title: "Rajiv Gandhi Khel Ratna",
    year: "2018",
    icon: "Medal"
  },
  {
    id: 4,
    title: "Padma Shri",
    year: "2017",
    icon: "Star"
  },
  {
    id: 5,
    title: "Arjuna Award",
    year: "2013",
    icon: "Award"
  },
  {
    id: 6,
    title: "ICC Test Player of the Year",
    year: "2018",
    icon: "Trophy"
  }
];

export const statsData = {
  batting: {
    ODI: {
      matches: 274,
      runs: 13906,
      average: 58.18,
      hundreds: 50,
      fifties: 72
    },
    Test: {
      matches: 111,
      runs: 8676,
      average: 49.29,
      hundreds: 29,
      fifties: 30
    },
    T20I: {
      matches: 115,
      runs: 4008,
      average: 52.73,
      hundreds: 1,
      fifties: 37
    }
  }
};

export const galleryData = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=800&q=80",
    category: "action",
    year: "2023",
    title: "Power Batting"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1709134800864-15d9d04bc1f2?w=800&q=80",
    category: "action",
    year: "2022",
    title: "Perfect Shot"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1709134800935-d00e89d5b8e3?w=800&q=80",
    category: "portrait",
    year: "2023",
    title: "Ready to Strike"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1709134800927-6c0ba3c65919?w=800&q=80",
    category: "action",
    year: "2022",
    title: "Follow Through"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1685541000847-f764510e2175?w=800&q=80",
    category: "match",
    year: "2021",
    title: "Match Day"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1659081427664-be2a556ea019?w=800&q=80",
    category: "portrait",
    year: "2023",
    title: "Champion Stance"
  },
  {
    id: 7,
    url: "https://images.pexels.com/photos/10469894/pexels-photo-10469894.jpeg?w=800&q=80",
    category: "match",
    year: "2022",
    title: "Game On"
  },
  {
    id: 8,
    url: "https://images.pexels.com/photos/31131695/pexels-photo-31131695.jpeg?w=800&q=80",
    category: "team",
    year: "2021",
    title: "Team Spirit"
  }
];

export const socialLinks = {
  twitter: "https://twitter.com/imVkohli",
  instagram: "https://instagram.com/virat.kohli",
  facebook: "https://facebook.com/virat.kohli"
};

export const translations = {
  en: {
    nav: {
      home: "Home",
      career: "Career",
      stats: "Stats",
      gallery: "Gallery",
      fanZone: "Fan Zone"
    },
    hero: {
      runs: "International Runs",
      centuries: "Centuries",
      followers: "Million Followers",
      awards: "Major Awards"
    },
    career: {
      title: "Career Journey",
      subtitle: "Milestones that defined a legend"
    },
    stats: {
      title: "Career Statistics",
      subtitle: "Numbers that tell the story"
    },
    gallery: {
      title: "Media Gallery",
      subtitle: "Moments captured in time",
      all: "All",
      action: "Action",
      portrait: "Portrait",
      match: "Match",
      team: "Team"
    },
    fanZone: {
      title: "Fan Zone",
      subtitle: "Connect with the legend",
      namePlaceholder: "Your Name",
      emailPlaceholder: "Your Email",
      messagePlaceholder: "Your Message to Virat",
      submit: "Send Message"
    }
  },
  hi: {
    nav: {
      home: "होम",
      career: "करियर",
      stats: "आंकड़े",
      gallery: "गैलरी",
      fanZone: "फैन ज़ोन"
    },
    hero: {
      runs: "अंतर्राष्ट्रीय रन",
      centuries: "शतक",
      followers: "मिलियन फॉलोअर्स",
      awards: "प्रमुख पुरस्कार"
    },
    career: {
      title: "करियर यात्रा",
      subtitle: "उपलब्धियां जिन्होंने इतिहास रचा"
    },
    stats: {
      title: "करियर आंकड़े",
      subtitle: "संख्याएं जो कहानी बयां करती हैं"
    },
    gallery: {
      title: "मीडिया गैलरी",
      subtitle: "समय में कैद किए गए पल",
      all: "सभी",
      action: "एक्शन",
      portrait: "पोर्ट्रेट",
      match: "मैच",
      team: "टीम"
    },
    fanZone: {
      title: "फैन ज़ोन",
      subtitle: "महानायक से जुड़ें",
      namePlaceholder: "आपका नाम",
      emailPlaceholder: "आपका ईमेल",
      messagePlaceholder: "विराट के लिए आपका संदेश",
      submit: "संदेश भेजें"
    }
  }
};