import { grok_exports, React } from "./runtime.js";
const {
  BackToTop, Button, Callout, Floating, Grid, Image, LinkCards, Page, Properties,
  Section, Segmented, Status, Table, Text, useEffect, useGrokTheme, useMemo, useRef, useState
} = grok_exports;




















const MAP = "asset:sky-map-base.jpg";
const SEASON_LABELS = [
  ["Fall", 13.8, "#f0b39c"],
  ["Summer", 27.8, "#ffd49a"],
  ["Spring", 47.8, "#a6e3c0"],
  ["Winter", 67.8, "#9fc0ff"],
  ["Fall", 84.8, "#f0b39c"]
];
const HERO_SHEETS = [
  "asset:site-heroes.jpg",
  "asset:leo-triplet.jpg",
  "asset:home-map-hero.jpg",
  "asset:img-h3.jpg",
  "asset:img-h4.jpg",
  "asset:img-h5.jpg",
  "asset:img-h6.jpg",
  "asset:img-solar.jpg"
];
const HERO_WH = [
  [5206, 7808],
  [5183, 8578],
  [5206, 6054],
  [5206, 3482],
  [5206, 5216],
  [5206, 8764],
  [5206, 7939],
  [5206, 8254]
];
const HERO_REC = {
  "cygnus-wall": [0, 2, 2, 2600, 2600],
  "m33-29h": [0, 2604, 2, 2600, 2600],
  "butterfly": [0, 2, 2604, 2600, 2600],
  "ngc7822": [0, 2604, 2604, 2591, 2600],
  "pacman": [0, 2, 5206, 2577, 2600],
  "m51": [1, 2, 2, 2577, 2600],
  "soul-part": [1, 2581, 2, 2600, 2574],
  "dark-shark": [1, 2, 2604, 2573, 2600],
  "jellyfish": [1, 2577, 2604, 2600, 2551],
  "leo-triplet": [1, 2, 5206, 2518, 2600],
  "comet-a3": [1, 2522, 5206, 2600, 1971],
  "moon-0504": [1, 2, 7808, 1280, 720],
  "jupiter": [1, 1284, 7808, 1024, 768],
  "pelican-hubble": [2, 2, 2, 2528, 2600],
  "m13": [2, 2532, 2, 2600, 1773],
  "elephants-trunk": [2, 2, 2604, 2600, 1738],
  "crescent": [2, 2604, 2604, 2600, 1738],
  "markarian": [2, 2, 4344, 2600, 1708],
  "soul-foraxx": [3, 2, 2, 2600, 1738],
  "pleiades": [3, 2604, 2, 2600, 1738],
  "double-cluster": [3, 2, 1742, 2600, 1738],
  "m31-13h": [3, 2604, 1742, 2600, 1738],
  "lion": [4, 2, 2, 2600, 1738],
  "cone": [4, 2604, 2, 2600, 1737],
  "ghost": [4, 2, 1742, 2600, 1736],
  "rosette": [4, 2604, 1742, 2600, 1735],
  "fireworks": [4, 2, 3480, 2600, 1734],
  "stephans-quintet": [4, 2604, 3480, 2600, 1712],
  "iris": [5, 2, 2, 2600, 1733],
  "western-veil": [5, 2604, 2, 2600, 1713],
  "ngc4565": [5, 2, 1737, 2600, 1702],
  "moon-single": [5, 2604, 1737, 2600, 1692],
  "dumbbell": [5, 2, 3441, 2600, 1689],
  "whale-crowbar": [5, 2604, 3441, 2600, 1675],
  "comet-lemmon": [5, 2, 5132, 2600, 1628],
  "wizard": [5, 2604, 5132, 2600, 1618],
  "m94": [5, 2, 6762, 2600, 1613],
  "lunar-eclipse": [5, 2604, 6762, 2e3, 2e3],
  "tadpoles": [6, 2, 2, 2600, 1612],
  "eagle": [6, 2604, 2, 2600, 1610],
  "bodes-cigar": [6, 2, 1616, 2600, 1529],
  "silver-needle": [6, 2604, 1616, 2600, 1418],
  "soul": [6, 2, 3147, 2e3, 1337],
  "m31": [6, 2004, 3147, 2e3, 1337],
  "m97": [6, 2, 4486, 2e3, 1337],
  "heart": [6, 2004, 4486, 2e3, 1327],
  "moon-911": [6, 2, 5825, 1920, 1059],
  "moon-relief": [6, 1924, 5825, 1920, 1059],
  "tycho": [6, 2, 6886, 1894, 1051],
  "eclipse-totality": [7, 2, 2, 2600, 1462],
  "eclipse-prominences": [7, 2604, 2, 2600, 1462],
  "eclipse-partial": [7, 2, 1466, 2600, 1462],
  "sun-whitelight": [7, 2, 3496, 2360, 2152],
  horsehead: [7, 2, 5652, 2554, 2600],
  m42: [7, 2558, 5652, 2600, 1738]
};
const THUMB_SHEETS = [
  "asset:site-thumbs.jpg",
  "asset:img-t1.jpg",
  "asset:img-solar.jpg"
];
const THUMB_WH = [
  [2006, 12800],
  [2604, 7689],
  [5206, 8254]
];
const FLY_SHEET = "asset:img-t1.jpg";
const FLY_ATLAS = { sw: 2604, sh: 7689, x: 2, y: 6225, w: 2600, h: 1462 };
const FLY_MS = 14e3;
const FLY_N = 2200;
const FLY_N_PHONE = 900;
const FLY_N_TABLET = 1600;
const FLY_TUNE = {
  focal: 1.05,
  nearZ: 0.22,
  zSpeed: 0.1,
  nebulaGrow: 0.12
};
const THUMB_REC = {
  "lunar-eclipse": [0, 2, 2, 1e3, 1e3],
  "cygnus-wall": [0, 1004, 2, 1e3, 1e3],
  "m33-29h": [0, 2, 1004, 1e3, 1e3],
  "butterfly": [0, 1004, 1004, 1e3, 1e3],
  "ngc7822": [0, 2, 2006, 997, 1e3],
  "pacman": [0, 1001, 2006, 991, 1e3],
  "m51": [0, 2, 3008, 991, 1e3],
  "soul-part": [0, 995, 3008, 1e3, 990],
  "dark-shark": [0, 2, 4010, 990, 1e3],
  "jellyfish": [0, 994, 4010, 1e3, 981],
  "pelican-hubble": [0, 2, 5012, 972, 1e3],
  "leo-triplet": [0, 976, 5012, 968, 1e3],
  "comet-a3": [0, 2, 6014, 1e3, 758],
  "jupiter": [0, 1004, 6014, 1e3, 750],
  "m13": [0, 2, 6774, 1e3, 682],
  "soul": [0, 1004, 6774, 1e3, 668],
  "m31": [0, 2, 7458, 1e3, 668],
  "m97": [0, 1004, 7458, 1e3, 668],
  "elephants-trunk": [0, 2, 8128, 1e3, 668],
  "crescent": [0, 1004, 8128, 1e3, 668],
  "soul-foraxx": [0, 2, 8798, 1e3, 668],
  "cone": [0, 1004, 8798, 1e3, 668],
  "pleiades": [0, 2, 9468, 1e3, 668],
  "double-cluster": [0, 1004, 9468, 1e3, 668],
  "m31-13h": [0, 2, 10138, 1e3, 668],
  "ghost": [0, 1004, 10138, 1e3, 668],
  "lion": [0, 2, 10808, 1e3, 668],
  "rosette": [0, 1004, 10808, 1e3, 667],
  "iris": [0, 2, 11478, 1e3, 667],
  "markarian": [0, 1004, 11478, 1e3, 657],
  "moon-single": [0, 2, 12147, 1e3, 651],
  "fireworks": [1, 2, 2, 1e3, 667],
  "heart": [1, 1004, 2, 1e3, 664],
  "western-veil": [1, 2, 671, 1e3, 659],
  "stephans-quintet": [1, 1004, 671, 1e3, 658],
  "ngc4565": [1, 2, 1332, 1e3, 654],
  "dumbbell": [1, 1004, 1332, 1e3, 650],
  "whale-crowbar": [1, 2, 1988, 1e3, 644],
  "comet-lemmon": [1, 1004, 1988, 1e3, 626],
  "wizard": [1, 2, 2634, 1e3, 622],
  "tadpoles": [1, 1004, 2634, 1e3, 620],
  "m94": [1, 2, 3258, 1e3, 620],
  "eagle": [1, 1004, 3258, 1e3, 619],
  "bodes-cigar": [1, 2, 3880, 1e3, 588],
  "moon-0504": [1, 1004, 3880, 1e3, 562],
  "tycho": [1, 2, 4470, 1e3, 555],
  "moon-911": [1, 1004, 4470, 1e3, 552],
  "moon-relief": [1, 2, 5027, 1e3, 552],
  "silver-needle": [1, 1004, 5027, 1e3, 545],
  "saturn": [1, 2, 5583, 981, 638],
  "eclipse-totality": [2, 2, 2930, 1e3, 562],
  "eclipse-prominences": [2, 1004, 2930, 1e3, 562],
  "eclipse-partial": [2, 2006, 2930, 1e3, 562],
  "sun-whitelight": [2, 2, 3496, 2360, 2152],
  horsehead: [2, 2364, 3498, 982, 1e3],
  m42: [2, 3348, 3498, 1e3, 668]
};
const EQ_EXTRA_WH = [2469, 1612];
const ASKAR = "";
const C8 = "";
const N6 = "";
const SPECS = "";
const EQUIP_GROUPS = ["Telescopes", "Planetary setup", "Mount", "Cameras", "Guiding", "Control", "Focuser", "Filters"];
// Distance from Earth. Deep-sky values are light-years. The Sun, Moon, and
// planets are miles. Comets are omitted on purpose. Sources are noted in the report.
const DISTANCE = {
  m42: "1,344 light-years",
  horsehead: "1,375 light-years",
  "horsehead-foraxx": "1,375 light-years",
  soul: "6,500 light-years",
  "soul-foraxx": "6,500 light-years",
  "soul-part": "6,500 light-years",
  heart: "7,500 light-years",
  "heart-mel15": "7,500 light-years",
  pacman: "9,500 light-years",
  "pacman-alt": "9,500 light-years",
  "pacman-foraxx": "9,500 light-years",
  "elephants-trunk": "2,450 light-years",
  "elephants-alt": "2,450 light-years",
  iris: "1,400 light-years",
  eagle: "7,000 light-years",
  "eagle-drizzle": "7,000 light-years",
  m101: "21 million light-years",
  m13: "25,000 light-years",
  dumbbell: "1,200 light-years",
  pleiades: "445 light-years",
  m51: "31 million light-years",
  "bodes-cigar": "11.6 million light-years",
  "bodes-110926": "11.6 million light-years",
  m31: "2.56 million light-years",
  "m31-13h": "2.56 million light-years",
  "m33-29h": "2.64 million light-years",
  "silver-needle": "14 million light-years",
  "whale-crowbar": "25\u201330 million light-years",
  m94: "16 million light-years",
  fireworks: "25 million light-years (NGC 6946); 3,860 light-years (NGC 6939)",
  "fireworks-wide": "25 million light-years (NGC 6946); 3,860 light-years (NGC 6939)",
  "stephans-quintet": "40 million (NGC 7331, NGC 7320) to 290 million light-years (the Quintet)",
  markarian: "55 million light-years",
  "draco-trio": "100\u2013140 million light-years",
  ngc4565: "40 million light-years",
  "leo-triplet": "35 million light-years",
  lion: "10,000\u201312,000 light-years",
  "western-veil": "2,400 light-years",
  jellyfish: "5,000 light-years",
  rosette: "5,200 light-years",
  crescent: "5,650 light-years (NGC 6888); 5,400 light-years (Soap Bubble)",
  "cygnus-wall": "2,590 light-years",
  "pelican-hubble": "2,590 light-years",
  "pelican-foraxx": "2,590 light-years",
  cone: "2,350 light-years",
  tadpoles: "12,400 light-years",
  wizard: "8,700 light-years",
  "wizard-foraxx": "8,700 light-years",
  "double-cluster": "8,100 light-years",
  m97: "2,600 light-years (M97); 46 million light-years (M108)",
  ghost: "550 light-years",
  "dark-shark": "1,080\u20131,230 light-years",
  "shark-trad": "1,080\u20131,230 light-years",
  butterfly: "4,900 light-years",
  "butterfly-foraxx": "4,900 light-years",
  ngc7822: "3,000 light-years",
  "ngc7822-foraxx": "3,000 light-years",
  "ngc7822-question": "3,000 light-years",
  "moon-single": "238,900 miles",
  "lunar-eclipse": "238,900 miles",
  "moon-911": "238,900 miles",
  "moon-relief": "238,900 miles",
  tycho: "238,900 miles",
  "moon-0504": "238,900 miles",
  "moon-crescent": "238,900 miles",
  "moon-022826": "238,900 miles",
  "moon-102326": "238,900 miles",
  "eclipse-totality": "93 million miles",
  "eclipse-prominences": "93 million miles",
  "eclipse-partial": "93 million miles",
  "sun-whitelight": "93 million miles",
  jupiter: "on 12 Dec 2023, 392 million miles",
  "jupiter-111323": "on 13 Nov 2023, 372 million miles",
  saturn: "749 million\u20131.03 billion miles",
  "saturn-auto": "749 million\u20131.03 billion miles",
  "saturn-rgb": "749 million\u20131.03 billion miles"
};
function tipDistance(ids) {
  const vals = [];
  for (let i = 0; i < ids.length; i++) {
    const d = DISTANCE[ids[i]];
    if (d && vals.indexOf(d) < 0) vals.push(d);
  }
  return vals.join(" · ");
}
const DISTANCE_RECORD = {
  m31: {
    catalog: "McConnachie et al. 2005, MNRAS 356, 979",
    distance: "2.56 million light-years",
    recorded: "21 January 2005"
  },
  "m31-13h": {
    catalog: "McConnachie et al. 2005, MNRAS 356, 979",
    distance: "2.56 million light-years",
    recorded: "21 January 2005"
  },
  "m33-29h": {
    catalog: "McConnachie et al. 2005, MNRAS 356, 979",
    distance: "2.64 million light-years",
    recorded: "21 January 2005"
  }
};
const FACTS = {
  soul: "The Soul Nebula (IC 1848, Sh2-199) is a large emission nebula in Cassiopeia.",
  "soul-foraxx": "The Soul Nebula (IC 1848, Sh2-199) is a large emission nebula in Cassiopeia.",
  "soul-part": "IC 1871 is a bright rim of ionized gas along the western side of the Soul Nebula.",
  heart: "The Heart Nebula (IC 1805, Sh2-190) is an emission nebula in Cassiopeia, often paired with the nearby Soul.",
  m31: "The Andromeda Galaxy (M31) is the nearest major spiral to the Milky Way, about 2.5 million light-years away.",
  "m31-13h": "The Andromeda Galaxy (M31) is the nearest major spiral to the Milky Way, about 2.5 million light-years away.",
  m97: "M97, the Owl Nebula, is a planetary nebula in Ursa Major; M108, the Surfboard Galaxy, is a nearby edge-on spiral in the same field.",
  rosette: "The Rosette Nebula (NGC 2237) is a large star-forming region in Monoceros, surrounding the open cluster NGC 2244.",
  "elephants-trunk": "The Elephant\u2019s Trunk (IC 1396) is a globule of gas and dust in Cepheus.",
  iris: "The Iris Nebula (NGC 7023) is a bright reflection nebula in Cepheus, lit by the star HD 200775.",
  crescent: "The Crescent Nebula (NGC 6888) is a Wolf\u2013Rayet bubble in Cygnus; the faint Soap Bubble (PN G75.5+1.7) lies in the same field.",
  "western-veil": "The Western Veil (NGC 6960) is part of the Cygnus Loop, a supernova remnant in Cygnus.",
  "cygnus-wall": "The Cygnus Wall is the bright, sculpted western rim of the North America Nebula (NGC 7000).",
  eagle: "The Eagle Nebula (M16) is a star-forming region in Serpens, known for the Pillars of Creation.",
  cone: "The Cone Nebula is a dark pillar in NGC 2264, the same complex as the Christmas Tree Cluster, in Monoceros.",
  jellyfish: "The Jellyfish Nebula (IC 443) is a supernova remnant in Gemini.",
  tadpoles: "The Tadpoles (IC 410) are elongated clumps of gas in the emission nebula around the cluster NGC 1893, in Auriga.",
  wizard: "The Wizard Nebula (NGC 7380) is a young star-forming region in Cepheus.",
  pleiades: "The Pleiades (M45) are a nearby open cluster in Taurus, wrapped in faint reflection nebulosity.",
  "double-cluster": "The Double Cluster is the pair of open clusters NGC 869 and NGC 884 in Perseus.",
  m13: "The Hercules Cluster (M13) is one of the brightest globular clusters in the northern sky.",
  "m33-29h": "The Triangulum Galaxy (M33) is a nearby spiral in the Local Group, about 2.7 million light-years away.",
  "silver-needle": "NGC 4244, the Silver Needle, is a nearly edge-on spiral galaxy in Canes Venatici.",
  "whale-crowbar": "NGC 4631 (the Whale) is a barred spiral in Canes Venatici; NGC 4656 (the Crowbar) is a distorted companion in the same field.",
  m94: "M94 is a spiral galaxy in Canes Venatici with a bright inner ring, sometimes called the Croc\u2019s Eye.",
  fireworks: "NGC 6946, the Fireworks Galaxy, is a nearby face-on spiral known for frequent supernovae; NGC 6939 is an open cluster in the same field.",
  "stephans-quintet": "Stephan\u2019s Quintet is a compact group of galaxies; NGC 7331 and the Deer Lick Group lie in the same wide field in Pegasus.",
  markarian: "Markarian\u2019s Chain is a stretch of galaxies in the Virgo Cluster, including M84 and M86.",
  pacman: "The Pacman Nebula (NGC 281) is an emission nebula in Cassiopeia, named for its bite-shaped dark lane.",
  ghost: "The Ghost of Cassiopeia (IC 63) is a small emission and reflection nebula near the bright star Gamma Cassiopeiae.",
  "dark-shark": "The Dark Shark (LDN 1235) is a dark nebula in Cepheus, seen as a dusty silhouette against a fainter background.",
  "pelican-hubble": "The Pelican Nebula (IC 5070) is an emission nebula in Cygnus, separated from the North America Nebula by a dark lane.",
  butterfly: "IC 1318, sometimes called the Butterfly Nebula, is emission nebulosity in Cygnus near Sadr.",
  "leo-triplet": "The Leo Triplet is the group of spiral galaxies M65, M66, and NGC 3628.",
  ngc7822: "NGC 7822 (Sh2-171) is a star-forming complex in Cepheus.",
  m51: "The Whirlpool Galaxy (M51) is a face-on spiral in Canes Venatici, interacting with its companion NGC 5195.",
  dumbbell: "The Dumbbell Nebula (M27) is a bright planetary nebula in Vulpecula.",
  ngc4565: "NGC 4565, the Needle Galaxy, is a large edge-on spiral in Coma Berenices.",
  "bodes-cigar": "M81 (Bode\u2019s Galaxy) is a grand-design spiral; M82 (the Cigar) is a nearby starburst galaxy, both in Ursa Major.",
  lion: "Sh2-132, the Lion Nebula, is a large emission nebula in Cepheus.",
  "moon-single": "The Moon is Earth\u2019s only natural satellite, about a quarter of a million miles away.",
  "lunar-eclipse": "A lunar eclipse happens when Earth passes between the Sun and the Moon and the Moon moves into Earth\u2019s shadow.",
  "moon-911": "The Moon is Earth\u2019s only natural satellite, about a quarter of a million miles away.",
  "moon-relief": "Low-angle sunlight along the lunar terminator makes craters and mountains stand out in relief.",
  tycho: "Tycho is a young, prominent impact crater in the Moon\u2019s southern highlands, with a bright ray system.",
  "moon-0504": "The Moon is Earth\u2019s only natural satellite, about a quarter of a million miles away.",
  jupiter: "Jupiter is the largest planet in the solar system; Europa and Io are two of its four Galilean moons.",
  "comet-lemmon": "Comet C/2025 R6 (Lemmon) is a long-period comet imaged here in 2025.",
  "comet-a3": "Comet C/2023 A3 (Tsuchinshan\u2013ATLAS) was a bright comet in 2024.",
  saturn: "Saturn is the sixth planet from the Sun. Titan, its largest moon, appears in this frame as a small companion below the rings.",
  "eclipse-totality": "A total solar eclipse occurs when the Moon covers the Sun\u2019s disk and the corona becomes visible.",
  "eclipse-prominences": "Solar prominences are cooler plasma structures along the Sun\u2019s limb, visible during totality.",
  "eclipse-partial": "In the partial phase of a solar eclipse, the Moon covers only part of the Sun\u2019s disk and leaves a crescent of photosphere.",
  "sun-whitelight": "In white light, sunspots appear as darker, cooler regions in the photosphere.",
  horsehead: "The Horsehead Nebula (Barnard 33) is a dark nebula silhouetted against the emission nebula IC 434 in Orion.",
  m42: "The Orion Nebula (M42, NGC 1976) is a bright emission nebula in Orion\u2019s sword.",
  "draco-trio": "The Draco Trio is the galaxy group NGC 5981, NGC 5982, and NGC 5985 in Draco.",
  m101: "The Pinwheel Galaxy (M101, NGC 5457) is a face-on spiral galaxy in Ursa Major.",
  "moon-crescent": "A crescent Moon.",
  "heart-mel15": "Melotte 15 is the open cluster at the center of the Heart Nebula (IC 1805) in Cassiopeia.",
  "saturn-auto": "Saturn is the sixth planet from the Sun.",
  "saturn-rgb": "Saturn is the sixth planet from the Sun."
};
const RAW_I = [
  ["soul", "The Soul Nebula", "IC 1848, Sh2-199, W5", "Emission nebula", "Cassiopeia", "2026-11-18", "17 h total (per log caption)", "Optolong L-Extreme (dual narrowband)", "111826_TheSoul.odt", "2026-11-18", "alternate", 1, 0, "", "Askar 120 APO with 0.8\xD7 reducer (\u2248678 mm) \xB7 ZWO ASI2600MC Air (APS-C, 23.5 \xD7 15.7 mm) \xB7 ZWO AM5N", ""],
  ["heart", "The Heart Nebula", "IC 1805, Sh2-190", "Emission nebula", "Cassiopeia", "2026-10-29", "7.9 h (95 \xD7 300 s)", "Optolong L-Extreme (dual narrowband)", "102926_TheHeart.odt", "2026-10-29", "standard", 1, 1, "", "Askar 120 APO with 0.8\xD7 reducer (\u2248678 mm) \xB7 ZWO ASI2600MC Air (APS-C, 23.5 \xD7 15.7 mm) \xB7 ZWO AM5N", ""],
  ["m31", "The Andromeda Galaxy", "M31, NGC 224", "Spiral galaxy", "Andromeda", "2026-11-09", "33 h total (per log caption)", "Optolong L-Pro", "110826_Anromeda_Bodes.odt; 110926_Anromeda_Owl.odt", "2026-11-08; 2026-11-09", "featured-default", 1, 2, "", "Askar 120 APO with 0.8\xD7 reducer (\u2248678 mm) \xB7 ZWO ASI2600MC Air (APS-C, 23.5 \xD7 15.7 mm) \xB7 ZWO AM5N", ""],
  ["m97", "The Owl Nebula & the Surfboard Galaxy", "M97, M108, NGC 3587", "Planetary nebula & edge-on spiral galaxy", "Ursa Major", "2026-11-09", "\u22482.6 h (31 \xD7 300 s) so far", "Optolong L-Pro", "110926_Anromeda_Owl.odt", "2026-11-09", "standard", 1, 3, "", "Askar 120 APO with 0.8\xD7 reducer (\u2248678 mm) \xB7 ZWO ASI2600MC Air (APS-C, 23.5 \xD7 15.7 mm) \xB7 ZWO AM5N", ""],
  ["moon-single", "The Moon \u2013 Single Exposure", "Luna", "Moon", "", "", "", "Optolong L-eXtreme 2\u2033", "", "", "standard", 0, 4, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/n0ptzs"],
  ["lunar-eclipse", "Lunar Eclipse with an iPhone", "Luna", "Lunar eclipse", "", "2025-03-14", "", "", "", "", "standard", 0, 5, "", "Celestron NexStar 6SE \xB7 Apple iPhone 15 \xB7 Celestron NexStar 6SE/8SE", "https://app.astrobin.com/i/oko12t"],
  ["moon-911", "9/11 \u2013 Moon", "Luna", "Moon", "", "2024-09-11", "", "Astromania Moon/Skyglow 2\u2033", "", "", "standard", 0, 6, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/8wf560"],
  ["moon-relief", "Moon (relief)", "Luna", "Moon", "", "2024-06-15", "", "ZWO UV IR CUT 2\u2033", "", "", "standard", 0, 7, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/efkjhf"],
  ["tycho", "Tycho Crater", "Tycho", "Moon", "", "2024-06-21", "", "ZWO UV IR CUT 2\u2033", "", "", "standard", 0, 8, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/5ikbqx"],
  ["moon-0504", "The Moon \u2013 4 May 2025", "Luna", "Moon", "", "2025-05-04", "", "ZWO UV IR CUT 2\u2033", "", "", "standard", 0, 9, "", "Astro-Tech AT72EDII \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/jda69j"],
  ["jupiter", "Jupiter with Europa and Io", "Jupiter", "Planet", "", "2023-12-12", "", "", "", "", "standard", 0, 10, "", "Celestron C8 \xB7 ZWO ASI678MC \xB7 Celestron Advanced VX", "https://app.astrobin.com/i/o2nf8b"],
  ["saturn", "Saturn", "Saturn, Titan", "Planet", "", "", "", "", "", "", "standard", 0, 49, "", "", ""],
  ["comet-lemmon", "Comet C/2025 R6 (Lemmon)", "C/2025 R6", "Comet", "Ser", "2025-10-24", "0.83 h", "Optolong L-Pro 2\u2033", "", "", "standard", 0, 11, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/74prw6"],
  ["comet-a3", "Comet C/2023 A3 (Tsuchinshan\u2013ATLAS)", "C/2023 A3", "Comet", "Oph", "2024-10-24", "1.5 h", "ZWO UV IR CUT 2\u2033", "", "", "standard", 0, 12, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/nmffg0"],
  ["eclipse-totality", "Total solar eclipse, April 8, 2024: totality", "Sol", "Solar eclipse", "", "2024-04-08", "", "", "", "", "standard", 0, 50, "", "Astro-Tech AT72EDII \xB7 ZWO ASI678MC", "https://app.astrobin.com/i/tz9l98"],
  ["eclipse-prominences", "Total solar eclipse, April 8, 2024: prominences", "Sol", "Solar eclipse", "", "2024-04-08", "", "", "", "", "standard", 0, 51, "", "Astro-Tech AT72EDII \xB7 ZWO ASI678MC", "https://app.astrobin.com/i/tz9l98"],
  ["eclipse-partial", "Total solar eclipse, April 8, 2024: partial phase", "Sol", "Solar eclipse", "", "2024-04-08", "", "", "", "", "standard", 0, 52, "", "Astro-Tech AT72EDII \xB7 ZWO ASI678MC", "https://app.astrobin.com/i/tz9l98"],
  ["sun-whitelight", "The Sun in white light, with sunspots", "Sol", "Sun", "", "2024-03-24", "", "", "", "", "standard", 0, 53, "", "not recorded", ""],
  ["rosette", "The Rosette Nebula", "NGC 2237, NGC 2244, Sh2-275", "Emission nebula", "Mon", "2025-03-03", "4 h", "Optolong L-eXtreme 2\u2033", "030325_ASI2600 Air_Rosette.odt", "2025-03-03", "standard", 1, 13, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO AM5", "https://app.astrobin.com/i/vuqesu"],
  ["elephants-trunk", "The Elephant\u2019s Trunk", "IC 1396, vdB 142", "Emission nebula", "Cep", "2025-08-10", "13.25 h", "Optolong L-eXtreme 2\u2033; ZWO Duo-Band 2\u2033", "082625_Elephant_Night2.odt", "2025-08-26", "standard", 1, 14, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/9db813"],
  ["iris", "The Iris Nebula", "NGC 7023, C 4", "Reflection nebula", "Cep", "2025-06-03", "17.75 h", "Optolong L-Pro 2\u2033", "060325_The_Iris.odt; 062125_The_Iris_Night2.odt; 062225_The_Iris_Night3.odt", "2025-06-03; 2025-06-21; 2025-06-22", "standard", 1, 15, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/1udu6s"],
  ["crescent", "The Crescent & the Soap Bubble", "NGC 6888, Sh2-105, PN G75.5+1.7", "Emission nebula", "Cyg", "2026-07-14", "12.08 h", "Optolong L-eXtreme 2\u2033", "071426_The Cresent.odt; 073026_The Cresent_night2.odt", "2026-07-14; 2026-07-30", "standard", 1, 16, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/6ezjpf"],
  ["western-veil", "The Western Veil", "NGC 6960, Caldwell 34", "Supernova remnant", "Cyg", "2025-09-07", "7.55 h", "Optolong L-eXtreme 2\u2033", "090725_TheWestern_Veil.odt; 090825_TheWestern_Veil_Night2.odt", "2025-09-07; 2025-09-08", "standard", 1, 17, "Filenames were corrected on WGSASTRO on 2026-11-28 (backups kept): 090725_TheWestern_Veil.odt and 090825_TheWestern_Veil_Night2.odt, matching both catalog nights.", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5", "https://app.astrobin.com/i/r0lzkk"],
  ["cygnus-wall", "The Cygnus Wall", "NGC 7000, C 20", "Emission nebula", "Cyg", "2024-08-21", "14.58 h", "Optolong L-eXtreme 2\u2033", "082124_Askar120_Cygnus Wall.odt; 082224_Askar120_Cygnus Wall_night2.odt", "2024-08-21; 2024-08-22", "standard", 1, 18, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/o2yc2a"],
  ["eagle", "The Eagle Nebula (cropped)", "M16, NGC 6611, IC 4703", "Emission nebula & cluster", "Ser", "2026-08-23", "3.67 h", "Optolong L-eXtreme 2\u2033", "082326_The Eagle.odt", "2026-08-23", "standard", 1, 19, "", "", "https://app.astrobin.com/i/amt3v8"],
  ["soul-part", "A Part of the Soul", "IC 1871, Sh2-199", "Emission nebula", "Cas", "2024-10-10", "17.92 h", "Optolong L-eXtreme 2\u2033", "101024_Askar120_soul.odt; 101124_Askar120_soul_night2.odt", "2024-10-10; 2024-10-11", "alternate", 1, 20, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/mkkxhd"],
  ["soul-foraxx", "The Soul Nebula (Foraxx)", "IC 1848, IC 1871, Sh2-199", "Emission nebula", "Cas", "2025-10-20", "15 h", "Optolong L-eXtreme 2\u2033", "102025_The Soul.odt", "2025-10-20", "featured-default", 1, 21, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/ewm4qg"],
  ["cone", "The Cone Nebula", "NGC 2264, Sh2-273", "Emission nebula & cluster", "Mon", "2025-03-18", "4 h", "Optolong L-eXtreme 2\u2033", "031825_ASI2600 Air_Xmastree.odt", "2025-03-18", "standard", 1, 22, "This is the same session as the Christmas Tree log for the NGC 2264 complex.", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO AM5", "https://app.astrobin.com/i/w8zai3"],
  ["jellyfish", "The Jellyfish Nebula", "IC 443, Sh2-248", "Supernova remnant", "Gem", "2025-01-28", "8.33 h", "Optolong L-eXtreme 2\u2033", "012825_Askar120_Jellyfish.odt; 020325_Askar120_Jellyfish_night2.odt", "2025-01-28; 2025-02-03", "standard", 1, 23, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/oriumr"],
  ["tadpoles", "The Tadpoles", "IC 410, NGC 1893", "Emission nebula", "Aur", "2026-01-12", "13.25 h", "Optolong L-eXtreme 2\u2033", "011226_TheTadpoles.odt; 012026_TheTadpoles_Night2.odt", "2026-01-12; 2026-01-20", "standard", 1, 24, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/0hkz7f"],
  ["wizard", "The Wizard Nebula", "NGC 7380, Sh2-142", "Emission nebula & cluster", "Cep", "2026-09-08", "7.58 h", "Optolong L-eXtreme 2\u2033", "090826_TheWizard.odt", "2026-09-08", "standard", 1, 25, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/18r9im"],
  ["pleiades", "The Pleiades (the Sisters)", "M45, Melotte 22", "Open cluster", "Tau", "2025-12-16", "6.08 h", "Optolong L-Pro 2\u2033; ZWO UV IR CUT 2\u2033", "121625_TheSeven_Sisters.odt; 010726_TheSeven_Sisters.odt", "2025-12-16; 2026-01-07", "standard", 1, 26, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/qpx9sy"],
  ["double-cluster", "The Double Cluster", "NGC 869, NGC 884, C 14", "Open clusters", "Per", "2025-10-16", "8.1 h", "Optolong L-eXtreme 2\u2033; Optolong L-Pro 2\u2033", "101725_The Double Cluster.odt", "2025-10-17", "standard", 1, 27, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/zxb0hb"],
  ["m13", "The Hercules Cluster", "M13, NGC 6205", "Globular cluster", "Her", "2026-06-03", "9.45 h", "Optolong L-Pro 2\u2033", "060326_M13.odt", "2026-06-03", "standard", 1, 28, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/p559cv"],
  ["m31-13h", "The Andromeda Galaxy (13 h)", "M31, NGC 224, M32, M110", "Spiral galaxy", "And", "2025-09-18", "13.37 h", "ZWO UV IR CUT 2\u2033", "091825_Andromeda.odt", "2025-09-18", "alternate", 1, 29, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/rzqo27"],
  ["m33-29h", "The Triangulum Galaxy (29 h)", "M33, NGC 598", "Spiral galaxy", "Tri", "2024-10-21", "29.08 h", "ZWO UV IR CUT 2\u2033", "102124_Askar120_CometA3_night5_M33.odt; 102224_Askar120_CometA3_night6_M33_night2.odt; 102324_Askar120_CometA3_night6_M33_night3.odt; 102324_Askar120_CometA3_night7_M33_night3.odt; 102424_Askar120_CometA3_night8_M33_night4.odt", "2024-10-21; 2024-10-22; 2024-10-23; 2024-10-23; 2024-10-24", "standard", 1, 30, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/ix81bk"],
  ["silver-needle", "The Silver Needle Galaxy", "NGC 4244, C 26", "Edge-on galaxy", "CVn", "2025-05-04", "3.75 h", "Optolong L-Pro 2\u2033", "050425_2Rigs_NGC4565_NGC4244.odt", "2025-05-04", "standard", 1, 31, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/7cbuzx"],
  ["whale-crowbar", "The Whale & the Crowbar", "NGC 4631, NGC 4656, NGC 4627", "Edge-on galaxies", "CVn", "2026-05-18", "2.58 h", "Optolong L-Pro 2\u2033", "051826_TheWhale.odt", "2026-05-18", "standard", 1, 32, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/9byisn"],
  ["m94", "The Croc\u2019s Eye (M94)", "M94, NGC 4736", "Spiral galaxy", "CVn", "2026-03-19", "6.17 h", "Optolong L-Pro 2\u2033", "031926_TheCrocsEye.odt", "2026-03-19", "standard", 1, 33, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/uu1d24"],
  ["fireworks", "The Fireworks Galaxy & Flying Geese Cluster", "NGC 6946, NGC 6939", "Spiral galaxy & cluster", "Cep", "2025-06-23", "11.83 h", "Optolong L-Pro 2\u2033", "062325_Fireworks.odt; 062425_Fireworks_Night2.odt", "2025-06-23; 2025-06-24", "standard", 1, 34, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/lez9mi"],
  ["stephans-quintet", "Stephan\u2019s Quintet & the Deer Lick Group", "NGC 7317\u201320, NGC 7331, Arp 319", "Galaxy group", "Peg", "2026-09-15", "15.75 h", "Optolong L-Pro 2\u2033", "091526_Stephan's Quintet.odt", "2026-09-15", "standard", 1, 35, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/y27jbm"],
  ["markarian", "Markarian\u2019s Chain (9-panel mosaic)", "M84, M86, NGC 4438, NGC 4388", "Galaxy chain", "Vir", "2025-04-27", "12 h", "Optolong L-Pro 2\u2033", "042725_2Rigs_M84mosaic.odt; 042825_2Rigs_M84mosaic_night2.odt", "2025-04-27; 2025-04-28", "standard", 1, 36, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/m9hbu2"],
  ["pacman", "The Pacman Nebula", "NGC 281, IC 1590, Sh2-184", "Emission nebula", "Cas", "2024-10-08", "16 h", "Optolong L-eXtreme 2\u2033", "100824_Askar120_PacMan_night2.odt", "2024-10-08", "standard", 1, 37, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/gifhny"],
  ["ghost", "The Ghost of Cassiopeia", "IC 63, Sh2-185", "Reflection / emission nebula", "Cas", "2025-09-12", "3.42 h", "Optolong L-eXtreme 2\u2033", "090925_The Ghost Of Cassio-Three_Nights.odt", "2025-09-09", "standard", 1, 38, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/m16cex"],
  ["dark-shark", "The Dark Shark", "LDN 1235, Sh2-?", "Dark nebula", "Cep", "2024-09-09", "16.33 h", "ZWO UV IR CUT 2\u2033", "090924_Askar120_darkshark_volume1.odt; 091024_Askar120_darkshark_volume2.odt", "2024-09-09; 2024-09-10", "standard", 1, 39, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/lwpokn"],
  ["pelican-hubble", "The Pelican Nebula (Hubble palette)", "IC 5070, IC 5067", "Emission nebula", "Cyg", "2023-09-02", "6.33 h", "ZWO Duo-Band 2\u2033", "090223_Pelican.odt", "2023-09-02", "standard", 1, 40, "", "Astro-Tech AT72EDII \xB7 ZWO ASI533MC Pro \xB7 Celestron Advanced VX", "https://app.astrobin.com/i/orw0p1"],
  ["butterfly", "The Butterfly Nebula", "IC 1318, Sh2-108", "Emission nebula", "Cyg", "2024-09-08", "5.73 h", "Optolong L-eXtreme 2\u2033; ZWO UV IR CUT 2\u2033", "090824_Askar120_butterfly.odt", "2024-09-08", "standard", 1, 41, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/fn13cd"],
  ["leo-triplet", "The Leo Triplet", "M65, M66, NGC 3628", "Galaxy group", "Leo", "2024-04-14", "6.1 h", "ZWO UV IR CUT 2\u2033", "041424_LeosTriplet.odt", "2024-04-14", "standard", 1, 42, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/lrzba7"],
  ["ngc7822", "NGC 7822", "NGC 7822, Sh2-171", "Emission nebula", "Cep", "2024-10-05", "6.17 h", "Optolong L-eXtreme 2\u2033; ZWO UV IR CUT 2\u2033", "100524_Askar120_NGC7822.odt", "2024-10-05", "standard", 1, 43, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/3gnhjf"],
  ["m51", "The Whirlpool Galaxy", "M51, NGC 5194", "Spiral galaxy", "CVn", "2024-04-22", "6.87 h", "ZWO UV IR CUT 2\u2033", "042224_M51.odt; 051224_M51.odt", "2024-04-22; 2024-05-12", "standard", 1, 44, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/yem7zp"],
  ["dumbbell", "The Dumbbell Nebula", "M27, NGC 6853", "Planetary nebula", "Vul", "2023-09-05", "3.22 h", "ZWO Duo-Band 2\u2033", "090523_dumbell_Heart.odt", "2023-09-05", "standard", 1, 45, "", "Astro-Tech AT72EDII \xB7 ZWO ASI533MC Pro \xB7 Celestron Advanced VX", "https://app.astrobin.com/i/42yfhb"],
  ["ngc4565", "The Needle Galaxy", "NGC 4565, C 38", "Edge-on galaxy", "Com", "2025-04-27", "16.08 h", "ZWO UV IR CUT 2\u2033", "050425_2Rigs_NGC4565_NGC4244.odt", "2025-05-04", "standard", 1, 46, "", "Astro-Tech AT72EDII \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/ar3ikb"],
  ["bodes-cigar", "Bode\u2019s Galaxy & the Cigar Galaxy", "M81, M82, NGC 3031, NGC 3034", "Spiral & starburst galaxies", "UMa", "2025-03-10", "17.25 h", "ZWO UV IR CUT 2\u2033", "031025_ASI2600 Air_Bodes.odt", "2025-03-10", "standard", 1, 47, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5", "https://app.astrobin.com/i/q7j3o8"],
  ["lion", "Sh2-132, the Lion Nebula", "Sh2-132", "Emission nebula", "Cep", "2025-10-01", "22.67 h", "Optolong L-eXtreme 2\u2033", "100125_TheLion_Multi_Night.odt", "2025-10-01", "standard", 1, 48, "Filename was corrected on WGSASTRO on 2026-11-28 (backups kept): 100125_TheLion_Multi_Night.odt, matching the 2025-10-01 date of record. Catalog acquisition dates also include 2025-10-03 and 2025-10-04.", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5N", "https://app.astrobin.com/i/n33z1t"],
  ["horsehead", "The Horsehead Nebula", "Barnard 33, IC 434", "Dark nebula", "Orion", "2025-01-15", "2 h", "Optolong L-eXtreme 2\u2033", "011525_Askar120_M45.odt", "2025-01-15", "standard", 1, 54, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI533MC Pro \xB7 ZWO AM5", "https://app.astrobin.com/i/emygbh"],
  ["m42", "The Orion Nebula", "M42, NGC 1976", "Emission nebula", "Orion", "2025-02-25", "4 h", "ZWO UV IR CUT 2\u2033", "022425_Askar120_ASI2600 Air_First Light.odt", "2025-02-24; 2025-02-25", "standard", 1, 55, "", "Askar 120 APO with 0.8\xD7 reducer \xB7 ZWO ASI2600MC AIR \xB7 ZWO AM5", "https://app.astrobin.com/i/ywu9q2"],
  ["draco-trio", "The Draco Trio", "NGC 5981, NGC 5982, NGC 5985", "Galaxy group", "Draco", "", "", "", "", "", "standard", 1, 56, "", "", ""],
  ["m101", "The Pinwheel Galaxy", "M101, NGC 5457", "Spiral galaxy", "Ursa Major", "", "about 18 h", "", "", "", "standard", 1, 57, "", "", ""],
  ["butterfly-foraxx", "The Butterfly Nebula (Foraxx)", "IC 1318, Sh2-108", "Emission nebula", "Cyg", "", "", "", "", "", "iteration", 1, 58, "", "", ""],
  ["moon-crescent", "Crescent Moon", "Luna", "Moon", "", "", "", "", "", "", "iteration", 0, 59, "", "", ""],
  ["elephants-alt", "The Elephant\u2019s Trunk (alternate)", "IC 1396, vdB 142", "Emission nebula", "Cep", "", "", "", "", "", "iteration", 1, 60, "", "", ""],
  ["fireworks-wide", "The Fireworks Galaxy & Flying Geese Cluster (alternate)", "NGC 6946, NGC 6939", "Spiral galaxy & cluster", "Cep", "", "", "", "", "", "iteration", 1, 61, "", "", ""],
  ["pelican-foraxx", "The Pelican Nebula (Foraxx)", "IC 5070, IC 5067", "Emission nebula", "Cyg", "", "", "", "", "", "iteration", 1, 62, "", "", ""],
  ["horsehead-foraxx", "The Horsehead Nebula (Foraxx)", "Barnard 33, IC 434", "Dark nebula", "Orion", "", "", "", "", "", "iteration", 1, 63, "", "", ""],
  ["jupiter-111323", "Jupiter", "Jupiter", "Planet", "", "2023-11-13", "", "", "", "", "iteration", 0, 64, "", "", ""],
  ["eagle-drizzle", "The Eagle Nebula (drizzle)", "M16, NGC 6611, IC 4703", "Emission nebula & cluster", "Ser", "", "", "", "", "", "iteration", 1, 65, "", "", ""],
  ["bodes-110926", "Bode\u2019s Galaxy & the Cigar Galaxy", "M81, M82, NGC 3031, NGC 3034", "Spiral & starburst galaxies", "UMa", "2026-11-09", "", "", "", "", "iteration", 1, 66, "", "", ""],
  ["heart-mel15", "Melotte 15", "Melotte 15, IC 1805", "Open cluster", "Cassiopeia", "", "", "", "", "", "iteration", 1, 67, "", "", ""],
  ["moon-022826", "The Moon", "Luna", "Moon", "", "2026-02-28", "", "", "", "", "iteration", 0, 68, "", "", ""],
  ["moon-102326", "The Moon", "Luna", "Moon", "", "2026-10-23", "", "", "", "", "iteration", 0, 69, "", "", ""],
  ["ngc7822-foraxx", "NGC 7822 (Foraxx)", "NGC 7822, Sh2-171", "Emission nebula", "Cep", "", "", "", "", "", "iteration", 1, 70, "", "", ""],
  ["pacman-alt", "The Pacman Nebula (alternate)", "NGC 281, IC 1590, Sh2-184", "Emission nebula", "Cas", "", "", "", "", "", "iteration", 1, 71, "", "", ""],
  ["pacman-foraxx", "The Pacman Nebula (Foraxx)", "NGC 281, IC 1590, Sh2-184", "Emission nebula", "Cas", "", "", "", "", "", "iteration", 1, 72, "", "", ""],
  ["ngc7822-question", "The Question Mark Nebula", "NGC 7822, Sh2-171", "Emission nebula", "Cep", "", "", "", "", "", "iteration", 1, 73, "", "", ""],
  ["saturn-auto", "Saturn (Autostakker)", "Saturn", "Planet", "", "", "", "", "", "", "iteration", 0, 74, "", "", ""],
  ["saturn-rgb", "Saturn (RGB)", "Saturn", "Planet", "", "", "", "", "", "", "iteration", 0, 75, "", "", ""],
  ["shark-trad", "The Dark Shark (traditional)", "LDN 1235, Sh2-?", "Dark nebula", "Cep", "", "", "", "", "", "iteration", 1, 76, "", "", ""],
  ["wizard-foraxx", "The Wizard Nebula (Foraxx)", "NGC 7380, Sh2-142", "Emission nebula & cluster", "Cep", "", "", "", "", "", "iteration", 1, 77, "", "", ""]
];
const RAW_P = [
  ["111826_TheSoul.odt", "2026-11-18", "soul", "2026-11-18_TheSoul_DarkStar.pdf (original-style / Dark Star render on file)"],
  ["110926_Anromeda_Owl.odt", "2026-11-09", "m31,m97", "orig_render/110926_Anromeda_Owl.pdf"],
  ["110826_Anromeda_Bodes.odt", "2026-11-08", "m31", "orig_render/110826_Anromeda_Bodes.pdf"],
  ["102926_TheHeart.odt", "2026-10-29", "heart", "orig_render/102926_TheHeart.pdf"],
  ["091526_Stephan's Quintet.odt", "2026-09-15", "stephans-quintet", ""],
  ["090826_TheWizard.odt", "2026-09-08", "wizard", ""],
  ["082326_The Eagle.odt", "2026-08-23", "eagle", ""],
  ["073026_The Cresent_night2.odt", "2026-07-30", "crescent", ""],
  ["071426_The Cresent.odt", "2026-07-14", "crescent", ""],
  ["060326_M13.odt", "2026-06-03", "m13", ""],
  ["051826_TheWhale.odt", "2026-05-18", "whale-crowbar", ""],
  ["031926_TheCrocsEye.odt", "2026-03-19", "m94", ""],
  ["012026_TheTadpoles_Night2.odt", "2026-01-20", "tadpoles", ""],
  ["011226_TheTadpoles.odt", "2026-01-12", "tadpoles", ""],
  ["010726_TheSeven_Sisters.odt", "2026-01-07", "pleiades", ""],
  ["121625_TheSeven_Sisters.odt", "2025-12-16", "pleiades", ""],
  ["102025_The Soul.odt", "2025-10-20", "soul-foraxx", ""],
  ["101725_The Double Cluster.odt", "2025-10-17", "double-cluster", ""],
  ["100125_TheLion_Multi_Night.odt", "2025-10-01", "lion", ""],
  ["091825_Andromeda.odt", "2025-09-18", "m31-13h", ""],
  ["090925_The Ghost Of Cassio-Three_Nights.odt", "2025-09-09", "ghost", ""],
  ["090825_TheWestern_Veil_Night2.odt", "2025-09-08", "western-veil", ""],
  ["090725_TheWestern_Veil.odt", "2025-09-07", "western-veil", ""],
  ["082625_Elephant_Night2.odt", "2025-08-26", "elephants-trunk", ""],
  ["062425_Fireworks_Night2.odt", "2025-06-24", "fireworks", ""],
  ["062325_Fireworks.odt", "2025-06-23", "fireworks", ""],
  ["062225_The_Iris_Night3.odt", "2025-06-22", "iris", ""],
  ["062125_The_Iris_Night2.odt", "2025-06-21", "iris", ""],
  ["060325_The_Iris.odt", "2025-06-03", "iris", ""],
  ["050425_2Rigs_NGC4565_NGC4244.odt", "2025-05-04", "silver-needle,ngc4565", ""],
  ["042825_2Rigs_M84mosaic_night2.odt", "2025-04-28", "markarian", ""],
  ["042725_2Rigs_M84mosaic.odt", "2025-04-27", "markarian", ""],
  ["031825_ASI2600 Air_Xmastree.odt", "2025-03-18", "cone", ""],
  ["031025_ASI2600 Air_Bodes.odt", "2025-03-10", "bodes-cigar", ""],
  ["030325_ASI2600 Air_Rosette.odt", "2025-03-03", "rosette", ""],
  ["022425_Askar120_ASI2600 Air_First Light.odt", "2025-02-24", "m42", ""],
  ["020325_Askar120_Jellyfish_night2.odt", "2025-02-03", "jellyfish", ""],
  ["012825_Askar120_Jellyfish.odt", "2025-01-28", "jellyfish", ""],
  ["102424_Askar120_CometA3_night8_M33_night4.odt", "2024-10-24", "m33-29h", ""],
  ["102324_Askar120_CometA3_night6_M33_night3.odt", "2024-10-23", "m33-29h", ""],
  ["102324_Askar120_CometA3_night7_M33_night3.odt", "2024-10-23", "m33-29h", ""],
  ["102224_Askar120_CometA3_night6_M33_night2.odt", "2024-10-22", "m33-29h", ""],
  ["102124_Askar120_CometA3_night5_M33.odt", "2024-10-21", "m33-29h", ""],
  ["101124_Askar120_soul_night2.odt", "2024-10-11", "soul-part", ""],
  ["101024_Askar120_soul.odt", "2024-10-10", "soul-part", ""],
  ["100824_Askar120_PacMan_night2.odt", "2024-10-08", "pacman", ""],
  ["100524_Askar120_NGC7822.odt", "2024-10-05", "ngc7822", ""],
  ["091024_Askar120_darkshark_volume2.odt", "2024-09-10", "dark-shark", ""],
  ["090924_Askar120_darkshark_volume1.odt", "2024-09-09", "dark-shark", ""],
  ["090824_Askar120_butterfly.odt", "2024-09-08", "butterfly", ""],
  ["082224_Askar120_Cygnus Wall_night2.odt", "2024-08-22", "cygnus-wall", ""],
  ["082124_Askar120_Cygnus Wall.odt", "2024-08-21", "cygnus-wall", ""],
  ["051224_M51.odt", "2024-05-12", "m51", ""],
  ["042224_M51.odt", "2024-04-22", "m51", ""],
  ["041424_LeosTriplet.odt", "2024-04-14", "leo-triplet", ""],
  ["090523_dumbell_Heart.odt", "2023-09-05", "dumbbell", ""],
  ["090223_Pelican.odt", "2023-09-02", "pelican-hubble", ""]
];
const RAW_E = [
  ["102026_Dumbell_California.odt", "2026-10-20", "dumbbell"],
  ["101826_Dumbell_Trifid.odt", "2026-10-18", "dumbbell"],
  ["100726_PacMan.odt", "2026-10-07", "pacman"],
  ["100726_PacMan_twonights.odt", "2026-10-07", "pacman"],
  ["100526_TheDarkShark.odt", "2026-10-05", "dark-shark"],
  ["120325_The Soul 2.odt", "2025-12-03", "soul,soul-part,soul-foraxx"],
  ["111725_M33.odt", "2025-11-17", "m33-29h"],
  ["102025_The Soul.odt", "2025-10-20", "soul,soul-part"],
  ["091825_Andromeda.odt", "2025-09-18", "m31"],
  ["082925_Elephant_Night3 - Copy.odt", "2025-08-29", "elephants-trunk"],
  ["082925_Elephant_Night3.odt", "2025-08-29", "elephants-trunk"],
  ["080925_Elephant_Moon.odt", "2025-08-09", "elephants-trunk"],
  ["060225_M13.odt", "2025-06-02", "m13"],
  ["032625_ASI533_AT72_Bodes.odt", "2025-03-26", "bodes-cigar"],
  ["011725_Askar120_M45_IC434_night2.odt", "2025-01-17", "pleiades,horsehead"],
  ["011525_Askar120_M45.odt", "2025-01-15", "pleiades,horsehead"],
  ["103024_Askar120_CometA3_night9_NGC884.odt", "2024-10-30", "double-cluster"],
  ["102024_Askar120_CometA3_night4_NGC6960.odt", "2024-10-20", "western-veil"],
  ["101224_Askar120_M31.odt", "2024-10-12", "m31,m31-13h"],
  ["101124_Askar120_soul_night2.odt", "2024-10-11", "soul"],
  ["101024_Askar120_soul.odt", "2024-10-10", "soul"],
  ["100724_Askar120_PacMan.odt", "2024-10-07", "pacman"],
  ["090724_Askar120_westernveil_night2.odt", "2024-09-07", "western-veil"],
  ["090524_Askar120_westernveil.odt", "2024-09-05", "western-veil"],
  ["082524_Askar120_wizard.odt", "2024-08-25", "wizard"],
  ["082424_Askar120_Elephants Trunk_night2.odt", "2024-08-24", "elephants-trunk"],
  ["082324_Askar120_Elephants Trunk.odt", "2024-08-23", "elephants-trunk"],
  ["081924_Askar120_Cresent.odt", "2024-08-19", "crescent"],
  ["081424_Askar120_Cresent.odt", "2024-08-14", "crescent"],
  ["070124_070224_Askar120_M13.odt", "2024-07-01", "m13"],
  ["070124_Askar120_M13.odt", "2024-07-01", "m13"],
  ["062524_Askar120_M94.odt", "2024-06-25", "m94"],
  ["031324_Rosette (1).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (2).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (3).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (4).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (5).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (6).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (7).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (8).odt", "2024-03-13", "rosette"],
  ["031324_Rosette (9).odt", "2024-03-13", "rosette"],
  ["031324_Rosette.odt", "2024-03-13", "rosette"],
  ["021924_Bodes.odt", "2024-02-19", "bodes-cigar"],
  ["020324_Rosette.odt", "2024-02-03", "rosette"],
  ["020324_Bodes.odt", "2024-02-03", "bodes-cigar"],
  ["121523_M45.odt", "2023-12-15", "pleiades"],
  ["121423_M45.odt", "2023-12-14", "pleiades"],
  ["111823_M45Jup.odt", "2023-11-18", "pleiades"],
  ["111623_M33SatJup.odt", "2023-11-16", "m33-29h"],
  ["111223_ghost.odt", "2023-11-12", "ghost"],
  ["110523ghost.odt", "2023-11-05", "ghost"],
  ["102323_triangulum.odt", "2023-10-23", "m33-29h"],
  ["101223_soul.odt", "2023-10-12", "soul,soul-part,soul-foraxx"],
  ["100423_pacman.odt", "2023-10-04", "pacman"],
  ["100223_wizard.odt", "2023-10-02", "wizard"],
  ["100123_pelican_Triangulum.odt", "2023-10-01", "m33-29h,pelican-hubble"],
  ["091523_Lion.odt", "2023-09-15", "lion"],
  ["091423_Lion.odt", "2023-09-14", "lion"],
  ["091123_Andromeda.odt", "2023-09-11", "m31,m31-13h"],
  ["090623_Dumbell.odt", "2023-09-06", "dumbbell"],
  ["090523_dumbell_Heart.odt", "2023-09-05", "heart"],
  ["090423_elephant_heart.odt", "2023-09-04", "heart,elephants-trunk"],
  ["090323_Heart.odt", "2023-09-03", "heart"],
  ["090123_Cresent.odt", "2023-09-01", "crescent"],
  ["083123_Cresent.odt", "2023-08-31", "crescent"],
  ["082323_Andromeda.odt", "2023-08-23", "m31,m31-13h"],
  ["081823_Western Veil.odt", "2023-08-18", "western-veil"],
  ["081723_Elephant_ Veil.odt", "2023-08-17", "elephants-trunk"],
  ["080923_Elephant.odt", "2023-08-09", "elephants-trunk"],
  ["061723_Pinwheel_Iris.odt", "2023-06-17", "iris"],
  ["061223_Pinwheel_Iris.odt", "2023-06-12", "iris"],
  ["052423_HerculesCluster.odt", "2023-05-24", "m13"],
  ["052323_Pinwheel_Hercules.odt", "2023-05-23", "m13"],
  ["052123_Pinwheel_Hercules.odt", "2023-05-21", "m13"],
  ["042423_Markarians_Moon.odt", "2023-04-24", "markarian"],
  ["041923_Orion_Whirlpool.odt", "2023-04-19", "m51,m42"],
  ["041223_Rosette_Bodes.odt", "2023-04-12", "rosette,bodes-cigar"],
  ["041123_Cone_Pinwheel.odt", "2023-04-11", "cone"],
  ["041023_Cone_Pinwheel.odt", "2023-04-10", "cone"],
  ["040923_Rosette_LeosTrip.odt", "2023-04-09", "rosette,leo-triplet"],
  ["033123_Whirlpool_Pleideas.odt", "2023-03-31", "pleiades,m51"],
  ["033023_Horsehead_Whirlpool.odt", "2023-03-30", "m51,horsehead"],
  ["032623_Bodes.odt", "2023-03-26", "bodes-cigar"],
  ["032023_Rosette_Orion_Beehive.odt", "2023-03-20", "rosette,m42"],
  ["032023_Rosette_Whirlpool_Beehive.odt", "2023-03-20", "rosette,m51"],
  ["Seven Sisters.odt", "", "pleiades"],
  ["_HerculesCluster.odt", "", "m13"]
];
const RAW_MAP = [
  ["soul-foraxx,soul,soul-part", 72.42, 11.66],
  ["heart", 72.99, 11.12],
  ["m31", 87.03, 22.68],
  ["m97", 50.29, 14.44],
  ["rosette", 69.92, 46.62],
  ["elephants-trunk", 20.86, 13.21],
  ["iris", 28.33, 7.78],
  ["crescent", 18.19, 24.49],
  ["western-veil", 14.15, 29.12],
  ["cygnus-wall", 17.08, 21.17],
  ["eagle", 21.41, 59.42],
  ["cone", 69.18, 43.13],
  ["jellyfish", 70, 34.68],
  ["tadpoles", 72.19, 27.56],
  ["wizard", 17.99, 12.88],
  ["pleiades", 79.7, 33.64],
  ["double-cluster", 75.53, 13.43],
  ["m13", 30.46, 25.66],
  ["m33-29h", 87.05, 29.37],
  ["silver-needle", 46.52, 24.82],
  ["whale-crowbar", 44.84, 28.16],
  ["m94", 44.68, 22.76],
  ["fireworks", 25.11, 11.8],
  ["stephans-quintet", 8.24, 26.96],
  ["markarian", 45.45, 41.16],
  ["pacman", 79.9, 13.68],
  ["ghost", 77.33, 11.34],
  ["dark-shark", 29.46, 5.37],
  ["pelican-hubble", 17.8, 20.78],
  ["butterfly", 18.97, 22.24],
  ["leo-triplet", 49.97, 40.95],
  ["ngc7822", 75.74, 8.13],
  ["m51", 42.87, 19.05],
  ["dumbbell", 15.65, 34.58],
  ["ngc4565", 45.01, 32.42],
  ["bodes-cigar", 53, 7.2],
  ["lion", 18.16, 14.06],
  ["horsehead", 73.5, 51.68],
  ["m42", 73.85, 53.69],
  ["draco-trio", 38.08, 12.25],
  ["m101", 41.83, 14.97]
];
function unpackI(row) {
  return {
    id: String(row[0]),
    name: String(row[1]),
    catalog: String(row[2]),
    type: String(row[3]),
    constellation: String(row[4]),
    dor: String(row[5]),
    integ: String(row[6]),
    filter: String(row[7]),
    log: String(row[8]),
    logDates: String(row[9]),
    role: row[10],
    sky: row[11] === 1,
    i: Number(row[12]),
    logNote: String(row[13] || ""),
    gear: String(row[14] || ""),
    astrobin: String(row[15] || "")
  };
}
const IMAGES = RAW_I.map(unpackI);
const LISTED = IMAGES.filter((im) => im.role !== "iteration");
const PRIMARY = RAW_P.map((r) => ({ file: r[0], date: r[1], targets: r[2] ? r[2].split(",") : [], render: r[3] || "" }));
const EARLIER = RAW_E.map((r) => ({ file: r[0], date: r[1], targets: r[2] ? r[2].split(",") : [], render: "" }));
const BY_ID = {};
for (const im of IMAGES) BY_ID[im.id] = im;
const MAP_MARKS = RAW_MAP.map((r) => {
  const ids = String(r[0]).split(",");
  return { ids, names: ids.map((id) => BY_ID[id] ? BY_ID[id].name : id), x: Number(r[1]), y: Number(r[2]) };
});
const FAMILY_GROUPS = [
  ["soul-foraxx", "soul", "soul-part"],
  ["m31-13h", "m31"],
  ["butterfly", "butterfly-foraxx"],
  ["moon-single", "moon-crescent", "moon-022826", "moon-102326"],
  ["elephants-trunk", "elephants-alt"],
  ["fireworks", "fireworks-wide"],
  ["pelican-hubble", "pelican-foraxx"],
  ["horsehead", "horsehead-foraxx"],
  ["jupiter", "jupiter-111323"],
  ["eagle", "eagle-drizzle"],
  ["bodes-cigar", "bodes-110926"],
  ["heart", "heart-mel15"],
  ["ngc7822", "ngc7822-foraxx", "ngc7822-question"],
  ["pacman", "pacman-alt", "pacman-foraxx"],
  ["saturn", "saturn-auto", "saturn-rgb"],
  ["dark-shark", "shark-trad"],
  ["wizard", "wizard-foraxx"]
];
const FAMILY = {};
for (const ids of FAMILY_GROUPS) {
  for (const id of ids) FAMILY[id] = ids;
}
const LOGS_LIVE = false;
const VERSION_LABELS = {
  "soul-foraxx": "Featured (2025)",
  soul: "Nov 2026",
  "soul-part": "Part of the Soul",
  "moon-single": "Single exposure",
  "moon-crescent": "Crescent",
  "moon-022826": "Feb 2026",
  "moon-102326": "Oct 2026",
  "butterfly-foraxx": "Foraxx",
  "elephants-alt": "Alternate",
  "fireworks-wide": "Alternate",
  "pelican-foraxx": "Foraxx",
  "horsehead-foraxx": "Foraxx",
  jupiter: "Dec 2023",
  "jupiter-111323": "Nov 2023",
  "eagle-drizzle": "Drizzle",
  "bodes-110926": "Nov 2026",
  "heart-mel15": "Melotte 15",
  "ngc7822-foraxx": "Foraxx",
  "ngc7822-question": "Question Mark",
  "pacman-alt": "Alternate",
  "pacman-foraxx": "Foraxx",
  "saturn-auto": "Autostakker",
  "saturn-rgb": "RGB",
  "shark-trad": "Traditional",
  "wizard-foraxx": "Foraxx"
};
function versionLabel(im) {
  if (!im) return "";
  if (VERSION_LABELS[im.id]) return VERSION_LABELS[im.id];
  if (im.role === "featured-default") return "Featured";
  const year = im.dor && String(im.dor).slice(0, 4);
  return year && /^\d{4}$/.test(year) ? year : im.name;
}
function verSrc(id) {
  return "assets/ver/" + id + ".jpg";
}
function versionRow(img, go) {
  const family = FAMILY[img.id] || [];
  if (family.length < 2) return null;
  return /* @__PURE__ */ React.createElement("div", { className: "dso-ver-row", role: "group", "aria-label": "Versions of this object" }, family.map((id) => {
    const it = BY_ID[id];
    if (!it) return null;
    const label = versionLabel(it);
    const current = id === img.id;
    const kids = [
      /* @__PURE__ */ React.createElement("img", { src: verSrc(id), alt: "", loading: "lazy", decoding: "async" }),
      /* @__PURE__ */ React.createElement("span", { className: "dso-ver-cap" }, label)
    ];
    if (current) {
      return /* @__PURE__ */ React.createElement("span", { key: id, className: "dso-ver-thumb is-current", "aria-current": "true", title: it.name }, kids);
    }
    return /* @__PURE__ */ React.createElement("button", { key: id, type: "button", className: "dso-ver-thumb", title: it.name, onClick: () => go({ v: "image", id }) }, kids);
  }));
}
function versionNote(it) {
  const family = FAMILY[it.id] || [];
  if (family.length < 2) return null;
  const idx = family.indexOf(it.id);
  if (idx < 0) return null;
  return /* @__PURE__ */ React.createElement("span", { className: "dso-gal-tag dso-gal-versions" }, idx + 1 + " of " + family.length + " versions");
}
function groupOf(im) {
  if (!im.sky) return "solar";
  const t = im.type.toLowerCase();
  if (t.includes("cluster") && !t.includes("nebula")) return "clusters";
  if (t.includes("galaxy") || t.includes("galaxies") || t.includes("chain")) return "galaxies";
  if (t.includes("nebula") || t.includes("supernova") || t.includes("remnant") || t.includes("dark")) return "nebulae";
  if (t.includes("cluster")) return "clusters";
  return "nebulae";
}
function showDate(d) {
  if (!d) return "";
  const y = parseInt(d.slice(0, 4), 10);
  if (!y || y > 2026) return "date unparsed";
  return d;
}
function draftStory(im) {
  let fact = FACTS[im.id] || "";
  if (!fact && im.role === "iteration") {
    const fam = FAMILY[im.id] || [];
    for (let i = 0; i < fam.length; i++) {
      const other = BY_ID[fam[i]];
      if (other && other.role !== "iteration" && FACTS[other.id]) {
        fact = FACTS[other.id];
        break;
      }
    }
  }
  const bits = fact ? [fact] : [];
  if (im.dor && im.integ) bits.push("This gallery frame is dated " + im.dor + ", with " + im.integ + " of integration.");
  else if (im.dor) bits.push("This gallery frame is dated " + im.dor + ".");
  else if (im.integ) bits.push("Recorded integration is " + im.integ + ".");
  const nights = im.logDates.split(";").map((s) => s.trim()).filter(Boolean);
  if (nights.length > 1) bits.push("Linked imaging nights: " + nights.join(", ") + ".");
  if (im.id === "cone") bits.push("The log for this image is the Christmas Tree session of 18 Mar 2025, the same NGC 2264 complex.");
  if (im.id === "ghost") bits.push("The linked log is the three-night Ghost run whose filename date of record is 9 Sep 2025, covering the 12 Sep catalog night.");
  if (im.id === "double-cluster") bits.push("The linked log is dated 17 Oct 2025, the morning after the 16 Oct night. The catalog describes a mix of L-eXtreme and L-Pro data totaling 8.1 hours.");
  if (im.id === "m33-29h") bits.push("This is the site\u2019s one Triangulum image: the reprocessed 29-hour M33_Subselect, signed, from the Oct 21\u201324, 2024 data.");
  if (im.id === "lunar-eclipse") bits.push("This frame was taken with a Celestron NexStar 6SE and an iPhone 15.");
  if (im.id === "jupiter") bits.push("This frame was taken with a Celestron C8 and a ZWO ASI678MC on a Celestron Advanced VX.");
  if (im.id === "saturn") bits.push("This frame shows Saturn with Titan. Equipment, date, and camera were not recorded for this file.");
  if (im.id === "eclipse-totality" || im.id === "eclipse-prominences" || im.id === "eclipse-partial") bits.push("Taken in Carmel, Indiana, on 8 April 2024 with an Astro-Tech AT72EDII and a ZWO ASI678MC, during a one-off trip.");
  if (im.id === "moon-single") bits.push("This is a single 0.001-second exposure, not a stacked video capture.");
  return bits.join(" ");
}
function atlasWindow(src, sw, sh, x, y, w, h, alt) {
  return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: "100%", height: "100%", overflow: "hidden" } }, /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "absolute",
        width: sw / w * 100 + "%",
        height: sh / h * 100 + "%",
        left: -x / w * 100 + "%",
        top: -y / h * 100 + "%"
      }
    },
    /* @__PURE__ */ React.createElement(Image, { src, alt, fit: "cover", width: "100%", ratio: sw + "/" + sh })
  ));
}
const ADDED = {
  "draco-trio": { src: "assets/added/draco-trio.jpg", thumb: "assets/added/thumbs/draco-trio.jpg", w: 3000, h: 2785 },
  m101: { src: "assets/added/m101.jpg", thumb: "assets/added/thumbs/m101.jpg", w: 3000, h: 1739 },
  "butterfly-foraxx": { src: "assets/added/butterfly-foraxx.jpg", w: 3000, h: 3000 },
  "moon-crescent": { src: "assets/added/moon-crescent.jpg", w: 2392, h: 1844 },
  "elephants-alt": { src: "assets/added/elephants-alt.jpg", w: 3000, h: 2108 },
  "fireworks-wide": { src: "assets/added/fireworks-wide.jpg", w: 3000, h: 1962 },
  "pelican-foraxx": { src: "assets/added/pelican-foraxx.jpg", w: 3000, h: 2000 },
  "horsehead-foraxx": { src: "assets/added/horsehead-foraxx.jpg", w: 3000, h: 1948 },
  "jupiter-111323": { src: "assets/added/jupiter-111323.jpg", w: 484, h: 388 },
  "eagle-drizzle": { src: "assets/added/eagle-drizzle.jpg", w: 3000, h: 2035 },
  "bodes-110926": { src: "assets/added/bodes-110926.jpg", w: 3000, h: 1770 },
  "heart-mel15": { src: "assets/added/heart-mel15.jpg", w: 2315, h: 3000 },
  "moon-022826": { src: "assets/added/moon-022826.jpg", w: 1920, h: 1088 },
  "moon-102326": { src: "assets/added/moon-102326.jpg", w: 2820, h: 1614 },
  "ngc7822-foraxx": { src: "assets/added/ngc7822-foraxx.jpg", w: 3000, h: 1830 },
  "pacman-alt": { src: "assets/added/pacman-alt.jpg", w: 3000, h: 1976 },
  "pacman-foraxx": { src: "assets/added/pacman-foraxx.jpg", w: 3000, h: 1976 },
  "ngc7822-question": { src: "assets/added/ngc7822-question.jpg", w: 3000, h: 1923 },
  "saturn-auto": { src: "assets/added/saturn-auto.jpg", w: 496, h: 467 },
  "saturn-rgb": { src: "assets/added/saturn-rgb.jpg", w: 464, h: 348 },
  "shark-trad": { src: "assets/added/shark-trad.jpg", w: 2430, h: 3000 },
  "wizard-foraxx": { src: "assets/added/wizard-foraxx.jpg", w: 3000, h: 1832 }
};
function fileFrame(im, kind) {
  const file = ADDED[im.id];
  const alt = kind === "hero" ? im.name + ". " + im.catalog + "." : im.name;
  const src = kind === "thumb" && file.thumb ? file.thumb : file.src;
  if (kind === "hero") {
    return /* @__PURE__ */ React.createElement("div", { className: "dso-file-hero", "data-grok-keep-colors": "", style: { width: "100%", backgroundColor: "#0a0c10" } }, /* @__PURE__ */ React.createElement("img", { src, alt, width: file.w, height: file.h, loading: "lazy", decoding: "async" }));
  }
  return /* @__PURE__ */ React.createElement("div", { className: "dso-file-thumb", "data-grok-keep-colors": "", style: { position: "relative", width: "100%", aspectRatio: "3 / 2", overflow: "hidden", backgroundColor: "#0a0c10" } }, /* @__PURE__ */ React.createElement("img", { src, alt, width: file.w, height: file.h, loading: "lazy", decoding: "async" }));
}
function frame(im, kind) {
  if (ADDED[im.id]) return fileFrame(im, kind);
  const alt = im.name + ". " + im.catalog + ".";
  const recHero = HERO_REC[im.id];
  const rec = kind === "hero" && recHero ? recHero : THUMB_REC[im.id];
  if (!rec) return null;
  const si = rec[0];
  const x = rec[1];
  const y = rec[2];
  const w = rec[3];
  const h = rec[4];
  const sheets = kind === "hero" && recHero ? HERO_SHEETS : THUMB_SHEETS;
  const wh = kind === "hero" && recHero ? HERO_WH : THUMB_WH;
  const sw = wh[si][0];
  const sh = wh[si][1];
  const windowed = atlasWindow(sheets[si], sw, sh, x, y, w, h, kind === "hero" ? alt : im.name);
  if (kind === "hero") {
    return /* @__PURE__ */ React.createElement("div", { className: "dso-thumb", style: { width: "100%", backgroundColor: "#0a0c10", aspectRatio: w + " / " + h, overflow: "hidden" } }, windowed);
  }
  const taller = h * 3 > w * 2;
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "dso-thumb",
      style: {
        position: "relative",
        width: "100%",
        aspectRatio: "3 / 2",
        overflow: "hidden",
        backgroundColor: "#0a0c10"
      }
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: taller ? {
          position: "absolute",
          height: "100%",
          aspectRatio: w + " / " + h,
          left: "50%",
          top: 0,
          transform: "translateX(-50%)",
          overflow: "hidden"
        } : {
          position: "absolute",
          width: "100%",
          aspectRatio: w + " / " + h,
          left: 0,
          top: "50%",
          transform: "translateY(-50%)",
          overflow: "hidden"
        }
      },
      windowed
    )
  );
}
function equipPhoto(e) {
  if (e.photo) {
    const cell = e.photoCell;
    const product = !!(cell && cell[2] === cell[3] && e.photoCredit);
    const photo = cell ? /* @__PURE__ */ React.createElement(
      "div",
      {
        className: product ? "dso-eq-product" : "dso-thumb",
        style: { width: "100%", maxWidth: product ? 420 : void 0, backgroundColor: product ? "#ffffff" : "#0a0c10", aspectRatio: cell[2] + " / " + cell[3], overflow: "hidden" }
      },
      atlasWindow(e.photo, EQ_EXTRA_WH[0], EQ_EXTRA_WH[1], cell[0], cell[1], cell[2], cell[3], e.photoAlt || e.name)
    ) : /* @__PURE__ */ React.createElement("div", { className: "dso-thumb", style: { width: "100%", backgroundColor: "#0a0c10" } }, /* @__PURE__ */ React.createElement(Image, { src: e.photo, alt: e.photoAlt || e.name, ratio: e.photoRatio, fit: "contain", width: "100%" }));
    return /* @__PURE__ */ React.createElement(React.Fragment, null, photo, e.photoCredit ? /* @__PURE__ */ React.createElement(Text, null, e.photoCredit) : null);
  }
  return /* @__PURE__ */ React.createElement(Text, null, "Photo pending.");
}
const EQUIP = [
  {
    id: "askar-120",
    name: "Askar 120 APO",
    group: "Telescopes",
    use: "Main deep-sky imaging setup, usually with the 0.8\xD7 reducer and an ASI2600MC Air.",
    link: ASKAR,
    hrefLabel: "Askar 120 APO spec Page",
    photo: "asset:eq-askar.jpg",
    photoAlt: "The Askar 120 APO in the backyard, with the ASI2600MC Air and EAF attached.",
    photoRatio: "3024/4032",
    specs: [
      { label: "Aperture", value: "120 mm (4.72 in)" },
      { label: "Focal length", value: "840 mm (672 mm with the 0.8\xD7 reducer)" },
      { label: "f-ratio", value: "f/7 (f/5.6 with the 0.8\xD7 reducer)" },
      { label: "Weight", value: "5.7 kg (12.6 lb) OTA; 6.5 kg (14.3 lb) with rings and dovetail" }
    ]
  },
  {
    id: "c8",
    name: "Celestron C8",
    group: "Planetary setup",
    use: "Part of the planetary setup, used mainly for planetary imaging with an ASI678MC, often with a 2\xD7 Barlow. The Jupiter image on this site (12 Dec 2023) was taken with the C8 and an ASI678MC on a Celestron Advanced VX.",
    link: C8,
    hrefLabel: "Celestron C8 spec Page",
    photo: "asset:eq-c8.jpg",
    photoAlt: "The Celestron C8 in the backyard at dusk, on a ZWO AM5.",
    photoRatio: "3024/4032",
    specs: [
      { label: "Aperture", value: "203.2 mm (8 in)" },
      { label: "Focal length", value: "2032 mm" },
      { label: "f-ratio", value: "f/10" },
      { label: "Weight", value: "12.5 lb (5.67 kg), current C8 XLT OTA catalog figure" }
    ]
  },
  {
    id: "nexstar-6se",
    name: "Celestron NexStar 6SE",
    group: "Planetary setup",
    use: "Part of the planetary setup, on its own single-arm alt-az GoTo mount, with a red-dot finder. The 14 Mar 2025 lunar-eclipse image on this site was taken with the NexStar 6SE and an iPhone 15.",
    link: N6,
    hrefLabel: "Celestron NexStar 6SE spec Page",
    photo: "asset:nexstar6se.jpg",
    photoAlt: "Celestron NexStar 6SE by the water, on its single-arm alt-az GoTo mount, with the hand controller and a red-dot finder.",
    photoRatio: "3024/4032",
    note: "Used for lunar, planetary and visual observing.",
    specs: [
      { label: "Aperture", value: "150 mm (5.91 in)" },
      { label: "Focal length", value: "1500 mm" },
      { label: "f-ratio", value: "f/10" },
      { label: "Weight", value: "8 lb (3.6 kg) OTA; 28 lb (12.7 kg) total kit" }
    ]
  },
  {
    id: "at72edii",
    name: "Astro-Tech AT72ED II",
    group: "Telescopes",
    use: "Starting refractor and earlier wide-field imaging scope, used on some 2023\u20132025 images including the 2023 Dumbbell and Hubble-palette Pelican, and the 4 May 2025 Moon. Currently used as a visual spotting scope.",
    photo: "asset:eq-at72.jpg",
    photoAlt: "The Astro-Tech AT72ED II on the desk, with an ASIAIR Plus on the tube rings.",
    photoRatio: "4032/3024",
    specs: [
      { label: "Aperture", value: "72 mm (2.83 in)" },
      { label: "Focal length", value: "430 mm" },
      { label: "f-ratio", value: "f/6" },
      { label: "Weight", value: "4.15 lb OTA; 4.8 lb with rings and dovetail" },
      { label: "With 0.8\xD7 reducer", value: "344 mm at f/4.78" }
    ]
  },
  {
    id: "am5n",
    name: "ZWO AM5N",
    group: "Mount",
    use: "The current imaging mount, used with the Askar 120 and the C8.",
    photo: "asset:eq-am5.jpg",
    photoAlt: "The ZWO AM5 mount under the Askar 120, during a polar-alignment session.",
    photoRatio: "3024/4032",
    specs: [
      { label: "Type", value: "Strain-wave (harmonic) equatorial / alt-az mount" },
      { label: "Payload", value: "15 kg without a counterweight; 20 kg with a counterweight (reference figures, 25 cm lever arm)" },
      { label: "Weight", value: "5.5 kg (mount head)" }
    ]
  },
  {
    id: "asi2600",
    name: "ZWO ASI2600MC Air",
    group: "Cameras",
    use: "The camera used with the Askar 120 for most of the recent deep-sky work on this site.",
    photo: "asset:eq-asi2600.jpg",
    photoAlt: "The back of the ZWO ASI2600MC Air, on the Askar 120, with the EAF visible.",
    photoRatio: "2056/3163",
    specs: [
      { label: "Sensor", value: "Sony IMX571, APS-C (23.5 \xD7 15.7 mm)" },
      { label: "Resolution", value: "6248 \xD7 4176" },
      { label: "Pixel size", value: "3.76 \xB5m" },
      { label: "Color/mono", value: "Color" },
      { label: "Cooled", value: "Yes, two-stage TEC" }
    ]
  },
  {
    id: "asi585",
    name: "ZWO ASI585MC Air",
    group: "Cameras",
    use: "On the current confirmed kit.",
    specs: [
      { label: "Sensor", value: 'Sony IMX585, 1/1.2" (11.2 \xD7 6.3 mm)' },
      { label: "Resolution", value: "3840 \xD7 2160" },
      { label: "Pixel size", value: "2.9 \xB5m" },
      { label: "Color/mono", value: "Color" },
      { label: "Cooled", value: "Yes, two-stage TEC" }
    ]
  },
  {
    id: "asi533",
    name: "ZWO ASI533MC Pro",
    group: "Cameras",
    use: "Used on a number of earlier site images, including frames with the Askar 120 or the AT72EDII, and several lunar stills.",
    photo: "asset:eq-asiair.jpg",
    photoAlt: "ZWO ASI533MC Pro cooled color camera.",
    photoRatio: "800/800",
    photoCell: [1665, 4, 800, 800],
    photoCredit: "Photo: ZWO",
    specs: [
      { label: "Sensor", value: 'Sony IMX533, 1" (11.31 \xD7 11.31 mm)' },
      { label: "Resolution", value: "3008 \xD7 3008" },
      { label: "Pixel size", value: "3.76 \xB5m" },
      { label: "Color/mono", value: "Color" },
      { label: "Cooled", value: "Yes, two-stage TEC" }
    ]
  },
  {
    id: "asi120mc",
    name: "ZWO ASI120MC",
    group: "Cameras",
    use: "On the current confirmed kit. Also a candidate for the ASI120 guide camera used with the 30F4.",
    photo: "asset:eq-asiair.jpg",
    photoAlt: "ZWO ASI120MC-S color camera.",
    photoRatio: "800/800",
    photoCell: [4, 810, 800, 800],
    photoCredit: "Photo: ZWO.",
    specs: [
      { label: "Sensor", value: 'AR0130CS, 1/3"' },
      { label: "Resolution", value: "1280 \xD7 960" },
      { label: "Pixel size", value: "3.75 \xB5m" },
      { label: "Color/mono", value: "Color" },
      { label: "Cooled", value: "No" }
    ]
  },
  {
    id: "asi678",
    name: "ZWO ASI678MC",
    group: "Planetary setup",
    use: "Part of the planetary setup. The planetary camera used with the C8, including the 12 Dec 2023 Jupiter image.",
    specs: [
      { label: "Sensor", value: 'Sony IMX678, 1/1.8" (7.68 \xD7 4.32 mm)' },
      { label: "Resolution", value: "3840 \xD7 2160" },
      { label: "Pixel size", value: "2.0 \xB5m" },
      { label: "Color/mono", value: "Color" },
      { label: "Cooled", value: "No" }
    ]
  },
  {
    id: "asi220",
    name: "ZWO ASI220MM Mini",
    group: "Cameras",
    use: "On the current confirmed kit.",
    photo: "asset:eq-asiair.jpg",
    photoAlt: "The ZWO ASI220MM Mini, the red guide camera, on a guide scope.",
    photoRatio: "866/709",
    photoCell: [795, 49, 866, 709],
    specs: [
      { label: "Sensor", value: 'SC2210, 1/1.8" (7.68 \xD7 4.32 mm)' },
      { label: "Resolution", value: "1920 \xD7 1080" },
      { label: "Pixel size", value: "4 \xB5m" },
      { label: "Color/mono", value: "Mono" },
      { label: "Cooled", value: "No" }
    ]
  },
  {
    id: "asi120mm-mini",
    name: "ZWO ASI120MM Mini",
    group: "Cameras",
    use: "On the current confirmed kit. Also a candidate for the ASI120 guide camera used with the 30F4.",
    specs: [
      { label: "Sensor", value: 'AR0130CS, 1/3" (4.8 \xD7 3.6 mm)' },
      { label: "Resolution", value: "1280 \xD7 960" },
      { label: "Pixel size", value: "3.75 \xB5m" },
      { label: "Color/mono", value: "Mono" },
      { label: "Cooled", value: "No" }
    ]
  },
  {
    id: "zwo-30f4",
    name: "ZWO 30F4 with ASI120",
    group: "Guiding",
    use: "The confirmed guiding setup: a ZWO 30F4 mini guide scope with a ZWO ASI120 guide camera. The list includes both an ASI120MC and an ASI120MM Mini; which body is on the 30F4 was not specified.",
    photo: "asset:eq-30f4.jpg",
    photoAlt: "The ZWO 30F4 mini guide scope, mounted on the AT72ED II, with a guide camera attached.",
    photoRatio: "1848/1175",
    specs: [
      { label: "Aperture", value: "30 mm" },
      { label: "Focal length", value: "120 mm (f/4)" }
    ]
  },
  {
    id: "asiair-plus",
    name: "ZWO ASIAIR Plus",
    group: "Control",
    use: "Wireless controller used with the current imaging rigs.",
    photo: "asset:eq-asiair.jpg",
    photoAlt: "The ZWO ASIAIR Plus, with the model name visible on the red controller.",
    photoRatio: "787/729",
    photoCell: [4, 39, 787, 729],
    specs: [
      { label: "Role", value: "Wireless controller for compatible cameras, mounts, guiders, and the EAF" },
      { label: "Weight", value: "210 g" }
    ]
  },
  {
    id: "eaf",
    name: "ZWO EAF",
    group: "Focuser",
    use: "Electronic focuser on the current imaging scopes.",
    photo: "asset:eq-eaf.jpg",
    photoAlt: "The ZWO EAF electronic focuser on the Askar 120, during an autofocus run.",
    photoRatio: "3024/4032",
    specs: [
      { label: "Payload", value: "5 kg" },
      { label: "Weight", value: "215 g (standard EAF)" }
    ]
  },
  {
    id: "l-extreme",
    name: "Optolong L-eXtreme",
    group: "Filters",
    use: "Dual-narrowband filter used on a number of emission-nebula images on this site.",
    photo: "asset:eq-asiair.jpg",
    photoAlt: "Optolong L-eXtreme dual-narrowband filter.",
    photoRatio: "800/800",
    photoCell: [808, 810, 800, 800],
    photoCredit: "Photo: Optolong.",
    specs: [
      { label: "Type", value: "Dual narrowband" },
      { label: "Bandpass", value: "Two 7 nm bands, at H\u03B1 and OIII" }
    ]
  },
  {
    id: "l-pro",
    name: "Optolong L-Pro",
    group: "Filters",
    use: "Multi-bandpass light-pollution filter used on a number of site images.",
    photo: "asset:eq-asiair.jpg",
    photoAlt: "Optolong L-Pro light-pollution filter.",
    photoRatio: "800/800",
    photoCell: [1612, 810, 800, 800],
    photoCredit: "Photo: Optolong.",
    specs: [
      { label: "Type", value: "Multi-bandpass light-pollution filter" },
      { label: "Bandpass", value: "380\u2013750 nm, passing major nebula lines and blocking Na and Hg lamp lines" }
    ]
  },
  {
    id: "duo-band",
    name: "ZWO Duo-Band",
    group: "Filters",
    use: "Dual-narrowband filter used on some earlier site images, including the 2023 Dumbbell and Hubble-palette Pelican.",
    specs: [
      { label: "Type", value: "Dual narrowband" },
      { label: "Bandpass", value: "H\u03B1 15 nm (656.3 nm); OIII 35 nm (500.7 nm)" }
    ]
  },
  {
    id: "uv-ir",
    name: "ZWO UV/IR Cut",
    group: "Filters",
    use: "UV/IR cut filter used on some lunar and other site images. ZWO's product page does not publish a numerical passband.",
    specs: [
      { label: "Type", value: "UV/IR cut filter" }
    ]
  }
];
function imagesForEquip(id) {
  return IMAGES.filter((im) => {
    const g = (im.gear || "").toLowerCase();
    const f = (im.filter || "").toLowerCase();
    if (id === "askar-120") return g.includes("askar");
    if (id === "c8") return g.includes("c8") || g.includes("celestron c8");
    if (id === "at72edii") return g.includes("at72") || g.includes("astro-tech");
    if (id === "am5n") return g.includes("am5");
    if (id === "asi2600") return g.includes("2600");
    if (id === "asi585") return g.includes("585");
    if (id === "asi533") return g.includes("533");
    if (id === "asi120mc") return g.includes("120mc");
    if (id === "asi678") return g.includes("678");
    if (id === "asi220") return g.includes("220");
    if (id === "asi120mm-mini") return g.includes("120mm");
    if (id === "zwo-30f4") return g.includes("30f4") || g.includes("30 f4");
    if (id === "asiair-plus") return g.includes("asiair");
    if (id === "eaf") return g.includes("eaf");
    if (id === "l-extreme") return f.includes("extreme") || g.includes("extreme");
    if (id === "l-pro") return f.includes("l-pro") || f.includes("l pro") || g.includes("l-pro");
    if (id === "duo-band") return f.includes("duo") || g.includes("duo");
    if (id === "uv-ir") return f.includes("uv") || f.includes("ir cut") || g.includes("uv ir") || g.includes("uv/ir");
    if (id === "nexstar-6se") return g.includes("nexstar") || g.includes("iphone");
    return false;
  });
}
const EQUIP_LINKS = [
  { re: /Askar 120\s*APO/i, id: "askar-120" },
  { re: /Astro-Tech AT72ED\s*II|AT72EDII/i, id: "at72edii" },
  { re: /Celestron NexStar 6SE/i, id: "nexstar-6se" },
  { re: /Celestron C8/i, id: "c8" },
  { re: /ZWO ASI2600MC\s*Air/i, id: "asi2600" },
  { re: /ZWO ASI533MC Pro/i, id: "asi533" },
  { re: /ZWO ASI678MC/i, id: "asi678" },
  { re: /ZWO ASI585MC\s*Air/i, id: "asi585" },
  { re: /ZWO ASI220MM Mini/i, id: "asi220" },
  { re: /ZWO ASI120MC(?:-S)?/i, id: "asi120mc" },
  { re: /ASI120MM Mini/i, id: "asi120mm-mini" },
  { re: /ZWO AM5N/i, id: "am5n" },
  { re: /ZWO AM5\b/i, id: "am5n" },
  { re: /ZWO ASIAIR Plus/i, id: "asiair-plus" },
  { re: /ZWO EAF/i, id: "eaf" },
  { re: /ZWO 30F4/i, id: "zwo-30f4" },
  { re: /Optolong L-e?Xtreme(?: 2″)?/i, id: "l-extreme" },
  { re: /Optolong L-Pro(?: 2″)?/i, id: "l-pro" },
  { re: /ZWO (?:UV\/IR Cut|UV IR CUT)(?: 2″)?/i, id: "uv-ir" },
  { re: /(?:ZWO )?Duo-?Band/i, id: "duo-band" }
];
function gearLinks(text, onEquip) {
  if (!text) return text;
  const nodes = [];
  let rest = text;
  let k = 0;
  while (rest.length) {
    let best = null;
    for (const p of EQUIP_LINKS) {
      const m = rest.match(p.re);
      if (m && m.index != null && (best == null || m.index < best.start || m.index === best.start && m[0].length > best.end - best.start)) {
        best = { start: m.index, end: m.index + m[0].length, id: p.id };
      }
    }
    if (!best) {
      nodes.push(rest);
      break;
    }
    if (best.start > 0) nodes.push(rest.slice(0, best.start));
    const label = rest.slice(best.start, best.end);
    const id = best.id;
    nodes.push(
      /* @__PURE__ */ React.createElement(
        "span",
        {
          key: "eq" + k++,
          role: "link",
          tabIndex: 0,
          onClick: () => onEquip(id),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onEquip(id);
            }
          },
          style: { color: "#e8c56b", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 2 }
        },
        label
      )
    );
    rest = rest.slice(best.end);
  }
  return nodes;
}
function flyRand(seed) {
  let a = seed >>> 0;
  return function() {
    a = a + 1831565813 >>> 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function flyEase(t) {
  const x = t < 0 ? 0 : t > 1 ? 1 : t;
  return x * x * (3 - 2 * x);
}
function flyStarCount() {
  if (typeof window === "undefined") return FLY_N;
  const w = window.innerWidth || 1200;
  const h = window.innerHeight || 800;
  if (Math.min(w, h) <= 520) return FLY_N_PHONE;
  if (w * h < 1200000) return FLY_N_TABLET;
  return FLY_N;
}
function flyCruise(t) {
  return t > 0 && t < 1 ? 1 : 0;
}
function flyNebScale(t) {
  const u = t < 0 ? 0 : t > 1 ? 1 : t;
  return 1 + FLY_TUNE.nebulaGrow * u;
}
const FLY_COLS = [
  [214, 226, 245],
  [240, 243, 250],
  [250, 236, 214]
];
function makeFlyStars(n) {
  const rnd = flyRand(23063);
  const out = [];
  for (let i = 0; i < n; i++) {
    const pick = rnd();
    const tint = pick < 0.78 ? 1 : pick < 0.9 ? 0 : 2;
    const band = rnd();
    let z;
    if (band < 0.16) z = 0.48 + rnd() * 0.38;
    else if (band < 0.5) z = 1.45 + rnd() * 0.7;
    else z = 4.8 + rnd() * 3.2;
    out.push({
      x: (rnd() * 2 - 1) * 1.35,
      y: (rnd() * 2 - 1) * 1.05,
      z,
      lum: 0.22 + Math.pow(rnd(), 1.5) * 0.78,
      tint,
      spike: 0
    });
  }
  let a = -1;
  let b = -1;
  for (let i = 0; i < out.length; i++) {
    const lum = out[i].lum;
    if (a < 0 || lum > out[a].lum) {
      b = a;
      a = i;
    } else if (b < 0 || lum > out[b].lum) {
      b = i;
    }
  }
  if (a >= 0) out[a].spike = 1;
  if (b >= 0) out[b].spike = 1;
  return out;
}
function flyImgReady(im) {
  if (!im || !im.complete || !im.naturalWidth) return false;
  if (im.getAttribute("data-fly-crop") === "1") return true;
  return im.naturalWidth >= FLY_ATLAS.sw;
}
function findImg(node) {
  if (!node) return null;
  if (node.tagName === "IMG" && flyImgReady(node)) return node;
  const list = node.querySelectorAll("img");
  let best = null;
  for (let i = 0; i < list.length; i++) {
    const im = list[i];
    if (flyImgReady(im)) return im;
    if (!best || im.naturalWidth > best.naturalWidth) best = im;
  }
  return best;
}
function FlyIntro({ onOpenSky }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const sheetRef = useRef(null);
  const starsRef = useRef(makeFlyStars(flyStarCount()));
  const endNow = useRef(false);
  const skipJump = useRef(0);
  const reduced0 = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [reduced] = useState(reduced0);
  const [phase, setPhase] = useState(reduced0 ? "done" : "play");
  const [showTitle, setShowTitle] = useState(reduced0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const id = "dso-fly-css";
    const css = ".dso-fly{width:100%;height:100%;background:transparent;position:absolute;inset:0;overflow:hidden}.dso-fly canvas{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:1;transition:opacity .7s ease}.dso-fly-load{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none}.dso-fly-ui{position:absolute;top:12px;right:16px;z-index:3;pointer-events:auto}";
    let s = document.getElementById(id);
    if (!s) {
      s = document.createElement("style");
      s.id = id;
      document.head.appendChild(s);
    }
    s.textContent = css;
  }, []);
  useEffect(() => {
    const canvasEl = canvasRef.current;
    const wrapEl = wrapRef.current;
    if (!canvasEl || !wrapEl || typeof window === "undefined") return;
    const ctxEl = canvasEl.getContext("2d", { alpha: false });
    if (!ctxEl) return;
    const canvas = canvasEl;
    const wrap = wrapEl;
    const ctx = ctxEl;
    let raf = 0;
    let start = 0;
    let last = 0;
    let stopped = false;
    let ready = false;
    let atlas = null;
    let phaseSet = reduced;
    const stars = starsRef.current;
    const titleOn = { v: reduced };
    const rnd = flyRand(40503 + run);
    let fieldW = 0;
    let fieldH = 0;
    const cores = [];
    const spikes = [];
    let nebulaCache = null;
    let nebulaFrame = null;
    let nebulaKey = "";
    const dust = [];
    function bakePsf(size, sigma, rgb) {
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const g = c.getContext("2d");
      if (!g) return c;
      const img = g.createImageData(size, size);
      const px = img.data;
      const cx = (size - 1) / 2;
      const cy = (size - 1) / 2;
      const inv = 1 / (2 * sigma * sigma);
      let i = 0;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = x - cx;
          const dy = y - cy;
          const a = Math.exp(-(dx * dx + dy * dy) * inv);
          px[i] = rgb[0];
          px[i + 1] = rgb[1];
          px[i + 2] = rgb[2];
          px[i + 3] = Math.round(a * 255);
          i += 4;
        }
      }
      g.putImageData(img, 0, 0);
      return c;
    }
    function bakeSpikes(size, rgb) {
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const g = c.getContext("2d");
      if (!g) return c;
      const img = g.createImageData(size, size);
      const px = img.data;
      const cx = (size - 1) / 2;
      const cy = (size - 1) / 2;
      const reach = size * 0.46;
      const half = 0.55;
      let i = 0;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dx = x - cx;
          const dy = y - cy;
          const alongX = Math.abs(dx) <= reach && Math.abs(dy) <= half;
          const alongY = Math.abs(dy) <= reach && Math.abs(dx) <= half;
          let a = 0;
          if (alongX) a = Math.max(a, (1 - Math.abs(dx) / reach) * (1 - Math.abs(dy) / (half + 1e-3)));
          if (alongY) a = Math.max(a, (1 - Math.abs(dy) / reach) * (1 - Math.abs(dx) / (half + 1e-3)));
          a *= 0.55;
          px[i] = rgb[0];
          px[i + 1] = rgb[1];
          px[i + 2] = rgb[2];
          px[i + 3] = Math.round(a * 255);
          i += 4;
        }
      }
      g.putImageData(img, 0, 0);
      return c;
    }
    function bakeStreak(w, h, rgb) {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const g = c.getContext("2d");
      if (!g) return c;
      const img = g.createImageData(w, h);
      const px = img.data;
      const cx = w * 0.62;
      const cy = (h - 1) / 2;
      const invX = 1 / (2 * (w * 0.28) * (w * 0.28));
      const invY = 1 / (2 * (h * 0.22) * (h * 0.22));
      let i = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const a = Math.exp(-((x - cx) * (x - cx) * invX + (y - cy) * (y - cy) * invY));
          px[i] = rgb[0];
          px[i + 1] = rgb[1];
          px[i + 2] = rgb[2];
          px[i + 3] = Math.round(a * 255);
          i += 4;
        }
      }
      g.putImageData(img, 0, 0);
      return c;
    }
    for (let c = 0; c < FLY_COLS.length; c++) {
      cores.push(bakePsf(64, 6.2, FLY_COLS[c]));
      spikes.push(bakeSpikes(64, FLY_COLS[c]));
    }
    function resize() {
      const cssW = Math.max(1, wrap.clientWidth);
      const cssH = Math.max(1, wrap.clientHeight);
      let dpr = Math.min(2, window.devicePixelRatio || 1);
      const maxPixels = 2500000;
      if (cssW * cssH * dpr * dpr > maxPixels) dpr = Math.max(1, Math.sqrt(maxPixels / (cssW * cssH)));
      const bw = Math.round(cssW * dpr);
      const bh = Math.round(cssH * dpr);
      if (canvas.width === bw && canvas.height === bh) return false;
      canvas.width = bw;
      canvas.height = bh;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "low";
      nebulaCache = null;
      nebulaFrame = null;
      nebulaKey = "";
      return true;
    }
    function respawn(st) {
      st.x = (rnd() * 2 - 1) * 1.35;
      st.y = (rnd() * 2 - 1) * 1.05;
      st.z = 5.2 + rnd() * 2.6;
    }
    function stepStars(dt, rate) {
      if (dt <= 0 || rate <= 0) return;
      const dz = FLY_TUNE.zSpeed * rate * dt;
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        st.z -= dz;
        if (st.z < FLY_TUNE.nearZ) respawn(st);
      }
      for (let i = 0; i < dust.length; i++) {
        if (dust[i].z > 0) dust[i].z -= dz;
      }
    }
    function paintNebulaCache(w, h) {
      if (nebulaCache && nebulaCache.width === w && nebulaCache.height === h) return nebulaCache;
      const hero = document.getElementById("dso-hero-img");
      const img = hero && hero.complete && hero.naturalWidth ? hero : atlas;
      if (!img || !img.naturalWidth) return null;
      const crop = img.getAttribute && img.getAttribute("data-fly-crop") === "1";
      const fromAtlas = img === atlas && !crop;
      const sx = fromAtlas ? FLY_ATLAS.x : 0;
      const sy = fromAtlas ? FLY_ATLAS.y : 0;
      const iw = fromAtlas ? FLY_ATLAS.w : img.naturalWidth;
      const ih = fromAtlas ? FLY_ATLAS.h : img.naturalHeight;
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const g = c.getContext("2d", { alpha: false });
      if (!g) return null;
      const cover = Math.max(w / iw, h / ih);
      const dw = iw * cover;
      const dh = ih * cover;
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      g.drawImage(img, sx, sy, iw, ih, Math.round((w - dw) / 2), Math.round((h - dh) / 2), Math.round(dw), Math.round(dh));
      nebulaCache = c;
      return c;
    }
    function drawNebula(w, h) {
      const cache = paintNebulaCache(w, h);
      if (!cache) return false;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;
      ctx.drawImage(cache, 0, 0);
      ctx.restore();
      return true;
    }
    function ensureDust() {
      if (dust.length) return;
      const phone = wrap.clientWidth <= 700;
      const specs = [
        { rgb: "110,68,32", kind: "amber", x: 0.58, y: 0.24, z: 0.42, count: 6 },
        { rgb: "86,48,26", kind: "amber", x: -0.46, y: 0.36, z: 0.5, count: 5 },
        { rgb: "196,150,162", kind: "pink", x: 0.2, y: -0.16, z: 1.45, count: 8 }
      ];
      if (!phone) specs.push({ rgb: "176,126,148", kind: "pink", x: -0.26, y: 0.14, z: 1.7, count: 7 });
      for (let s = 0; s < specs.length; s++) {
        const spec = specs[s];
        const c = document.createElement("canvas");
        c.width = phone ? 480 : 640;
        c.height = phone ? 270 : 360;
        const g = c.getContext("2d");
        const dustRnd = flyRand(9000 + s * 17);
        for (let i = 0; i < spec.count; i++) {
          const x = dustRnd() * c.width;
          const y = dustRnd() * c.height;
          const rx = (0.18 + dustRnd() * 0.28) * c.width;
          g.save();
          g.translate(x, y);
          g.rotate(dustRnd() * Math.PI);
          g.scale(1, 0.28 + dustRnd() * 0.35);
          const grd = g.createRadialGradient(0, 0, 0, 0, 0, rx);
          grd.addColorStop(0, "rgba(" + spec.rgb + ",0.65)");
          grd.addColorStop(1, "rgba(" + spec.rgb + ",0)");
          g.fillStyle = grd;
          g.beginPath();
          g.arc(0, 0, rx, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        dust.push({ img: c, kind: spec.kind, x: spec.x, y: spec.y, z: spec.z });
      }
    }
    function drawDust(w, h) {
      ensureDust();
      const vp = vanishPoint(w, h);
      const focal = FLY_TUNE.focal * Math.min(w, h);
      for (let i = 0; i < dust.length; i++) {
        const layer = dust[i];
        if (layer.z < FLY_TUNE.nearZ) continue;
        const sx = vp.x + layer.x / layer.z * focal;
        const sy = vp.y + layer.y / layer.z * focal;
        const size = (layer.kind === "amber" ? 0.55 : 0.34) * Math.min(w, h) / layer.z;
        ctx.globalAlpha = layer.kind === "amber" ? 0.3 : 0.16;
        ctx.drawImage(layer.img, sx - size / 2, sy - size / 2, size, size * 0.72);
      }
      ctx.globalAlpha = 1;
    }
    function vanishPoint(w, h) {
      if (h > w) return { x: w * 0.62, y: h * 0.33 };
      return { x: w * 0.65, y: h * 0.6 };
    }
    function drawStars(w, h, appear) {
      const vp = vanishPoint(w, h);
      const focal = FLY_TUNE.focal * Math.min(w, h);
      const margin = 0.07 * Math.min(w, h);
      const dprScale = w / Math.max(1, wrap.clientWidth);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const z = st.z;
        const sx = vp.x + st.x / z * focal;
        const sy = vp.y + st.y / z * focal;
        if (sx < -8 || sx > w + 8 || sy < -8 || sy > h + 8) continue;
        const nearness = z < 0.9 ? 1 : z < 2.2 ? 0.45 : 0.12;
        let fade = (0.22 + 0.78 * st.lum) * (0.45 + 0.55 * nearness) * appear;
        let edge = 1;
        if (sx < margin) edge = sx / margin;
        else if (sx > w - margin) edge = (w - sx) / margin;
        if (sy < margin) edge = Math.min(edge, sy / margin);
        else if (sy > h - margin) edge = Math.min(edge, (h - sy) / margin);
        if (edge < 0) edge = 0;
        fade *= edge;
        if (fade < 0.08) continue;
        const tint = st.tint;
        const css = z < 0.9 ? 2.4 + st.lum : z < 2.2 ? 1.5 : 1.05;
        const px = Math.max(1, css * dprScale);
        if (wrap.clientWidth > 800 && z < 1.1 && st.lum > 0.55) {
          ctx.globalAlpha = Math.min(0.22, fade * 0.28);
          ctx.drawImage(cores[tint], sx - px * 1.6, sy - px * 1.6, px * 3.2, px * 3.2);
        }
        const rgb = FLY_COLS[tint];
        ctx.globalAlpha = Math.min(1, fade);
        ctx.fillStyle = "rgb(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ")";
        ctx.fillRect(sx - px * 0.5, sy - px * 0.5, px, px);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }
    function draw(t, dt) {
      const w = canvas.width;
      const h = canvas.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const rate = reduced ? 0 : flyCruise(t);
      if (dt > 0 && rate > 0) {
        let remain = dt;
        while (remain > 0.0001) {
          const slice = Math.min(1 / 30, remain);
          stepStars(slice, rate);
          remain -= slice;
        }
      }
      ctx.fillStyle = "#05060a";
      ctx.fillRect(0, 0, w, h);
      const shown = reduced ? 0 : t;
      const appear = shown <= 0 ? 0 : Math.min(1, shown * FLY_MS / 450);
      const ok = drawNebula(w, h);
      if (!ok) return false;
      drawStars(w, h, appear);
      return true;
    }
    function tick(now) {
      if (stopped) return;
      if (document.hidden) {
        raf = 0;
        return;
      }
      if (!start) {
        start = now;
        last = now;
      }
      if (endNow.current && skipJump.current === 0) {
        const jump = Math.max(0, FLY_MS - (now - start));
        skipJump.current = jump;
        const jumpSec = Math.min(6, jump / 1000);
        const slices = Math.max(1, Math.round(jumpSec * 30));
        const slice = jumpSec / slices;
        const rate = flyCruise(0.5);
        for (let i = 0; i < slices; i++) stepStars(slice, rate);
        last = now;
      }
      const t = (now - start + skipJump.current) / FLY_MS;
      const dt = Math.min(0.25, Math.max(0, (now - last) / 1e3));
      last = now;
      draw(t, dt);
      if (t > 0.82 && !titleOn.v) {
        titleOn.v = true;
        setShowTitle(true);
      }
      if (t >= 1 && !phaseSet) {
        phaseSet = true;
        setPhase("done");
      }
      raf = window.requestAnimationFrame(tick);
    }
    function waitForFullRes() {
      return new Promise((resolve) => {
        let tries = 0;
        const finish = (img) => {
          if (typeof img.decode === "function") {
            img.decode().then(() => resolve(img)).catch(() => resolve(img));
          } else {
            resolve(img);
          }
        };
        const attempt = () => {
          if (stopped) {
            resolve(null);
            return;
          }
          const img = findImg(sheetRef.current);
          if (flyImgReady(img)) {
            finish(img);
            return;
          }
          tries += 1;
          if (tries > 600) {
            resolve(null);
            return;
          }
          raf = window.requestAnimationFrame(attempt);
        };
        attempt();
      });
    }
    resize();
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    canvas.style.opacity = "0";
    let hiddenAt = 0;
    const onVis = () => {
      if (stopped) return;
      if (document.hidden) {
        hiddenAt = performance.now();
        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
        return;
      }
      const now = performance.now();
      if (hiddenAt) {
        const lost = now - hiddenAt;
        if (start) start += lost;
        if (last) last += lost;
        hiddenAt = 0;
      }
      if (ready && !raf) raf = window.requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {
      const changed = resize();
      if (ready && changed) draw(reduced ? 0 : Math.max(0, Math.min(1.2, start ? (performance.now() - start + skipJump.current) / FLY_MS : 0)), 0);
    }) : null;
    if (ro) ro.observe(wrap);
    waitForFullRes().then((img) => {
      if (stopped) return;
      if (!flyImgReady(img)) return;
      atlas = img;
      ready = true;
      resize();
      if (reduced || endNow.current) {
        draw(reduced ? 0 : 1, 0);
        canvas.style.opacity = "1";
        setShowTitle(true);
        setPhase("done");
        if (!reduced) raf = window.requestAnimationFrame(tick);
        return;
      }
      draw(0, 0);
      canvas.style.opacity = "1";
      raf = window.requestAnimationFrame(tick);
    });
    return () => {
      stopped = true;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
      document.removeEventListener("visibilitychange", onVis);
      if (ro) ro.disconnect();
      nebulaCache = null;
      nebulaFrame = null;
    };
  }, [run, reduced]);
  function skip() {
    endNow.current = true;
    setShowTitle(true);
    setPhase("done");
  }
  function replay() {
    endNow.current = false;
    skipJump.current = 0;
    starsRef.current = makeFlyStars(flyStarCount());
    setShowTitle(false);
    setPhase("play");
    setRun((n) => n + 1);
  }
  const ctrl = {
    color: "#f3ead0",
    fontFamily: 'system-ui, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    fontSize: 13,
    cursor: "pointer",
    letterSpacing: "0.04em",
    textShadow: "0 1px 6px rgba(0,0,0,0.9)"
  };
  return /* @__PURE__ */ React.createElement("div", { className: "dso-fly", ref: wrapRef, style: { width: "100%", height: "100%", backgroundColor: "transparent", position: "absolute", inset: 0, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { className: "dso-fly-load", ref: sheetRef, style: { position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0, pointerEvents: "none" }, "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("picture", null, /* @__PURE__ */ React.createElement("source", { type: "image/webp", srcSet: typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width: 700px)").matches ? "hero/fly-1300.webp" : "hero/fly-2600.webp" }), /* @__PURE__ */ React.createElement("img", { "data-fly-crop": "1", alt: "", decoding: "async", src: typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width: 700px)").matches ? "hero/fly-1300.jpg" : "hero/fly-2600.jpg" }))), /* @__PURE__ */ React.createElement("canvas", { ref: canvasRef, style: { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", zIndex: 1, opacity: 0 } }), /* @__PURE__ */ React.createElement("div", { className: "dso-fly-ui", style: { position: "absolute", top: 12, right: 16, zIndex: 3, display: "flex", gap: 16 } }, phase === "play" && !reduced ? /* @__PURE__ */ React.createElement("span", { role: "button", tabIndex: 0, onClick: skip, onKeyDown: (e) => {
    if (e.key === "Enter" || e.key === " ") skip();
  }, style: ctrl }, "Skip") : null, phase === "done" && !reduced ? /* @__PURE__ */ React.createElement("span", { role: "button", tabIndex: 0, onClick: replay, onKeyDown: (e) => {
    if (e.key === "Enter" || e.key === " ") replay();
  }, style: ctrl }, "Replay") : null), /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "dso-hero-panel",
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 2,
        padding: "28px 32px 32px",
        pointerEvents: showTitle ? "auto" : "none",
        opacity: showTitle ? 1 : 0,
        transition: "opacity 1.1s ease",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12
      }
    },
    /* @__PURE__ */ React.createElement("div", { className: "dso-fly-lockup" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: DSO_LOGO_SRC,
        alt: "Dark Star Observatory",
        style: {
          height: "clamp(72px, 10vw, 110px)",
          width: "auto",
          display: "block",
          flex: "0 0 auto",
          filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.75))"
        }
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "dso-fly-lockup-text" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "dso-fly-title",
        style: {
          color: "#f3ead0",
          fontFamily: 'system-ui, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
          fontSize: "clamp(28px, 5vw, 52px)",
          letterSpacing: "0.14em",
          fontWeight: 400,
          lineHeight: 1.15,
          textShadow: "0 1px 2px #000, 0 2px 18px rgba(0,0,0,0.9)"
        }
      },
      "DARK STAR OBSERVATORY"
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "dso-fly-sub",
        style: {
          color: "#F3E9D2",
          fontFamily: 'system-ui, "Segoe UI", "Helvetica Neue", Arial, sans-serif',
          fontSize: "clamp(14px, 2.1vw, 22px)",
          letterSpacing: "0.06em",
          fontWeight: 400,
          lineHeight: 1.3,
          textShadow: "0 1px 2px #000, 0 2px 12px rgba(0,0,0,0.85)"
        }
      },
      "On Becky's Creek"
    ), /* @__PURE__ */ React.createElement(Button, { label: "Open Sky Map", variant: "primary", onClick: onOpenSky })))
  ));
}
const SOUL_WASH_SRC = "data:image/jpeg;base64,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1nLl10nfTlatrNrpI5WoyqNRgAwFjfLEdOYlWOvm9Xk83nHq8o5du3L2eP8Ax9L/AM//AB8/xj6H/njx/R6uH0v/ADz9Po+M/T5//n/4+j4f8eW/rq9vlzr08c64eL1+cdOHHtvnh054OOXWR7vm8/TM4X5bxK9fLnXLqPP6O/deb16ddZeX2rwe9/b1+3X7fP8AfotHl9q8Xr09Ht3+3i9e2LRz76ceul9O3G9Jo3emb053pm9Kjd7T6c70zekV3nTt59vHOnXjtmq+h59vRx28Hn29PHaasev6Z66c52l7ZrUT0rz91076cO+mGo591yta6rForKLWbcAv7JBZErRI1hIsZaiYl5bSxFceuXLvl6eo49xYzXm75cepj09Rx7jpHKuNjOOljFmNxhJGpCRVFWQkakRSRZGueW5yza1I5/NPh2nC/CemvLh8M3l6LwzeD0eXC8s3l2vDF5alZschuxmxUQARYEVRIoIIKkAxfkiis/pG7NYEQpRUqAASqgKomgglEUEBQAAWIAoAAAAuCCC4YCYimKIC/wDAAEpFipFGoAIAAMANMgACxCAoCCxUjURQBGjGoRQGozI1Iy1FjcZjSVqBVSorNSrWa0xWaA1GaAKgqEQ1ViLFRYsCA1G+YzG4IsbjMaFBcKqM1MreGLiJI3ISNSARdTFAtT6S1ncRXSdt8+jh9LOjR6ue256PLO2p21qPVPT+r/o832v21KmPR9n04TtZ21KzY76Oc7al10lZq2flmxoqsuV5ZvLrYliUjjeWLy73lm8udajheU+XW8pjl06xiRuJiuPTry3K3K5/o+nOx1ldp21O3D6anTF5alejnp056ebnp056c+o3K9E6L05yl6c8dE67ef07b76eb06b5jHVY9O3n77b76ebvp6OeXn6qddud6LXPrp1kcrV67c7Rm1vGLS1CorGiKAmKqzlDCR145Tnh244Ztbka8+Xq8uWPPzevy83Dqu/EdfHl7/CPN5cPb5c48vdenmPZ4fjH0fG/p87y/493jXCxt9Hxr2+VfO8ev09vl06cOXT2+brHn46dp09vzrzdNsdX8LenPvp6eaw5enTx+3b0evTw+3bpKy83v2+f79/t6fft8/37/aaPP7dvH6duvt28np2zqsd9OPXS9dOXVEavTN6YvSXpUavTN6ZtTQdJ06cdOErfNZqvZ59vRx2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";
const DSO_LOGO_SRC = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxODAuMDAwcHQiIGhlaWdodD0iMjA3LjE5OXB0IiB2aWV3Qm94PSIxMDMuNzUgNTguNTAgNzkyLjUwIDkxMi4yNSI+Cjx0aXRsZT5UaGUgRGFyayBTdGFyIE9ic2VydmF0b3J5IG9uIEJlY2t54oCZcyBDcmVlazwvdGl0bGU+CjxnIGlkPSJ0ZWxlc2NvcGUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzZlNmM2OSIgc3Ryb2tlLXdpZHRoPSI3IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbGluZWNhcD0icm91bmQiPgo8cGF0aCBkPSJNNjQ4LjYzLDY3My4zMCBMMzI5LjQ1LDQ1OC4wMSBMMzU0LjA2LDQyMS41MyBMNjczLjI0LDYzNi44MiBaIE0zMjYuMTAsNDYyLjk5IEwyNjguMDcsNDIzLjg0IEwyOTkuMzgsMzc3LjQyIEwzNTcuNDEsNDE2LjU2IFogTTY4NC4wOSw2ODEuNTQgTDY1NS45MCw2NjIuNTIgTDY2NS45Nyw2NDcuNjAgTDY5NC4xNiw2NjYuNjEgWiBNNTM1LjI5LDYwNS4yOSBMNDcyLjI4LDU2Mi43OSBMNTA0LjcxLDUxNC43MSBMNTY3LjcyLDU1Ny4yMSBaIE01MzYuMjIsNTM1Ljk2IEw1MjAuMDAsNjIyLjAwIE01MjAuMDAsNjIyLjAwIEw0MjguMDAsNzk2LjAwIE01MjAuMDAsNjIyLjAwIEw2MTIuMDAsNzk2LjAwIE01MjAuMDAsNjIyLjAwIEw1MjAuMDAsODEwLjAwIi8+CjwvZz4KPGcgaWQ9ImJvbHQtb3V0bGluZXMiIGZpbGw9IiMwMDAwMDAiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIyNiIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjQiPgo8cGF0aCBkPSJNNDMwLjk4LDI5MS4wMCBMNTA3LjU0LDI5MS4wMCBMNDY1Ljc4LDM3NC41MiBMNTEyLjE4LDM3NC41MiBMNDU0LjE4LDQ5MC41MiBMNTAwLjU4LDQ5MC41MiBMMzEzLjgyLDY5Ny4wMCBMNDA3Ljc4LDUyMy4wMCBMMzYxLjM4LDUyMy4wMCBMNDE5LjM4LDQwNy4wMCBMMzcyLjk4LDQwNy4wMCBaIi8+CjxwYXRoIGQ9Ik02MDQuOTgsMjkxLjAwIEw2ODEuNTQsMjkxLjAwIEw2MzkuNzgsMzc0LjUyIEw2ODYuMTgsMzc0LjUyIEw2MjguMTgsNDkwLjUyIEw2NzQuNTgsNDkwLjUyIEw0ODcuODIsNjk3LjAwIEw1ODEuNzgsNTIzLjAwIEw1MzUuMzgsNTIzLjAwIEw1OTMuMzgsNDA3LjAwIEw1NDYuOTgsNDA3LjAwIFoiLz4KPC9nPgo8ZyBpZD0iYm9sdHMiIHN0cm9rZT0ibm9uZSI+CjxwYXRoIGlkPSJib2x0LWJsdWUiIGZpbGw9IiMxMDQwQjAiIGQ9Ik00MzAuOTgsMjkxLjAwIEw1MDcuNTQsMjkxLjAwIEw0NjUuNzgsMzc0LjUyIEw1MTIuMTgsMzc0LjUyIEw0NTQuMTgsNDkwLjUyIEw1MDAuNTgsNDkwLjUyIEwzMTMuODIsNjk3LjAwIEw0MDcuNzgsNTIzLjAwIEwzNjEuMzgsNTIzLjAwIEw0MTkuMzgsNDA3LjAwIEwzNzIuOTgsNDA3LjAwIFoiLz4KPHBhdGggaWQ9ImJvbHQtcmVkIiBmaWxsPSIjQTAwMDAwIiBkPSJNNjA0Ljk4LDI5MS4wMCBMNjgxLjU0LDI5MS4wMCBMNjM5Ljc4LDM3NC41MiBMNjg2LjE4LDM3NC41MiBMNjI4LjE4LDQ5MC41MiBMNjc0LjU4LDQ5MC41MiBMNDg3LjgyLDY5Ny4wMCBMNTgxLjc4LDUyMy4wMCBMNTM1LjM4LDUyMy4wMCBMNTkzLjM4LDQwNy4wMCBMNTQ2Ljk4LDQwNy4wMCBaIi8+CjwvZz4KPGcgaWQ9InRleHQiIGZpbGw9IiNlOGU0ZGMiPgo8cGF0aCBpZD0idGV4dC10b3AiIGQ9Ik0xOTIuMTQxOTQxMTU2MDUzMTIgMjkyLjI1MzQ3MjMxNTgxMjM2UTE5MS4zMzY5NjI5MTM2NzUwNSAyOTMuNDkwNjQwODY5MTIxOSAxOTAuOTMxMTczNjYwMjkyNDIgMjkzLjgxMzU4ODM1OTk2MDhRMTkwLjUyNTM4NDQwNjkwOTggMjk0LjEzNjUzNTg1MDc5OTc2IDE5MC4zMTkxODk2NDgwMjQ5IDI5NC4wMDIzNzI4MTA0MDM0UTE5MC4wNDQyNjMzMDI4NDUgMjkzLjgyMzQ4ODc1NjU0MTYgMTg4Ljc0Mzc2ODE4NTI2ODA3IDI5Mi40MzkyNDIyMjg5NDY3UTE4Ny40NDMyNzMwNjc2OTExNCAyOTEuMDU0OTk1NzAxMzUxOCAxODUuODM1MTM1ODc3ODgzNjYgMjg5LjYxNzMyMzAwNjA3MDNMMTU0LjQ4MDY3MDQ1NjMwNTMyIDI1OS45MjIzMzczMzI5NDYxUTE1My43OTAwNTQ0NjExNjIwMSAyNTkuMTc5NDkwNDEyNDc1ODQgMTUzLjI5ODEyMzMxMzA0MjA4IDI1OS45MzU1Mzc4NjE3MjA1NUwxNDUuMjQ4MzQwODg5MjYxNTYgMjcyLjMwNzIyMzM5NDgxNTZRMTQzLjg2MTk4OTQ3MTgzMjY2IDI3NC40Mzc5MDI1Njk5NTk3NiAxNDQuMzUzMDEwOTcyNDc4MjcgMjc1LjYzNzg2MDAyMTY2NTM1UTE0NC44NDQwMzI0NzMxMjM5MiAyNzYuODM3ODE3NDczMzcwOSAxNDcuMDA1MzIyNDg1NDg0NzggMjc4LjkyODg5NTA2MjE5MThMMTc1LjA2ODE4MTY3Njc2NTkzIDMwNS4xMTI1NDA3NTk2NTU5UTE3Ni44Mzc3OTI2MTE5OTI5IDMwNi43NTMxMDgwODE2Mjg3IDE3OC4wMDI5Mjk0NDY4MTM4MiAzMDcuMjE3NzI4NTI0NzI1NVExNzkuMTY4MDY2MjgxNjM0NzYgMzA3LjY4MjM0ODk2NzgyMjMgMTgwLjI3MTk4MTQ0MjAyMjI1IDMwNi43Mzc1MTcwNjgxMzVRMTgxLjM3NTg5NjYwMjQwOTcgMzA1Ljc5MjY4NTE2ODQ0NzcgMTgyLjk4NTg1MzA4NzE2NTggMzAzLjMxODM0ODA2MTgyODY2UTE4My4wNzUyOTUxMTQwOTY3IDMwMy4xODA4ODQ4ODkyMzg3IDE4My40ODc2ODQ2MzE4NjY1MyAzMDMuNDQ5MjEwOTcwMDMxNFExODMuOTAwMDc0MTQ5NjM2MzcgMzAzLjcxNzUzNzA1MDgyNDEgMTgzLjgxMDYzMjEyMjcwNTQ3IDMwMy44NTUwMDAyMjM0MTQwNFExODIuNjkyNjA2Nzg2MDY5MyAzMDUuNTczMjg5ODgwNzg4MzcgMTgxLjIxNTE2MzI3NTYxMjcyIDMwNy42OTM2MTM4MzU2MTQ1NFExNzkuNzM3NzE5NzY1MTU2MTYgMzA5LjgxMzkzNzc5MDQ0MDcgMTc4LjAzODMyMTI1MzQ2OTE1IDMxMi40MjU3MzgwNjk2NDk3UTE3Ni40NzMwODU3ODIxNzg1IDMxNC44MzEzNDM1ODk5NzM3NiAxNzUuMTEwNzQ0OTM3NTc5MTQgMzE3LjA3NTQ3NTM2NDg3ODM0UTE3My43NDg0MDQwOTI5Nzk4IDMxOS4zMTk2MDcxMzk3ODI5IDE3Mi41ODU2NTc3NDI4NzgxNyAzMjEuMTA2NjI4MzgzNDUyMlExNzIuNDk2MjE1NzE1OTQ3MjcgMzIxLjI0NDA5MTU1NjA0MjEgMTcyLjA4MzgyNjE5ODE3NzQzIDMyMC45NzU3NjU0NzUyNDk0M1ExNzEuNjcxNDM2NjgwNDA3NiAzMjAuNzA3NDM5Mzk0NDU2NzQgMTcxLjc2MDg3ODcwNzMzODUgMzIwLjU2OTk3NjIyMTg2NjhRMTczLjMyNjExNDE3ODYyOTE1IDMxOC4xNjQzNzA3MDE1NDI4IDE3My44MDk3OTQ5OTYyNjUwNSAzMTYuNjY5MjMxMjg3NzU4NVExNzQuMjkzNDc1ODEzOTAwOTggMzE1LjE3NDA5MTg3Mzk3NDMgMTczLjY2NDk5MTE0MDY2NTQyIDMxMy44ODQ2OTIzOTUzMzc5UTE3My4wMzY1MDY0Njc0Mjk4NiAzMTIuNTk1MjkyOTE2NzAxNCAxNzEuMjY2ODk1NTMyMjAyOSAzMTAuOTU0NzI1NTk0NzI4NTNMMTQzLjA2NjU3MzE2ODMzMTgxIDI4NC42ODE2Mzc4NzAzMzM2UTE0MC44ODEyNzI1ODMxNDE0IDI4Mi40NzcxMDc2ODE3NTIzIDEzOS43MzMwOTEyMzMwMjU2MiAyODIuNTEyNjY4NzE3MjU5NDNRMTM4LjU4NDkwOTg4MjkwOTg3IDI4Mi41NDgyMjk3NTI3NjY1MyAxMzcuMjQzMjc5NDc4OTQ2NDUgMjg0LjYxMDE3NzM0MTYxNTdMMTM2LjUyNzc0MzI2MzQ5OTMgMjg1LjcwOTg4MjcyMjMzNTI0UTEzNC45NjI1MDc3OTIyMDg2NCAyODguMTE1NDg4MjQyNjU5MyAxMzQuODU5Njk2MDA3NjUxNSAyOTEuMTMwMjMyNDY2Nzk0NDRRMTM0Ljc1Njg4NDIyMzA5NDQgMjk0LjE0NDk3NjY5MDkyOTYgMTM2LjAyMDQ1MzgzMzk1MjczIDI5Ny4zMTUwNDkyMTk4MzQxUTEzNy4yODQwMjM0NDQ4MTEwNiAzMDAuNDg1MTIxNzQ4NzM4NyAxMzkuODE5NTgyMjI1ODYzNTQgMzAzLjUwNDUzMDU3NjI3ODlRMTM5Ljk4MTA1NTk3MTI4MyAzMDMuNzA3NDI1MjAyOTcwMiAxMzkuNjMxOTkzMDE3NzgwNiAzMDQuMDE4MzY3NDA3Mzk0NFExMzkuMjgyOTMwMDY0Mjc4MTYgMzA0LjMyOTMwOTYxMTgxODYgMTM5LjE5MDE4NzkwNTE1MzY2IDMwNC4xNzExMzU5OTg1OTI3UTEzOC40MDY4Mjk3NTA4ODU4MyAzMDMuMjcwMTE1NDY0ODk2NTUgMTM3LjAxMzU5MjQ3NDE4NDQgMzAxLjcyNzY5NTMyNDA3NTc0UTEzNS42MjAzNTUxOTc0ODMgMzAwLjE4NTI3NTE4MzI1NSAxMzMuOTQwMTg2Mjg5MTg2OTUgMjk4LjQwNzI0NDY4ODY5MjIzUTEzMi4yNjAwMTczODA4OTA4NyAyOTYuNjI5MjE0MTk0MTI5NCAxMzAuNjM4MjI0ODM4NTcxOCAyOTQuOTg2OTk2ODA2MDU5OFExMjkuMDE2NDMyMjk2MjUyNzMgMjkzLjM0NDc3OTQxNzk5MDE0IDEyNy45ODIxNTgzNjk2MzQ1MyAyOTIuMzc4MzI3NDMwMTkyNlExMjcuODY1NDA1NjM3NjgwNTEgMjkyLjEwNjcwMTIxNzIwNjMgMTI4LjE0NTczNzAwNDg4Nzk2IDI5MS43NTEwMzc5OTkzMTY3UTEyOC40MjYwNjgzNzIwOTU0MSAyOTEuMzk1Mzc0NzgxNDI3MDUgMTI4LjU4NzU0MjExNzUxNDkgMjkxLjU5ODI2OTQwODExODM3UTEyOS41MjkwNzM4ODUwMDg2IDI5Mi40MDY1NDc3ODI2OTAwNCAxMzAuNDA2MDgzODQ1ODc1MjMgMjkxLjUwOTczNzAyODY2MThRMTMxLjI4MzA5MzgwNjc0MTg1IDI5MC42MTI5MjYyNzQ2MzM1NCAxMzEuNzc1MDI0OTU0ODYxNzUgMjg5Ljg1Njg3ODgyNTM4ODgzUTEzMy40OTg0MzQwMzkzNzgyOCAyODcuMzU4NTMxMTQ1OTQwMzMgMTM1Ljc4MDg1NTc5MjIxMjkgMjg0LjAwMTAzODYzNzgwNDY0UTEzOC4wNjMyNzc1NDUwNDc1MyAyODAuNjQzNTQ2MTI5NjY4OSAxNDAuMTY1MTY1MTc3OTIzNTcgMjc3LjQxMzE2MTU3MzgwNTJRMTQyLjcxNDI2Mjk0NTQ1NDA3IDI3My40OTU0NjExNTQ5OTE3NCAxNDQuNTAxNDUzNDE3OTc1MTQgMjcwLjU5ODM3OTMxMDI4NDk0UTE0Ni4yODg2NDM4OTA0OTYyNSAyNjcuNzAxMjk3NDY1NTc4MTQgMTQ3LjUzNzUzMjEzNTMzNTE3IDI2NS40ODExNzYyNjM1MDMxUTE1MC4xMDczNDAzNDM1MDE2MiAyNjEuMzgxMjkxNjU4NjM0MjcgMTUwLjc2NTg2NDY2NDE4MzIgMjU3LjIxMTc2NTgxOTk5NjFRMTUxLjQyNDM4ODk4NDg2NDggMjUzLjA0MjIzOTk4MTM1ODAyIDE0OC44MjQzMDgzOTcxODUyNiAyNDguMzE3NzQyMDI1MjE3OTRRMTQ4LjcwNzU1NTY2NTIzMTI0IDI0OC4wNDYxMTU4MTIyMzE2NSAxNDkuMDY2OTczODM5MDUxNjMgMjQ3LjY0NDA4MTUxNDc3OTc3UTE0OS40MjYzOTIwMTI4NzIwMSAyNDcuMjQyMDQ3MjE3MzI3OSAxNDkuNTg3ODY1NzU4MjkxNDkgMjQ3LjQ0NDk0MTg0NDAxOTJMMTkzLjAwNjY2MDIzNTYxOTYyIDI4OC4yMTgxMDk1MTc1NzA2UTE5NC4wNjQ5NDQ3MzUwNjczNCAyODkuMjk4MDE0MTA1MTI4NiAxOTIuMTQxOTQxMTU2MDUzMTIgMjkyLjI1MzQ3MjMxNTgxMjM2Wk0yMDMuNzAzOTczMjAyOTY4MSAyNzQuNjM0MTc1NjUxNDY5OVEyMDIuMzE3NjIxNzg1NTM5MiAyNzYuNzY0ODU0ODI2NjE0MDYgMjAwLjMxMDI5NTYwNjczNjI4IDI3Ni4yNDE0MDMxOTM4MDMxUTE5OC4zMDI5Njk0Mjc5MzMzNiAyNzUuNzE3OTUxNTYwOTkyMSAxOTUuMjY4ODc5MjM0MzczNzQgMjcyLjg2MzMxNjYxMTA2NUwxODUuNjM3NDY2NDAzOTcxMDggMjYzLjc1OTQ1OTQ2NzUwNDZRMTgyLjUzNDY0NDYyNDExNjUgMjYwLjg2MDEwMzUwNDExMjEgMTgwLjUxNTMxMzE1ODg5ODgzIDI2MC4yNzk5MjU1NzE0MjA5UTE3OC40OTU5ODE2OTM2ODExMyAyNTkuNjk5NzQ3NjM4NzI5NyAxNzcuMzc3OTU2MzU3MDQ0OTUgMjYxLjQxODAzNzI5NjEwNDA1UTE3Ni4wODEwNDY5NjY1NDY5OCAyNjMuNDExMjUzMjk4NjU4MjcgMTc3LjMwODE0NTg5NDQyMzkgMjY3LjM4OTE0OTM3ODM5NzNRMTc4LjUzNTI0NDgyMjMwMDc3IDI3MS4zNjcwNDU0NTgxMzY0IDE4Mi40NDk5MzA3MDM4MDU5MyAyNzYuNzAyMzMyMTg0MTg0MzRRMTg2LjM2NDYxNjU4NTMxMTEzIDI4Mi4wMzc2MTg5MTAyMzIzNyAxOTMuMDA2NjYwMjM1NjE5NjIgMjg4LjIxODEwOTUxNzU3MDZMMTkyLjIyMjM5MjQzMzg3NzUgMjg5LjI3MzA5Mzg4NDgyNDczUTE4NC45ODI0NzQ5NDc1NTAxNCAyODIuNTA3OTI5OTcwMjQyMDYgMTgwLjU0NTcwMTkwNDQ0NTQ4IDI3Ni4yNDU5NjIwNzE1NzE2UTE3Ni4xMDg5Mjg4NjEzNDA4IDI2OS45ODM5OTQxNzI5MDExMyAxNzQuODc4OTg0NjI1MDA3NDMgMjY0LjczMjQ1ODg1Njg3MTFRMTczLjY0OTA0MDM4ODY3NDEgMjU5LjQ4MDkyMzU0MDg0MTEgMTc1Ljg4NTA5MTA2MTk0NjUgMjU2LjA0NDM0NDIyNjA5MjQ1UTE3Ny44MDgwOTQ2NDA5NjA3MiAyNTMuMDg4ODg2MDE1NDA4NjMgMTgwLjY2NjMxNTMxNzk2NjggMjUzLjQzMjI1ODM1MTk5ODE0UTE4My41MjQ1MzU5OTQ5NzI4NyAyNTMuNzc1NjMwNjg4NTg3NjggMTg3LjczMDM2MzI4Nzc0MDYgMjU3LjY4NjE1OTY1MzI0MzI0TDE5OC40ODg3OTIyMDM4ODU5NiAyNjcuOTE0NjQyMzk3ODI2OVEyMDAuMjU4NDAzMTM5MTEyOTQgMjY5LjU1NTIwOTcxOTc5OTggMjAxLjIxNTY5NTE0ODk1MjE2IDI2OS43Mzc4NDg3Mjk1OTIzUTIwMi4xNzI5ODcxNTg3OTE0IDI2OS45MjA0ODc3MzkzODQ5IDIwMi42MjAxOTcyOTM0NDU4NCAyNjkuMjMzMTcxODc2NDM1MTZRMjAzLjE1Njg0OTQ1NTAzMTIyIDI2OC40MDgzOTI4NDA4OTU1IDIwMy4wMjY4OTYxOTQzMDI3NiAyNjYuOTU0MjE5NDg0NjQ1OTNRMjAyLjg5Njk0MjkzMzU3NDM0IDI2NS41MDAwNDYxMjgzOTY0MyAyMDIuNTMzNDg0MjA4OTM3ODYgMjYzLjUwMjYyMDM0NjE3NDNRMjAyLjM5MjcyMDkwNDE1NDMyIDI2My4xMTc1NDE1MzM0Mjc2IDIwMi44NDY1MzEzMDMxOTYgMjYzLjAyMTQ5OTI0MjEwOTVRMjAzLjMwMDM0MTcwMjIzNzcgMjYyLjkyNTQ1Njk1MDc5MTQgMjAzLjQ0MTEwNTAwNzAyMTI0IDI2My4zMTA1MzU3NjM1MzgxUTIwNC41NTMxMDEyNjkwNDA5IDI2Ny4xNjQ2MjQwMjMxOTg3NyAyMDQuNzc2OTkxOTMxMjUzNDYgMjY5LjkwMjc5MTgzNjA1NzJRMjA1LjAwMDg4MjU5MzQ2NjA2IDI3Mi42NDA5NTk2NDg5MTU2NyAyMDMuNzAzOTczMjAyOTY4MSAyNzQuNjM0MTc1NjUxNDY5OVpNMjE5LjYyNzQ1MzEwNzE3NjggMjU3LjAwNTU4NDg3NzI4MjNRMjE2LjYwNjE5NjU3NDk4NTEgMjYwLjQ2MzY4NzM4Njg1MTUgMjEzLjExOTgzNzEwMDgyNjkgMjYwLjkwMjE0MjE5MjkwMDY3UTIwOS42MzM0Nzc2MjY2Njg3NCAyNjEuMzQwNTk2OTk4OTQ5NzYgMjA2LjM0MjExMDY2MjYyNTI2IDI1OS40OTk0NDM5NjEzMTE5UTIwMy4wNTA3NDM2OTg1ODE3NSAyNTcuNjU4MjkwOTIzNjc0MDMgMjAwLjUwMjY2MjI2NzIxNDkgMjU0LjM0MzIyMjE0MzIyMjYyUTE5OC41MzM3NDk3NzM2NzQwNiAyNTEuODYwODIwOTY4Mzk2MzggMTk3LjI4OTI3NTQ5NzkxNzEyIDI0OC40ODY5MTg2NjE0MjYxUTE5Ni4wNDQ4MDEyMjIxNjAxNyAyNDUuMTEzMDE2MzU0NDU1ODUgMTk1LjgyOTk1MTI3NTE0OTM3IDI0MS40OTUzNTIzOTgyMTcwNVExOTUuNjE1MTAxMzI4MTM4NTQgMjM3Ljg3NzY4ODQ0MTk3ODIyIDE5Ni42MzA3MzI4NDM1MDcwOCAyMzQuNDA5NTIxNTQ1MDQ0MDJRMTk3LjY0NjM2NDM1ODg3NTYyIDIzMC45NDEzNTQ2NDgxMDk4NCAyMDAuMTI4MTEwNzk2MDMzMTMgMjI4LjEwMDc3MDQ0MzgyMDgzUTIwMi4yMzIyMDAxNjY2NjY2NCAyMjUuNjkyNDQ5MDUzMjI4MDIgMjA0LjE0ODc3MDQ3OTM3NTY4IDIyNS4yNDM2MDI0OTA5Nzk1M1EyMDYuMDY1MzQwNzkyMDg0NzUgMjI0Ljc5NDc1NTkyODczMTA0IDIwNy41MDkwMzUzNTczMDMwNSAyMjYuMzgyNzM3NjY3NDA0MTFRMjA4Ljg5MDk3ODA5MTk5MzMgMjI3LjkxNjc2ODM5NjU3Mzc2IDIwOS4wNzQyOTczODYwNzEzNSAyMzAuNjM1Nzg1MTM3MzEyNzJRMjA5LjI1NzYxNjY4MDE0OTQzIDIzMy4zNTQ4MDE4NzgwNTE2NiAyMDguMzIyOTExNjc5MDM2IDIzNi43MzAzNDEwMjkxOTM4MlEyMDcuMzg4MjA2Njc3OTIyNiAyNDAuMTA1ODgwMTgwMzM2MDIgMjA1LjY1NTI4MzAyODEyNTk1IDI0My43MDk1NzkzMzg2OTc1NVEyMDMuOTIyMzU5Mzc4MzI5MzMgMjQ3LjMxMzI3ODQ5NzA1OTA2IDIwMS41OTUzMTk4ODYzMjYzIDI1MC43MjQ1NzYwODA0ODA2NkwyMDAuOTAwNDQ4MTA4NDY4ODUgMjQ5Ljg5OTcwOTI5NTg4MDExUTIwNC4xNTk2MDE2NjY0MTA1NCAyNDQuNzk4MzY0NTYyNzk2ODggMjA1LjI1NTUwNDk1ODM2NTQ2IDI0MC4zNjU4OTgyMDkzMjI1UTIwNi4zNTE0MDgyNTAzMjA0IDIzNS45MzM0MzE4NTU4NDgxNCAyMDQuMDA0MTgzOTUyNTg2OCAyMzMuMDExNjIxNzgzOTY5OTNRMjAyLjc5MTg5NTA2NzQzMTQgMjMxLjQwODAzODQwMzI0NzY0IDIwMS40NTc0MTE5OTY1NTc0OCAyMzEuNDM5ODk2NDI1MDE0OFEyMDAuMTIyOTI4OTI1NjgzNTcgMjMxLjQ3MTc1NDQ0Njc4MTk0IDE5OS4wOTc4NTk3NDUxMTg1IDIzMi42NDUwMzkyMjY4MTQzNlExOTcuNjk1MTMzNDk4MDI5NSAyMzQuMjUwNTg2ODIwNTQyOSAxOTcuODI4MDc0ODI0MjgyMDYgMjM2LjY1MzM3MDk1NjQ1MTU3UTE5Ny45NjEwMTYxNTA1MzQ2IDIzOS4wNTYxNTUwOTIzNjAyIDE5OS4zNDAwNDA1ODEyMTU3IDI0MS44Mzk4NDE5Njc2MzYzNVEyMDAuNzE5MDY1MDExODk2ODIgMjQ0LjYyMzUyODg0MjkxMjQ2IDIwMi45OTY3MzY2NTgwNzc4IDI0Ny4zNzU2ODUwNjUyNTU4MlEyMDUuNzg0MDI0NTkwNTMyMSAyNTAuNzkwODU1MDQzNjg5NDggMjA4LjgxMzEwOTk1OTI0ODcyIDI1Mi42MjA2MzQyMTg2MjQ4MlEyMTEuODQyMTk1MzI3OTY1MyAyNTQuNDUwNDEzMzkzNTYwMTUgMjE0Ljc2NTY0MjI0NDAxNTQ1IDI1NC4yODIzNjgzNzI2OTY5UTIxNy42ODkwODkxNjAwNjU1OCAyNTQuMTE0MzIzMzUxODMzNyAyMTkuOTAxMDgwNTQ5NzA1OTQgMjUxLjU4MjQ5ODMwMDE4NDhRMjIxLjAzNDA1MTc0OTI3Nzg0IDI1MC4yODU3MDk4NTkwOTYzNiAyMjEuOTUwNTY0MTczMTY3MjcgMjQ4LjM2NDI1NzAyOTM3MTg2UTIyMi44NjcwNzY1OTcwNTY3MiAyNDYuNDQyODA0MTk5NjQ3MzYgMjIzLjA1ODE2ODY5NjY1OTEgMjQ0LjEwNTM0NDkzNTk0NDY2UTIyMy4wNDI1NjcwNTQ2MDk5IDI0My44NzM5MzkyNTU4ODE3NyAyMjMuNDc4NDAyOTA5OTgzOTcgMjQzLjg3MzYxMTg4NzA0NzRRMjIzLjkxNDIzODc2NTM1ODA1IDI0My44NzMyODQ1MTgyMTI5OCAyMjMuOTI5ODQwNDA3NDA3MjMgMjQ0LjEwNDY5MDE5ODI3NTg4UTIyNC4wNDEwMTYxMTQ3NTc5IDI0OC4zMzk1NDUwOTA5NjA1NCAyMjIuODMyMzI4Mjg2NzgwNyAyNTEuNTMwMTU2MTE5MzUzMDJRMjIxLjYyMzY0MDQ1ODgwMzUgMjU0LjcyMDc2NzE0Nzc0NTUgMjE5LjYyNzQ1MzEwNzE3NjggMjU3LjAwNTU4NDg3NzI4MjNaTTI1OC43ODIyODI4MTQ4NDU2NCAyMTcuMTgzNDg2NTU3MTI2OFEyNTcuMjY1OTUxMjgxNTcyNiAyMTguNDM3OTgzNTQwNDYzODggMjU0Ljg2NjIzMjA5OTAyMjQgMjIwLjEwNDA1MjIxOTk5MDgyUTI1Mi40NjY1MTI5MTY0NzIyIDIyMS43NzAxMjA4OTk1MTc3NiAyNTAuNTA3OTE4MDE5MzI3ODYgMjIzLjM5MDUxMjgzNjMyODEzUTI0OC40ODYxNDI2NDE2MzA0NCAyMjUuMDYzMTc1NDgwNzc3NTUgMjQ2Ljg2NDEzMDYxNDYxMzgzIDIyNi41MTE1Mjk3MTM3NjUyN1EyNDUuMjQyMTE4NTg3NTk3MjIgMjI3Ljk1OTg4Mzk0Njc1MyAyNDMuNzg4OTY3NTM0ODc3MiAyMjkuMTYyMTEwMjIyNDUxMDJRMjQzLjU5OTQyNjA5MzIxODA5IDIyOS4zMTg5MjIzNDUzNjgxNSAyNDMuMjg1ODAxODQ3MzgzODIgMjI4LjkzOTgzOTQ2MjA0OTlRMjQyLjk3MjE3NzYwMTU0OTUzIDIyOC41NjA3NTY1Nzg3MzE2MyAyNDMuMTYxNzE5MDQzMjA4NjggMjI4LjQwMzk0NDQ1NTgxNDVRMjQ0Ljk5Mzk1Mjk3OTI0Njk2IDIyNi44ODgwOTM5MzQyODIyIDI0NS42ODAzMDY2NDkzNDc0IDIyNS43ODgxMzA5MTY5MzEzMlEyNDYuMzY2NjYwMzE5NDQ3ODIgMjI0LjY4ODE2Nzg5OTU4MDQ0IDI0Ni4wNTY0NTMzMDkwMDk5OCAyMjMuMzQ4NDMwMzgzOTkxOTRRMjQ1Ljc0NjI0NjI5ODU3MjE1IDIyMi4wMDg2OTI4Njg0MDM0NCAyNDQuNTQ2Mjk4MTc5ODA1MDYgMjE5LjkxNTEwNTM5NDE2OTk2TDIyNS41MjU3NTk5NDgyNzcxNCAxODYuMzc2MzQ0ODcxNzA5MDJRMjIzLjc4MzU2MzM2NDIyMjU3IDE4My4yNDE0MTg1NDY4MTU4IDIyMi40NDA2NDkxMTkxMDgwNiAxODIuOTY4OTE0NzI5ODM2MTdRMjIxLjA5NzczNDg3Mzk5MzUyIDE4Mi42OTY0MTA5MTI4NTY1OCAyMTguNTA3MzM1MTcxMzE4NzIgMTg0LjgzOTUwOTkyNjA1NzRRMjE4LjM4MDk3NDIxMDIxMjYzIDE4NC45NDQwNTEzNDEzMzU0NyAyMTguMDY3MzQ5OTY0Mzc4MzcgMTg0LjU2NDk2ODQ1ODAxNzJRMjE3Ljc1MzcyNTcxODU0NDEgMTg0LjE4NTg4NTU3NDY5ODk0IDIxNy44ODAwODY2Nzk2NTAxNiAxODQuMDgxMzQ0MTU5NDIwODdRMjE5LjMzMzIzNzczMjM3MDE4IDE4Mi44NzkxMTc4ODM3MjI4NCAyMjEuMTQ5MTA3MDA5MDM3NDQgMTgxLjUzNjQ0NDE0NDQ3ODdRMjIyLjk2NDk3NjI4NTcwNDcyIDE4MC4xOTM3NzA0MDUyMzQ1NSAyMjQuOTg2NzUxNjYzNDAyMTUgMTc4LjUyMTEwNzc2MDc4NTEzUTIyNi43NTU4MDUxMTg4ODczNyAxNzcuMDU3NTI3OTQ2ODkxODcgMjI4LjU1MjEzMzAwNjY1NzU4IDE3NS4zMDUzMjAxNjI1MTg0UTIzMC4zNDg0NjA4OTQ0Mjc4MyAxNzMuNTUzMTEyMzc4MTQ0OTYgMjMxLjk5MTE1MzM4ODgwNjk2IDE3Mi4xOTQwNzM5Nzk1Mjk4UTIzNy45OTMyOTkwNDEzNDYxMiAxNjcuMjI4MzU2NzUzODIwNiAyNDQuMTcwMTc4MTE1NDkzMjMgMTY2LjI2ODY2NDE0NTAzMTlRMjUwLjM0NzA1NzE4OTY0MDM0IDE2NS4zMDg5NzE1MzYyNDMyIDI1NS43MjgyNDQzNTg2NzY2MiAxNjguMTQ3MTE5Mjg2NDEzOTVRMjYxLjEwOTQzMTUyNzcxMjkgMTcwLjk4NTI2NzAzNjU4NDY3IDI2NC43NTA2MzY4MTg3MzkxNyAxNzcuNDQ0NjYxMTI4MDMwM1EyNjcuNzk3MzIyOTM2ODM4ODQgMTgyLjc5OTUzNTg4ODI2MzEgMjY4LjcxNjc5MzY4OTM2NzkzIDE4OC40Nzc1NjUwODI5MDgzNFEyNjkuNjM2MjY0NDQxODk3MSAxOTQuMTU1NTk0Mjc3NTUzNTggMjY4LjY2MTcwMDM2MjE3MDggMTk5LjUzODE2MTAzMDkyNTcyUTI2Ny42ODcxMzYyODI0NDQ0NCAyMDQuOTIwNzI3Nzg0Mjk3ODcgMjY1LjEzMDEyMzk2NTIzNjM1IDIwOS40ODM5ODU5NDE1NDFRMjYyLjU3MzExMTY0ODAyODI2IDIxNC4wNDcyNDQwOTg3ODQxNSAyNTguNzgyMjgyODE0ODQ1NjQgMjE3LjE4MzQ4NjU1NzEyNjhaTTI1Ny41MjU1MDc2NzQ1Nzc2IDIxNi4zMDc1OTE0NDUzNjcyNVEyNjEuNjMyMjM4OTEwNTI1NSAyMTIuOTA5OTk1NDQ4ODI5MzYgMjYzLjQxOTI3NzExNTU4NzkzIDIwNy44NjYyODk3MjI1MTU5MlEyNjUuMjA2MzE1MzIwNjUwNCAyMDIuODIyNTgzOTk2MjAyNDcgMjY0LjMyNTAyODc3MzMyMDI0IDE5Ni43NDA0NzU2NDI4ODQ5MlEyNjMuNDQzNzQyMjI1OTkwMTUgMTkwLjY1ODM2NzI4OTU2NzQgMjU5LjY0NTcyNDgxMjA0Njc1IDE4NC4wMDk0MzE3NTY0NjI2NVEyNTcuMjk4MDk5MjgyMTUxNjcgMTc5Ljg4NTQzNzI4ODU0ODcgMjU0LjE5NjYyMzc5MzYxMTYgMTc2LjY1MTE4MzkyODk2Mzk3UTI1MS4wOTUxNDgzMDUwNzE1MiAxNzMuNDE2OTMwNTY5Mzc5MjggMjQ3LjUzNzA4MjQ0NDM0OTY2IDE3MS42MjQ2Nzc5ODM3MzAxOFEyNDMuOTc5MDE2NTgzNjI3ODQgMTY5LjgzMjQyNTM5ODA4MTEgMjQwLjE5Mjk4NDU3MDE3NzUgMTcwLjE0NDQyOTU1MzcwOTEzUTIzNi40MDY5NTI1NTY3MjcxNiAxNzAuNDU2NDMzNzA5MzM3MTUgMjMyLjYxNjEyMzcyMzU0NDU1IDE3My41OTI2NzYxNjc2Nzk4M1EyMjkuOTYyNTQzNTQwMzE2NyAxNzUuNzg4MDQ1ODg4NTE5NjYgMjI5LjY3Nzk5MDg3MTk1NzYgMTc3LjU2NjYyOTUzMjU4MzAyUTIyOS4zOTM0MzgyMDM1OTg1MiAxNzkuMzQ1MjEzMTc2NjQ2NCAyMzAuOTM3NDYxNzMwMDEwOSAxODIuMTExOTY2MzkxMTM1MzhMMjQ5LjQwNDg0MTcyMzMzNzM3IDIxNC43MjQ4MzkyNTExMjg2NlEyNTEuMDUzNDA2NjY1MDI3ODQgMjE3LjYxNzk1MzQyNjcyMzcyIDI1Mi44MDQ3MTU4NzY4MDYyIDIxOC4xOTExMzQwNjU1NjNRMjU0LjU1NjAyNTA4ODU4NDU2IDIxOC43NjQzMTQ3MDQ0MDIzMiAyNTcuNTI1NTA3Njc0NTc3NiAyMTYuMzA3NTkxNDQ1MzY3MjVaTTI4OS4wNjU4OTc5NDI5NTg2NiAxOTQuNjY3NjkxODU5NTI1NDZRMjg2Ljc5MzQ4NTQ4NjEzNDE2IDE5Ni4xMzY5MDE3MjQwNjc5IDI4NC4zOTQzNDk3NzgyMjY0IDE5NS4yOTU3MTYzMzcyMjI3UTI4MS45OTUyMTQwNzAzMTg2NCAxOTQuNDU0NTMwOTUwMzc3NDYgMjgwLjA5NzQxODgzMTA2ODkgMTkwLjMxMTAwNDc2NzI5NjA1UTI3OC4yNjQzMjcxNDE0MTkzIDE4Ni40MTg1ODMwNDU4ODE3NyAyNzcuNzUzODQyNTkyMjQ5IDE4MS40NzU3NDgzODA5MjkwNVEyNzcuMjQzMzU4MDQzMDc4NyAxNzYuNTMyOTEzNzE1OTc2MzIgMjc3LjkxNTM3NzM4NDc2MzkzIDE3MS42MDY3MDg3ODY3ODM3N1EyNzguNTg3Mzk2NzI2NDQ5MiAxNjYuNjgwNTAzODU3NTkxMjUgMjgwLjQzOTUzODY3NjQ0NjU1IDE2Mi43NDg5MjgzMjEzNjQwOFEyODIuMjkxNjgwNjI2NDQzOSAxNTguODE3MzUyNzg1MTM2ODggMjg1LjExNDk4MDk1MTU4OTUgMTU2Ljk5MTk3MDgzMjIyMDQ2UTI4Ni40MjMzMzk2Mzg4NTIwNCAxNTYuMTQ2MDYyMTIyMzMyMzggMjg4LjExMjIwOTg4Njk4MiAxNTUuNzM3NjU4Nzg2MTc4NDlRMjg5LjgwMTA4MDEzNTExMTkgMTU1LjMyOTI1NTQ1MDAyNDYyIDI5MS41MzQxNjkzMjg3MTUwNSAxNTUuODE5ODk5NzY4MjU5MTJRMjkzLjI2NzI1ODUyMjMxODMgMTU2LjMxMDU0NDA4NjQ5MzYgMjk0LjU2MjUzOTc3NjYxMzg1IDE1OC4wMTE4ODY2MzY0NDM2NUwyODkuNDYzODc5ODIyOTk3NSAxNTguMjgxMzU3NzQzMjIzNDhRMjkwLjQwNzc1MTU1NDAwNjA0IDE1Ny40NzU4MTMxMTA0NDIwNiAyOTEuMDIzOTQ4MTAzMDc0MSAxNTUuNzEwMzcyMTQyMDM4OFEyOTEuNjQwMTQ0NjUyMTQyMTcgMTUzLjk0NDkzMTE3MzYzNTU4IDI5MS40MzgzMjQyNjY2MDg3MyAxNTIuMTIyNDk2MzkyMzY1NDNRMjkxLjQ0MjQ4MTcwMDU0ODc0IDE1MS44MjY4NzA0MTk2NTE1NiAyOTEuODg3OTk5Mzc2NTg5NiAxNTEuNjg1MjkzNTg0MjA0NjZRMjkyLjMzMzUxNzA1MjYzMDUgMTUxLjU0MzcxNjc0ODc1NzggMjkyLjM1MzY5OTA5MTE4Mzg0IDE1MS43MjU5NjAyMjY4ODQ4TDMwMi40Mjg1NTk1MzY2MjYzIDE3Ni4wNjgyNzg2NjYyNzg3NlEzMDQuMDc5NDA3NzQ4MTQ4OSAxNzkuOTgwODgyNDI2MjQ2MzUgMzA1LjU5NDM0OTM4NjAzMTkgMTc5LjAwMTQwOTE4MzIxODA0UTMwNi4yODI5NTkyMjE0MzMyNiAxNzguNTU2MTk0MDcyNzUwNjMgMzA2Ljg0ODM5ODEwODU0NDUzIDE3Ny4xNjUzMzEwNzk4NzgwNlEzMDcuNDEzODM2OTk1NjU1NzQgMTc1Ljc3NDQ2ODA4NzAwNTUyIDMwNy44NTE5NDc1MDA1MzY5IDE3My43MzM1ODMxODQ0NDE3M1EzMDcuOTI0OTY1OTE4MDE3MDUgMTczLjM5MzQzNTcwMDY4MTEgMzA4LjM3ODQ5NTg5NjM2NDU0IDE3My40OTA3OTM1OTA2NTQ2OFEzMDguODMyMDI1ODc0NzEyMDMgMTczLjU4ODE1MTQ4MDYyODI2IDMwOC43NTkwMDc0NTcyMzE4NiAxNzMuOTI4Mjk4OTY0Mzg4OVEzMDguMjcxNjEyODc2MjE3MSAxNzcuODU2MzIyMTk3ODIyOTIgMzA3LjI5MDYyNjgwNTMyMTU1IDE4MC40OTIzMTM5MTQxODExUTMwNi4zMDk2NDA3MzQ0MjYgMTgzLjEyODMwNTYzMDUzOTI3IDMwNC41MTkyNTUxNjIzODI1IDE4NC4yODU4NjQ5MTc3NTQ1N1EzMDIuNTIyMjg2NjM5NzE4NiAxODUuNTc2OTg4NzM4MTEwMDYgMzAwLjgwOTY4MjA1MDI0MjE1IDE4NC40Mzg0MDEyMjcxNTQzNFEyOTkuMDk3MDc3NDYwNzY1NyAxODMuMjk5ODEzNzE2MTk4NjMgMjk3LjMzMjg0Njc1NDY1NjI2IDE3OS4zNjI4NzA0ODM3Mzc2NUwyOTIuODIxMzU5Nzk2NjE1OCAxNjguNjA5Mjk1MDExOTUwMDhMMjkzLjQ0MTcxMzc3OTYyMzkgMTY2LjU0ODIyODA3MDgzMjk1UTI5NS4yMTMwNDkwOTEzMTk3IDE3My4yMTQ2NjYwNDEyNTkwOCAyOTUuMTA5NzE4MzczOTY1NCAxNzguOTQ0OTQyMDE3NDA5OVEyOTUuMDA2Mzg3NjU2NjExMTQgMTg0LjY3NTIxNzk5MzU2MDcgMjkzLjQ0Nzc5Mjk2MjM1NzY1IDE4OC43NTg3NjM5NTAwODQ4N1EyOTEuODg5MTk4MjY4MTA0MiAxOTIuODQyMzA5OTA2NjA5MDUgMjg5LjA2NTg5Nzk0Mjk1ODY2IDE5NC42Njc2OTE4NTk1MjU0NlpNMjg5Ljk1OTM1MzgxOTYyNzkgMTg3Ljc0MzA0NDgyMTg0NTg0UTI5MS42ODA4Nzg0MDgxMzEzIDE4Ni42MzAwMDcwNDU2NzcyNyAyOTIuNTgwODMzNzU5MjQgMTg0LjA5NTIyODA4NzY1OTI4UTI5My40ODA3ODkxMTAzNDg2NyAxODEuNTYwNDQ5MTI5NjQxMjggMjkzLjYzOTkwMzM3ODI3NjEgMTc4LjMzMjkwMjkwMjI4MTlRMjkzLjc5OTAxNzY0NjIwMzUgMTc1LjEwNTM1NjY3NDkyMjQ2IDI5My4zMTAxODg3MjE0MDk2NSAxNzEuODU3MzI1ODQzNDM2MjlRMjkyLjgyMTM1OTc5NjYxNTggMTY4LjYwOTI5NTAxMTk1MDA4IDI5MS44MDk4MzczNDQzNjA5IDE2Ni4xMzg2MTQ0NzIzODUyOVEyOTAuNDQ2MzAwMjM3NjcyMSAxNjIuODIxNDIwMDkxNzg1NSAyODguMzEyNTE3NDQ0NjQ4MiAxNjEuNzExMDI2OTIxNjg5OFEyODYuMTc4NzM0NjUxNjI0MyAxNjAuNjAwNjMzNzUxNTk0MSAyODMuOTc1MTgzMTc4MzQgMTYyLjAyNTMyMjEwNTA4OTgzUTI4MS45NTM4NzUxODMxODI3IDE2My40Mjk4Mjg0MjAwMzIyIDI4MC45ODg5MTM3MTY5MDA0NyAxNjYuNTQzNjg5NTg3MjMxMjhRMjgwLjAyMzk1MjI1MDYxODIgMTY5LjY1NzU1MDc1NDQzMDM2IDI4MC4zNzY4MzUzNTk3Mjg0IDE3My42NzY5OTgyOTI1MDEzNFEyODAuNzI5NzE4NDY4ODM4NSAxNzcuNjk2NDQ1ODMwNTcyMzIgMjgyLjUzNDMxMzI1MjA1NDYzIDE4MS45OTc4NzYwMTkyODczM1EyODQuNTQxMzMzNTUxOTUxMiAxODYuNDYxMzY3NjQ3NTc2MDMgMjg2LjQyNDAxMTg4MzMwNzkgMTg3LjYzNjQ2NDM2NzI3MTgzUTI4OC4zMDY2OTAyMTQ2NjQ2IDE4OC44MTE1NjEwODY5Njc2MyAyODkuOTU5MzUzODE5NjI3OSAxODcuNzQzMDQ0ODIxODQ1ODRaTTMyMi4yMDM5OTk5NzQ3NzEgMTcyLjI4MDM4Njk1Mzk4NjU4IDMyMS40NDA2NzUyMzY4NDcyIDE3Mi41OTA5NjYwMDEwNDc5N1EzMjAuMjExOTgwMjYzNDQ0NyAxNjguNTEwMzAwMjg3OTE1NDQgMzE5LjE0MTI3MDk0NDkwNjI0IDE2NC4xMTQzMDIxNTgzNDQwNlEzMTguMDcwNTYxNjI2MzY3OCAxNTkuNzE4MzA0MDI4NzcyNyAzMTcuMzUxNDM1NTU3NTk1OCAxNTUuNDYxMTM3NTE4Mzc5NjJRMzE2LjYzMjMwOTQ4ODgyMzggMTUxLjIwMzk3MTAwNzk4NjUyIDMxNi41NjkxNzQwMDI3NDc1IDE0Ny41NzM5OTM3NDc2NzIzOFEzMTYuNTA2MDM4NTE2NjcxMiAxNDMuOTQ0MDE2NDg3MzU4MiAzMTcuMjM3MDg2MzM5MTc5NTQgMTQxLjM3ODI5NTcxNTA5ODMyUTMxNy45NjgxMzQxNjE2ODc4MyAxMzguODEyNTc0OTQyODM4NCAzMTkuNzA4MTc0MTYxNDEyOTYgMTM3Ljg5MzE4MTIyOTkxODU4UTMyMC43OTU2OTkxNjEyNDExNSAxMzcuMzE4NTYwMTU5MzQzNjYgMzIyLjI2MjE5MDM5ODY5Nzg0IDEzNy4yODU2NDQzNTA2Mzg4UTMyMy43Mjg2ODE2MzYxNTQ2IDEzNy4yNTI3Mjg1NDE5MzM5NSAzMjQuOTcwODU3MjY2MjI0MTMgMTM3Ljg0ODQyMDMyODA2MjczUTMyNi4yMTMwMzI4OTYyOTM2NyAxMzguNDQ0MTEyMTE0MTkxNTQgMzI2LjYwODQ1NzAzODI3NDYgMTM5LjcxOTA2Mjk5NDc4OTk0UTMyNi45NjE0NTg2MzI3OTU3NyAxNDAuNzM4MjAwODA0MDUxMDUgMzI2LjY1OTg4Nzk4OTM3NTkzIDE0Mi4wMTA0NTU1NTMzMTYwNFEzMjYuMzU4MzE3MzQ1OTU2MSAxNDMuMjgyNzEwMzAyNTgxMDUgMzI1LjEyNTc4OTAxMjgxNzQ1IDE0My45MzM5NDc1MTU4OTkyNlEzMjQuMDM4MjY0MDEyOTg5MjYgMTQ0LjUwODU2ODU4NjQ3NDE4IDMyMy4wNDMwMzM2MDg3OTE0NiAxNDQuMjkyNDgxOTMxMjYzMjRRMzIyLjA0NzgwMzIwNDU5MzYgMTQ0LjA3NjM5NTI3NjA1MjMgMzIxLjEyNTA3NDQ2NzA1MTA0IDE0My44MjIwMDA1NDk0Njk3UTMyMC4yMDIzNDU3Mjk1MDg0IDE0My41Njc2MDU4MjI4ODcxMiAzMTkuNDc3MzI5MDYyOTU2MyAxNDMuOTUwNjg2NTM2NjAzN1EzMTguNjA3MzA5MDYzMDkzNzQgMTQ0LjQxMDM4MzM5MzA2MzYzIDMxOC4zODE3MTU2NjkxMjc4NiAxNDYuNjE2MjkxOTYzMzgwODNRMzE4LjE1NjEyMjI3NTE2MjAzIDE0OC44MjIyMDA1MzM2OTgwNyAzMTguMzc1MTg2MTc4MDU4MzYgMTUyLjA0NTE4OTY3NTIzMjM0UTMxOC41OTQyNTAwODA5NTQ3IDE1NS4yNjgxNzg4MTY3NjY2IDMxOS4xOTAyMjI5ODM0MzU1IDE1OC45NDEyMTc1MTc4Mjk5UTMxOS43ODYxOTU4ODU5MTYzIDE2Mi42MTQyNTYyMTg4OTMxNiAzMjAuNjE2NzcwNTg2MDA0NDYgMTY2LjExNjk2NTgzNjgyODAzUTMyMS40NDczNDUyODYwOTI3IDE2OS42MTk2NzU0NTQ3NjI5IDMyMi4yMDM5OTk5NzQ3NzEgMTcyLjI4MDM4Njk1Mzk4NjU4Wk0zMTkuNDg1OTY2OTI2NjY1OCAxNzUuMzg1ODk2MzA4MjQ4NDhRMzE4LjE4MDkzNjkyNjg3MiAxNzYuMDc1NDQxNTkyOTM4MzUgMzE3LjY2OTMxMDc4NDE5NzM2IDE3Ni4xNjAyODY2ODc4NTc4OFEzMTcuMTU3Njg0NjQxNTIyNzQgMTc2LjI0NTEzMTc4Mjc3NzQzIDMxNy4wNDI3NjA0Mjc0MDc3NiAxNzYuMDI3NjI2NzgyODExNzhRMzE2Ljg4OTUyODE0MTkyMTEgMTc1LjczNzYyMDExNjE5MDkzIDMxNi40NDM0NTI1MDAzMDQyNiAxNzMuODQwMjMzMzU0ODkxMDRRMzE1Ljk5NzM3Njg1ODY4NzM1IDE3MS45NDI4NDY1OTM1OTExNiAzMTUuMzI5NjgxNzQxMDE2NjYgMTY5Ljk3NzA3MjY0MTcyNDE2TDMxMC4wNDAwNTAwODU4NjYxNCAxNTMuMjk2MDE1OTMyMDA2MTNRMzA5LjQ0NDg1NjYzNDg1MDcgMTUxLjI5MTkzMzkwODc2NzQ4IDMwOC43OTk3OTExMzU2NjQ2MyAxNTAuMzM0MzcyNjgyNjUxOTdRMzA4LjE1NDcyNTYzNjQ3ODYgMTQ5LjM3NjgxMTQ1NjUzNjQ0IDMwNy41NjIzNjg4NzQ5NzI1NSAxNDkuMTMzMzQxODEzNDYzNDZRMzA2Ljk3MDAxMjExMzQ2NjUgMTQ4Ljg4OTg3MjE3MDM5MDUgMzA2LjM4OTk5ODc4MDIyNDggMTQ5LjE5NjMzNjc0MTM2Mzc4UTMwNS41OTI0ODA0NDcwMTc0NiAxNDkuNjE3NzI1NTI2NDUyMDMgMzA0LjkwNzE5MDE5NjU5MTY3IDE1MC45NTM2MTQwOTY5MDY2OFEzMDQuMjIxODk5OTQ2MTY1OSAxNTIuMjg5NTAyNjY3MzYxMzUgMzAzLjYwNjQxNTIzMTA2MTkzIDE1NC4yODQwNzc5NTE4NDUwNlEzMDMuNTAzODM0NDQ1MjExMyAxNTQuNjE2NTA3MTY1OTI1NyAzMDMuMDYwNTk1NDkzMTAzNzMgMTU0LjQ3OTczMjc4NDc5MTQ4UTMwMi42MTczNTY1NDA5OTYyNCAxNTQuMzQyOTU4NDAzNjU3MjYgMzAyLjY4MTYyOTI1NTQ3NTMgMTUzLjkzODAyNzUyMjkyMTQzUTMwMy42MTQzNjMwNjY4ODYxNCAxNDkuNzM1NDg2NDMwMDc2NDMgMzA0Ljk1NDg2NDQ0ODU0MjI1IDE0Ny4zNTc4MzA0MzE4NzYxUTMwNi4yOTUzNjU4MzAxOTgzNiAxNDQuOTgwMTc0NDMzNjc1NzMgMzA4LjI1MjkxMDgyOTg4OTEgMTQzLjk0NTg1NjUwNjY0MDlRMzA5Ljc3NTQ0NTgyOTY0ODYgMTQzLjE0MTM4NzAwNzgzNjA0IDMxMC45Mzg5NDgwNzg5MzA4IDE0My41MDA0MTk3NTgzMTMzNFEzMTIuMTAyNDUwMzI4MjEyOTcgMTQzLjg1OTQ1MjUwODc5MDY3IDMxMy4xMDkzODUyNjczODU3MyAxNDUuNDE0MTIzODY1Nzg5NjZRMzE0LjExNjMyMDIwNjU1ODU2IDE0Ni45Njg3OTUyMjI3ODg2NiAzMTUuMDk4NzA4ODQ3Mzc4NyAxNDkuODgxMjA1MzE3MjYxNTNMMzIyLjIwMzk5OTk3NDc3MSAxNzIuMjgwMzg2OTUzOTg2NThRMzIyLjc0ODU0MTkyNjE1MDQ0IDE3My42NjIwMzMwOTY1MjM3NCAzMTkuNDg1OTY2OTI2NjY1OCAxNzUuMzg1ODk2MzA4MjQ4NDhaTTM0My45OTY0OTc3NTkxODMzIDE2Mi44MDE4MzUxMDQ5MzQ5MlEzNDIuNjM3NjQwMzQzNTMzNCAxNjMuMzc4MTAxMTIzMzA5NSAzNDIuMTIwNjU4MzE0MDUyOSAxNjMuNDE5MjA1NjM4ODA2NlEzNDEuNjAzNjc2Mjg0NTcyNDMgMTYzLjQ2MDMxMDE1NDMwMzY3IDM0MS41MDc2MzE5NDgxNzY3IDE2My4yMzM4MzM5MTgzNjIwMlEzNDEuMzc5NTcyODMyOTgyMyAxNjIuOTMxODY1NjAzNzczMTYgMzQxLjA3NDQ0Njc0MjU3Mzg1IDE2MS4wNTcyMTI1NTA4MTg1NVEzNDAuNzY5MzIwNjUyMTY1MzMgMTU5LjE4MjU1OTQ5Nzg2MzkzIDM0MC4yMzg5MDQ3MTc5OTA5IDE1Ny4wOTE3MDYzMzc4NDE5N0wzMzAuNzUzODc3NDc3NTEyOCAxMTQuMzUyOTMxNTA0NTkwMjlRMzI5Ljk0OTE2MzgzOTU1MjcgMTEwLjc3NTE2MTgxMzcyNDA1IDMyOC42MDk4NzI5ODk4MjkzNCAxMTAuNDUyNDQwNTQxMDMyODFRMzI3LjI3MDU4MjE0MDEwNjA2IDExMC4xMjk3MTkyNjgzNDE1NyAzMjQuNjk2NzMzMTEzMDQ2MSAxMTMuMDkxNjg4NDA4MjcyMzVRMzI0LjQ1ODc5NDM1NjA1NDQgMTEzLjM3MDczMTY4MDc2MTE0IDMyNC4xMTU3MjE1MjU5Njg0IDExMi45ODE4MDg3NjY0NzUwMVEzMjMuNzcyNjQ4Njk1ODgyNSAxMTIuNTkyODg1ODUyMTg4ODkgMzI0LjA0MjYwMjIzMTY3MjggMTEyLjM4OTMzNDY1ODM0NzMyTDMzMi43NTkzODE2NDA2NjgxNSAxMDIuMjc5NzQ3MjkxMTU0MDJRMzMyLjk5NzMyMDM5NzY1OTg1IDEwMi4wMDA3MDQwMTg2NjUyNSAzMzMuNDQ5MDg2NDc3MzY3MzYgMTAyLjEyMDg1OTc4OTMzNjg2UTMzMy45MDA4NTI1NTcwNzQ4NyAxMDIuMjQxMDE1NTYwMDA4NDggMzMzLjkyMTQwNDgxNDgyMzQgMTAyLjQ5OTUwNjU3NDc0ODcxTDM0My4zMzU2ODU1NDUzNTc1IDE0NC4wMjEzMTg0MTI5NDY0TDM0Ny4wNDM4NTE1MTU4NzUxMyAxNTkuOTA2MjY4MzA2OTUyODVRMzQ3LjI0MjY1NzE0MTAxMzY0IDE2MS40MjUxOTk2MTY1OTU2OCAzNDMuOTk2NDk3NzU5MTgzMyAxNjIuODAxODM1MTA0OTM0OTJaTTM2My4xMjgwMDg0MzU3Mjc3IDE1NC43Nzc1ODgxNDc1Mzk2M1EzNjEuMjQwNzA2NDY5NTQ3MjYgMTU1LjU3Nzk1NzYxNzUwNDMgMzU5LjM0MjE0MjY4MjY3MDY3IDE1NS4wOTE2MDMyNzQyOTI4MlEzNTcuNDQzNTc4ODk1Nzk0IDE1NC42MDUyNDg5MzEwODEzMiAzNTQuNDkwNjk5NDkyNTYxNzYgMTUyLjQ3Mjg4OTg1NDg1NDZMMzQ2Ljk3NDcxMDYwODc2MTY1IDE0Ni45MzE1MjMzMTc3NDU0MlEzNDUuNTY4MDMxNzI1MjY3NyAxNDUuOTI0ODI4NDY4ODc5OTggMzQ0Ljc2MDU0MzkwMjI0ODQgMTQ1LjkxMDk5MzE2MzQ3ODRRMzQzLjk1MzA1NjA3OTIyOTEgMTQ1Ljg5NzE1Nzg1ODA3NjggMzQyLjU1OTgxMTEwMDQyOTEgMTQ3LjAyMjQyMDY4NDczMDQzTDM0OC45MjQ0NzIxNDk2MDMwNSAxNDEuMDI3NzM1ODk0OTI0NzJMMzU3Ljc4MzExMDM1OTI5OTkgMTQ3LjQyNDgxMzEyMzYwNDlRMzYwLjQ4ODk2MTI2ODg0MiAxNDkuMzk0NzI1NTIxNDg3MTcgMzYxLjkwMzc0NDE5NzIxMjUgMTQ5LjY4NTQzMjAxNTM3OTgzUTM2My4zMTg1MjcxMjU1ODMgMTQ5Ljk3NjEzODUwOTI3MjUgMzY0LjI5OTkyNDE0Nzk5NjggMTQ5LjU1OTk0NjM4NDg5MDg1UTM2NS4xMzAzMzcwMTMxMTYyIDE0OS4yMDc3ODM4MTgxMDYzOCAzNjYuMDIyNjA3MzUxODM1MDYgMTQ4LjE2MTM3MTU0NjI3MzQ3UTM2Ni45MTQ4Nzc2OTA1NTM5IDE0Ny4xMTQ5NTkyNzQ0NDA1NCAzNjcuNzYxNDk4NjQ1NDI2NCAxNDUuMzMwODE5OTk3NzEwNVEzNjcuOTM1NDA3ODQ0ODIwOTMgMTQ0LjkwMDc5MjU2NzkyNzI4IDM2OC4zODE0NDI2NjQwMDM0MyAxNDUuMTEyNDQ3ODA2NjQ1NFEzNjguODI3NDc3NDgzMTg1OTMgMTQ1LjMyNDEwMzA0NTM2MzUzIDM2OC42MjE1NTM1MDQ5OTI4NSAxNDUuNjc4NjM4Mzk2NDk5NTRRMzY2LjA3MjE5OTUwMjk2OTE3IDE1My41MjkwMTE3NzQzOTQ3NSAzNjMuMTI4MDA4NDM1NzI3NyAxNTQuNzc3NTg4MTQ3NTM5NjNaTTM0Mi41NTk4MTExMDA0MjkxIDE0Ny4wMjI0MjA2ODQ3MzA0MyAzNDIuMDQ3NTc0NjM5NjUxNjYgMTQ1LjgxNDU0NzQyNjM3NDk2UTM0Ni4xNjA5MDcyMzQxMDMwNCAxNDIuOTEyMjYzNjc2MDQ1OTQgMzQ4LjU3Njg1NDQ1MTE2NzgzIDE0MC40MTgwNjgwMDUyMjE5OFEzNTAuOTkyODAxNjY4MjMyNiAxMzcuOTIzODcyMzM0Mzk4IDM1MS43NDQ1NjQ2Nzg4ODUxIDEzNS42MDEwMTIzNzgyNjMyUTM1Mi40OTYzMjc2ODk1Mzc2IDEzMy4yNzgxNTI0MjIxMjgzNiAzNTEuNjk4MzMxMDAzOTI0NDcgMTMwLjc2NjM2MTU2OTAyMTY1UTM1MS4yNTI0OTY4ODUwOTU4IDEyOS4wODQ5ODM1ODEwMzQzNSAzNTAuMzM5ODc0OTg4OTgyMyAxMjguNDAzMTgyMDg4ODU3ODdRMzQ5LjQyNzI1MzA5Mjg2ODcgMTI3LjcyMTM4MDU5NjY4MTM3IDM0OC4xNDM4ODc3NTU4NjYgMTI4LjI2NTYzMTgzNjI1NzM0UTM0NC44MjIyMzYyOTUzODg0NSAxMjkuNjc0MjgyMTAzMzk1MTcgMzQzLjUyNDYzNDI1MjI3NjU0IDEzMy45NjU0NjY2NjQ1Mjg4M1EzNDIuMjI3MDMyMjA5MTY0NjMgMTM4LjI1NjY1MTIyNTY2MjQ3IDM0My4zMzU2ODU1NDUzNTc1IDE0NC4wMjEzMTg0MTI5NDY0TDMzOS4yMDY5NDc2NjI1NjgyNyAxNDIuNDc2Njg3ODc2MTQ0M1EzMzkuNjEwMTA3MjgyOTYzNjcgMTM4LjM4NjY4MTcyNDUwMDY4IDM0MS4yMDczMDQ4NTYzMTI5MyAxMzQuNTkxOTI2OTM1MDk4OTdRMzQyLjgwNDUwMjQyOTY2MjIgMTMwLjc5NzE3MjE0NTY5NzI2IDM0NS4zNzgzNTE0NTY3MjIxNiAxMjcuODM1MjAzMDA1NzY2NDZRMzQ3Ljk1MjIwMDQ4Mzc4MjEgMTI0Ljg3MzIzMzg2NTgzNTY3IDM1MS4xOTgzNTk4NjU2MTI1IDEyMy40OTY1OTgzNzc0OTY0NFEzNTMuNDYzMTIyMjI1MDI4OTQgMTIyLjUzNjE1NTAxMzUzODgzIDM1NC44MTg0MjA0NjQxNTE1MyAxMjIuODk2NjIyMzI1NTUzNjhRMzU2LjE3MzcxODcwMzI3NDEgMTIzLjI1NzA4OTYzNzU2ODUzIDM1Ni45MjM4OTM5MjEwNDMyIDEyNC4xODU5MTk2MjM0MzUyMVEzNTcuNjc0MDY5MTM4ODEyMyAxMjUuMTE0NzQ5NjA5MzAxOSAzNTcuNzk5NzU1NDY5NjU1MSAxMjYuMDQxMjA2ODEwODE3MDRRMzU4LjQxNDc1MzIxOTE3NTIgMTI4LjU0MTUzNTE0Mjg3MzcgMzU2Ljg3MjQ5NTQ2NjcyNDcgMTMyLjA0NTc4NDEzODczNjU2UTM1NS4zMzAyMzc3MTQyNzQwNiAxMzUuNTUwMDMzMTM0NTk5NDYgMzUxLjcwODU4OTMyMjg1MTU0IDEzOS40MDE2OTkxMjg1NDM3M1EzNDguMDg2OTQwOTMxNDI5IDE0My4yNTMzNjUxMjI0ODggMzQyLjU1OTgxMTEwMDQyOTEgMTQ3LjAyMjQyMDY4NDczMDQzWk00MDQuNjY1NzUyMjUxOTkyMSAxNDEuNDIyODU1MzUyODI0NDZRNDAxLjg4NDk4OTE2NDUzNDUgMTQyLjEzMjk2NTY2MjE2NTk2IDM5OC45MTIzMzQzOTUyNTQzIDE0Mi4yNTczNDI2MDAwNDI4OFEzOTUuOTM5Njc5NjI1OTc0MDcgMTQyLjM4MTcxOTUzNzkxOTc2IDM5Mi40NTU2MjY1ODkxNjQ0NyAxNDEuNjYzNDI4MjA2NTY2MTVRMzkyLjA3Njk1ODQ5NTUxMTQ2IDE0MS41MDYyMzI1NDg3MDg4MiAzOTEuODI2NzU3ODUwNzQxNCAxNDEuMTg5MjgzNTk3OTk4MDdRMzkxLjU3NjU1NzIwNTk3MTMgMTQwLjg3MjMzNDY0NzI4NzMyIDM5MS41OTM0MzU4OTE5NTc3NyAxNDAuMjc1NjA0Mjk3ODMzNEwzOTAuODU5MjgyMTA4NjY1NDcgMTI4Ljc4Mzk0MjE4MDM0Njc3UTM5MC43NTc4Mzc3Nzg3NTk1NSAxMjguMzg2NjkwMzEwNzA5OTUgMzkxLjE5NDgxNDgzNTM2MDAzIDEyOC4yNzUxMDE1NDc4MTM0NVEzOTEuNjMxNzkxODkxOTYwNSAxMjguMTYzNTEyNzg0OTE2OTIgMzkxLjczMzIzNjIyMTg2NjQzIDEyOC41NjA3NjQ2NTQ1NTM3UTM5My41MjM1OTk0ODQyMTU1NCAxMzIuNTg5MDM0Njc4ODczMTYgMzk1LjcyNDY4MzEyMjE5MzE0IDEzNS4yNDI5NDkzMDA0NTE1M1EzOTcuOTI1NzY2NzYwMTcwNyAxMzcuODk2ODYzOTIyMDI5OTIgNDAwLjU2NjI5ODk4Mjc1MTEgMTM4Ljk1NzUwODM0MDA2NzZRNDAzLjIwNjgzMTIwNTMzMTUgMTQwLjAxODE1Mjc1ODEwNTMgNDA2LjMwNTM5NTc4ODQ5ODYgMTM5LjIyNjg4Njk4NDgzOTA0UTQwOC42MDk0NTY2MzIzOTIwNCAxMzguNjM4NTA5ODcxMzg0NjYgNDEwLjMwMjM3OTk2ODg0NzU2IDEzNy4xNDgzMDI5ODA3NTM1OFE0MTEuOTk1MzAzMzA1MzAzMSAxMzUuNjU4MDk2MDkwMTIyNSA0MTIuODY5MTcxMzExNTEwMzQgMTMzLjQ0NjEwMTU4MTE0OTM4UTQxMy43NDMwMzkzMTc3MTc2IDEzMS4yMzQxMDcwNzIxNzYyMiA0MTMuNDA5ODkyMDEyMDMxNyAxMjguMjcyNDQ5MjgwODg1M1E0MTMuMTUyNzg0OTAwMjc4NDUgMTI0LjYxNDMyMTkwMDIzMTkzIDQxMS4zNTE1MTA3NjY5MzM3NiAxMjIuMzY2MDk4NDkxMjgzNTdRNDA5LjU1MDIzNjYzMzU4OTA3IDEyMC4xMTc4NzUwODIzMzUyMiA0MDYuODg3NzEwNDU1MDMwMDYgMTE4LjYzOTY4OTkyODY3OTUzUTQwNC4yMjUxODQyNzY0NzExIDExNy4xNjE1MDQ3NzUwMjM4NiA0MDEuMzE1ODY3NjMzMTM2OCAxMTYuMDQyNTUxMzk0MDM4NjhRMzk4LjM4NjI2MjEyMzgyMTMgMTE0Ljg0NDE0NzYzOTEyNjE1IDM5NS42NTQ0MzAwMDQzMjU2IDExMy40MjU5NzY1Mzg0MTUzNFEzOTIuOTIyNTk3ODg0ODI5OCAxMTIuMDA3ODA1NDM3NzA0NTIgMzkxLjExMTE3OTMxODQ5NDYgMTA5LjcxOTg1Njg0MTc5MjQ4UTM4OS4yOTk3NjA3NTIxNTkzIDEwNy40MzE5MDgyNDU4ODA0NSAzODkuMDIyMzY0Nzc0NDI0OCAxMDMuNjk0MzMwNDkxMjk5NzJRMzg4LjgyMTAwODk5MDYyMjkgOTkuMjYwMjgzMTQ3MzU2NTUgMzkwLjc1MzA0OTg4Njg2NTUgOTUuODg5NDM3ODU2NDQ3MTNRMzkyLjY4NTA5MDc4MzEwODEgOTIuNTE4NTkyNTY1NTM3NzMgMzk1Ljk1NTE3MjA3NTEyMjg1IDkwLjI0NDc5MjgwNjYyODYyUTM5OS4yMjUyNTMzNjcxMzc2IDg3Ljk3MDk5MzA0NzcxOTUzIDQwMy4wMzg4NzEzMTU2NTA5IDg2Ljk5NzEyNzQ4MDYyMjZRNDA1LjEwNDU4MTAzNzc2MjMzIDg2LjQ2OTYxNjk2NTExMTc3IDQwNy41MjAyMzA2NDQ1NTIyNyA4Ni4zMTgyMTY5MDgyNTc4NVE0MDkuOTM1ODgwMjUxMzQyMjcgODYuMTY2ODE2ODUxNDAzOTUgNDEyLjU4MzE0NjcyNjkxODUgODYuNTkxMDA1NzMzMDI0MDZRNDEzLjgzNzQ3NDAyMzc2OTkgODYuODYzMTE0MjI2Nzc4OTggNDEzLjg4MTQ2MTkzNTcyNzAzIDg3LjY5ODE5NTY5ODAxNDk2TDQxNS4yNjQ2ODcyMTY0Mjk5IDk3Ljc1NDYzNTgxNDgxNjk2UTQxNS4yNjYzOTIzMDY0MjcyNCA5OC4wOTI3MjYxNzY1MDc2IDQxNC44NjkxNDA0MzY3OTA0IDk4LjE5NDE3MDUwNjQxMzUxUTQxNC40NzE4ODg1NjcxNTM2IDk4LjI5NTYxNDgzNjMxOTQ0IDQxNC4zMTEyODI3MjkzMDE1IDk3Ljk5ODEwMjIwNjU5MTJRNDEyLjkwMjk5Nzc0MDYwMDIgOTQuODAzMjA4NTYzNTEwMzQgNDEwLjkzMjY3ODQyNjQxMDIgOTIuNTU1ODM3Njk5NTYwNjdRNDA4Ljk2MjM1OTExMjIyMDE2IDkwLjMwODQ2NjgzNTYxMTAxIDQwNi42MzAzMzY0OTczNTczIDg5LjI5NTk4Njk0NzUzMDIyUTQwNC4yOTgzMTM4ODI0OTQ0IDg4LjI4MzUwNzA1OTQ0OTQyIDQwMS41OTcwMDExNjg5NjQxNCA4OC45NzMzMjg1MDI4MDk3NVEzOTguOTc1MTM4ODI5MzYxMjQgODkuNjQyODYxMDgwMTg4ODggMzk3LjUzMTU2MzU5MjY3NzEgOTEuMjgwOTcxNzQwNjg1MzlRMzk2LjA4Nzk4ODM1NTk5MjkzIDkyLjkxOTA4MjQwMTE4MTkgMzk1LjU1MTM1ODE2NjQ3NzYgOTQuOTYwMzI2NjM5MzEyMzRRMzk1LjAxNDcyNzk3Njk2MjI2IDk3LjAwMTU3MDg3NzQ0Mjc5IDM5NS4xNDMyODE1MzI4Mzg5NiA5OC44MzA2MzQ1Njc3Njk0N1EzOTUuMzk4NjgzNTU0NTk0ODcgMTAyLjE1MDY3MTU4NjczMjIgMzk3LjA4OTIyMTQ3MDA0MTcgMTA0LjEzMDk2MzExOTkyNTM4UTM5OC43Nzk3NTkzODU0ODg1NSAxMDYuMTExMjU0NjUzMTE4NTYgNDAxLjM1MTgzODIxMjEzMDkzIDEwNy40MDA5NTgzMDQ5NDY0NFE0MDMuOTIzOTE3MDM4NzczMjUgMTA4LjY5MDY2MTk1Njc3NDMgNDA2LjY5NDYyMTgwMDIzNCAxMDkuOTI5NjQzNDQzNjQ5MjFRNDA5LjgwMzQxNjkyMzM4NTQgMTExLjE2NjkxOTg0MDUyNjc1IDQxMi43MzQ3Mjc1MjI2OTgyIDExMi43MDM0MTM5NTcxMjk5UTQxNS42NjYwMzgxMjIwMTEwNiAxMTQuMjM5OTA4MDczNzMzMDYgNDE3LjY4NzA3OTYwMTE1NDA0IDExNi42ODU5MDQ4NzI1MDExM1E0MTkuNzA4MTIxMDgwMjk3IDExOS4xMzE5MDE2NzEyNjkxOSA0MjAuMDI2MDk0Nzg5OTkzODYgMTIzLjAyODM4MDE3MzcwNDY1UTQyMC4yNjQ2MTgxMjU3NjM0IDEyNi45NDUxNDc1NDIxMjEyOSA0MTguNjcyMzcyNjgxMjA4OCAxMzAuNjUyMzc4MTA0NzIzOTRRNDE3LjA4MDEyNzIzNjY1NDIgMTM0LjM1OTYwODY2NzMyNjYgNDEzLjYxMzk3NzY0NDgxNzEgMTM3LjE5MTI2NjEzMzcyNDZRNDEwLjE0NzgyODA1Mjk4IDE0MC4wMjI5MjM2MDAxMjI2MiA0MDQuNjY1NzUyMjUxOTkyMSAxNDEuNDIyODU1MzUyODI0NDZaTTQzNy4wNjUzMTA4NDc3ODQxIDEzNC4zNTQ3MjE4NDMyNjc5MlE0MzUuMjg1NzU2OTMzODMwMTYgMTM0LjY1MDcwMTM0ODE4NTU4IDQzMy41NjAzNTE3Mzc1MzgzIDEzNC4yNzI2NjMxMTEyMTgzOFE0MzEuODM0OTQ2NTQxMjQ2NTUgMTMzLjg5NDYyNDg3NDI1MTE1IDQzMC44MTc2OTQ1MTQ4MjMyIDEzMi4yNzY1OTc4OTIxNzE1N1E0MjkuODAwNDQyNDg4Mzk5OCAxMzAuNjU4NTcwOTEwMDkxOTggNDI5LjgyODUxOTYzMzg5ODU3IDEyNy4zMjg4NDMwNDIyNDc0NEw0MzAuMTE3NzMwNzY5NDA3NDQgMTA5LjA3NjA0ODE2MjU4MzE5UTQzMC4xNDU2NDA3ODM3OTQ5IDEwNi4yNDUxMDY3OTQyMjIzMiA0MjkuNTY2MjE2MTY2NzA3NSAxMDUuNTEwMjEzNTI3NzQ1NFE0MjguOTg2NzkxNTQ5NjIwMSAxMDQuNzc1MzIwMjYxMjY4NDkgNDI2LjY0MTAxNTkzNTc3MTc1IDEwNS4xNjU0NzUwNjMyMDUzNlE0MjYuMzE3NDYwNjc4Njg5MiAxMDUuMjE5Mjg5NTE4NjQ0OTMgNDI2LjI2MzcyOTc4ODgwNTMgMTA0LjY0NjM0MTAxMTgyMDU1UTQyNi4yMDk5OTg4OTg5MjEzNiAxMDQuMDczMzkyNTA0OTk2MTggNDI2LjQ1MjY2NTM0MTczMzMgMTA0LjAzMzAzMTY2MzQxNjVRNDMwLjAxMTc3MzE2OTY0MTEgMTAzLjQ0MTA3MjY1MzU4MTI0IDQzMS45NzQwMzcyMjI5MjY5IDEwMC45OTQ5Nzk4OTQ2NzMxOFE0MzMuOTM2MzAxMjc2MjEyNjUgOTguNTQ4ODg3MTM1NzY1MTEgNDM0LjY5MjIxMDYxOTAzNTggOTUuNTk2ODYzMjQyNjY1MjFRNDM0LjczMjczODU5MTcyNjczIDk1LjM0MDc0MzE4NTk5MzQyIDQzNS40NzQxOTE1MzQwMjIzNCA5NS4zMDA1NDk0NzU1MjUwM1E0MzYuMjE1NjQ0NDc2MzE3OTUgOTUuMjYwMzU1NzY1MDU2NjMgNDM2LjE4ODU3MDExNzQ4Njg1IDk1LjU5NzM2NDYzNTk5OTA0TDQzNS44NDE4Njc2NDIwOTAzIDEyNC40OTk5MDcyNDcyMjE5M1E0MzUuNzczNDI5NjU1MDExODUgMTI3LjU4Njk2ODY3MjI1NDU3IDQzNi45Nzk1MzM2Njg4MDc1NiAxMjguODQxMDc5NTU1NjcxOTRRNDM4LjE4NTYzNzY4MjYwMzI3IDEzMC4wOTUxOTA0MzkwODkzIDQ0MC42OTMxOTA5MjQ5OTI5IDEyOS42NzgxMjg0MDk0MzI2NVE0NDIuNTUzNjMzNjUzMjE3NDUgMTI5LjM2ODY5NTI5MDY1NTEzIDQ0NC4xNTE0ODAyMTQ1MDcxNiAxMjguMjMwMTEwMDQyODI1OFE0NDUuNzQ5MzI2Nzc1Nzk2OTMgMTI3LjA5MTUyNDc5NDk5NjQ2IDQ0Ny4yNzMyNjIwMjY0MTI4NSAxMjUuMjU4NjU3ODE4OTM2ODFRNDQ3LjQwODEzMjQyNzIzNDM2IDEyNS4wNjk5NzI5NjI2NzU3NiA0NDcuODI1OTQ2NTQ2ODkxNzcgMTI1LjMzMjk4Njk1NzM4ODc4UTQ0OC4yNDM3NjA2NjY1NDkyIDEyNS41OTYwMDA5NTIxMDE3OSA0NDguMDQxNDU1MDY1MzE3IDEyNS44NzkwMjgyMzY0OTMzN1E0NDQuOTc5OTYzODE5MTEzOSAxMjkuOTYyNjU5ODczODI1NzEgNDQyLjM5Nzc0NzE3NjA0OTczIDEzMS45Mjk5Nzk0MjI5Mjg2NVE0MzkuODE1NTMwNTMyOTg1NiAxMzMuODk3Mjk4OTcyMDMxNiA0MzcuMDY1MzEwODQ3Nzg0MSAxMzQuMzU0NzIxODQzMjY3OTJaTTQ0NC40NzY0MTQ1MjM1NTY4IDEwMy45NDQ3MDU5NTUyOTIwMVE0NDQuMzE0NjM2ODk1MDE1NSAxMDMuOTcxNjEzMTgzMDExOCA0NDIuNzQ0MTE1Mzg5MjIzOCAxMDQuMDI1MDA5ODEwNjczMTdRNDQxLjE3MzU5Mzg4MzQzMjAzIDEwNC4wNzg0MDY0MzgzMzQ1NCA0MzguOTg5Njc5NDYzNjgwNTUgMTA0LjE5MjI2MDc2MjgwOTc4UTQzNi44MDU3NjUwNDM5MjkxIDEwNC4zMDYxMTUwODcyODUwNCA0MzQuNjIxNzY3MDU4NjIyIDEwNC42NjkzNjI2NjE1MDIxM0w0MzQuNDIwMjk3MTEyOTQ2MjMgMTAyLjQ1ODQ1NzQ0ODQ3NTI2UTQzNi45Mjc4NTAzNTUzMzU4IDEwMi4wNDEzOTU0MTg4MTg2MSA0MzkuMjQ2NzE4NzQxNDY0NCAxMDEuNDg5NDYyOTg4MzQwNDZRNDQxLjU2NTU4NzEyNzU5Mjk1IDEwMC45Mzc1MzA1NTc4NjIzMiA0NDMuMzU4Njc4MjIwOTYyNCAxMDAuNDczMDQ2NjE3NDczNDdRNDQ1LjE1MTc2OTMxNDMzMTkgMTAwLjAwODU2MjY3NzA4NDYzIDQ0NS44Nzk3Njg2NDI3Njc1NCA5OS44ODc0ODAxNTIzNDU2UTQ0Ni4yODQyMTI3MTQxMjA3IDk5LjgyMDIxMjA4MzA0NjEzIDQ0Ni40NTI2MzM1ODQwMzYzIDEwMC4wODMxNDI1MTIyMDM1MVE0NDYuNjIxMDU0NDUzOTUxODQgMTAwLjM0NjA3Mjk0MTM2MDg5IDQ0Ni41OTM5ODAwOTUxMjA4IDEwMC42ODMwODE4MTIzMDMzMVE0NDYuNjIwNzIwMTkxNzI5MzMgMTAxLjM0MzY0NTk0MDMyODI2IDQ0NS45NTMwMTE0Mjg5OTYyIDEwMi41NzY5MDc4Nzg1MTA2N1E0NDUuMjg1MzAyNjY2MjYzMTQgMTAzLjgxMDE2OTgxNjY5MzA5IDQ0NC40NzY0MTQ1MjM1NTY4IDEwMy45NDQ3MDU5NTUyOTIwMVpNNDU4LjE2ODEzMjA0NDA4NiAxMzEuMjU3Mzk1MTU0Mzk5MVE0NTUuNDcxMzAzMTM3NDQ3MTQgMTMxLjQ3OTk5MzEwNjU4NDcgNDUzLjc1MzMyMTM0NzkxMTI1IDEyOS42MDU5NjQ0MDU5NDQ1MlE0NTIuMDM1MzM5NTU4Mzc1MzcgMTI3LjczMTkzNTcwNTMwNDM3IDQ1Mi4zMTgxMTk2NzYwMzkxNSAxMjMuMTgzMjU3NzIwOTgyNTRRNDUyLjUzOTQxMzg4MzA5NDMgMTE4Ljg4NjQ5MTM5MzM5MTA3IDQ1NC40MjI1MjAxMTA4MDc4NSAxMTQuMjg4MDAwMzQzNTg1UTQ1Ni4zMDU2MjYzMzg1MjE0IDEwOS42ODk1MDkyOTM3Nzg5NCA0NTkuMjIzMzYwNzYzMTE4MyAxMDUuNjYzODUwMjM4NzI2OTJRNDYyLjE0MTA5NTE4NzcxNTE3IDEwMS42MzgxOTExODM2NzQ5IDQ2NS42Mjk3MTgxNjE1ODAzNCA5OS4wNDY0MzAwNTUzNjQ2NVE0NjkuMTE4MzQxMTM1NDQ1NSA5Ni40NTQ2Njg5MjcwNTQzOSA0NzIuNDY4OTQ2NzQ2NzI0MDQgOTYuMTc4MTA3ODM0OTQ1MDJRNDc0LjAyMTY2NjQyMDI0MzQgOTYuMDQ5OTQ1Mzc3NjI2MDYgNDc1LjcwMzMyNTkyOTI3NiA5Ni40ODcwOTIxNDQzNzYzNlE0NzcuMzg0OTg1NDM4MzA4NiA5Ni45MjQyMzg5MTExMjY2OCA0NzguNjgxMjU0NjkxNTYwODcgOTguMTc0ODQ1MTczMzM0MjVRNDc5Ljk3NzUyMzk0NDgxMzEzIDk5LjQyNTQ1MTQzNTU0MTgyIDQ4MC4zMTYzNDgzMjU3MjUzNiAxMDEuNTM2NzM0OTQwNjM5OTVMNDc1LjY5NDI0ODQwMjIwMjYgOTkuMzY3NjAxNDA0NjQ2NTVRNDc2LjkwNjU4ODkzODQyMTEgOTkuMTAyOTc2MzQxMTI5NTMgNDc4LjI4MzE1MTAyODk5Mzg3IDk3LjgzNzQ1MDA0MzE4MTUzUTQ3OS42NTk3MTMxMTk1NjY2IDk2LjU3MTkyMzc0NTIzMzUzIDQ4MC4zNDIwMjYxNTA1NTY5IDk0Ljg3MDAyODA1ODcyOTUyUTQ4MC40ODUyMzQxNDkyNDUzNCA5NC42MTEzNzEwMDk1MDg2NyA0ODAuOTQ0ODIzNzIyNDIwOSA5NC42OTY4NTQ0ODI5MzEwM1E0ODEuNDA0NDEzMjk1NTk2NCA5NC43ODIzMzc5NTYzNTMzOSA0ODEuMzM2MTgxOTkyNDk3MzYgOTQuOTUyNTI3NTI1MDAzNzlMNDc4LjcyNzg0NDkxMDg0ODYgMTIxLjE2Nzk0MDEyMjcxOTk3UTQ3OC4zMzYzNjExMzUxNDMgMTI1LjM5NjQ3NTE0NzIxMjQgNDgwLjEzNDI0NzA3MjkwMjIgMTI1LjI0ODA3NjUxMjQyMjAyUTQ4MC45NTE0Njc5NTM3MDE4NyAxMjUuMTgwNjIyNTg3NTE3MjkgNDgyLjEwNjQ3MjY1Mzc1MTQgMTI0LjIyMTM1OTc3NTMyMDZRNDgzLjI2MTQ3NzM1MzgwMDkgMTIzLjI2MjA5Njk2MzEyMzg4IDQ4NC42MTEwNTc4NzQ0MTE3NiAxMjEuNjY5NjgyMzEyODU2MDNRNDg0LjgzNTk4Nzk2MTE4MDI1IDEyMS40MDQyNzk4NzExNDQ3MSA0ODUuMTg5ODU3ODgzNDYxOTcgMTIxLjcwNDE4NjY1MzUwMjY5UTQ4NS41NDM3Mjc4MDU3NDM3NCAxMjIuMDA0MDkzNDM1ODYwNjUgNDg1LjMxODc5NzcxODk3NTI1IDEyMi4yNjk0OTU4Nzc1NzE5NlE0ODMuMDM0OTkyNTEwNjQzOCAxMjUuNTAyMzIwMzAzNzM1MjcgNDgwLjkyNTkxNTYzNDQ5OTQ2IDEyNy4zNjMxMjE0MDI4NjI1M1E0NzguODE2ODM4NzU4MzU1MSAxMjkuMjIzOTIyNTAxOTg5OCA0NzYuNjkyMDY0NDY4Mjc2MDQgMTI5LjM5OTMwMjcwNjc0MjA4UTQ3NC4zMjIxMjM5MTM5NTcwNiAxMjkuNTk0OTE5MDg4OTY1NzUgNDczLjM0OTc1OTAwNTg3NjU0IDEyNy43ODI3NjQ5ODgwMzEyOVE0NzIuMzc3Mzk0MDk3Nzk2MDcgMTI1Ljk3MDYxMDg4NzA5Njg0IDQ3Mi42ODA0MTAzOTI5MzEyIDEyMS42NjcwOTkxNjcwMTQ5TDQ3My43NzkxMDc2NDYyNjQyNiAxMTAuMDU3MzcyMDIzNTU4MDZMNDc1LjI5ODg3NzczNTUyNTU0IDEwOC41MzMxODg2NzYzODkyMlE0NzMuNzEzNzM0ODQ0Njg0MiAxMTUuMjQ2MzM1OTI3NTM4NjcgNDcwLjkxNzgwNjE3NDAxMyAxMjAuMjQ5Mjg3MzQzMzA1MDFRNDY4LjEyMTg3NzUwMzM0MTc1IDEyNS4yNTIyMzg3NTkwNzEzNyA0NjQuODIwMzA3NTc5MzUzMTQgMTI4LjExNjUzNjQxMDY4MDU3UTQ2MS41MTg3Mzc2NTUzNjQ1MyAxMzAuOTgwODM0MDYyMjg5NzQgNDU4LjE2ODEzMjA0NDA4NiAxMzEuMjU3Mzk1MTU0Mzk5MVpNNDYyLjIyNDM5NjM3NjYwMzM1IDEyNS41NzQ0NjI4NDIyMjU0NFE0NjQuMjY3NDQ4NTc4NjAyNDUgMTI1LjQwNTgyODAyOTk2MzYzIDQ2Ni4yNTczMTUwMTg4NzIxIDEyMy41OTYwMDYwNjM2MTIwN1E0NjguMjQ3MTgxNDU5MTQxNzYgMTIxLjc4NjE4NDA5NzI2MDUgNDY5LjkxMDkzNjkyNTI4NTggMTE5LjAxNTkzMzI1MTQyMDc4UTQ3MS41NzQ2OTIzOTE0Mjk5IDExNi4yNDU2ODI0MDU1ODEwNSA0NzIuNjc2OTAwMDE4ODQ3MDUgMTEzLjE1MTUyNzIxNDU2OTU1UTQ3My43NzkxMDc2NDYyNjQyNiAxMTAuMDU3MzcyMDIzNTU4MDYgNDc0LjA1MzU4NzYxNTA0ODkgMTA3LjQwMTc5Mjg1MDA1NjM3UTQ3NC40MTczMTI0NDI1OTgzNiAxMDMuODMzNzc5OTIyNjk0MSA0NzMuMDYwMzM0NjU2OTMxOCAxMDEuODQ3Njc0ODY3NzY2ODZRNDcxLjcwMzM1Njg3MTI2NTI3IDk5Ljg2MTU2OTgxMjgzOTYgNDY5LjA4ODI1MDA1MjcwNjQgMTAwLjA3NzQyMjM3MjUzNDczUTQ2Ni42NDMzMzI4MDI3OTc5NCAxMDAuMzYxNTA2MjM1MzI4ODUgNDY0LjMyMjgxNjYyNDg2NjA1IDEwMi42NTExNTM5NTIzMjczNVE0NjIuMDAyMzAwNDQ2OTM0MiAxMDQuOTQwODAxNjY5MzI1ODQgNDYwLjQxNjExNjk5NDQzMDYgMTA4LjY1MDg1NjUyODA4NTE2UTQ1OC44Mjk5MzM1NDE5MjY5IDExMi4zNjA5MTEzODY4NDQ0OCA0NTguMzkwNDU0NjQwNTkzNyAxMTcuMDA0ODAyMjQ0MjI3MlE0NTguMDUyOTM0MDA0ODExOSAxMjEuODg3MTEzOTczMzU5MzYgNDU5LjE1ODAwMDEzMzc0ODAzIDEyMy44MTE3MzMxMTc2NzgwN1E0NjAuMjYzMDY2MjYyNjg0MiAxMjUuNzM2MzUyMjYxOTk2NzcgNDYyLjIyNDM5NjM3NjYwMzM1IDEyNS41NzQ0NjI4NDIyMjU0NFpNNDk3Ljk0OTU1ODk4NTI5MSAxMjcuMTYzMDk0NTE0OTgwNzMgNDk3LjEzMDAyMjE1MjgzNjYgMTI3LjA3NjU4Nzk4MTk4Njg2UTQ5Ny45NzI5OTkzOTk4MzczIDEyMi44OTkxNTg5NDQ3NjMyNCA0OTkuMTA0MDk5MjUzMjI1MSAxMTguNTE4MzEwNzI1MzM1MTdRNTAwLjIzNTE5OTEwNjYxMjkgMTE0LjEzNzQ2MjUwNTkwNzExIDUwMS42MTA3MTc1MjI2ODgwNSAxMTAuMDQ0OTYyMjgxNDY3NVE1MDIuOTg2MjM1OTM4NzYzMiAxMDUuOTUyNDYyMDU3MDI3OSA1MDQuNjQ0MDE2ODU3NTg4OCAxMDIuNzIyNTI2NTQyOTM4MjNRNTA2LjMwMTc5Nzc3NjQxNDQgOTkuNDkyNTkxMDI4ODQ4NTQgNTA4LjE1NzM2MzE2MjQwOTI0IDk3LjU3NTc2MjYzMzIxNzQ0UTUxMC4wMTI5Mjg1NDg0MDQxIDk1LjY1ODkzNDIzNzU4NjMyIDUxMS45ODA4OTg4MTE1ODEzNyA5NS42Njk3NTI4OTA0NTM4NlE1MTMuMjEwODgwMjI2MDY3MiA5NS42NzY1MTQ1NDg0OTYwNyA1MTQuNTE5MjU0MTgzODk2MiA5Ni4zMzk3MTcwNzE0NjY4OFE1MTUuODI3NjI4MTQxNzI1MiA5Ny4wMDI5MTk1OTQ0Mzc2OSA1MTYuNjQxNTMwMjU5MTQ0NSA5OC4xMTQ0MTA2Mzk1MDMwNlE1MTcuNDU1NDMyMzc2NTYzNiA5OS4yMjU5MDE2ODQ1Njg0NCA1MTcuMjAyMjIzNjU4NDIxNCAxMDAuNTM2NTI5NTI4NDExNTJRNTE3LjAzMjM2NjAzMjg1MzUgMTAxLjYwMTYxMTg2NjU2MDI2IDUxNi4xNjU5Njk3MTYyNzk2IDEwMi41ODA4NjM4Mzc1MTkzNlE1MTUuMjk5NTczMzk5NzA1OCAxMDMuNTYwMTE1ODA4NDc4NDYgNTEzLjkwNTU5NDQ2MzI4ODUgMTAzLjU1MjQ1MjU5NjAzMDZRNTEyLjY3NTYxMzA0ODgwMjcgMTAzLjU0NTY5MDkzNzk4ODQgNTExLjkwMDIzMTAzNzI1MDggMTAyLjg4NTQxODQ2NjgzNTg5UTUxMS4xMjQ4NDkwMjU2OTkgMTAyLjIyNTE0NTk5NTY4MzM5IDUxMC40MzE0NjU3NzUxMTI5IDEwMS41NjUzMjQzMDE3MzM3UTUwOS43MzgwODI1MjQ1MjY4IDEwMC45MDU1MDI2MDc3ODQgNTA4LjkxODA5NDkxNDg2OTYgMTAwLjkwMDk5NDgzNTc1NTg1UTUwNy45MzQxMDk3ODMyODA5IDEwMC44OTU1ODU1MDkzMjIwOSA1MDYuNjkzOTg1ODgxNzMxOCAxMDIuNzMzNzk1OTczMDA4NlE1MDUuNDUzODYxOTgwMTgyNjQgMTA0LjU3MjAwNjQzNjY5NTA5IDUwNC4xMjU2NTM4MjU0Mjk4IDEwNy41MTY3NDkzOTYyMTZRNTAyLjc5NzQ0NTY3MDY3Njk1IDExMC40NjE0OTIzNTU3MzY5MiA1MDEuNTg5MDgwMjE2OTUzIDExMy45ODA5MDI4MDc4MjIxUTUwMC4zODA3MTQ3NjMyMjkgMTE3LjUwMDMxMzI1OTkwNzI5IDQ5OS40NTk1NzAzNjE0ODY0NCAxMjAuOTgwMzAyMDUxNzE5NDZRNDk4LjUzODQyNTk1OTc0MzkgMTI0LjQ2MDI5MDg0MzUzMTY0IDQ5Ny45NDk1NTg5ODUyOTEgMTI3LjE2MzA5NDUxNDk4MDczWk00OTQuMDg3NTAzMjMwMjUxNDYgMTI4LjYxNzg4NTY4MzgzMTQyUTQ5Mi42MTE1MjU1MzI4Njg0IDEyOC42MDk3NzE2OTQxODA3NSA0OTIuMTIwNDM0NTIxNDc5NzUgMTI4LjQ0MzA2OTUwOTAzMjQzUTQ5MS42MjkzNDM1MTAwOTExIDEyOC4yNzYzNjczMjM4ODQxIDQ5MS42MzA2OTU4NDE2OTk1IDEyOC4wMzAzNzEwNDA5ODY5NVE0OTEuNjMyNDk4OTUwNTEwNzUgMTI3LjcwMjM3NTk5NzEyNDA1IDQ5Mi4xMzQ4NTkzOTE5Njk4IDEyNS44MTkxMDkxNTgxMjkzNVE0OTIuNjM3MjE5ODMzNDI4OSAxMjMuOTM1ODQyMzE5MTM0NjYgNDkyLjk3NjQ4NDMwNzM2MjEgMTIxLjg4NzY3NjQwMzgwMjkxTDQ5Ni4xODcxMDA0MzY2NTA1NSAxMDQuNjg1MDY2MTM0NzA4NDhRNDk2LjYwODM2MzY3MTU0OTU3IDEwMi42MzczNTA5OTY1Nzk1MyA0OTYuNDkxNjc2NDEwOTQwNCAxMDEuNDg4NjkyMTc3MjU1MjJRNDk2LjM3NDk4OTE1MDMzMTIgMTAwLjM0MDAzMzM1NzkzMDkgNDk1Ljk2NzcwMDAwODcxOTUgOTkuODQ1Nzg2OTA2MTIyNTFRNDk1LjU2MDQxMDg2NzEwNzc1IDk5LjM1MTU0MDQ1NDMxNDEyIDQ5NC45MDQ0MjA3NzkzODIgOTkuMzQ3OTM0MjM2NjkxNlE0OTQuMDAyNDM0NDA4NzU5MSA5OS4zNDI5NzU2ODc0NjA2NCA0OTIuNzY3NzE5ODMzNjQzNyAxMDAuMTk3MjAxMDE5NTU4NDlRNDkxLjUzMzAwNTI1ODUyODMgMTAxLjA1MTQyNjM1MTY1NjM1IDQ5MC4wNDg5MTM1NzE0OTQ2NyAxMDIuNTE5MjkwMDU5Mzg4NjVRNDg5LjgwMTU2NDk1Njk4OTA3IDEwMi43NjM5MzQwMTA2NzczNyA0ODkuNDc1MzczMDIxOTM3NDYgMTAyLjQzNDEzNTg1ODAwMzIzUTQ4OS4xNDkxODEwODY4ODU4NSAxMDIuMTA0MzM3NzA1MzI5MDkgNDg5LjM5Njk4MDQ3ODU5NDIzIDEwMS43Nzc2OTQ5OTMwNzQ2NVE0OTIuMjAyOTY5NDM5NTQxMzMgOTguNTEzMDcwOTc5MzQxNSA0OTQuNTA3MDQ4NzM2MjMyMTUgOTcuMDQ5NzE1MDQzNjM3MzNRNDk2LjgxMTEyODAzMjkyMyA5NS41ODYzNTkxMDc5MzMxNiA0OTkuMDI1MDk0NTc4OTk3NSA5NS41OTg1MzAwOTI0MDkxNlE1MDAuNzQ3MDY4NTU5Mjc3NjQgOTUuNjA3OTk2NDEzNjY4MjcgNTAxLjYwMzMyMjM4ODc4ODEgOTYuNDczNzE2NTY0NDM3OVE1MDIuNDU5NTc2MjE4Mjk4NjUgOTcuMzM5NDM2NzE1MjA3NTEgNTAyLjYxMzQzMTI1MzE2Njc3IDk5LjE4NTMxMDM5MTM0MTg2UTUwMi43NjcyODYyODgwMzQ5IDEwMS4wMzExODQwNjc0NzYyIDUwMi4yNTg2MTQ5NjU3MzY0NiAxMDQuMDYyNDMzNTU5OTkwOTlMNDk3Ljk0OTU1ODk4NTI5MSAxMjcuMTYzMDk0NTE0OTgwNzNRNDk3Ljc3NzQ0NzQ3MzcwODkgMTI4LjYzODE3MDY1Nzk1ODA5IDQ5NC4wODc1MDMyMzAyNTE0NiAxMjguNjE3ODg1NjgzODMxNDJaTTU1OC45NzUzNjU2NDU3NjU0IDEzMy42ODI2NTg2MTAxMjIyMlE1NTIuMjY2OTgyMjM4OTMzOSAxMzIuNTM0MDgyMDcwNjgzNzggNTQ4LjQ2NDA0NDY5NDI3NDMgMTI4LjI2NDA1Njc3NDMzOTY1UTU0NC42NjExMDcxNDk2MTQ3IDEyMy45OTQwMzE0Nzc5OTU1MyA1NDMuOTQ3NDI1NDcwOTU4OSAxMTcuNzE1NTQwMzAwODQ1NDhRNTQzLjIzMzc0Mzc5MjMwMzEgMTExLjQzNzA0OTEyMzY5NTQzIDU0NS43NzIzNzA1NzYxNDM3IDEwNC4zODQzMTA3ODY1NDEwMlE1NDcuNzEwOTM2MzQyOTIyOCA5OC44OTI2OTcyOTI1MDU1NyA1NTEuMTEzNzU5MDUxOTA0NCA5NC41NjY5MTIwOTA4MDY0NVE1NTQuNTE2NTgxNzYwODg2IDkwLjI0MTEyNjg4OTEwNzM1IDU1OC45MTcyNjk3MDc3MTMxIDg3LjM3NTY4NjE1NjA1MjM4UTU2My4zMTc5NTc2NTQ1NDAyIDg0LjUxMDI0NTQyMjk5NzQzIDU2OC4yOTc0NTAyMTg4Njk1IDgzLjM2NjE3MjUyMjQ0MDI1UTU3My4yNzY5NDI3ODMxOTg4IDgyLjIyMjA5OTYyMTg4MzA3IDU3OC4yODgwMjQzNjQyMDU0IDgzLjA4MDA3MjQ1ODU3MlE1ODUuMjM4ODc5NDYwNDQwNCA4NC4yNzAxNjM4MTI2ODg5MyA1ODkuMTIyNjQwOTAxNTY3OCA4OC41NTQwMjczODA1OTI1N1E1OTMuMDA2NDAyMzQyNjk1MyA5Mi44Mzc4OTA5NDg0OTYyIDU5My43NzQzMzQyNDExNDQ1IDk5LjA0MjQ3NzM2NDk1ODE1UTU5NC41NDIyNjYxMzk1OTM3IDEwNS4yNDcwNjM3ODE0MjAxIDU5MS45MjI4MTU0NTkyODU0IDExMi4yODU5NjM4NDcwMTUwMVE1ODkuODM0MjM0NDM4MjQwOSAxMTguMTY3ODU4NTUxODMwMiA1ODYuMjE1NTEzNzE2NTMwMiAxMjIuNTM5ODcxOTcxMDk4NFE1ODIuNTk2NzkyOTk0ODE5NSAxMjYuOTExODg1MzkwMzY2NjIgNTc4LjEzNjAzODU1ODg2MzcgMTI5LjY0MjI1MjAwNzE2MDMyUTU3My42NzUyODQxMjI5MDggMTMyLjM3MjYxODYyMzk1NDAzIDU2OC43NTAwNDE3NzgzNzIyIDEzMy40NDI3ODY3NjM4MjMxUTU2My44MjQ3OTk0MzM4MzYyIDEzNC41MTI5NTQ5MDM2OTIxNiA1NTguOTc1MzY1NjQ1NzY1NCAxMzMuNjgyNjU4NjEwMTIyMjJaTTU2Mi44MTA1ODgyNTQ0Mjk4IDEzMi4xNzYyODI5NzkwMTY2UTU2OC45NTMyMDQzODU5ODY0IDEzMy4yMjc5OTE2MTc1Mzg1NSA1NzQuNTA2OTg1MjIwMDM1IDEyOC43Mjk3MjcwMTM1NjU2NVE1ODAuMDYwNzY2MDU0MDgzNCAxMjQuMjMxNDYyNDA5NTkyNzQgNTgzLjI2ODY0NTIxMjc4MjggMTE1LjIxMzQ3OTc0Njk4MDA4UTU4NS4zMDE4NzMxNDc1ODkyIDEwOS42NTQ4ODA2MjgwMzYzMSA1ODUuNzY5NTY0NzczNDk4NCAxMDQuNDkzNzgzNzkyNzY0MzNRNTg2LjIzNzI1NjM5OTQwNzYgOTkuMzMyNjg2OTU3NDkyMzYgNTg1LjE3NzYxNzkzMTc2NDMgOTUuMDc0NzkzMTkyMDM4NTNRNTg0LjExNzk3OTQ2NDEyMSA5MC44MTY4OTk0MjY1ODQ3IDU4MS40ODE0NzQwODYwMjI0IDg3Ljk5NDQ4MzE5Mzc2OTc4UTU3OC44NDQ5Njg3MDc5MjM4IDg1LjE3MjA2Njk2MDk1NDg4IDU3NC44MDM3NzM4ODQ1MzEzIDg0LjQ4MDE1MzM4Mjk3OTkyUTU2OC41ODAzMzM4NTY1MDcgODMuNDE0NjA2NDcyODk4NSA1NjMuMDYwMDQ1ODM0OTEyNyA4Ny45NjAyMDIxNjA4ODUwN1E1NTcuNTM5NzU3ODEzMzE4NCA5Mi41MDU3OTc4NDg4NzE2NSA1NTQuMzQ1NzE2OTI2MTc4NCAxMDEuNDQyOTU2NjE1MDE2NDRRNTUyLjQzNDgyNzcwMjUxODMgMTA2Ljc3MjkyMjMxNjExNjE4IDU1MS45NjcxMzYwNzY2MDkxIDExMS45MzQwMTkxNTEzODgxNlE1NTEuNDk5NDQ0NDUwNjk5OSAxMTcuMDk1MTE1OTg2NjYwMTMgNTUyLjQ2NDQyMDc1MDMxNTkgMTIxLjQxOTk5NTM3NzAyMjNRNTUzLjQyOTM5NzA0OTkzMTggMTI1Ljc0NDg3NDc2NzM4NDQ5IDU1Ni4wMTg1NzEzNDQwMTY4IDEyOC42MDA3ODM4MTI2NTM1NlE1NTguNjA3NzQ1NjM4MTAxNyAxMzEuNDU2NjkyODU3OTIyNjYgNTYyLjgxMDU4ODI1NDQyOTggMTMyLjE3NjI4Mjk3OTAxNjZaTTYwMC41MjM3NzI5NzYzNTY0IDE0Mi44OTk5ODEyNjA3MTQ3UTU5Ni4xMjM0OTQ5NTc2NDE4IDE0MS41ODY5NjI4NDU3NTc4IDU5NC40NTQzOTUyNDc3NTE2IDEzOC44NjQwMjA2NTc4OTQ2OFE1OTIuNzg1Mjk1NTM3ODYxNCAxMzYuMTQxMDc4NDcwMDMxNiA1OTQuNDY5MDEwNzY2ODM5NyAxMzIuNzkyNzE0ODM1NzAxMUw2MTQuMDg3NDI0NTc5MzI5MiA5NC41NzY3NjEwNTM1MTg0N1E2MTUuNjY5MTE2NjU3NzA2IDkxLjI4MzUyNzA1NDk2OTM1IDYxNC44NDI4MDI5MjM3MjI1IDkwLjE4MTIzMTg5ODAyMTc2UTYxNC4wMTY0ODkxODk3Mzg5IDg5LjA3ODkzNjc0MTA3NDE2IDYxMC4yMjM4OTg3NzAwOTQgODkuNzQ0Mjc3MTg2ODc0NTFRNjA5Ljg2MjY5OTY4MjUwODggODkuODA3NjQyOTQzNjE3NDIgNjA5Ljg0NjIyNzQ0MDU4NTggODkuMjg5MjkxMDY5NjQ5NTJRNjA5LjgyOTc1NTE5ODY2MjggODguNzcwOTM5MTk1NjgxNjIgNjEwLjE2NzUwNzUyODgzODEgODguNzg2MTQ5ODMyMTMwMDZMNjIzLjMyNzgyNzQ2ODI4ODkgODYuNTUxODc2MTA0MjA1ODZRNjIzLjY4OTAyNjU1NTg3NDIgODYuNDg4NTEwMzQ3NDYyOTggNjIzLjkwOTU0NTA5ODk5OTcgODYuODk2NjAyOTQ5ODY4MVE2MjQuMTMwMDYzNjQyMTI1MyA4Ny4zMDQ2OTU1NTIyNzMyMiA2MjQuMDA0NTkzNzM0MTE0MSA4Ny40Mzg0MDE1ODEyNDU5M0w2MDAuNzIyMTc3NzM4MzAwNCAxMzMuNjMxNzUxNjgwNTYwODhRNTk5LjQwNjYzNjExMjM5NDQgMTM2LjMxOTgyMTI5MDk4OTI3IDYwMC40Mzg4ODg1NTU3OTIzIDEzOC41OTYwMTM0ODI1ODg4M1E2MDEuNDcxMTQwOTk5MTkwMyAxNDAuODcyMjA1Njc0MTg4NDIgNjA0LjE0MjczODM2NzY5NTggMTQxLjY2OTM5NTQyNjEyNjUzUTYwNi41Nzg2MDY1NTY2MjcgMTQyLjM5NjI0NDkwNTgzNDggNjA5LjQ1OTMzMjMzMzYxMDEgMTQxLjIwMjA5MDgxMjgzNjE2UTYxMi4zNDAwNTgxMTA1OTMyIDE0MC4wMDc5MzY3MTk4Mzc1IDYxNS4zMTYxNjU3NjY3NDc2IDEzNi45MTY4NTY2MTQyNzkwOFE2MTguMjkyMjczNDIyOTAyMSAxMzMuODI1Nzc2NTA4NzIwNyA2MjAuNjAyMDc2NTg2NDYxNyAxMjguOTUyNzc4NTI1MzgzNFE2MjIuMDA0NDMwNzI2NTIwNyAxMjYuNTQ3MzMxNjA5MzQ4OSA2MjIuNDQxMDUyMTkzNjEwOSAxMjQuMzY3MTUyMDk5NjU4MDFRNjIyLjg3NzY3MzY2MDcwMSAxMjIuMTg2OTcyNTg5OTY3MTMgNjIyLjM0OTE5MzI1NzU1OTggMTIwLjY2MDExMjU4ODY5MTRRNjIxLjgyMDcxMjg1NDQxODUgMTE5LjEzMzI1MjU4NzQxNTY4IDYyMC4wMTM0NTU4MTEwMTc4IDExOC41OTM5NzcxNjY5ODY5N1E2MTcuMDI3NTUyODY5NzQ3MSAxMTcuNzAzMDAwMzg1NDA5MDcgNjEzLjU2MjI1MzAwNzA0NyAxMTkuMjc4OTQzODY4Mzk2NzJRNjEwLjA5Njk1MzE0NDM0NyAxMjAuODU0ODg3MzUxMzg0MzggNjA2LjgwMzY4MzQ2MDQyMTEgMTI0LjU3ODY5NjY2Mjk1NDJRNjAzLjUxMDQxMzc3NjQ5NSAxMjguMzAyNTA1OTc0NTI0MDIgNjAwLjcyMjE3NzczODMwMDQgMTMzLjYzMTc1MTY4MDU2MDg4TDYwMC40ODM5MjUzNDc3NzcyIDEzMS44NDkyMDMwMDAwNDQ3UTYwMi41Mjc1NzgwNTg4NjYxIDEyNy41ODEzNjk0MDQ4MjgxMSA2MDUuNTAzMDU0OTEyMjgzMiAxMjQuMDYyMjM3MTk3MTk4MTNRNjA4LjQ3ODUzMTc2NTcwMDUgMTIwLjU0MzEwNDk4OTU2ODE1IDYxMS45MDczOTk4ODY4MTEgMTE4LjIyODkyMTg5MjIyNDMyUTYxNS4zMzYyNjgwMDc5MjE2IDExNS45MTQ3Mzg3OTQ4ODA0OSA2MTguODEwNDM0Nzk0MzIwNCAxMTUuMDI2MDIzMzUwOTQ4MzhRNjIyLjI4NDYwMTU4MDcxOTEgMTE0LjEzNzMwNzkwNzAxNjI4IDYyNS40Mjc2NTczMDgzNzI1IDExNS4wNzUxNzgyMDM0MTQwNVE2MjkuMTIwNzQ3Nzg4MzY1MyAxMTYuMTc3MTc1ODAxNjgxNDQgNjI5Ljg3NjM4ODAwNjA2MTkgMTE5Ljk1MzkyNDc4MjE0MDZRNjMwLjYzMjAyODIyMzc1ODUgMTIzLjczMDY3Mzc2MjU5OTc4IDYyOC4xNjUwNzIyNzM4MTYxIDEyOC41NTY3NzgyMzExMTcyUTYyNS42OTgxMTYzMjM4NzM4IDEzMy4zODI4ODI2OTk2MzQ2IDYyMi4xNDA5MjE4Mzk3NDU4IDEzNi41NTcyODgwNjE2MDIzNVE2MTguNTgzNzI3MzU1NjE3OCAxMzkuNzMxNjkzNDIzNTcwMSA2MTQuNjI3NjQwNDM2ODQwNyAxNDEuMzc1MTIwNzIzNzgxNFE2MTAuNjcxNTUzNTE4MDYzNCAxNDMuMDE4NTQ4MDIzOTkyNyA2MDYuOTcyNzUwMTI4MDU4NCAxNDMuMzY5NTgyODk3MDI3NzNRNjAzLjI3Mzk0NjczODA1MzIgMTQzLjcyMDYxNzc3MDA2Mjc0IDYwMC41MjM3NzI5NzYzNTY0IDE0Mi44OTk5ODEyNjA3MTQ3Wk02MzEuODQ1NzkzNTE2ODAzNCAxNTMuMDg5NTEwMzY3Njk2NjVRNjI4LjU2MzcwNjgwOTkyNDUgMTUxLjgwMDg3NDMyNTc3OTIzIDYyNi44NzMyNDQ0NzU3ODQ1IDE0OS4zNzUyNzM5Njc3NTM2M1E2MjUuMTgyNzgyMTQxNjQ0NSAxNDYuOTQ5NjczNjA5NzI4IDYyNi4zNTcxNzI2NTQyNzUyIDE0NC44NTYwNDYzOTI3MDg5NVE2MjcuMDk1NjE2MjA4NTM2NCAxNDMuNjQ4MzgyMDY5NjU4MDMgNjI4LjI1ODA4MjI0NDA1NTYgMTQzLjI2NzkwNTExMDc0NDFRNjI5LjQyMDU0ODI3OTU3NDcgMTQyLjg4NzQyODE1MTgzMDE0IDYzMC40ODkxMzQ2NDkyNTYyIDE0My4zMDY5ODQwNzI0NTQ0UTYzMS43ODY3MDM4MTI0NDA5IDE0My44MTY0NDQ4MzMyMTI0NyA2MzIuMTY3MTgwNzcxMzU0OSAxNDQuOTc4OTEwODY4NzMxNjJRNjMyLjU0NzY1NzczMDI2ODggMTQ2LjE0MTM3NjkwNDI1MDc2IDYzMi43NjE5MDIyNTEyMTQ3IDE0Ny41MDI4NTc0NTMyMjg1UTYzMi45NzYxNDY3NzIxNjA0IDE0OC44NjQzMzgwMDIyMDYyNCA2MzMuNTg1NjA2NTI0NTc3NSAxNTAuMTE2NzA4ODc3ODU5MTRRNjM0LjE5NTA2NjI3Njk5NDcgMTUxLjM2OTA3OTc1MzUxMjA3IDYzNS44NzQyNzM0MjkzNTEzIDE1Mi4wMjgzODE5MTQ0OTMwOFE2MzcuNDc3MTUyOTgzODczNiAxNTIuNjU3NzE1Nzk1NDI5NDggNjM4LjY2MTM5MTc4MDU2NDcgMTUyLjEwOTU5OTUwMDgyNDQ2UTYzOS44NDU2MzA1NzcyNTU5IDE1MS41NjE0ODMyMDYyMTk0NCA2NDAuODcwMTc5Njg5NjYzNiAxNDkuODQ5NDkzOTc4MzcyMzVRNjQyLjEzNDQ3NTA0MjQyODEgMTQ3LjUyNjg4Mzk2Nzg1MDEgNjQxLjc0MDE3NDk3Mzc0OTggMTQ1LjM4OTk1NzA5NTk1MTk2UTY0MS4zNDU4NzQ5MDUwNzE3IDE0My4yNTMwMzAyMjQwNTM4NCA2NDAuMDkxNjA1Mzk2NzY2IDE0MS4xNzQ4Nzg4ODE5ODY4NFE2MzguODM3MzM1ODg4NDYwNCAxMzkuMDk2NzI3NTM5OTE5ODcgNjM3LjcyNzUyNjA1Njk1MSAxMzYuOTg3MjAxMDIwMDg1MzdRNjM2LjYxNzcxNjIyNTQ0MTUgMTM0Ljg3NzY3NDUwMDI1MDkgNjM2LjMyOTcxMjAzNDY0MjQgMTMyLjY5NDM4ODMxMDU2Mjk0UTYzNi4wNDE3MDc4NDM4NDMxIDEzMC41MTExMDIxMjA4NzUwMiA2MzcuNDU4NjU4MzkyMjc2MyAxMjguMjQ4NDI4NjcwNDQxOTdRNjM4LjY0OTQzOTk0MjY1MjMgMTI2LjMzNzQyNDkyOTEzNjI5IDY0MC44NTAyNzgyMDAzNDM1IDEyNS4yMTk0MTk1Nzg3NTQyNFE2NDMuMDUxMTE2NDU4MDM0NyAxMjQuMTAxNDE0MjI4MzcyMiA2NDUuODM2ODI3OTExNTI1MiAxMjMuOTYxODQ0NTQwMDczMDJRNjQ4LjYyMjUzOTM2NTAxNTcgMTIzLjgyMjI3NDg1MTc3MzgzIDY1MS4zNzAzMzI4ODcwNTM4IDEyNC45MDExMzI5MzMzNzkxUTY1NC42NTI0MTk1OTM5MzI4IDEyNi4xODk3Njg5NzUyOTY1MyA2NTYuMTcyNDI4Nzk2OTM1OCAxMjguMTUyMDIyMDIyODg5UTY1Ny42OTI0Mzc5OTk5Mzg5IDEzMC4xMTQyNzUwNzA0ODE0OCA2NTYuNzE0MjQ4MjA1MzIwOSAxMzEuOTMyNTYwMTc2MjA3NTVRNjU2LjAyMjE2Mzk2ODg0OTYgMTMzLjI0NjUyMDM3NzEzNzQ3IDY1NC43ODMzNzAzMzU0OTYgMTMzLjU5NzAyOTA1NjAwNjgyUTY1My41NDQ1NzY3MDIxNDI0IDEzMy45NDc1Mzc3MzQ4NzYxNiA2NTIuNTUyMzE3OTMwMjk1MyAxMzMuNTU3OTUwMDk0Mjk2NDdRNjUxLjAyNTc2NTk3MzYwNzUgMTMyLjk1ODU4NDQ5MzQwNDY2IDY1MC42MDAzMzY1OTQ2MjY3IDEzMS45MTA2MDk4NTQ2MzcxUTY1MC4xNzQ5MDcyMTU2NDU4IDEzMC44NjI2MzUyMTU4Njk1NSA2NTAuMTIxNTEzNDA5MjQxNCAxMjkuNjUyNDAyOTY0ODM3NjhRNjUwLjA2ODExOTYwMjgzNyAxMjguNDQyMTcwNzEzODA1OCA2NDkuNjQyNjkwMjIzODU2MSAxMjcuMzk0MTk2MDc1MDM4MjVRNjQ5LjIxNzI2MDg0NDg3NTMgMTI2LjM0NjIyMTQzNjI3MDcxIDY0Ny41MzgwNTM2OTI1MTg3IDEyNS42ODY5MTkyNzUyODk3MVE2NDYuMDg3ODI5MzMzNjY1MiAxMjUuMTE3NTIxOTU0NDQyNDggNjQ1LjAyNDg3MDU1NDg3NTQgMTI1LjU4MTExNTEzMjM0MDVRNjQzLjk2MTkxMTc3NjA4NTUgMTI2LjA0NDcwODMxMDIzODUyIDY0My4zMTMzNzMwNjE5NTggMTI3LjAyMzM4OTgzOTc4NjI2UTY0Mi4wNjI2NTQ5NTE0OTMgMTI5LjA4NzA0ODc3Njc2MDcyIDY0Mi40NzE5MzkxNjAxOTM0IDEzMS4xODU4MTE4NDk3NDE2N1E2NDIuODgxMjIzMzY4ODk0IDEzMy4yODQ1NzQ5MjI3MjI2IDY0NC4xMjA1MDg3MzcxNzczIDEzNS40MDA4OTAwNjM3MDY4UTY0NS4zNTk3OTQxMDU0NjA1IDEzNy41MTcyMDUyMDQ2OTA5OCA2NDYuNDc3Nzk5NDU1ODQyNiAxMzkuNzE4MDQzNDYyMzgyMTZRNjQ3LjU5NTgwNDgwNjIyNDcgMTQxLjkxODg4MTcyMDA3MzMzIDY0Ny45MDY5ODg2NTU5MTg5IDE0NC4xNTUzMTU4NDg3MDA3NVE2NDguMjE4MTcyNTA1NjEzIDE0Ni4zOTE3NDk5NzczMjgxNyA2NDYuODc3NTQ5NTU1MDE0MSAxNDguNjg0MzkxNzA3ODA1ODRRNjQ1LjcxNjczNjI4NDY4MjcgMTUwLjUxOTA2Nzg1MTI3NzEzIDY0My4zMjc4OTI4Mjc4NTE0IDE1Mi4wMDM3MjcwNTA4MDg4M1E2NDAuOTM5MDQ5MzcxMDIgMTUzLjQ4ODM4NjI1MDM0MDU0IDYzNy45NTcxMzcxOTk1MTY5IDE1My45MDMyOTgwNDk5MzI3MlE2MzQuOTc1MjI1MDI4MDEzNiAxNTQuMzE4MjA5ODQ5NTI0OSA2MzEuODQ1NzkzNTE2ODAzNCAxNTMuMDg5NTEwMzY3Njk2NjVaTTY1OS41MzIzMzY0NDMwNTU2IDE2NS4wMzA2MjE2MDY5NTk4UTY1NS4zOTQzOTk3NDkyMzg2IDE2My4wMzk2NTYwMzI2ODExIDY1NC4wNDMxMjM3NjExMDk5IDE1OS43OTYwNDcyMDg1NjE0NVE2NTIuNjkxODQ3NzcyOTgxMyAxNTYuNTUyNDM4Mzg0NDQxNzYgNjUzLjU4OTc1OTQyMDMyNTcgMTUyLjg4OTU1NzU5NTU1OTM4UTY1NC40ODc2NzEwNjc2Njk5IDE0OS4yMjY2NzY4MDY2NzcgNjU3LjAwNDIzNjE2ODYwMDMgMTQ1Ljg4NzYyMDAzOTc0NzMzUTY1OC44NzI0OTA2MDkzMDIzIDE0My4zMjg2MDUxMjI4NzA2NCA2NjEuNzkzMDA1NzAxODAwMiAxNDEuMjMwMzg1NzM2MjI1OTdRNjY0LjcxMzUyMDc5NDI5ODIgMTM5LjEzMjE2NjM0OTU4MTMgNjY4LjE0MzI1MTg0MTc2MDMgMTM3Ljk2MTQ0MDk1ODE3ODY2UTY3MS41NzI5ODI4ODkyMjIzIDEzNi43OTA3MTU1NjY3NzYwMiA2NzUuMTg2MzgxNjU0ODggMTM2Ljg0NTgzNjg5MDYyNDhRNjc4Ljc5OTc4MDQyMDUzNzkgMTM2LjkwMDk1ODIxNDQ3MzYzIDY4Mi4xOTg3OTk4NDc2MDE5IDEzOC41MzYzOTQyMjE5MTY4NVE2ODUuMDgwNTc3MTg3OTM4NyAxMzkuOTIyOTU5NTMyNTc1MjUgNjg2LjAyMzcyNDQ2NDUzNzUgMTQxLjY1MDcyNjM2MTM1ODdRNjg2Ljk2Njg3MTc0MTEzNjIgMTQzLjM3ODQ5MzE5MDE0MjEgNjg1LjgyMDgxOTY4NzMzOCAxNDUuMTkzMDE5MjEzNjQ5MzZRNjg0LjcxMDMyMDU5MDIyMzQgMTQ2LjkzMzY1MzUxMDQ4MTMgNjgyLjEzODM3MDUzMTI5MDQgMTQ3LjgzNDYxNDYwNTI4NzUzUTY3OS41NjY0MjA0NzIzNTc0IDE0OC43MzU1NzU3MDAwOTM4IDY3Ni4wNjM4NTkyOTY3MTI1IDE0OC43MzM3ODM4MTEyNzAzUTY3Mi41NjEyOTgxMjEwNjc3IDE0OC43MzE5OTE5MjI0NDY4IDY2OC42MjYxOTg1MzA0NDIzIDE0OC4wMjE1OTU0MDUwOTlRNjY0LjY5MTA5ODkzOTgxNjkgMTQ3LjMxMTE5ODg4Nzc1MTE3IDY2MC43ODMxOTQ4NjU5NTA1IDE0NS45NzY5MDE0MTM2MjU2TDY2MS4zOTMxNjY3NTYxODczIDE0NS4wODc0MTQ4ODAyMTM3NFE2NjcuMTc4MzQ1MzI3MDAzNCAxNDYuODY5OTcxNzI0Njg0NCA2NzEuNzQyNTg2MTkyODYxNCAxNDYuNzQ1NjA0MDUwMjk5OFE2NzYuMzA2ODI3MDU4NzE5NSAxNDYuNjIxMjM2Mzc1OTE1MiA2NzguNDk3ODQzOTIyODgxNSAxNDMuNTgwNTMyMzI4OTk0OTNRNjc5LjcyMDU3MzUxNjY2MzIgMTQxLjk4NDg5NTY3MjIwNTQgNjc5LjMzNDQwMDAwMzQzNzQgMTQwLjcwNzExMjQyODU4MjcyUTY3OC45NDgyMjY0OTAyMTE3IDEzOS40MjkzMjkxODQ5NjAwNyA2NzcuNTQ0MjgzNjgzMzgwOSAxMzguNzUzODIzMDA3OTcyNjRRNjc1LjYyMzA5ODc4OTgyMyAxMzcuODI5NDQ2MTM0MjAwNCA2NzMuMzQyNTM2OTE3NjI4OSAxMzguNTk3NjE0NDQwNjg5NlE2NzEuMDYxOTc1MDQ1NDM0OCAxMzkuMzY1NzgyNzQ3MTc4OCA2NjguNzQ2MTkxNTI0NzE4NyAxNDEuNDM2NDc1MzA4OTAyOTdRNjY2LjQzMDQwODAwNDAwMjYgMTQzLjUwNzE2Nzg3MDYyNzE0IDY2NC4zODQzODg3Nzk4ODI5IDE0Ni40MzU2NDE0MjA4ODAzNlE2NjEuODM1MDU2NTM1NTc3MSAxNTAuMDMxOTI2MzI0NTE5NSA2NjAuODc4MjQzODI2NTkxMiAxNTMuNDM4OTcxODgzMzQ2NVE2NTkuOTIxNDMxMTE3NjA1MiAxNTYuODQ2MDE3NDQyMTczNTIgNjYwLjg2MjEyMzg4OTA1NzIgMTU5LjYxOTA4MDM4OTQ4MjQ2UTY2MS44MDI4MTY2NjA1MDkzIDE2Mi4zOTIxNDMzMzY3OTE0IDY2NC44MzIzNzc0NTQxOTY3IDE2My44NDk4MTQ1NjA4MTY4N1E2NjYuMzg0MTAzNzE0Mzc4MiAxNjQuNTk2NDI2NjUxMTcxMzggNjY4LjQ4MDI2NzU3ODA0NTYgMTY0Ljk2ODAwODQ4MTUzMjk2UTY3MC41NzY0MzE0NDE3MTMgMTY1LjMzOTU5MDMxMTg5NDU0IDY3Mi44ODAzNDE0MTg4NjUzIDE2NC45MDExNDg5NjIxMzZRNjczLjA5OTIzMDc4NTU4MyAxNjQuODI0NDcxNDIyMTUyNSA2NzMuMjE1NjQwMDAyMjEyNCAxNjUuMjQ0NDczNjc3MjQ2MVE2NzMuMzMyMDQ5MjE4ODQxNyAxNjUuNjY0NDc1OTMyMzM5NzQgNjczLjExMzE1OTg1MjEyNCAxNjUuNzQxMTUzNDcyMzIzMjhRNjY5LjA2MDkyMDc1NDUzODMgMTY2Ljk3NjM1MTU1MTk4NDA3IDY2NS42NjM2MjU1NDIyOSAxNjYuNjYxMjE2Mjc4MTE3NlE2NjIuMjY2MzMwMzMwMDQxOCAxNjYuMzQ2MDgxMDA0MjUxMSA2NTkuNTMyMzM2NDQzMDU1NiAxNjUuMDMwNjIxNjA2OTU5OFpNNjgzLjkyOTY2NTk4NzYxNzcgMTc1LjY4MzExNzM1MzI4NDYgNjgzLjI2MjExNDg0MjEwNjUgMTc1LjE5OTg5OTUyNjQ5NTU5UTY4Ni4wNzM4MzA0NDY2NjQxIDE3MS45OTc0MzQ5NTA3MjE2NyA2ODkuMjM2NzA1NjU4MDc5MiAxNjguNzYyMDkyODY3MjYwMzhRNjkyLjM5OTU4MDg2OTQ5NDUgMTY1LjUyNjc1MDc4Mzc5OTA2IDY5NS42MzA3NzI4NDI0Njc4IDE2Mi42NjMxODUyNzMxNDc1NVE2OTguODYxOTY0ODE1NDQxMSAxNTkuNzk5NjE5NzYyNDk2MDQgNzAxLjkwODI3NTI4MDUxMDIgMTU3LjgyNDU5NzM0NDc5Nzg0UTcwNC45NTQ1ODU3NDU1NzkzIDE1NS44NDk1NzQ5MjcwOTk2NyA3MDcuNTE4MzQ5NTY5NTI2NSAxNTUuMTExNjkzNDYzMDI4ODdRNzEwLjA4MjExMzM5MzQ3MzggMTU0LjM3MzgxMTk5ODk1ODA1IDcxMS43ODMxOTc1NzkyNzIgMTU1LjM2MzQyNjM2NDY3MThRNzEyLjg0NjM3NTE5NTM5NiAxNTUuOTgxOTM1MzQzMjQyOSA3MTMuNjUwNTU5ODY0MDIzNSAxNTcuMjA4NzA2MzE1NjUxNVE3MTQuNDU0NzQ0NTMyNjUxMSAxNTguNDM1NDc3Mjg4MDYwMSA3MTQuNjA2ODcxNTI5MzUzMiAxNTkuODA0Njc2NDYxNjE5UTcxNC43NTg5OTg1MjYwNTUgMTYxLjE3Mzg3NTYzNTE3Nzk1IDcxMy44ODY2MjAwOTIzNTQ0IDE2Mi4xODQyMjk5NjMzMjkyNFE3MTMuMjA4ODIxOTYyMTA5NiAxNjMuMDIzMTgyNzAwMTYwNDggNzExLjk2OTc5MDQ0Nzk2NiAxNjMuNDQwNzY4NTA4MDU5ODVRNzEwLjczMDc1ODkzMzgyMjQgMTYzLjg1ODM1NDMxNTk1OTIyIDcwOS41MjU4MjQzMDIyMTUzIDE2My4xNTczNzc0NzM1Nzg2M1E3MDguNDYyNjQ2Njg2MDkxNCAxNjIuNTM4ODY4NDk1MDA3NTMgNzA4LjExOTE3MjMxNzc4NDIgMTYxLjU4MDExODA3OTk3OTc0UTcwNy43NzU2OTc5NDk0NzY5IDE2MC42MjEzNjc2NjQ5NTE5NSA3MDcuNTAzMTAyMDg4OTExMyAxNTkuNzAzODUxMTgxODI4OVE3MDcuMjMwNTA2MjI4MzQ1NyAxNTguNzg2MzM0Njk4NzA1ODcgNzA2LjUyMTcyMTE1MDkyOTcgMTU4LjM3Mzk5NTM3OTY1ODQ1UTcwNS42NzExNzkwNTgwMzA2IDE1Ny44NzkxODgxOTY4MDE1OCA3MDMuNjgwMjM3OTc0MDUgMTU4Ljg1NTQ0NTY0MjQxNjM2UTcwMS42ODkyOTY4OTAwNjk1IDE1OS44MzE3MDMwODgwMzExMyA2OTkuMDcwODE5MjE3NjMzMiAxNjEuNzIzNTg2NDU2MjUyN1E2OTYuNDUyMzQxNTQ1MTk3MSAxNjMuNjE1NDY5ODI0NDc0MjUgNjkzLjY1MTU0NDExMTA0MDMgMTY2LjA2NTM1MzY0NDc0NDA4UTY5MC44NTA3NDY2NzY4ODMzIDE2OC41MTUyMzc0NjUwMTM5IDY4OC4zMTg2NDA5ODU3NzQzIDE3MS4wNzQwMDA3OTMwNzk1M1E2ODUuNzg2NTM1Mjk0NjY1MyAxNzMuNjMyNzY0MTIxMTQ1MTYgNjgzLjkyOTY2NTk4NzYxNzcgMTc1LjY4MzExNzM1MzI4NDZaTTY3OS44NTYxNjUzNDk0Nzc1IDE3NS4wMjA5MzU2OTMxMTA1UTY3OC41ODAzNTIyMTAxMjg3IDE3NC4yNzg3MjQ5MTg4MjUxNiA2NzguMjM3NTQ5MDI3NDg4NiAxNzMuODg5NTY0MzExOTEzNTVRNjc3Ljg5NDc0NTg0NDg0ODYgMTczLjUwMDQwMzcwNTAwMTkzIDY3OC4wMTg0NDc2NDA1NjI4IDE3My4yODc3NjgxODE3NzcxMlE2NzguMTgzMzgzMzY4MTgxNyAxNzMuMDA0MjU0MTUwODEwNzcgNjc5LjU1NzAzNDg0ODQ0MDMgMTcxLjYyMTQ1MjA2NDE4MjUzUTY4MC45MzA2ODYzMjg2OTg5IDE3MC4yMzg2NDk5Nzc1NTQzIDY4Mi4yNDUwNDg2NTcyODM3IDE2OC42MzE2MjMwMTE2MzM0TDY5My41OTc1NTc2NTE0NTk5IDE1NS4zMTQwMjU3OTgyNzg3UTY5NC45ODI3OTg0ODc3ODYyIDE1My43NDgyMzI3NjQyNjI1MyA2OTUuNDUzNzU1NzcyODQwMiAxNTIuNjk0MDgyNzU4MDIzMVE2OTUuOTI0NzEzMDU3ODk0MiAxNTEuNjM5OTMyNzUxNzgzNjUgNjk1LjgxNzcyNDExMDYxNDcgMTUxLjAwODQ5MjA0NTgxMDM5UTY5NS43MTA3MzUxNjMzMzUxIDE1MC4zNzcwNTEzMzk4MzcxMiA2OTUuMTQzNzA3MTAxNDAyNCAxNTAuMDQ3MTc5ODg0NTk5MjJRNjk0LjM2NDA0MzUxNjI0NDggMTQ5LjU5MzYwNjYzMzY0NzA4IDY5Mi44Njc5MDk2MTUxMjExIDE0OS43MTkzMjE5ODYzNjI3M1E2OTEuMzcxNzc1NzEzOTk3NSAxNDkuODQ1MDM3MzM5MDc4MzUgNjg5LjM1Mzc1MTgwMDM2MzUgMTUwLjM3ODYzOTcwNDE0MTczUTY4OS4wMTc0MTQ0ODE0MjQ1IDE1MC40Njc1NzM0MzE2NTIyOCA2ODguODk4ODM2MTc4MDc3MSAxNTAuMDE5MTIzNjczMDY2OTZRNjg4Ljc4MDI1Nzg3NDcyOTYgMTQ5LjU3MDY3MzkxNDQ4MTYzIDY4OS4xNTc4MjkxMjU1NzM0IDE0OS40MTA4NjE2NzkyMjk0N1E2OTMuMjE3MDU1NjY0OTc3MSAxNDcuOTc3Njc1MDU0MzI2ODUgNjk1Ljk0Mzg2NDY1NjAyNzEgMTQ3Ljg1NjQxMjAwODMxMDg4UTY5OC42NzA2NzM2NDcwNzcxIDE0Ny43MzUxNDg5NjIyOTQ5IDcwMC41ODQzOTMzNTYxMDAxIDE0OC44NDg0NjUxMjM3MjI4NlE3MDIuMDcyODQyMDE4NjczNyAxNDkuNzE0Mzc3NjkzNzIyNCA3MDIuMzg0MTEwMDY0OTYwNiAxNTAuODkxNTU4MzEwMDA4OTJRNzAyLjY5NTM3ODExMTI0NzYgMTUyLjA2ODczODkyNjI5NTQ1IDcwMS45MDkzNzE2NTg4NzQxIDE1My43NDU5NzMyMTQyOTA4UTcwMS4xMjMzNjUyMDY1MDA3IDE1NS40MjMyMDc1MDIyODYxNSA2OTkuMTcyNDM4Njc5NTc1NyAxNTcuNzk4MzA4Njk3Mjk2N0w2ODMuOTI5NjY1OTg3NjE3NyAxNzUuNjgzMTE3MzUzMjg0NlE2ODMuMDQ1Njk4MTk3ODQ5MiAxNzYuODc2NDYyNjI4ODIzOCA2NzkuODU2MTY1MzQ5NDc3NSAxNzUuMDIwOTM1NjkzMTEwNVpNNzExLjc1ODU5MTM1NDQ2MSAxOTUuNDM4NTg3ODM1NTk4NzVRNzA5LjYxNTE1NTM4MzU5NzQgMTkzLjkyNDk2MzYyODk5Nzk0IDcwOC44OTI0ODMyMDg3MDc0IDE5MS42MDc3MTMxMTg2NjQ3UTcwOC4xNjk4MTEwMzM4MTc0IDE4OS4yOTA0NjI2MDgzMzE0NCA3MDguNzQ3NTg1MjkwNzkyMSAxODYuODM3NTA2MjQ3NTMzODRRNzA5LjMyNTM1OTU0Nzc2NjkgMTg0LjM4NDU0OTg4NjczNjI3IDcxMS4wODcyMzE2MzMwOTI0IDE4Mi4zMTYwMzM4MTExNTE5OFE3MTMuMzQxNzkyOTAwNjEzOSAxNzkuNjkxOTc3MTI1MjE4NTkgNzE3LjA3NzkwMzkxOTI5MzkgMTc3LjgxMjk4ODQ0NjE0MjJRNzIwLjgxNDAxNDkzNzk3NDEgMTc1LjkzMzk5OTc2NzA2NTg0IDcyNC40NDM3ODAzNDcyOTgzIDE3My43NzkxNDQwNzA0NDE2N1E3MjUuNTc0ODY3NTU2MzEyNiAxNzMuMTcyNDk2MTI4MzgyNzYgNzI1Ljg0ODgzMTI4NjIzMzcgMTcyLjcxMzQ2MDMxODU3Mjk3UTcyNi4xMjI3OTUwMTYxNTQ3IDE3Mi4yNTQ0MjQ1MDg3NjMxNSA3MjUuMzg1OTg4OTAxMTcwMyAxNzEuNzM0MTE2MTg3NzQ0MTJMNzIyLjEwMzg1MjU3MDc4NTQgMTY5LjQxNjM3OTEyMTM4NjYzUTcyMC40MjkyOTMyMTg1NDgyIDE2OC4yMzM4NjAyMDk5Nzk3NSA3MTkuMjc4Njg2NTc3MjQyMSAxNjcuODczMDcwMzAyOTk0NjJRNzE4LjEyODA3OTkzNTkzNjEgMTY3LjUxMjI4MDM5NjAwOTQ2IDcxNy4xMTkyMTMzNzg2NTc0IDE2Ny44MDM2OTgwODUyNTQxNVE3MTYuMTEwMzQ2ODIxMzc4NyAxNjguMDk1MTE1Nzc0NDk4ODIgNzE0LjkwNDMzOTcxNzA4NTEgMTY4Ljk1MDAxMTU5NTI4MjQ2UTcxNC41ODExNzE5NDMwODEgMTY5LjEyMzMzOTU3ODcyNzg3IDcxNC4yMjY1Nzg0NTUwMDA0IDE2OC43NzI1NTI2NjU5MDA3MlE3MTMuODcxOTg0OTY2OTE5NyAxNjguNDIxNzY1NzUzMDczNTcgNzE0LjI0MjQ1MzQ5NzM4MDEgMTY4LjE4MTQ1NTM5NTUzODdRNzE3LjI4MTEyMTYzNjM0MjMgMTY2LjAxMDcyNDY1NjUzNDgyIDcxOS4yMjAxMjgyODAzNjY3IDE2NC45NzA3NTY3NTU4NjI0UTcyMS4xNTkxMzQ5MjQzOTEyIDE2My45MzA3ODg4NTUxOSA3MjIuODA0MzM0MDM1NTIgMTY0LjA4ODcyODM1MjI3OTkzUTcyNC40NDk1MzMxNDY2NDg3IDE2NC4yNDY2Njc4NDkzNjk4NiA3MjYuMzkyMDIxOTk1MjQzOSAxNjUuNjE4Mzg5Nzg2NjAxODVMNzMyLjU1NDQwMDQxMTQ3NjggMTY5Ljk3MDA1OTM4MDU3OTE2UTczMy4wOTAyNTk0MDQxOTI3IDE3MC4zNDg0NjU0MzIyMjkzNSA3MzMuMTI5NjIyNjM5NDU5MSAxNzAuNTc3MDMxNjkzMzIwODZRNzMzLjE2ODk4NTg3NDcyNTUgMTcwLjgwNTU5Nzk1NDQxMjQgNzMyLjUyMjY1MDMyNjcxNzQgMTcxLjE1MjI1MzkyMTMwMzJRNzI4LjkxMjU2NjUzNTAyNjUgMTczLjQyMTM5Mjc0ODQ3MzE1IDcyNS4wMjg1MTkwMTM0MTQ0IDE3Ni4xNDk1NjczODU0NTI4OFE3MjEuMTQ0NDcxNDkxODAyNCAxNzguODc3NzQyMDIyNDMyNjQgNzE4Ljg1MDU0Njk4OTAxNDQgMTgxLjI3MzIzMjQ0NzI3NDUyUTcxNS41NzEyNDQxMjE4MzQ2IDE4NC43Nzk4MDQwOTI4MTQ2MyA3MTUuMzgzNDU3ODI3NjEyMSAxODcuOTU5ODg3OTQ1MTIxMzhRNzE1LjE5NTY3MTUzMzM4OTUgMTkxLjEzOTk3MTc5NzQyODEzIDcxNy43NDEwMDE3NDg3OSAxOTIuOTM3NDAwNTQyNzY2NlE3MTkuNjgzNDkwNTk3Mzg1MSAxOTQuMzA5MTIyNDc5OTk4NTYgNzIyLjM3NjkxOTUwMTA1OTEgMTk0LjQwNDIxMDU0ODkzNTM0UTcyNS4wNzAzNDg0MDQ3MzMgMTk0LjQ5OTI5ODYxNzg3MjEgNzI3Ljk5MDYwMjQ2NzIxMyAxOTMuMzQ5MTc4NTMyNTkwMjZRNzMwLjkxMDg1NjUyOTY5MzEgMTkyLjE5OTA1ODQ0NzMwODQzIDczMy41Mjc5NDg4MDY0ODUgMTg5LjYzMDI0MDAzOTAyMTE1UTczNS4zOTYxNjY1MDExNjY1IDE4Ny44Mzc1OTA5ODA5ODQ2NiA3MzYuMDg0MDkyOTQyNzUwNyAxODYuMzY1ODgyMDM4NjQyNjdRNzM2Ljc3MjAxOTM4NDMzNDggMTg0Ljg5NDE3MzA5NjMwMDcgNzM2LjgxNzU3OTAzODUwNTggMTgzLjYyMTM0NTgwMzI1OTAzUTczNi44NjMxMzg2OTI2NzY3IDE4Mi4zNDg1MTg1MTAyMTczMyA3MzYuNjkzOTQxNjU1MTY3NiAxODEuMDI0NDIxNzAwMTI0NDRRNzM2LjUxNjgwNzA5NjQ2ODcgMTc5Ljk5NTg3MzUyNTIxMjU3IDczNi41MDEyNTY0MjQ3NzE4IDE3OC44ODA2NjEzNTg1NzhRNzM2LjQ4NTcwNTc1MzA3NSAxNzcuNzY1NDQ5MTkxOTQzNDUgNzM3LjE5NTIxNzA5OTkxOTEgMTc2Ljc2MDcxMzU4MDYwMTFRNzM4LjMzMDQzNTI1NDg2OTcgMTc1LjE1MzEzNjYwMjQ1MzQgNzM5LjgwODE3ODQzMDc3NDggMTc1LjE5MjgyNDIwODQwMjY0UTc0MS4yODU5MjE2MDY2Nzk4IDE3NS4yMzI1MTE4MTQzNTE4OCA3NDIuNTU4NTg2NzE0MzgwMSAxNzYuMTMxMjI2MTg3MDIxMTNRNzQ0LjAzMjE5ODk0NDM0ODggMTc3LjE3MTg0MjgyOTA1OTE2IDc0NC4xNTAxMjY0NjQ4MDY3IDE3OC43MTA2OTYzMzA4MzIwNFE3NDQuMjY4MDUzOTg1MjY0NiAxODAuMjQ5NTQ5ODMyNjA0OTQgNzQzLjA4MzQ2OTYwMDg4OTUgMTgyLjQyNDU3MzcwMjg4NjU2UTc0MS44OTg4ODUyMTY1MTQ1IDE4NC41OTk1OTc1NzMxNjgxNSA3MzkuMzg4MTM4NTQ5MDc4MyAxODcuNDQ0MjgyOTk5MDAzMjRRNzM2LjIyMzExODgxMjQ0NDIgMTkwLjkzMTE3MzAyNjkxMDEzIDczMi4zOTQzMDk1Njg0NzgzIDE5My4yOTY4MTY2NTQ2MTkzNlE3MjguNTY1NTAwMzI0NTEyNSAxOTUuNjYyNDYwMjgyMzI4NiA3MjQuNjcxOTM2MzY0NzY2NyAxOTYuNjI3MTgzOTE3MDM4ODVRNzIwLjc3ODM3MjQwNTAyMSAxOTcuNTkxOTA3NTUxNzQ5MTMgNzE3LjQwNzE4MjIzOTI2MjMgMTk3LjMxOTM2MDU1MzQzMDZRNzE0LjAzNTk5MjA3MzUwMzYgMTk3LjA0NjgxMzU1NTExMjEgNzExLjc1ODU5MTM1NDQ2MSAxOTUuNDM4NTg3ODM1NTk4NzVaTTczMy44NzU1NDc2NjI4ODg4IDIxMS44NjI0NTk5MDc4MDA2UTczMS44Mjc3MTMyMjYzMjA3IDIxMC4wOTM2MTU2MTgzMjYyNSA3MzEuOTYxODg5OTE3MTQ4OSAyMDcuNTU0ODI4MTg4MTQ2NTZRNzMyLjA5NjA2NjYwNzk3NyAyMDUuMDE2MDQwNzU3OTY2ODYgNzM1LjU0MDU4NTEzNTY2MjkgMjAyLjAzMTc5NDEwMDUyOTA1UTczOC43NjIyNDQwNDgwNDYgMTk5LjE4MDExMjg2Nzk0NjcgNzQzLjM2MzI0NTIxODg3MTQgMTk3LjMwMzE0Nzk3MDU0ODgyUTc0Ny45NjQyNDYzODk2OTY4IDE5NS40MjYxODMwNzMxNTA5NSA3NTIuODgxMTAzODkxNTIyOCAxOTQuNjg4ODc4OTkyOTExNzhRNzU3Ljc5Nzk2MTM5MzM0ODcgMTkzLjk1MTU3NDkxMjY3MjU4IDc2Mi4wOTEzMDA0NzY3MDc2IDE5NC42MjYwNzg4MTU3NzY4NVE3NjYuMzg0NjM5NTYwMDY2NiAxOTUuMzAwNTgyNzE4ODgxMTIgNzY4LjkyODkxODcwODUyOTkgMTk3LjQ5ODIzNzc0NTE5Nzc0UTc3MC4xMDc5NzQ4OTkyODEyIDE5OC41MTY2NjMyNDUxOTgxMiA3NzAuOTczODc3Mjg0MjgyNSAyMDAuMDIzMDc5MjEwMjEyMTZRNzcxLjgzOTc3OTY2OTI4MzYgMjAxLjUyOTQ5NTE3NTIyNjIgNzcxLjg1NTE2MzU2NDg1NjYgMjAzLjMzMDYzMTg1NDAzNjgyUTc3MS44NzA1NDc0NjA0Mjk2IDIwNS4xMzE3Njg1MzI4NDc0NyA3NzAuNjAxMDIzNzQzNjY2MSAyMDYuODUyNDE2NTMwNzE3NzNMNzY4LjkxMTY2MzU0MzYzNjggMjAyLjAzNDIyMDc5ODQzODE4UTc2OS45NDk3MDAwNjI2NTEgMjAyLjcxNDEyOTc1MjA0MzYyIDc3MS44MTcxMTk0NTM4ODkzIDIwMi44MTAxNzU2NjQxMjE5N1E3NzMuNjg0NTM4ODQ1MTI3NyAyMDIuOTA2MjIxNTc2MjAwMzIgNzc1LjM3NzEyMTU3NzEwMjUgMjAyLjIwMTEyMzIxNzUxNDk1UTc3NS42NjIwMzY3ODEzOTIxIDIwMi4xMjIxNTkxMzQ3NjQ4IDc3NS45MjI5NDA1MDc2NjIxIDIwMi41MTAwNDk4OTk4MjQyUTc3Ni4xODM4NDQyMzM5MzIzIDIwMi44OTc5NDA2NjQ4ODM2MyA3NzYuMDE0NTg1OTYwNzM0OCAyMDIuOTY4NDUwNTAwNzUyMTdMNzU1LjQ3NzMzNzY5NDIyNDQgMjE5LjQ2OTEzODc3ODUwOTQzUTc1Mi4xODUxNjg5NDU5NzI4IDIyMi4xNTE1NjE3Mzc4OTQzMyA3NTMuNTUwMzkxOTAzNjg0OCAyMjMuMzMwNzkxMjY0MjEwNTdRNzU0LjE3MDk0Nzc5MzU1NCAyMjMuODY2ODA0Njg1MjYzNCA3NTUuNjY0NTk1NzIwNDYzIDIyNC4wMTkyNDExMzI0ODAxUTc1Ny4xNTgyNDM2NDczNzIyIDIyNC4xNzE2Nzc1Nzk2OTY4IDc1OS4yNDAwNjg0MDcwMzE3IDIyNC4wMTk1MDExMzU4Mjc0OFE3NTkuNTg3MDM5MjAwMzA4MyAyMjMuOTk0MTM4Mzk1MTgyNiA3NTkuNjIwODU2MTg3ODM0OCAyMjQuNDU2NzY2MTE5NTUxNFE3NTkuNjU0NjczMTc1MzYxMyAyMjQuOTE5MzkzODQzOTIwMTUgNzU5LjMwNzcwMjM4MjA4NDcgMjI0Ljk0NDc1NjU4NDU2NTA2UTc1NS40MDA3Mjk0NjU1OTUgMjI1LjU3OTE3MTc3MTgxNjk2IDc1Mi41OTUzNzMyNTUyOTY2IDIyNS4zNzcyNzQ0MzgxNTMzNFE3NDkuNzkwMDE3MDQ0OTk4MyAyMjUuMTc1Mzc3MTA0NDg5NjggNzQ4LjE3NjU3MTczMTMzODYgMjIzLjc4MTc0MjIwOTc1MjNRNzQ2LjM3Njk1OTY1MDcxODIgMjIyLjIyNzMwMzI4ODY5OTEgNzQ2Ljk4OTIzNDYyOTI3MDYgMjIwLjI2NDAxMTMyMDk0NzNRNzQ3LjYwMTUwOTYwNzgyMyAyMTguMzAwNzE5MzUzMTk1NTUgNzUwLjg4NTIyNDEwOTE5MyAyMTUuNTAyNjM5NDYyNzE4NDZMNzU5Ljk0MDgwMTcyODYwNTUgMjA4LjE1NDg5MDU1NzE4MzA4TDc2Mi4wOTMxMzYzMjQxMzM1IDIwOC4xNzE5NzIzODY1MTEyN1E3NTYuMTkxNTgzNjQyMDUxMiAyMTEuNzQyNzg0NjEwNzI2NzQgNzUwLjY2MjUzNzgyOTQ1NTIgMjEzLjI1MTU1NjQyOTg2MTVRNzQ1LjEzMzQ5MjAxNjg1OTIgMjE0Ljc2MDMyODI0ODk5NjI1IDc0MC43NzY2NTk0MTQxMDU3IDIxNC40MTAyMjE1OTE1NTY3M1E3MzYuNDE5ODI2ODExMzUyMSAyMTQuMDYwMTE0OTM0MTE3MjIgNzMzLjg3NTU0NzY2Mjg4ODggMjExLjg2MjQ1OTkwNzgwMDZaTTc0MC43NzI2OTIyOTQwMTI0IDIxMC43NzY5MjA0Mzk0NDIwMlE3NDIuMzI0MDgyMDE4Njg1MSAyMTIuMTE2OTUzOTkyMDc0MSA3NDUuMDA5NTU0MTc0NDUwNCAyMTIuMjY5NDc3MTA3MDczMjdRNzQ3LjY5NTAyNjMzMDIxNTggMjEyLjQyMjAwMDIyMjA3MjQzIDc1MC44Mzc1NDc4MjQyODM4IDIxMS42NjkwNTIyNDI5MTI4UTc1My45ODAwNjkzMTgzNTE4IDIxMC45MTYxMDQyNjM3NTMyIDc1Ni45NjA0MzU1MjM0Nzg2IDIwOS41MzU0OTc0MTA0NjgxNFE3NTkuOTQwODAxNzI4NjA1NSAyMDguMTU0ODkwNTU3MTgzMDggNzYyLjAyODM3ODIwOTg5NiAyMDYuNDkwNzE5NzYyMjMzNjVRNzY0LjgyOTY4MDYzMjMxODUgMjA0LjI1MTE0MDE3MjYzODc3IDc2NS4yOTY3MDg4MTU2OTMgMjAxLjg5MTUwMzE5Mjk0NTk1UTc2NS43NjM3MzY5OTkwNjc1IDE5OS41MzE4NjYyMTMyNTMxMiA3NjMuNzc3OTU4MTUxNDg2NSAxOTcuODE2NjIzMjY1ODg0MDNRNzYxLjg2MjY4OTEzOTc3MzggMTk2LjI3MDYzODU5MTcxMjQ0IDc1OC42MDMxNTk0NTE5ODg0IDE5Ni4yMTgyMTUxNzY2Njc1UTc1NS4zNDM2Mjk3NjQyMDI5IDE5Ni4xNjU3OTE3NjE2MjI2IDc1MS41ODQ2OTI4MzU5MjQxIDE5Ny42MzIzNzkwMTQxMzE3UTc0Ny44MjU3NTU5MDc2NDUzIDE5OS4wOTg5NjYyNjY2NDA3NiA3NDQuMjAzNTI0ODU5ODgwMyAyMDIuMDM4MDY1ODI4ODU0OVE3NDAuNDgyNTQ1Mzc0Nzg2NCAyMDUuMjE2OTMzNTAwMTM1MDcgNzM5Ljg4Mjk1MTc2NjU1NjQgMjA3LjM1MzcxMDg2NDUyNTE0UTczOS4yODMzNTgxNTgzMjY1IDIwOS40OTA0ODgyMjg5MTUyIDc0MC43NzI2OTIyOTQwMTI0IDIxMC43NzY5MjA0Mzk0NDIwMlpNNzYzLjM2MTc3MjAwMDcyNDcgMjM4LjY2MTQ4MDg2MTI0MzI2UTc2Mi4wOTgzMTY2MDA5ODkzIDIzNy4zNzM4MDk5MjAwMTY1OCA3NjEuNDE3OTY0NzYxNjc1OSAyMzUuNzQzNzYxNjQ2MjcwNFE3NjAuNzM3NjEyOTIyMzYyNiAyMzQuMTEzNzEzMzcyNTI0MjIgNzYxLjQ3OTE1MDQ5Njg1MTUgMjMyLjM1MjE5ODM5MjI4MTAzUTc2Mi4yMjA2ODgwNzEzNDA0IDIzMC41OTA2ODM0MTIwMzc4MyA3NjQuOTYzOTE2NTAwNzU5MiAyMjguNzAzMjA1MjU3NDU0NzVMNzgwLjA3OTI4NzA1MTU3OTkgMjE4LjQ2NzMwMDk0NDEzNzdRNzgyLjQxMzkwMjcwNjEzMDcgMjE2Ljg2NTg3MTAzNzYwODQ5IDc4Mi42ODMzNDM4Mjk0ODE3IDIxNS45Njk2NTUzOTMzMzEyUTc4Mi45NTI3ODQ5NTI4MzI4IDIxNS4wNzM0Mzk3NDkwNTM5MyA3ODEuMjg3MzIxMDE2ODE3OSAyMTMuMzc2MDU1MzI2NTI3ODhRNzgxLjA1NzYwMTg1MzIyOTcgMjEzLjE0MTkzMzMzNzIxMzkgNzgxLjQ5NjAzMDIyOTk3NzYgMjEyLjc2OTE5MDA0OTU5ODczUTc4MS45MzQ0NTg2MDY3MjU2IDIxMi4zOTY0NDY3NjE5ODM1NSA3ODIuMTA2NzQ3OTc5NDE2NyAyMTIuNTcyMDM4MjUzOTY5UTc4NC42MzM2NTg3Nzg4ODc1IDIxNS4xNDczODAxMzY0MjIzNiA3ODcuNzYyOTM1NTAxMzMgMjE1LjM1MTAzOTY0MjQwOTFRNzkwLjg5MjIxMjIyMzc3MjcgMjE1LjU1NDY5OTE0ODM5NTg1IDc5My43NDM2OTU5OTYzOTcyIDIxNC40ODAwNDM3MTc4MjMwNFE3OTMuOTc2NzE3Mjc5Mjc5NyAyMTQuMzY2Mjg0ODQyNDYwMzIgNzk0LjQzNTA1NDkwMDAyNDcgMjE0Ljk1MDQ4OTEwOTMxMzc2UTc5NC44OTMzOTI1MjA3Njk4IDIxNS41MzQ2OTMzNzYxNjcxOCA3OTQuNjAxODQwNzQwNTU4NyAyMTUuNzA1ODgyMDQyNDI2OTRMNzcwLjczMTExMTEzMTk1NjcgMjMyLjAwNTEyODY0OTM0MTIzUTc2OC4xNjM0NzQxOTQ1MjMyIDIzMy43MjAzMTc0MzEyMzMxMyA3NjcuODI4MzQ3OTgyMDM5NSAyMzUuNDI3NzA0NzM5ODczNTJRNzY3LjQ5MzIyMTc2OTU1NTggMjM3LjEzNTA5MjA0ODUxMzkgNzY5LjI3MzU0NTI4NzM2NDggMjM4Ljk0OTUzNzQ2NTY5Njk1UTc3MC41OTQ0MzA0Nzc5OTcxIDI0MC4yOTU3Mzg5MDQyNTIxIDc3Mi40NDM3NDEyMDQyMzMgMjQwLjk1MTEzMTc5MjM5NTM2UTc3NC4yOTMwNTE5MzA0Njg5IDI0MS42MDY1MjQ2ODA1Mzg2NiA3NzYuNjY4NTg2Nzc5NDQ1NSAyNDEuODAzMDI5NTk0NzIxMTVRNzc2LjkwMDUwNzM1NTg5NjYgMjQxLjgwNTIzMTAwNzU4NCA3NzYuOTI0ODE5NDI1NjE5NSAyNDIuMjk4MzM3NDA5MTUwNDNRNzc2Ljk0OTEzMTQ5NTM0MjMgMjQyLjc5MTQ0MzgxMDcxNjg2IDc3Ni42MDEyNTA2MzA2NjU2IDI0Mi43ODgxNDE2OTE0MjI2UTc3MS41MDAwOTg2NTUxNzMgMjQyLjYyMzc1MDMyMDIxNDQgNzY4LjQwNzI0MTc3MzE5ODggMjQxLjYzNzYzNDA0NTMxMzA2UTc2NS4zMTQzODQ4OTEyMjQ4IDI0MC42NTE1MTc3NzA0MTE3NCA3NjMuMzYxNzcyMDAwNzI0NyAyMzguNjYxNDgwODYxMjQzMjZaTTc5Mi41MjA0NDUxOTc1ODIxIDIyNy4yODMxOTg4NTU2NDc0UTc5Mi40MDU1ODU2MTU3ODggMjI3LjE2NjEzNzg2MDk5MDQzIDc5MS40NjA3NDU4MzIwNjUxIDIyNS45MTA0ODM5MzQ1MDY1NFE3OTAuNTE1OTA2MDQ4MzQyMSAyMjQuNjU0ODMwMDA4MDIyNjkgNzg5LjE2OTYwODA4MTU1NTUgMjIyLjkzMTQ4MjQ1NjEyNjY3UTc4Ny44MjMzMTAxMTQ3Njg4IDIyMS4yMDgxMzQ5MDQyMzA2MyA3ODYuMjcyNzA1NzYwNTQ4MSAyMTkuNjI3ODExNDc2MzYxNTNMNzg3Ljk2Nzg4ODc3MDIxMTMgMjE4LjE5NDI2ODExNjc5Nzg0UTc4OS43NDgyMTIyODgwMjAyIDIyMC4wMDg3MTM1MzM5ODA4NSA3OTEuNTMwNzM3MjE4NjkxOSAyMjEuNTkxMjM4Mzc0NzEyODJRNzkzLjMxMzI2MjE0OTM2MzcgMjIzLjE3Mzc2MzIxNTQ0NDc1IDc5NC43MjI0OTM0MzkyMDQ1IDIyNC4zNzU4Mzk4MjM1NDE1M1E3OTYuMTMxNzI0NzI5MDQ1NSAyMjUuNTc3OTE2NDMxNjM4MzMgNzk2LjY0ODU5Mjg0NzExOSAyMjYuMTA0NjkwOTA3NTk0N1E3OTYuOTM1NzQxODAxNjA0MyAyMjYuMzk3MzQzMzk0MjM3MSA3OTYuODE3MDI5NzQ3MzAwMiAyMjYuNjg2MTQzNDA4MzY5NTZRNzk2LjY5ODMxNzY5Mjk5NiAyMjYuOTc0OTQzNDIyNTAyIDc5Ni40MDY3NjU5MTI3ODUxIDIyNy4xNDYxMzIwODg3NjE3NlE3OTUuODgxMDkyMTQzMjYwMiAyMjcuNTQ3MDM5OTE4NjA5NzYgNzk0LjQ4NzkxNzYyNDkwNjUgMjI3LjcwNzc3MTg3Mzc3MVE3OTMuMDk0NzQzMTA2NTUyOCAyMjcuODY4NTAzODI4OTMyMjYgNzkyLjUyMDQ0NTE5NzU4MjEgMjI3LjI4MzE5ODg1NTY0NzRaTTc4MS45MDI4NTUxOTQgMjU5LjAxMDU2NzY2MjI1MDdRNzc5LjExMjIyODMxMjM1OTcgMjU1LjY3ODg4Mzc2MjU1ODg1IDc3OS4yMTg4ODczODY0ODY2IDI1Mi4xNjY2ODA5MTUwNzAzNFE3NzkuMzI1NTQ2NDYwNjEzNCAyNDguNjU0NDc4MDY3NTgxODMgNzgxLjcyNzE5ODU1NTQ4NjkgMjQ1LjUxOTcyMDYyNjM3Njg1UTc4NC4xMjg4NTA2NTAzNjAzIDI0Mi4zODQ5NjMxODUxNzE4NyA3ODguMjI4MzA3MTQyNDUwNiAyNDAuMTI3ODU3ODU1NDUwMTJRNzkyLjU3OTIxMTQ3NjAyNzEgMjM3LjY2MDEzOTE3NjE3MDYyIDc5Ny4xODcxOTk0Mjk3NjYxIDIzNy4yMjMzNDE3MTk0NTFRODAxLjc5NTE4NzM4MzUwNTEgMjM2Ljc4NjU0NDI2MjczMTM4IDgwNS44MzA0Mjk1MTU4NzYgMjM4LjIyMDAxOTAzODYzMDY4UTgwOS44NjU2NzE2NDgyNDY3IDIzOS42NTM0OTM4MTQ1Mjk5OCA4MTIuNjAzNjQ1MTkyNDk3NyAyNDIuOTIyMzE1NzUzODUwMjhRODE1LjQ5OTU3ODc0ODkxNyAyNDYuMzc5NzIzNTc0Mjg1MjQgODE1LjQ1MDY3NzMyMzY3MDYgMjQ5Ljg5NzAzMDczMzI2NDc4UTgxNS40MDE3NzU4OTg0MjQxIDI1My40MTQzMzc4OTIyNDQzNiA4MTMuMDMxNTU0NzgzNzM2NSAyNTYuNTIyNzY4NjY0NzU0NlE4MTAuNjYxMzMzNjY5MDQ4OCAyNTkuNjMxMTk5NDM3MjY0ODUgODA2LjQ0NjM2MTg3OTE5NzQgMjYxLjg3ODA5NjE0NDAwNDUzUTgwMS42NjU2MzI0NDYwMDIyIDI2NC41OTg4NzI4ODcyNDkxIDc5Ni44NjgyNTM0OTk5MDkxIDI2NC44NzM0MTExMzE1NDg4M1E3OTIuMDcwODc0NTUzODE2MSAyNjUuMTQ3OTQ5Mzc1ODQ4NTUgNzg4LjE5Nzg5MTYzMzg2NTMgMjYzLjUyNTA4MzYwNzU5NTE1UTc4NC4zMjQ5MDg3MTM5MTQ0IDI2MS45MDIyMTc4MzkzNDE3NCA3ODEuOTAyODU1MTk0IDI1OS4wMTA1Njc2NjIyNTA3Wk03ODUuMjY0NjE3Njc0NTI5NiAyNTkuODMxNTQwODgwMTQ3MTRRNzg3LjEwNzQ4NDQ4MzE2MDEgMjYyLjAzMTcwOTQ5MzE1MTIgNzkwLjg4MTM0Mzc5NTExNjkgMjYxLjgxMjIzOTkxOTk1OTNRNzk0LjY1NTIwMzEwNzA3MzcgMjYxLjU5Mjc3MDM0Njc2NzUgNzk5LjI1NzU1NTI4MjEzNjQgMjU4LjkxNDQzODMxNzkzMDJRODAyLjMxODk4NDMxNjg1NjggMjU3LjIwNTg5MzgzMDU0NiA4MDQuNzgwODA5Mzk0MzI5MSAyNTUuMDM2ODk4Mzc0NTk2OFE4MDcuMjQyNjM0NDcxODAxNSAyNTIuODY3OTAyOTE4NjQ3NiA4MDguNzkwNTQ1NzkwMTY4IDI1MC41MDE3MjMxODEwODA2UTgxMC4zMzg0NTcxMDg1MzQ2IDI0OC4xMzU1NDM0NDM1MTM1NyA4MTAuNTU4NzQ3NjEzODg5MyAyNDUuOTcyMTgzNzY2MjQwNjJRODEwLjc3OTAzODExOTI0NCAyNDMuODA4ODI0MDg4OTY3NjQgODA5LjQxMDA1MTM0NzExODUgMjQyLjE3NDQxMzExOTMwNzQ3UTgwNy42NzI0OTEyMTMyNjY5IDI0MC4wOTk5Njg0MjcwNDY1MiA4MDQuMDI0MzU1ODIyMDUzMiAyNDAuMjE0MTMxMzI1NDU5NVE4MDAuMzc2MjIwNDMwODM5NSAyNDAuMzI4Mjk0MjIzODcyNSA3OTUuMzU0MjUxNzc5MTQwMiAyNDMuMTQ0MTY5MDE4OTEzODlRNzkyLjIyOTk2MDc4NDA0ODIgMjQ0LjkwNTM2Njg0MzY4NzUyIDc4OS43NjMwMzEzOTUwODQ5IDI0Ny4xMzIxMTk5NDg1MTcyMVE3ODcuMjk2MTAyMDA2MTIxNSAyNDkuMzU4ODczMDUzMzQ2OSA3ODUuODQyNDgzNjI4MzEyMyAyNTEuNjQ2MDcyNzg0ODI5NzZRNzg0LjM4ODg2NTI1MDUwMjkgMjUzLjkzMzI3MjUxNjMxMjYzIDc4NC4xNjg1NzQ3NDUxNDgyIDI1Ni4wOTY2MzIxOTM1ODU2UTc4My45NDgyODQyMzk3OTM2IDI1OC4yNTk5OTE4NzA4NTg2IDc4NS4yNjQ2MTc2NzQ1Mjk2IDI1OS44MzE1NDA4ODAxNDcxNFpNODAyLjUzNTEyMDgwNzUwMSAyODIuMDkxNjE3Njk2ODE1NSA4MDIuMTMwMjc2NTIwNDM5NyAyODEuMzczODI1ODcyMzc0OVE4MDYuMDIyMjQ3OTkzNDYxIDI3OS42Mzc3MTQ2ODU1MDA4NCA4MTAuMjQ3MDM2MzYwNzk5NSAyNzguMDE4MzM3ODc1OTgzOTVRODE0LjQ3MTgyNDcyODEzOCAyNzYuMzk4OTYxMDY2NDY3MDUgODE4LjYwMzQ3MzkzOTM4MiAyNzUuMTQ1OTMxMjIwMzYzM1E4MjIuNzM1MTIzMTUwNjI2IDI3My44OTI5MDEzNzQyNTk1NyA4MjYuMzI3ODA3NDU5Njk3NCAyNzMuMzcwMDgxNjU4MzQxNjNRODI5LjkyMDQ5MTc2ODc2ODcgMjcyLjg0NzI2MTk0MjQyMzcgODMyLjU1ODE4OTk3MzA4ODcgMjczLjI0NzEzOTY1MjM4OTE0UTgzNS4xOTU4ODgxNzc0MDg2IDI3My42NDcwMTczNjIzNTQ2IDgzNi4zMjg0NTg3OTgwMTU0IDI3NS4yNTY0NjA2Nzg5NTE0NFE4MzcuMDM2MzE1NDM1ODk0NiAyNzYuMjYyMzYyNzUxODI0NSA4MzcuMjU0ODgxNDEwNzY2OSAyNzcuNzEyODQ4NTAzMDkxM1E4MzcuNDczNDQ3Mzg1NjM5MSAyNzkuMTYzMzM0MjU0MzU4MiA4MzcuMDQwMDM5OTQ1MzA2MyAyODAuNDcxMDA2NjEwMzY0ODRRODM2LjYwNjYzMjUwNDk3MzMgMjgxLjc3ODY3ODk2NjM3MTU2IDgzNS4zOTIwOTg5NjYzMzI4IDI4Mi4zMzI1NDU2MzIyMDE0NlE4MzQuNDI1OTM2Mjg0NzkyMyAyODIuODExOTAxMTA4NjQ3MSA4MzMuMTI1NzE0OTc5OTc4NCAyODIuNjc0MDU0OTY3OTM5MzZRODMxLjgyNTQ5MzY3NTE2NDUgMjgyLjUzNjIwODgyNzIzMTYgODMxLjAyMzI1NjE1MjIzNDcgMjgxLjM5NjE4NjQ3Nzk3NTQ1UTgzMC4zMTUzOTk1MTQzNTU1IDI4MC4zOTAyODQ0MDUxMDI0IDgzMC40MDM1NzE0MTU4OTc1IDI3OS4zNzU2ODk1NTIwODA1M1E4MzAuNDkxNzQzMzE3NDM5NiAyNzguMzYxMDk0Njk5MDU4NyA4MzAuNjI3MTA1NjYxNTA3IDI3Ny40MTM1NTk5ODQyMjgzNlE4MzAuNzYyNDY4MDA1NTc0NCAyNzYuNDY2MDI1MjY5Mzk4IDgzMC4yOTA1NjM1ODAzMjE2IDI3NS43OTU0MjM4ODc0ODI3UTgyOS43MjQyNzgyNzAwMTgyIDI3NC45OTA3MDIyMjkxODQyNSA4MjcuNTA3NTY4NTIyODI5NCAyNzUuMDQ2NTg1MTEzMTMwMDVRODI1LjI5MDg1ODc3NTY0MDYgMjc1LjEwMjQ2Nzk5NzA3NTg1IDgyMi4xMjE2NDY3MjAzNDA4IDI3NS43MjgzNjE3MTY5MjE0UTgxOC45NTI0MzQ2NjUwNDA5IDI3Ni4zNTQyNTU0MzY3NjcgODE1LjM4NDU4NzMwNjE4ODIgMjc3LjQxMTA3MjQ2MTU3Njg1UTgxMS44MTY3Mzk5NDczMzU2IDI3OC40Njc4ODk0ODYzODY3NSA4MDguNDQ3NTg5MjA2NDE3MiAyNzkuNzM1ODIxNzczNjA0MzZRODA1LjA3ODQzODQ2NTQ5ODcgMjgxLjAwMzc1NDA2MDgyMTk2IDgwMi41MzUxMjA4MDc1MDEgMjgyLjA5MTYxNzY5NjgxNTVaTTc5OS4xMTAwODc1MjEzNjUgMjc5Ljc4OTIxOTE2NzI2ODM2UTc5OC4yNjA2NTk1NTU5MSAyNzguNTgyMTM2Njc5ODIwNyA3OTguMTExNjM3MTc3MTQxMyAyNzguMDg1Mzk0OTY1NjIwOTRRNzk3Ljk2MjYxNDc5ODM3MjggMjc3LjU4ODY1MzI1MTQyMTE0IDc5OC4xNjM3OTUyMTI5NDczIDI3Ny40NDcwODE5MjM4NDUzUTc5OC40MzIwMzU3NjU3MTM1IDI3Ny4yNTgzMjAxNTM3NDQxNCA4MDAuMjU3NTYxNTk5MjcwNSAyNzYuNTc1MzAwODA0ODExODNRODAyLjA4MzA4NzQzMjgyNzYgMjc1Ljg5MjI4MTQ1NTg3OTYgODAzLjk0ODM1MjY1NzcxNzEgMjc0Ljk4MDc2MDk0NTUxMzdMODE5LjgyNDIxODQ5MzkwMDYgMjY3LjYxOTA1MzI2NjQ4Mjc1UTgyMS43MzY2NzQxNjEzMTU1IDI2Ni43NzQ1OTI4OTQzMDg0IDgyMi42MDQ3MzA0MzIyMDkxIDI2Ni4wMTMzMzY0OTE2NjcxM1E4MjMuNDcyNzg2NzAzMTAyNyAyNjUuMjUyMDgwMDg5MDI1ODcgODIzLjYzOTE5NTMxOTYyNTUgMjY0LjYzMzYzNjc0MjkxNjQ1UTgyMy44MDU2MDM5MzYxNDgzIDI2NC4wMTUxOTMzOTY4MDcxIDgyMy40MjgwODAzOTU5NDU5IDI2My40Nzg3MTIyOTEyNzQ4UTgyMi45MDg5ODU1MjgxNjc4IDI2Mi43NDEwNTA3NzExNjc5IDgyMS40OTY5OTc0MzkyNzc1IDI2Mi4yMzA2NDgzNDQ4MTAzM1E4MjAuMDg1MDA5MzUwMzg3IDI2MS43MjAyNDU5MTg0NTI3NSA4MTguMDI4NDk4ODk3NDg0NCAyNjEuMzYyNTkxMzk2NDYwMlE4MTcuNjg1NzQ3MTU1MzMzOCAyNjEuMzAyOTgyMzA5NDYxNCA4MTcuNzY1MjI1OTM3OTk4OCAyNjAuODQ1OTc5OTg2NTk0MVE4MTcuODQ0NzA0NzIwNjYzOSAyNjAuMzg4OTc3NjYzNzI2ODUgODE4LjI1NDUxNjYwMTAwNTkgMjYwLjQwMTM5NjMwODIwMDMzUTgyMi41NDEzOTcxNzQ1MjcgMjYwLjc5MzgyMzMwNTcwMTI3IDgyNS4wNjk4MTIwNTI2ODI2IDI2MS44MjIwNzkyMDk2MDkyUTgyNy41OTgyMjY5MzA4MzgxIDI2Mi44NTAzMzUxMTM1MTcxMyA4MjguODcyMzY4ODc5MDIwOCAyNjQuNjYwOTU4ODQ0Njg4NjVRODI5Ljg2MzM2ODE3MjA1MTcgMjY2LjA2OTIyMTc0NjcxMDkgODI5LjY1NDczNjM2NzU1NiAyNjcuMjY4ODUyODQ0MjM3NTNRODI5LjQ0NjEwNDU2MzA2MDMgMjY4LjQ2ODQ4Mzk0MTc2NDEzIDgyOC4wMzE2MzIzMzg4MDEzIDI2OS42NjQzODkxNzQ5NjYwNlE4MjYuNjE3MTYwMTE0NTQyMyAyNzAuODYwMjk0NDA4MTY4IDgyMy44NTI3OTIzNDYzMDM4IDI3Mi4yMDM5Nzk5NTI0NTQyM0w4MDIuNTM1MTIwODA3NTAxIDI4Mi4wOTE2MTc2OTY4MTU1UTgwMS4yMzM2NTc0MzUwMDI4IDI4Mi44MDY5MjUzODU4ODc1IDc5OS4xMTAwODc1MjEzNjUgMjc5Ljc4OTIxOTE2NzI2ODM2Wk03OTIuMTcxMjk5MDE4MTEyNCAzMDguMTc1NzY4OTA1MzEwN1E3OTEuMjI2ODEwOTEyNzM3NyAzMDYuNTQzMzA1MDU2MTUzMyA3OTEuMzY1NDc1MjgzNDYwNyAzMDQuODk5OTQ1NjMzNDE4MjdRNzkxLjUwNDEzOTY1NDE4MzUgMzAzLjI1NjU4NjIxMDY4MzMgNzkzLjg2ODY3NTgxNzAyNjEgMzAyLjI2NzQ4NzI1OTgxNDNRNzk2Ljk2NTI4NDI5MzU1MzYgMzAxLjIzMzc3NzQ2MzQ1MSA3OTguNzcyMTMxMTAzODM1NyAzMDQuMzU2NzUxNzgzNTc4MTVRNzk5LjYzNDQ4OTgwODc0MzEgMzA1Ljg0NzI2MjI1NDU0NzkgNzk5Ljk0Nzc5NDI3ODM4NjYgMzA3LjM3MTIzMDg1OTYzODMzUTgwMC4yNjEwOTg3NDgwMzAxIDMwOC44OTUxOTk0NjQ3Mjg4IDgwMC45ODUzMDczNTc4MDYzIDMxMC4yMjg4MDA1NjMwODA5NFE4MDEuNzA5NTE1OTY3NTgyNSAzMTEuNTYyNDAxNjYxNDMzMDYgODAzLjYwNjYxMzAyMDAzNjggMzEyLjU0ODk4MzAxODIyNTA0UTgwNS41NzQ2ODY3NjE1ODQ5IDMxMy40OTQ0OTk2NzQ3ODMzNiA4MDkuMzc2NzQ0NTcwNDAyMSAzMTQuMDg5NDUwNDQ0NTIwOTNRODEzLjE3ODgwMjM3OTIxOTQgMzE0LjY4NDQwMTIxNDI1ODU3IDgxNy44Mjg3NzcxNzQxMDU5IDMxNS4wMjU2MTQzNTQyNzY5N1E4MjIuNDc4NzUxOTY4OTkyMiAzMTUuMzY2ODI3NDk0Mjk1NCA4MjcuMDkxNDY1MzQ2NzAxNCAzMTUuMzk4MDI1MTcyMTM1UTgzMS43MDQxNzg3MjQ0MTA3IDMxNS40MjkyMjI4NDk5NzQ2IDgzNS40NTYwNDkzMzIwNDY5IDMxNS4yMDA1OTIyNjY4MTY0NFE4MzkuMjA3OTE5OTM5NjgzMiAzMTQuOTcxOTYxNjgzNjU4MyA4NDEuMTE2NjgzOTc5MTAyNyAzMTQuMzQxMjkyMzIzNTE4OVE4NDMuODI4NDk3MDIxMzAxMiAzMTMuNjI0OTQ3NDE3NjUxNSA4NDUuMjYxMjEzNzI0OTc2OSAzMTIuNDE3MDg0OTA2MDE4NDNRODQ2LjY5MzkzMDQyODY1MjYgMzExLjIwOTIyMjM5NDM4NTQgODQ3LjQ2NTU1MTUwNzczNyAzMTAuMDA0OTA2MDI4MDEyOVE4NDguMjM3MTcyNTg2ODIxNCAzMDguODAwNTg5NjYxNjQwNDYgODQ4Ljg4NzM3MjYzNzgzNTEgMzA3LjcxMzg5MTA0MDI4MjJRODQ5LjUzNzU3MjY4ODg0ODcgMzA2LjYyNzE5MjQxODkyNCA4NTAuNzQ0MTc2NDAzNDQzNCAzMDUuOTI5MDkyNTE0OTUxNFE4NTIuMTYzNzEwMTg1MzE5NCAzMDUuMTA3Nzk4NTEwMjc3NyA4NTMuNjA1MjkyMjUyMTQ2NiAzMDUuNTUyNjc1MDYwMTIyOTdRODU1LjA0Njg3NDMxODk3MzggMzA1Ljk5NzU1MTYwOTk2ODIgODU1Ljk5MTM2MjQyNDM0ODQgMzA3LjYzMDAxNTQ1OTEyNTU2UTg1Ni45NzY5MTUyMjk5NTY4IDMwOS4zMzM0NTU5OTczNzY3IDg1Ni4yOTg1NzYyNjI3MTM0IDMxMC44NjI3NDM4MjAzNTgwNVE4NTUuNjIwMjM3Mjk1NDY5OSAzMTIuMzkyMDMxNjQzMzM5NCA4NTMuMzQ4OTgzMjQ0NDY4NCAzMTMuNzA2MTAyMDUwODE3M1E4NTEuMDA2NzUyNTA0MzczIDMxNS4wNjEyMzcxNTg1Mjg4NSA4NDYuODE1ODM4ODQwMzc0MiAzMTUuOTIyODI0NDUwMDQ4NTVRODQyLjYyNDkyNTE3NjM3NTQgMzE2Ljc4NDQxMTc0MTU2ODIgODM3LjM5Mzk1Mzk0NjkzODggMzE3LjE1ODI4NDcxMDM3ODY3UTgzMi4xNjI5ODI3MTc1MDI0IDMxNy41MzIxNTc2NzkxODkxIDgyNi40NzY0OTY1MDI0Mzg3IDMxNy4zNjQzMjU4NDEwNTI3M1E4MjAuNzkwMDEwMjg3Mzc1MyAzMTcuMTk2NDk0MDAyOTE2NDQgODE1LjIyMzE3MjAyNzc1MjEgMzE2LjU4MDQ5NjYwNzQ3MDJRODA5LjY1NjMzMzc2ODEyOSAzMTUuOTY0NDk5MjEyMDIzOTUgODA0Ljg2NDY2MjczMjg1MSAzMTQuODA1MjgxMDc0Nzk2NTRRODAwLjA3Mjk5MTY5NzU3MjkgMzEzLjY0NjA2MjkzNzU2OTEgNzk2LjczODExNTg2MTM0OCAzMTEuOTc1NTY2MjU3ODQ2OVE3OTMuNDAzMjQwMDI1MTIzIDMxMC4zMDUwNjk1NzgxMjQ2MyA3OTIuMTcxMjk5MDE4MTEyNCAzMDguMTc1NzY4OTA1MzEwN1pNODEwLjY2ODc2NjY5MjkyODggMzE1LjA5NDUzMzk0MTAwMzZRODI3LjAyNjg2MzMxODYyMzEgMzA2LjE5ODcwNzEyMjUyMDI2IDgzNC40OTUxNDMwODEyODk2IDI5OS4xMzA0ODk3MTAyOTA3UTg0MS45NjM0MjI4NDM5NTYyIDI5Mi4wNjIyNzIyOTgwNjEyIDgzOS43ODY5OTM3MzE1NzEgMjg4LjMwMDUwNzc3NjA4OTlRODM5LjI1MzE1MjYyODUzMzEgMjg3LjM3NzgxMDgxNzg3MDUgODM4LjEzNjU0MjAxODMxNDggMjg2LjgzOTY1MjE1NjE4NDM0UTgzNy4wMTk5MzE0MDgwOTY1IDI4Ni4zMDE0OTM0OTQ0OTgxIDgzNS41MTQ3MjIwODA0OTI2IDI4Ni4zMTk3Mzg0OTYzOTI5UTgzNS4xNDg2ODU5MjM2NSAyODYuMzQyMDQzOTE5MTQwMDUgODM1LjAyOTI5NTEwNjAwNTQgMjg1Ljg5MDA3NTA3ODc3MzYzUTgzNC45MDk5MDQyODgzNjA4IDI4NS40MzgxMDYyMzg0MDcyIDgzNS4yMzQ4NzU3NDQ5Njk3IDI4NS4zNDQ4MjQxMjY1NjYyN1E4MzguNzEyMjE5MjM0OTc0MSAyODUuMTMyOTIyNjEwNDY4NSA4NDEuNTQ2NzEyMTAyMjgxOCAyODYuNDI5Nzc2NTY3MjM1MlE4NDQuMzgxMjA0OTY5NTg5NiAyODcuNzI2NjMwNTI0MDAxOSA4NDUuNDg5OTUxODc1ODk5IDI4OS42NDMwMDExMjk1MzQ0N1E4NDYuODg2MTUxNjgzODQ0MiAyOTIuMDU2MjA4NTU4NzIzNiA4NDUuNTkxMDcwNzk5NzA3OCAyOTUuMjIxMjQ5MjM4MzI3UTg0NC4yOTU5ODk5MTU1NzE1IDI5OC4zODYyODk5MTc5MzA0IDg0MC44NTY5MDk1MDE5ODY5IDMwMS45MzkxNTc5MDE1MzE3NlE4MzcuNDE3ODI5MDg4NDAyNCAzMDUuNDkyMDI1ODg1MTMzMDUgODMyLjM2MTQ5Nzk1Nzg4NjUgMzA5LjAzMzIyNjg4MTc2OVE4MjcuMzA1MTY2ODI3MzcwNSAzMTIuNTc0NDI3ODc4NDA0OTUgODIwLjk5NTg0ODA2NDEzNTQgMzE1Ljc1MTEwODY1MzAzMjc2WiIvPgo8cGF0aCBpZD0idGV4dC1ib3R0b20iIGQ9Ik0yNjAuOTc0NjYzNTE1NTc1OSA4NTAuNTA2NzYzNjY0NDIzM1EyNTUuMzE4NTQ1NjQ4NDA1NzUgODQ2LjcyMTI2OTQyMDI0ODcgMjUzLjU4ODU1MjU4NjQ4Nzg4IDg0MS4yNzEyNjI2MzA3Mzc3UTI1MS44NTg1NTk1MjQ1NyA4MzUuODIxMjU1ODQxMjI2NyAyNTMuNzY4NDM5NTIzNjYzNDYgODI5Ljc5Nzg3MjEyNTMxODlRMjU1LjY3ODMxOTUyMjc1NjkgODIzLjc3NDQ4ODQwOTQxMTIgMjYwLjg3MzQwODI5MjAzOTIgODE4LjM3MTA4MjM4MzY0NThRMjY0Ljg4Mzc0NTc3OTk3IDgxNC4xNDgxNjI4NjgzMjI3IDI2OS43NTUzMTEyMjc2Mjk1MyA4MTEuNTg3MDE2NjIzMTQ4N1EyNzQuNjI2ODc2Njc1Mjg5MDUgODA5LjAyNTg3MDM3Nzk3NDUgMjc5LjgxMzcwMjQ1MDkzNDcgODA4LjIwNTExMjU3MzgwOTRRMjg1LjAwMDUyODIyNjU4MDQgODA3LjM4NDM1NDc2OTY0NDIgMjkwLjAxMzUyMzg3OTg2MzIgODA4LjM3MTMzMTc2MDM0MjRRMjk1LjAyNjUxOTUzMzE0NjAzIDgwOS4zNTgzMDg3NTEwNDA3IDI5OS4yNTE1NzE0MzM5MjM3NCA4MTIuMTg2MDI3MzQzMDc0N1EzMDUuMTEyMTI3Mjk2MjkyOCA4MTYuMTA4MzQ2NjgwNDEyMSAzMDYuOTEwMjY2MzU2NjEwMyA4MjEuNjAzOTYxODM0MzEwN1EzMDguNzA4NDA1NDE2OTI3OCA4MjcuMDk5NTc2OTg4MjA5NCAzMDYuODc4MjA2NzgxNDIxODUgODMzLjA3NzYxODg4NzkxMTNRMzA1LjA0ODAwODE0NTkxNTkgODM5LjA1NTY2MDc4NzYxMzMgMjk5Ljc4NDc3MzM3ODIzMzkgODQ0LjQxMzQ1ODQ0ODk5MVEyOTUuNDc4MjQ4MDY5OTY1MyA4NDguOTMxNDk5NTkxOTI0NiAyOTAuMzkwNzA5MjYxOTE4OTcgODUxLjQ0Njc3MDkyNDUyOTNRMjg1LjMwMzE3MDQ1Mzg3MjY3IDg1My45NjIwNDIyNTcxMzQgMjgwLjExNjYxMTIyNjQwODg1IDg1NC42MzQ5NzI2OTkzMTJRMjc0LjkzMDA1MTk5ODk0NTAzIDg1NS4zMDc5MDMxNDE0OSAyNjkuOTk2NzM3NzA5MjQ5NyA4NTQuMjc1NTg0MzM0NTg2UTI2NS4wNjM0MjM0MTk1NTQzNCA4NTMuMjQzMjY1NTI3NjgyIDI2MC45NzQ2NjM1MTU1NzU5IDg1MC41MDY3NjM2NjQ0MjMzWk0yNjUuMDkwNzU4OTIwODM5MiA4NTAuNjk2MTI3Mzc0NzAxM1EyNzAuMjY5ODU0Nzk5MjExOSA4NTQuMTYyMzYzMDY4MTYyMyAyNzcuMTc1NTk3NTc0NTgxOTYgODUyLjMyMTI4MTEyNTI3NTRRMjg0LjA4MTM0MDM0OTk1MjAzIDg1MC40ODAxOTkxODIzODg2IDI5MC42ODkyMjIyMjI1MjQgODQzLjU1NTU3NjY1NDE4MjhRMjk0LjgxMzMxNDA3MzI0MjEgODM5LjMxMDExOTUwNDg0NzYgMjk3LjM0NTkxMTAzNzY2NTUzIDgzNC43ODg4Nzk3ODM3MzJRMjk5Ljg3ODUwODAwMjA4ODk1IDgzMC4yNjc2NDAwNjI2MTY1IDMwMC42NDgxNzg4OTE0OTEzIDgyNS45NDc5MDYzMDY2OTk3UTMwMS40MTc4NDk3ODA4OTM1NiA4MjEuNjI4MTcyNTUwNzgzIDMwMC4xNjIyMTMyMjU5NTQ5MyA4MTcuOTc1Njk3OTMxODU2NVEyOTguOTA2NTc2NjcxMDE2MyA4MTQuMzIzMjIzMzEyOTMwMiAyOTUuNDk5Mjc2NzUxMDM0MjQgODEyLjA0MjgwNTA5MzU0NzlRMjkwLjI1MjAzNDg3NDI2MTk0IDgwOC41MzA5NjEwMzU2OTkyIDI4My4zNTc1NjA5MTU4OTc4NiA4MTAuNDI4OTIwMTU5OTc5N1EyNzYuNDYzMDg2OTU3NTMzOCA4MTIuMzI2ODc5Mjg0MjYwMyAyNjkuOTAwODEzNDQ5MzQ5NDcgODE5LjE4MzM1NTgxNDA2NjRRMjY1Ljk4MTY5MjY5MDE5Mzk0IDgyMy4yNjk5ODMzMzI1OTAzIDI2My40NDkwOTU3MjU3NzA1IDgyNy43OTEyMjMwNTM3MDU4UTI2MC45MTY0OTg3NjEzNDcxIDgzMi4zMTI0NjI3NzQ4MjE0IDI2MC4wMzMwNzM1MDkxNTc1IDgzNi42NTQ3MzQxNjQ3NTAyUTI1OS4xNDk2NDgyNTY5Njc5IDg0MC45OTcwMDU1NTQ2Nzg5IDI2MC4zNDg0MDc2MzA1MTI5IDg0NC42NjA3NDg5OTA2MTE0UTI2MS41NDcxNjcwMDQwNTc5IDg0OC4zMjQ0OTI0MjY1NDM4IDI2NS4wOTA3NTg5MjA4MzkyIDg1MC42OTYxMjczNzQ3MDEzWk0zMTQuNDk2ODE3MDk0NjM3MDQgODgxLjM0NTQ0Njc2OTY5NjVRMzEyLjMwNjMxNTkyNDc5NDkgODgwLjIyNTkzNTg4MzIyODcgMzEyLjU4MTI4MjYzNTg0NzMgODc4LjE1NjM0MDE5NjE4OVEzMTIuODU2MjQ5MzQ2ODk5NjMgODc2LjA4Njc0NDUwOTE0OTQgMzE1LjM3OTI1MTE3NTI5ODc1IDg3Mi43NzE3NjI0OTIwMTk1TDMyMy40MzAxNDMzMzc3NTk0MyA4NjIuMjQ0MzAwMTQ4Nzc1MVEzMjguNjIyMTgwNDA1ODgwNSA4NTUuNjg4OTcwMTczNjEzMSAzMjQuOTcxMzQ1MTIyODEwMjUgODUzLjgyMzExODY5NjE2NjZRMzIyLjc4MDg0Mzk1Mjk2ODEgODUyLjcwMzYwNzgwOTY5ODcgMzE4Ljk1MjQzNjg2NjU2NDE0IDg1NC4zMzg0NTU4NzAxNTMzUTMxNS4xMjQwMjk3ODAxNjAyIDg1NS45NzMzMDM5MzA2MDc5IDMxMC4yMjU2MTc5Mzc4NjU5MyA4NjAuNDIyNTI5ODY1ODk5NVEzMDUuMzI3MjA2MDk1NTcxNyA4NjQuODcxNzU1ODAxMTkxMSAyOTkuOTQ1MzQ5MTcyODMzIDg3Mi4xNTg4NzAxODY0MDM1TDI5OC43NDEzODIyMDYxMzgwNCA4NzEuNDUxNDYzOTc4NDEwM1EzMDQuNzE1NDU5NTQxMzUwMjQgODYzLjU0NjEzMzYyNTIzMDYgMzEwLjQ4MTExNzQ1NzQyNTYgODU4LjQ4MTExNzc1MjEyNjVRMzE2LjI0Njc3NTM3MzUwMSA4NTMuNDE2MTAxODc5MDIyMiAzMjEuMzQxNTk0Mzg0NjY5MSA4NTEuNjQ1NzMzMjA0NTgxOFEzMjYuNDM2NDEzMzk1ODM3MjMgODQ5Ljg3NTM2NDUzMDE0MTQgMzMwLjA4NzI0ODY3ODkwNzUgODUxLjc0MTIxNjAwNzU4NzlRMzMzLjIyNjk2NzAyMjM0Nzk0IDg1My4zNDU4NDgyNzgxOTE5IDMzMy4yMTk3NDc4ODIxMzkxMyA4NTYuMjQyOTQ2OTc5MzA5UTMzMy4yMTI1Mjg3NDE5MzAzIDg1OS4xNDAwNDU2ODA0MjYyIDMyOS43NjE0NTMyMzUxMTczIDg2My43MzAzOTQwMTY0NzZMMzIwLjcwOTQ3MDY4ODU4MTM1IDg3NS40OTU5MDU2NDkwOTE1UTMxOS4yNjIxOTMzMDMzNTUzMyA4NzcuNDI2ODA0OTY1NTI3NSAzMTkuMTgwMjgxMTUzNzkzNDMgODc4LjM5NzkxNTM2MDc3MzFRMzE5LjA5ODM2OTAwNDIzMTUzIDg3OS4zNjkwMjU3NTYwMTg4IDMxOS44Mjg1MzYwNjA4NDU2IDg3OS43NDIxOTYwNTE1MDgxUTMyMC42MzE3MTk4MjMxMjEwNSA4ODAuMTUyNjgzMzc2NTQ2MyAzMjIuMTAwOTQ5MzgwMjQ5NjMgODc5Ljg5MDU5NjU0MjczMDNRMzIzLjU3MDE3ODkzNzM3ODMgODc5LjYyODUwOTcwODkxNDQgMzI1LjQ0NTg1MjQzNTk1Mzk1IDg3OS4wMjE2MTUyMTUwMDIzUTMyNS44MTQxNzA2NzExMzM4NyA4NzguODQxNDk5NDgxMDAzNCAzMjUuOTkzNDc3NzI4NDE0NSA4NzkuMzAxNDkyOTM2NjE5M1EzMjYuMTcyNzg0Nzg1Njk1MSA4NzkuNzYxNDg2MzkyMjM1IDMyNS43MzE0NDk4NDQ4NTM3IDg3OS45MDQyODUwOTY2ODVRMzIyLjA4NzIwMTg3NjAzOTggODgxLjQ0OTA3NTI5MDE0MDIgMzE5LjM1MDc1MTcxNzQyODggODgxLjkzODM1Nzk1ODM3NzlRMzE2LjYxNDMwMTU1ODgxNzggODgyLjQyNzY0MDYyNjYxNTYgMzE0LjQ5NjgxNzA5NDYzNzA0IDg4MS4zNDU0NDY3Njk2OTY1Wk0yOTUuNzY4ODQwNzY5MjA0OCA4NzEuNjgxOTUzNDY5OTYwMVEyOTQuNDU0NTQwMDY3Mjk5NTUgODcxLjAxMDI0NjkzODA3OTQgMjk0LjA5MTA3Mzg5MjQyOSA4NzAuNjQwMzExMzQ5NDYzUTI5My43Mjc2MDc3MTc1NTg0IDg3MC4yNzAzNzU3NjA4NDY2IDI5My44Mzk1NTg4MDYyMDUxNiA4NzAuMDUxMzI1NjQzODYyNFEyOTMuOTg4ODI2OTI0NDAwOSA4NjkuNzU5MjU4ODIxMjE2OCAyOTUuMjMwMDUxOTcwMzg5NiA4NjguMzIxNjI2NjA2MzU0NFEyOTYuNDcxMjc3MDE2Mzc4MiA4NjYuODgzOTk0MzkxNDkxOCAyOTcuNzMzNTg2NjA3Mjk2IDg2NS4xMzQ4MjgxNjI0OTFMMzA5LjA0ODk2OTEyODgyNTA0IDg1MC4zODIxMDEwMTE1MDM4UTMxMS42NDY2MDUwMTYzMjIwNCA4NDYuOTIxMDg1NTgzMDUxMSAzMDkuODk0MjA0MDgwNDQ4MzMgODQ2LjAyNTQ3Njg3Mzg3NjhRMzA5LjA5MTAyMDMxODE3Mjg3IDg0NS42MTQ5ODk1NDg4Mzg1IDMwNy41Njc0MzI1NzAxNTczIDg0NS44MDMyNTEwMDAyNzQ4UTMwNi4wNDM4NDQ4MjIxNDE3NSA4NDUuOTkxNTEyNDUxNzExMiAzMDMuNzk5ODUzMDg4Mzg2MSA4NDYuNzc4NTIyNjc5NjIyUTMwMy40MzE1MzQ4NTMyMDYyIDg0Ni45NTg2Mzg0MTM2MjA5IDMwMy4yNzA4ODYzMTA3IDg0Ni40NjIxMzY2MDUxNzQ0UTMwMy4xMTAyMzc3NjgxOTM5IDg0NS45NjU2MzQ3OTY3Mjc4IDMwMy41NTE1NzI3MDkwMzUyNyA4NDUuODIyODM2MDkyMjc4UTMwNy42NzQ0NzI2NDgyMzk1IDg0NC4wNjIyMzA0ODg3MTE1IDMxMC40ODIzMjIxNTkwNzU0NyA4NDMuNzkzNjE1MjkwODk0NFEzMTMuMjkwMTcxNjY5OTExNCA4NDMuNTI1MDAwMDkzMDc3NCAzMTUuMjYxNjIyNzIyNzY5MzUgODQ0LjUzMjU1OTg5MDg5ODZRMzE3LjM3OTEwNzE4Njk1MDEgODQ1LjYxNDc1Mzc0NzgxNzUgMzE3LjIxNTI4Mjg4NzgyNjMgODQ3LjU1Njk3NDUzODMwODlRMzE3LjA1MTQ1ODU4ODcwMjUgODQ5LjQ5OTE5NTMyODgwMDIgMzE0LjcxNTA0MTkwODA0Nzk3IDg1Mi40NDkwOTM4MTc2MjNMMjk5Ljk0NTM0OTE3MjgzMyA4NzIuMTU4ODcwMTg2NDAzNVEyOTguOTA4NTU5MTEyNjQ1MjYgODczLjI4NjU4NTc0MDU2NDIgMjk1Ljc2ODg0MDc2OTIwNDggODcxLjY4MTk1MzQ2OTk2MDFaTTM4MC4xNzk4Njg2NzQ4MjQ4IDg3Ny4xMzEzMzg2MjY1MDI1IDM4MS42MjUwODA1NDQzMTY2MyA4NzYuMTM1ODcxNTc0MTY5OVEzODYuNzcxMTYzMTEzNjIwNiA4NzcuODExNDU0NTE0NDk0MSAzODkuNjE3OTY5NTU5NDA3MjQgODgwLjcyMTg0MTYxMjQ5ODFRMzkyLjQ2NDc3NjAwNTE5MzkgODgzLjYzMjIyODcxMDUwMiAzOTIuOTgyMzk4NDg5NDE1NDYgODg3LjIwNzEzOTc1MzI4NzNRMzkzLjUwMDAyMDk3MzYzNyA4OTAuNzgyMDUwNzk2MDcyNiAzOTEuNDI1NTQyODU3NzM0MzQgODk0LjUwNDY5Mjk0MjAwMDdRMzg5LjM1MTA2NDc0MTgzMTcgODk4LjIyNzMzNTA4NzkyOSAzODUuNTQyMjAzNjU0NTA0NjUgOTAwLjUyMjg4MzQzNTgwN1EzODEuNzMzMzQyNTY3MTc3NjYgOTAyLjgxODQzMTc4MzY4NTEgMzc2Ljk5MTU3OTQzNDczOTgzIDkwMy4zNDQxOTA2NTk4Mzg0UTM3Mi4yNDk4MTYzMDIzMDIwNyA5MDMuODY5OTQ5NTM1OTkxNiAzNjcuNDkzNTg4NDczMDk2ODUgOTAyLjMyMTMwNDY5NzIwNzFRMzY1LjQ2NjM0MzgyNDU4MzIgOTAxLjY2MTIyNjU2OTIwMDYgMzYyLjY1NzU4MTYwODc3NiA5MDAuNDg3OTcxNzczNzQ3NFEzNTkuODQ4ODE5MzkyOTY4OCA4OTkuMzE0NzE2OTc4Mjk0MyAzNTcuNTA5NjkwOTUyMzc2MDUgODk4LjU1MzA4ODM2OTA1NlEzNTUuMDE0NjIwNjE1NzQzOCA4OTcuNzQwNjg0NTE5MjAxOSAzNTIuNzI4MDc1NTAyODYyOSA4OTcuMDgyNDE0NDc4MjkxM1EzNTAuNDQxNTMwMzg5OTgxOTUgODk2LjQyNDE0NDQzNzM4MDcgMzQ4LjY0ODE5ODU4NTUyNzU1IDg5NS44NDAyMjkxNzAyOThRMzQ4LjQ5MjI1NjY4OTQ4ODA0IDg5NS43ODk0NTM5Mjk2ODIyIDM0OC42ODM1Njc4ODUzNDU2IDg5NS4zMzQzMjIwNTE3MTc3UTM0OC44NzQ4NzkwODEyMDMxIDg5NC44NzkxOTAxNzM3NTMgMzQ4Ljk1Mjg1MDAyOTIyMjkgODk0LjkwNDU3Nzc5NDA2MVEzNTEuMjE0MDA3NTIxNzk1ODUgODk1LjY0MDgxODc4Mjk5MTIgMzUyLjYxMzg2ODQxMTk1OTYzIDg5NS41NzkxOTUwMTk3OTk3UTM1NC4wMTM3MjkzMDIxMjMzNSA4OTUuNTE3NTcxMjU2NjA4MyAzNTUuMTA4OTc1OTQ5MDc0MyA4OTQuNTM3NTEwMTQ1MDczNlEzNTYuMjA0MjIyNTk2MDI1MjYgODkzLjU1NzQ0OTAzMzUzODggMzU3LjMwNDkzMDcwNDc0NjQgODkxLjUwMTIwMDU5MDUyNTNMMzc1LjQ1MzAxNjY0NDk0Mzk0IDg1Ny40ODI0MzY1MjI2Mjg5UTM3Ny4xMTU4Njg1NzQ2MzE3NSA4NTQuMjI5NDI4MTUxOTE1MiAzNzYuNTUwMTQ1Nzc5OTU1NzYgODUzLjA1MzQ5ODQyNjMwMDZRMzc1Ljk4NDQyMjk4NTI3OTc2IDg1MS44Nzc1Njg3MDA2ODYgMzcyLjc4NzYxNDExNjQ2OTcgODUwLjgzNjY3NjI2ODA2MDNRMzcyLjQ3NTczMDMyNDM5MDY3IDg1MC43MzUxMjU3ODY4Mjg2IDM3Mi43MDYwMjY5OTQyNTgxIDg1MC4yOTI2ODc3MTkwMThRMzcyLjkzNjMyMzY2NDEyNTUgODQ5Ljg1MDI0OTY1MTIwNzQgMzczLjA5MjI2NTU2MDE2NSA4NDkuOTAxMDI0ODkxODIzMlEzNzQuOTYzNTY4MzEyNjM5MTUgODUwLjUxMDMyNzc3OTIxMzkgMzc3LjA2OTY4Nzk1MjcyMDYgODUxLjMyNTQ0Mzc1OTcxMTlRMzc5LjE3NTgwNzU5MjgwMiA4NTIuMTQwNTU5NzQwMjA5OSAzODEuNTkyOTA2OTgxNDE0NSA4NTIuOTI3NTc1OTY5NzU2MlEzODMuNjIwMTUxNjI5OTI4MiA4NTMuNTg3NjU0MDk3NzYyNyAzODUuOTU3NDcxOTgzNDI0OTcgODU0LjA4OTk4MjI0MjYzMzdRMzg4LjI5NDc5MjMzNjkyMTggODU0LjU5MjMxMDM4NzUwNDggMzkwLjQwMDAwNzkzMzQ1NTI0IDg1NS4yNzc3NzYxMzU4MTkzUTM5NS4xNTYyMzU3NjI2NjA0NiA4NTYuODI2NDIwOTc0NjAzNyAzOTcuNzM5MjIxNTI2MzQwMSA4NTkuMDkwMzY0OTk4Nzg1NVE0MDAuMzIyMjA3MjkwMDE5NyA4NjEuMzU0MzA5MDIyOTY3MyA0MDAuODA4MTEzODQ5MDk3NTQgODY0LjA5OTYzOTM4ODQ4N1E0MDEuMjk0MDIwNDA4MTc1MzYgODY2Ljg0NDk2OTc1NDAwNjkgMzk5LjUyNjAwMTgyMzA2NCA4NjkuODkxMjYwOTg4MDY1M1EzOTcuMTk0MDMxMzI5ODkwMDQgODczLjg3NTAxMTY4NTQ1NjcgMzkyLjIyOTIwMzg3NTk2ODU1IDg3NS44ODA0MTA0ODY4ODkzUTM4Ny4yNjQzNzY0MjIwNDcxIDg3Ny44ODU4MDkyODgzMjIgMzgwLjE3OTg2ODY3NDgyNDggODc3LjEzMTMzODYyNjUwMjVaTTM4OC42MTc1MjQ2NTE1NzY0IDg1Ni4yNDk2NjM2NTQ5Mzk5UTM4Ny4xMzYwNzY2MzkyMDEgODU1Ljc2NzI5ODg2OTA4ODkgMzg2LjAwOTExNDA2NzEwNjQgODU1LjkxNzc3OTMwMzM1ODJRMzg0Ljg4MjE1MTQ5NTAxMTggODU2LjA2ODI1OTczNzYyNzUgMzgzLjkwMzg2MTI3MDA5MDUgODU3LjA4NjQwMjI3OTYyNDJRMzgyLjkyNTU3MTA0NTE2OTIgODU4LjEwNDU0NDgyMTYyMDggMzgxLjgyNDg2MjkzNjQ0Nzk3IDg2MC4xNjA3OTMyNjQ2MzQzTDM3NC4yNzQwMzk5ODQzNDMzNSA4NzQuMzQ2MDA3MTQxOTc3NUwzNzIuMTEyNjI0ODg1OTA2MiA4NzMuMDM4NTgxODk2NjAwOVEzNzQuMzQ4Mzk0NzU4MTcxMiA4NzMuODUyNzkzODMzNTUxIDM3NS44MTcxNDg5NjAzOTI2IDg3NC4zNzQxNDQwOTM0MTE4UTM3Ny4yODU5MDMxNjI2MTQxIDg3NC44OTU0OTQzNTMyNzI2IDM3Ny4zNjM4NzQxMTA2MzM4NCA4NzQuOTIwODgxOTczNTgwNVEzODIuMzU0MDE0NzgzODk4MyA4NzYuNTQ1Njg5NjczMjg4OCAzODYuNTAwMTQ3MjgzNjEyMzYgODc0LjI3MzcyMDg1ODYyMjdRMzkwLjY0NjI3OTc4MzMyNjM1IDg3Mi4wMDE3NTIwNDM5NTY3IDM5My4xMDUxODgzNzgwNCA4NjcuNjI4MTQ2NjA2NDY2NVEzOTQuNjQyOTEwMjkzMjg0IDg2NS4wMjQyOTM0NDAyMTg4IDM5NC42NjY1MjcwMjY5Nzg0MyA4NjIuODMyOTMzMzAzMjUxNFEzOTQuNjkwMTQzNzYwNjcyOSA4NjAuNjQxNTczMTY2Mjg0IDM5My4yMTMyNTMxNjY1MTk4NSA4NTguOTUzMzcwODE2NzcwOFEzOTEuNzM2MzYyNTcyMzY2NyA4NTcuMjY1MTY4NDY3MjU3NiAzODguNjE3NTI0NjUxNTc2NCA4NTYuMjQ5NjYzNjU0OTM5OVpNMzY2LjgzMTc3NjY1ODk1OTM3IDkwMC4zODEwNzE0MzIxOTI4UTM3Mi42Nzk1OTc3NjA0NDEyIDkwMi4yODUxNDI5NTUyODg1IDM3Ni44NzkyMTc2MzE0MTUgOTAwLjI0NjE4Mjk0MTEzMzdRMzgxLjA3ODgzNzUwMjM4ODc1IDg5OC4yMDcyMjI5MjY5NzkgMzgzLjgxODgxODAwNzU4NTcgODkzLjIzNTIzNzUyNTYzODdRMzg2Ljg0MTY3ODUxMDM2MTkgODg3LjkyNDE3MjYyNDgxNTUgMzg1LjYwNjAwNzUwOTYxNjcgODgzLjY0MTE1NzU0NDUzNDJRMzg0LjM3MDMzNjUwODg3MTUgODc5LjM1ODE0MjQ2NDI1MjkgMzc3LjgyMDc3Njg3NTIxMTkgODc3LjIyNTU4MjM1ODM4NTZRMzc2LjY1MTIxMjY1NDkxNTUgODc2Ljg0NDc2ODA1Mzc2NjUgMzc0LjkyMzE1Nzk4ODMyNjg2IDg3Ni4zMjUyMjU4ODEwMDE2UTM3My4xOTUxMDMzMjE3MzgyIDg3NS44MDU2ODM3MDgyMzY4IDM3MS4wNDA5MjA1NzE2ODQ4IDg3NS41MzU0NjAzMjAzMjkxTDM3My42ODQ3MDA0NTU5NzI4NiA4NzUuMzYxNDM3NTUzMzMwMkwzNjMuNzI3NTUyMjM2ODY2MzYgODk0LjAyMzYxNTQzNjQ5MTJRMzYyLjQyMTkzNTA3ODU4NTcgODk2LjQ0NDMzMDk5OTI5NTYgMzYyLjgzMzUyNDA2NDMxODEgODk3LjgyODc4NTk0ODY2MTZRMzYzLjI0NTExMzA1MDA1MDUgODk5LjIxMzI0MDg5ODAyNzUgMzY2LjgzMTc3NjY1ODk1OTM3IDkwMC4zODEwNzE0MzIxOTI4Wk00MDUuODYxNjU0NDM1NTEyMiA5MTMuNjYwMDUwMzE0NzI1M1E0MDEuMzgwNjE4MTU2Nzk1MyA5MTIuNjU2NjY3MTAzMzczMSAzOTkuMzMwNjc2MzgxODc3MzcgOTA5LjgwMjc3Nzg3NjQ2NzlRMzk3LjI4MDczNDYwNjk1OTQgOTA2Ljk0ODg4ODY0OTU2MjUgMzk3LjMyNjg0ODg5MDIyNzkgOTAzLjE3NzgzOTEzMDgxMDZRMzk3LjM3Mjk2MzE3MzQ5NjQgODk5LjQwNjc4OTYxMjA1ODggMzk5LjA2OTAyNjA5MDU0NTkgODk1LjU4NTAzOTkzNjY2MDJRNDAwLjMxMDAyMjgwNDUxNzI1IDg5Mi42Njk3NTk2NDg5NDk4IDQwMi42ODAyMzczNjY4NDA2MyA4ODkuOTY1MzE1OTExNTg5UTQwNS4wNTA0NTE5MjkxNjQgODg3LjI2MDg3MjE3NDIyODIgNDA4LjEyNjQ3OTExMzY1NSA4ODUuMzQ0NzAxNTc2MzI0UTQxMS4yMDI1MDYyOTgxNDYwMyA4ODMuNDI4NTMwOTc4NDIgNDE0LjczNDcyMTMwODEyMjYzIDg4Mi42NjQ4OTA5MzAxNjY4UTQxOC4yNjY5MzYzMTgwOTkyIDg4MS45MDEyNTA4ODE5MTM2IDQyMS45NDc3ODc1NDcwNDUyIDg4Mi43MjU0NTg1MTk4MDk5UTQyNS4wNjg1MDkyNDExNTE2IDg4My40MjQyNDMyNTYyODcyIDQyNi4zNzgwMjQyODUzNjY4IDg4NC44OTM4OTQ2OTQyMDUxUTQyNy42ODc1MzkzMjk1ODE5NyA4ODYuMzYzNTQ2MTMyMTIzIDQyNi45ODE2MjczMjM2NjU4IDg4OC4zOTAyNzQ1ODk0OTA2UTQyNi4yOTM2MzI4NzUwOTUyIDg5MC4zMzY5ODQ1NDE4ODExIDQyMy45OTIxMzU0MTA1MTI3IDg5MS43OTYzNTY4MTEyMjE2UTQyMS42OTA2Mzc5NDU5MzAyIDg5My4yNTU3MjkwODA1NjIyIDQxOC4yNzg0NTA2OTM0MTkyNCA4OTQuMDQ2MjQ1NDY0ODMzOFE0MTQuODY2MjYzNDQwOTA4MjYgODk0LjgzNjc2MTg0OTEwNTMgNDEwLjg3MjQ2NTQ2MTQ5Mjc3IDg5NS4wMzQ4NzcyMTg1NjU1UTQwNi44Nzg2Njc0ODIwNzcyIDg5NS4yMzI5OTI1ODgwMjU3IDQwMi43NzAyMzY4ODkxNDk0MyA4OTQuODE3MjI1NzUwNjA5Nkw0MDMuMTYzMjAyMTQ0NTk2IDg5My44MTI4MjAzMDA1OTg2UTQwOS4yMDE2NDYxMzg3MjQ3IDg5NC4yNDA1OTg0MzIwNzc1IDQxMy42MTk0NTk4NDc0MDI2IDg5My4wODcwNDU2NDM3Njc2UTQxOC4wMzcyNzM1NTYwODA1NSA4OTEuOTMzNDkyODU1NDU3OCA0MTkuNDgzNzExNjc2NDQ4IDg4OC40NzYwMDA1OTAyNTM0UTQyMC4zMTM4MjU1Nzc2MjcyIDg4Ni42NDUxNDQyNTc1MzEyIDQxOS42NDg2MzI3MTEwMjYxNSA4ODUuNDg3ODI5MDY3MDA0OVE0MTguOTgzNDM5ODQ0NDI1MDUgODg0LjMzMDUxMzg3NjQ3ODYgNDE3LjQ2MzA4ODI0OTg2MDQgODgzLjk5MDA4MDI4NjkxMjZRNDE1LjM4MjYwNzEyMDQ1NjEgODgzLjUyNDIyMzc5NTkyNzcgNDEzLjMzNDkwODU5MDM1MzA1IDg4NC43ODgzMzQ0NDM3MDA5UTQxMS4yODcyMTAwNjAyNSA4ODYuMDUyNDQ1MDkxNDc0MyA0MDkuNDk5ODI3MjMwOTg3MiA4ODguNTkzMjg4MTg0MTYxNlE0MDcuNzEyNDQ0NDAxNzI0MyA4OTEuMTM0MTMxMjc2ODQ4NyA0MDYuMzgxODU5OTAxMDI1MSA4OTQuNDQ5NTA0MDg5NDQ0NFE0MDQuNzEyMDYyODE2OTE1OTMgODk4LjUyOTIyNjgzNzExOTggNDA0LjU1MDcwNTQxNzA1NzIgOTAyLjA2NDM5NDk3ODczNzlRNDA0LjM4OTM0ODAxNzE5ODUzIDkwNS41OTk1NjMxMjAzNTU5IDQwNS45MzI5MTI5MjkzMTM2IDkwOC4wODc5NzM5MzA5MTFRNDA3LjQ3NjQ3Nzg0MTQyODcgOTEwLjU3NjM4NDc0MTQ2NiA0MTAuNzU3MjM2NTQ1NDg5MjYgOTExLjMxMTAwNDU5MjYzNDVRNDEyLjQzNzYyNTE1MDAwODA1IDkxMS42ODcyNzMyOTY4OTE1IDQxNC41NjM1MTA2NzU4NTQyIDkxMS41NzUwODI2OTU2OTEyUTQxNi42ODkzOTYyMDE3MDA0NSA5MTEuNDYyODkyMDk0NDkwOSA0MTguODM0NDIwMjkxMDQ4MTYgOTEwLjUxNDY4MTMyODgyODZRNDE5LjAzMDI5MjQxNTY5MzUgOTEwLjM5MDQ3OTQzMzU2NTYgNDE5LjIzODY4Njk1MzczMSA5MTAuNzczMjY0OTA0MTgzNFE0MTkuNDQ3MDgxNDkxNzY4NTMgOTExLjE1NjA1MDM3NDgwMTMgNDE5LjI1MTIwOTM2NzEyMzI0IDkxMS4yODAyNTIyNzAwNjQ0UTQxNS41ODMzOTE2NzA4OTg4MyA5MTMuNDAwMDMyNzY1MTMwNiA0MTIuMjAyODY1Mzk1MjgxNiA5MTMuODYxNTE2MzUwODIxUTQwOC44MjIzMzkxMTk2NjQ0MyA5MTQuMzIyOTk5OTM2NTExNSA0MDUuODYxNjU0NDM1NTEyMiA5MTMuNjYwMDUwMzE0NzI1M1pNNDM3LjEyNjYyMjczNzE4NjkgOTE5LjYzMzU1OTQyMDA4MjZRNDMzLjU1NzAxNzY4NTAzMzIgOTE5LjEwODU5ODY4NjY1NjcgNDMxLjQ3MTU3NDcyOTMyMjEgOTE3LjIyNzE0NjkzOTA3NTlRNDI5LjM4NjEzMTc3MzYxMTEgOTE1LjM0NTY5NTE5MTQ5NSA0MjguNTg1NjA4ODE1NTgxMyA5MTIuNjE3MTg0MDYwMTg3OFE0MjcuNzg1MDg1ODU3NTUxNSA5MDkuODg4NjcyOTI4ODgwNiA0MjguMDM1NjQyNTY3NTQ3IDkwNi43NzYwMDQ4ODc2MjE0UTQyOC4yODYxOTkyNzc1NDI0NCA5MDMuNjYzMzM2ODQ2MzYyMiA0MjkuMzA3NDY2MTY5MjUyOTYgOTAwLjY2NDAxMjU5OTgyUTQzMS4wMDg3ODEyOTExODA4IDg5NS44NTg0MTMwNjg0NTA0IDQzNC4zNzMyMDA1ODg4MTk5IDg5Mi43MDYzOTA0MTc4ODU2UTQzNy43Mzc2MTk4ODY0NTg5NiA4ODkuNTU0MzY3NzY3MzIwNyA0NDEuODM2OTQ5MzE5NDkxNzQgODg4LjE2ODA2Mzk3Njg1MVE0NDUuOTM2Mjc4NzUyNTI0NiA4ODYuNzgxNzYwMTg2MzgxMiA0NDkuNTg3MDExMTkyMjI3MiA4ODcuMzE4NjUxODQ1NTY2OFE0NTEuNDUyOTQxMTA1ODUzIDg4Ny41OTMwNjMxMzgwMzk1IDQ1My4xMTM2NjM0NTc4Mzc1NiA4ODguNDE3NDY5NzU0NzE1M1E0NTQuNzc0Mzg1ODA5ODIyMTUgODg5LjI0MTg3NjM3MTM5MSA0NTUuNzAyNTcyNTgxMDk3NCA4OTAuNTM4NzI3Mjk0ODMxOVE0NTYuNjMwNzU5MzUyMzcyNjUgODkxLjgzNTU3ODIxODI3MjkgNDU2LjIwNjAyNDIxMDU2MTggODkzLjU5NjUxODg5MjgzMDNRNDU1LjkxMDE0MDE1OTMzODYgODk1LjA0NDg4MDk0Mjk1MTYgNDU0LjgzOTk2OTU1NjI4OTM2IDg5NS44NDA2NDAyNTM1MjgyUTQ1My43Njk3OTg5NTMyNDAyIDg5Ni42MzYzOTk1NjQxMDQ5IDQ1Mi4wNjYxMjM4MTQ3MTIzIDg5Ni4zODU4NTAxMjMxNTE1UTQ1MC4yODEzMjEyODg2MzU0NyA4OTYuMTIzMzY5NzU2NDM4NiA0NDkuNjE5MTgzOTg1MTQyIDg5NC45ODk5NjgxNTQ0Nzk5UTQ0OC45NTcwNDY2ODE2NDg1NCA4OTMuODU2NTY2NTUyNTIxMyA0NDguOTA0NTU5MzMxMTU2NiA4OTIuNTIyNzM1NTc0NDU5MVE0NDguNzQ3MDgyNzQxNTk2MzMgODkxLjMzOTIyODQ0NTczNTEgNDQ4LjIwMDY3MTA1NjU0NjQgODkwLjI2NDI4NjkyNjE5MDVRNDQ3LjY1NDI1OTM3MTQ5NjU1IDg4OS4xODkzNDU0MDY2NDU5IDQ0NS45NTA1ODQyMzI5Njg2NSA4ODguOTM4Nzk1OTY1NjkyNVE0NDMuOTIyMzk5NTQ0MjQ1IDg4OC42NDA1MjI4MjE3MDA1IDQ0Mi4xMjU2NTg4MjMzNjYzIDg4OS44NjgxNjI3NDUyNjc4UTQ0MC4zMjg5MTgxMDI0ODc2IDg5MS4wOTU4MDI2Njg4MzUxIDQzOC45MTAzNjg4Mjg2ODEwNCA4OTMuNDE1MDg1OTU0MjAyMVE0MzcuNDkxODE5NTU0ODc0NSA4OTUuNzM0MzY5MjM5NTY5MiA0MzYuNDQ2NjkwODExNjQ0NjYgODk4Ljg5NTk0ODI2MTIwOTJRNDM0Ljk3OTIxNjAxOTM3Mjc2IDkwMy4yMzg2NDUzMTg4MDQ1IDQzNC45NDU3OTA1Mjc3MzU5NCA5MDcuMTI5MTgzNTUxMDQzUTQzNC45MTIzNjUwMzYwOTkxIDkxMS4wMTk3MjE3ODMyODE0IDQzNi42MDY0ODM4MDM1NTE4IDkxMy41ODk1NjE3Nzg2NDM5UTQzOC4zMDA2MDI1NzEwMDQ0IDkxNi4xNTk0MDE3NzQwMDY0IDQ0Mi4wMzI0NjIzOTgyNTU5IDkxNi43MDgyMjQzNTg5NTE3UTQ0NC4xNDE3NzQ0NzQ1Mjg1IDkxNy4wMTg0Mjg0Mjg3MDM0IDQ0Ni4zNDE3NjMwNDAzODMxNyA5MTYuNDMwMjY1NzcyNTM2OFE0NDguNTQxNzUxNjA2MjM3NzcgOTE1Ljg0MjEwMzExNjM3MDMgNDUwLjE2OTA3NzU0Mjc1NDM0IDkxNC45MjEwNzYzNTQzNTkyUTQ1MC4zNTUxOTQxNjkzNzE2IDkxNC43ODI2ODM0MzA3ODA3IDQ1MC42MzE5ODAwMTY1Mjg3IDkxNS4xNTQ5MTY2ODQwMTUyUTQ1MC45MDg3NjU4NjM2ODU3NCA5MTUuNTI3MTQ5OTM3MjQ5OCA0NTAuNzEwNzE4MzExMzA4OCA5MTUuNzQ2NjcwMjQ4Mzc3MlE0NDcuMTA1MzA1OTQzNzkxNzMgOTE4LjI4MzA3NzQ4MzA2MDcgNDQzLjYxNjgyMTAxMDE0NDggOTE5LjE3OTA0MDU3ODEyNThRNDQwLjEyODMzNjA3NjQ5NzkgOTIwLjA3NTAwMzY3MzE5MDggNDM3LjEyNjYyMjczNzE4NjkgOTE5LjYzMzU1OTQyMDA4MjZaTTQ2MC4zMDI3NzkxMDk4NDcxNyA5MjIuMjEyOTI3NjQ4NTk1OFE0NTguODI5OTQ1MzAzNzMzNCA5MjIuMTE2MzAxNjcwODg2IDQ1OC4zNDk3MzY5MjE0NDEwNCA5MjEuOTIwNDQ0ODEwOTdRNDU3Ljg2OTUyODUzOTE0ODYzIDkyMS43MjQ1ODc5NTEwNTQxIDQ1Ny44ODU2MzI4Njg3NjY5NSA5MjEuNDc5MTE1NjUwMDM1MlE0NTcuOTA3MTA1MzA4MjU4IDkyMS4xNTE4MTkyNDg2NzY1IDQ1OC40Nzc5MjAzMzIyNjM0IDkxOS4zNDAzMDE1OTUzMzQ1UTQ1OS4wNDg3MzUzNTYyNjg4IDkxNy41Mjg3ODM5NDE5OTI1IDQ1OS41MTU2MDI2MTQzMTk0NSA5MTUuNDIyODI5NzcyNjUyNkw0NzAuMjcwNzk4MDMwNDY5OSA4NzIuOTg1ODgzNzUxOTkyNlE0NzEuMTYxNTg3NjY3NTg4OTUgODY5LjQyODU2ODIxNjAyOTggNDcwLjExMDY0MzQxMTczMTMgODY4LjUzNzg1NzcyOTM1MDlRNDY5LjA1OTY5OTE1NTg3MzY2IDg2Ny42NDcxNDcyNDI2NzIgNDY1LjQyODUzMjUzMzk0MDM3IDg2OS4xMzQ2MjQ2MjUyNzU3UTQ2NS4wOTA0OTk5MTI4MzYyIDg2OS4yNzY4MDAzODY0NjM4IDQ2NC45NTkwNjAzNzEzOTM1NSA4NjguNzc1MTE5NTY0NjgwNFE0NjQuODI3NjIwODI5OTUwODMgODY4LjI3MzQzODc0Mjg5NjkgNDY1LjE2MDI4NTM0MTE4MjIgODY4LjIxMzA4NzA4MjA0ODNMNDc3LjQ5MzEwNzkwMTYxMTIgODYzLjEwNTQ5NTg5OTAxNzZRNDc3LjgzMTE0MDUyMjcxNTQgODYyLjk2MzMyMDEzNzgyOTMgNDc4LjE4MDU2MDU4OTY4OTEgODYzLjI3Mzg2MDk4MzQ0NTVRNDc4LjUyOTk4MDY1NjY2MjkgODYzLjU4NDQwMTgyOTA2MTggNDc4LjQzMjA1MjIyNjcwNDkgODYzLjgyNDUwNjAyMDIwOEw0NjguMTYxMTMwODUwNDcxNSA5MDUuMTQyNzU1MTg1NDc2N0w0NjQuMzI2OTYxOTAzODYwNSA5MjAuOTk3NzYzMTE2Mzc0OVE0NjMuODIxMjE1NDI0NDUyMyA5MjIuNDQzNzU2MzczMTI0OSA0NjAuMzAyNzc5MTA5ODQ3MTcgOTIyLjIxMjkyNzY0ODU5NThaTTQ4MC45OTg5MDgzODU5MDcwNCA5MjMuNjUyODgzNTQ2NzQ2MVE0NzguOTUzMzA1ODc3NDE1NyA5MjMuNTE4NjgwNzk5OTI2OSA0NzcuNDc2NDg1NTY0MTE3NCA5MjIuMjMwMjM3MjU3NDE5M1E0NzUuOTk5NjY1MjUwODE5MTMgOTIwLjk0MTc5MzcxNDkxMTcgNDc0LjMyMTY5OTExODE3MjI2IDkxNy43MDkwMTEzNzQ5MzFMNDcwLjEwMTk3NjA2NjAwMzcgOTA5LjM3ODg5OTE2OTAyNDNRNDY5LjI5ODUzNjkzOTk3NzM0IDkwNy44NDcwMTYxNTQzMSA0NjguNTgzNTkyNDc2NDExNSA5MDcuNDcxNDA2NzY0MDk2NVE0NjcuODY4NjQ4MDEyODQ1NyA5MDcuMDk1Nzk3MzczODgzIDQ2Ni4xMTgxMzMyNDY0NzYzNiA5MDcuNDc0MDExNjY4NTkyOEw0NzQuNDk5MTYzMzQ1NzM0MyA5MDQuOTgzMzMwOTQzMzAyNUw0NzkuNTMzMDYxNzQzNjc0NzUgOTE0LjY4MTY3Nzk2MzI0NDJRNDgxLjA2MzQ4NDAwNTI2MDYgOTE3LjY1ODI1MTc4MjQ2MDMgNDgyLjE5NjI1MjM2MTQ1NzkgOTE4LjU1NDMzMDM3OTAxMlE0ODMuMzI5MDIwNzE3NjU1MTcgOTE5LjQ1MDQwODk3NTU2MzYgNDg0LjM5MjczNDAyMjA3MDY3IDkxOS41MjAxOTQ0MDM5MDk2UTQ4NS4yOTI3OTkxMjU4MDY5IDkxOS41NzkyNDM2MTI1MTAxIDQ4Ni41NjA0MjE0NTQ5NDc0NiA5MTkuMDQ2MDg0NTA4MDU0M1E0ODcuODI4MDQzNzg0MDg4MSA5MTguNTEyOTI1NDAzNTk4NCA0ODkuMzg2NzY3MzQ4MTY2MiA5MTcuMzAwMzY1Nzc1ODczN1E0ODkuNzM1NTM2MTg5MDE1OSA5MTYuOTk0NTQxODE0MDA2MiA0OTAuMDM4Njc2MDk1OTQ3MDQgOTE3LjM4NDIyMjcwNTAyNTZRNDkwLjM0MTgxNjAwMjg3ODIgOTE3Ljc3MzkwMzU5NjA0NTIgNDg5Ljk5ODQxNTI3MTkwMTI1IDkxNy45OTc5MDM0NTc1NzMxUTQ4NC4xOTAwNDgyOTkxNTM1NSA5MjMuODYyMjM5ODMxNzg0MSA0ODAuOTk4OTA4Mzg1OTA3MDQgOTIzLjY1Mjg4MzU0Njc0NjFaTTQ2Ni4xMTgxMzMyNDY0NzYzNiA5MDcuNDc0MDExNjY4NTkyOCA0NjYuMjA0MDIzMDA0NDQwNjcgOTA2LjE2NDgyNjA2MzE1ODJRNDcxLjE4MzI1NDQ1MzE2NTk0IDkwNS40MjMxOTkzNTExMDg5IDQ3NC40NjI5NjgxNzkzMTMyIDkwNC4yODI0NTc5ODA1NDI2UTQ3Ny43NDI2ODE5MDU0NjA0IDkwMy4xNDE3MTY2MDk5NzY0IDQ3OS40NTkwMzQzMzQyMjEgOTAxLjQwNTM1MjQ5NDg1MzFRNDgxLjE3NTM4Njc2Mjk4MTYgODk5LjY2ODk4ODM3OTcyOTkgNDgxLjU5MjYzODU3OTkyOTE0IDg5Ny4wNjY3MjE0OTg0NzkyUTQ4MS45NTA4NDExODgyNzYzIDg5NS4zNjQ1MTk3MjA5NjQ4IDQ4MS40NDI0ODk4MDQzNzE5IDg5NC4zNDUwNTM3NDc3Nzk1UTQ4MC45MzQxMzg0MjA0Njc2IDg5My4zMjU1ODc3NzQ1OTQzIDQ3OS41NDMxMjg3MTQ2OTM0NyA4OTMuMjM0MzI5OTA2NzU3MlE0NzUuOTQyODY4Mjk5NzQ4NiA4OTIuOTk4MTMzMDcyMzU1NCA0NzIuODUzNTY0MTczMjA0NCA4OTYuMjQ2ODYxNDQxMDczOVE0NjkuNzY0MjYwMDQ2NjYwMiA4OTkuNDk1NTg5ODA5NzkyNSA0NjguMTYxMTMwODUwNDcxNSA5MDUuMTQyNzU1MTg1NDc2N0w0NjUuMTY4NjExMDAyNTE3NCA5MDEuOTA1OTA3MTg3ODcxNVE0NjcuMzY4NTg2MjQ1MDcxIDg5OC40MzQ0ODE0MDk4NzMyIDQ3MC41MDIxMzc3MDI4NDU1IDg5NS43NjM4ODk4NTM0MDUxUTQ3My42MzU2ODkxNjA2MiA4OTMuMDkzMjk4Mjk2OTM2OCA0NzcuMjY2ODU1NzgyNTUzMyA4OTEuNjA1ODIwOTE0MzMzMlE0ODAuODk4MDIyNDA0NDg2NiA4OTAuMTE4MzQzNTMxNzI5NSA0ODQuNDE2NDU4NzE5MDkxOCA4OTAuMzQ5MTcyMjU2MjU4NVE0ODYuODcxMTgxNzI5MjgxNDMgODkwLjUxMDIxNTU1MjQ0MTcgNDg3LjkxOTQ0MTkzMDIwMjY1IDg5MS40NDE4MzgwODkyOTA0UTQ4OC45Njc3MDIxMzExMjM5MyA4OTIuMzczNDYwNjI2MTM5MSA0ODkuMjE5ODQ0OTk0MjYzOCA4OTMuNTQwNDcwNDcwMzg1M1E0ODkuNDcxOTg3ODU3NDAzNjMgODk0LjcwNzQ4MDMxNDYzMTcgNDg5LjE2NzQ2NjM0Nzc4NDE3IDg5NS41OTE0NDEwODg3NDk1UTQ4OC41OTE5MzQ0NDAwMzAwNiA4OTguMTAxMTQ3NjQ5OTE1IDQ4NS42MzgxMzU1MTI1NTMxNiA5MDAuNTM3MDAzMTI1MTA5OFE0ODIuNjg0MzM2NTg1MDc2MyA5MDIuOTcyODU4NjAwMzA0NiA0NzcuNzE3MTQzODA4MzQ0NyA5MDQuNzgzNTY2NzI2NjQyMlE0NzIuNzQ5OTUxMDMxNjEzMSA5MDYuNTk0Mjc0ODUyOTc5OCA0NjYuMTE4MTMzMjQ2NDc2MzYgOTA3LjQ3NDAxMTY2ODU5MjhaTTQ5MS42MDE3OTQzNTcyMDg4NiA5NDYuNjQ4NTYxMjI3OTMxNlE0ODkuNzE2NDAwNzYzOTE2NzQgOTQ2LjY5NjM4Mzc5OTcyNTQgNDg4LjMzOTkyNDUwODkxODk1IDk0NS43ODc5OTQ1MDAyMzU4UTQ4Ni45NjM0NDgyNTM5MjEyIDk0NC44Nzk2MDUyMDA3NDYxIDQ4Ny4yMjY4ODYyODIwNzU5NSA5NDIuMzMwMTA1NTYyNTE4N1E0ODcuODAxNTg0OTEwMTc5MyA5MzkuMTE2NDk5ODc5MzU2IDQ5MS40MDg0MjQ4Mjc3ODE3IDkzOS4wMjUwMTMyMjAyNzIxUTQ5My4xMjk4NzExNTIwOTE5IDkzOC45ODEzNDkxMzI5ODIgNDk0LjYxNzg3MjAyNjQ0MDY0IDkzOS40MzU3NjQ1NzkzOTM0UTQ5Ni4xMDU4NzI5MDA3ODk0IDkzOS44OTAxODAwMjU4MDUgNDk3LjYyMzQyNDc1OTk5ODE2IDkzOS44OTI3MDA4NjEzOTAzUTQ5OS4xNDA5NzY2MTkyMDY5IDkzOS44OTUyMjE2OTY5NzU1IDUwMC45MTUyODcxODY0ODE0IDkzOC43MDE4NDc0ODQ1NjAxUTUwMi42ODc1MTg1MTE1MDQgOTM3LjQyNjQ5OTYzNzY1MzcgNTA1LjAyOTg0ODM4Njc5MjggOTM0LjM3MzEyNDMzMjMwMjRRNTA3LjM3MjE3ODI2MjA4MTY2IDkzMS4zMTk3NDkwMjY5NTExIDUwOS44OTc2MTAxNzk5NTI5IDkyNy40MDA0NTI0NTM4MTQ5UTUxMi40MjMwNDIwOTc4MjQxIDkyMy40ODExNTU4ODA2Nzg3IDUxNC42NTg0NDc0MzE1OTkxIDkxOS40NDYxNzYyMDM2ODc2UTUxNi44OTM4NTI3NjUzNzQyIDkxNS40MTExOTY1MjY2OTY3IDUxOC40ODkwNjMzNDAxMTA4IDkxMi4wMDc2NTMwNDY0MDMyUTUyMC4wODQyNzM5MTQ4NDc0IDkwOC42MDQxMDk1NjYxMDk2IDUyMC40NDQyNDAyNzMyNTY1IDkwNi42MjYzNDYxMjcwNjdRNTIxLjExMzM4Nzk4OTM2MjIgOTAzLjkwMjUwMzAwODU5ODIgNTIwLjczODcxMDUwMDczMDYgOTAyLjA2NjQxMzIwMTU1OVE1MjAuMzY0MDMzMDEyMDk4OCA5MDAuMjMwMzIzMzk0NTIgNTE5LjY3NjAxNTY4MTI2NjYgODk4Ljk3NjM2NTk5NzkyNTNRNTE4Ljk4Nzk5ODM1MDQzNDMgODk3LjcyMjQwODYwMTMzMDcgNTE4LjM0NTEyNjMyMTM1MTQgODk2LjYzMTM1ODg1MjU5MlE1MTcuNzAyMjU0MjkyMjY4NCA4OTUuNTQwMzA5MTAzODUzNCA1MTcuNjY2OTA3MTczOTg2IDg5NC4xNDY3NTczMTc1MDdRNTE3LjYyNTMyMjMyODk0OCA4OTIuNTA3Mjg0NjI3Njg3NyA1MTguNzA1OTc1ODY2NDI3MSA4OTEuNDU0NTQ0NDI2MTQ5OVE1MTkuNzg2NjI5NDAzOTA2MyA4OTAuNDAxODA0MjI0NjEyMiA1MjEuNjcyMDIyOTk3MTk4NCA4OTAuMzUzOTgxNjUyODE4M1E1MjMuNjM5MzkwMjI0OTgxNSA4OTAuMzA0MDc5ODM4NzcyNiA1MjQuNjU3MzgxMzM2MDI5NSA4OTEuNjMxNjkzOTAwODUwN1E1MjUuNjc1MzcyNDQ3MDc3NSA4OTIuOTU5MzA3OTYyOTI4NiA1MjUuNzQxOTA4MTk5MTM4NSA4OTUuNTgyNDY0MjY2NjM5NVE1MjUuODEwNTIzMTkzNDUxMyA4OTguMjg3NTk0MjA0ODQxMiA1MjQuNTYwODgwNzE1ODE5OCA5MDIuMzc5NTk2NjA5MzAwM1E1MjMuMzExMjM4MjM4MTg4MyA5MDYuNDcxNTk5MDEzNzU5NCA1MjEuMTM1NTMyOTAxOTI1OSA5MTEuMjQzMzAxNzgwMDQzMVE1MTguOTU5ODI3NTY1NjYzNCA5MTYuMDE1MDA0NTQ2MzI2NyA1MTYuMDkwNDY1MTk5NjA1NyA5MjAuOTI3MzQxMzIzNDg4UTUxMy4yMjExMDI4MzM1NDggOTI1LjgzOTY3ODEwMDY0OTQgNTEwLjAxNTUyODk2MDUxODg1IDkzMC40MzI0MzczMDg4NTQ2UTUwNi44MDk5NTUwODc0ODk3IDkzNS4wMjUxOTY1MTcwNTk2IDUwMy40OTg0OTYyOTQwNzI2NSA5MzguNjc3MzM4MTcwODcwNlE1MDAuMTg3MDM3NTAwNjU1NiA5NDIuMzI5NDc5ODI0NjgxNSA0OTcuMTI0MDIwNDQ2Mjk2NjQgOTQ0LjQ1NzgzMTg5MjUyOFE0OTQuMDYxMDAzMzkxOTM3NzMgOTQ2LjU4NjE4Mzk2MDM3NDUgNDkxLjYwMTc5NDM1NzIwODg2IDk0Ni42NDg1NjEyMjc5MzE2Wk01MDYuNTMwNzY2MzA3OTg2MyA5MzMuNzE5ODU2MDkxOTZRNTA2LjU1MDYyMDEyMzc0OTYgOTE1LjA5OTM2NTYwOTAwMDEgNTAzLjkxOTcxNzE2ODc3OTIgOTA1LjE1ODg4MDIyNjQwOFE1MDEuMjg4ODE0MjEzODA4OCA4OTUuMjE4Mzk0ODQzODE1OCA0OTYuOTQ0MjExNTg1Nzg3OCA4OTUuMzI4NTk0NjgzMTY2OFE0OTUuODc4NTU0MzM3NDA1MyA4OTUuMzU1NjI0ODMyNDQxNSA0OTQuODcxNTU3NDY1NDA5NDcgODk2LjA3ODM5MTI1Mzc2MzZRNDkzLjg2NDU2MDU5MzQxMzYgODk2LjgwMTE1NzY3NTA4NTUgNDkzLjE2MDA2NTc1OTAyNTUgODk4LjEzMTQ0OTAwNzIwODFRNDkzLjAwNDQzNTQ1OTA1MTE0IDg5OC40NjM1MDIwMjk2NzU3IDQ5Mi41NTA0NjE2MDU5NzMgODk4LjM1MTk3NzQxMDMyNDdRNDkyLjA5NjQ4Nzc1Mjg5NDg2IDg5OC4yNDA0NTI3OTA5NzM4IDQ5Mi4xNzAxNDQ0MTgzNzgyIDg5Ny45MTA0NzkwMTA3NTgxUTQ5My42NDg2MzIyNjgxMzQwNyA4OTQuNzU1OTc1Mjk3MzE1MiA0OTYuMTQ0MDcxNjA3ODExOTUgODkyLjg4ODA5ODgyODcwNVE0OTguNjM5NTEwOTQ3NDg5OSA4OTEuMDIwMjIyMzYwMDk0NyA1MDAuODUyNzk5MDc4NzQ1OSA4OTAuOTY0MDgyODE5MjkzNFE1MDMuNjM5OTAyNjUxNDM4NiA4OTAuODkzMzg4NTgyNzI4NiA1MDUuNzk4ODQ1MzI1MjcxMDMgODkzLjU0NTQ5Nzg0MzUwNjdRNTA3Ljk1Nzc4Nzk5OTEwMzQ2IDg5Ni4xOTc2MDcxMDQyODQ5IDUwOS40MzA5NDkwMTg4MTQ5IDkwMC45MTc3NzA0MDc2MDQzUTUxMC45MDQxMTAwMzg1MjYyNiA5MDUuNjM3OTMzNzEwOTIzNyA1MTEuNTkyODgxODMxNjEwNCA5MTEuNzcyNDQxMjIzMTA4NFE1MTIuMjgxNjUzNjI0Njk0NSA5MTcuOTA2OTQ4NzM1MjkzMiA1MTIuMDUwNjAwMjg1OTAzNyA5MjQuOTY3MDc3NTEyNzc1NVpNNTM2LjYwODU5OTkxNDQxNDkgODkxLjg2MDQ1MTcwMzU0NVE1MzYuMzA0MzU5Njc0Nzk2IDg5Mi4xMzUyOTMyNTE3MDggNTM1Ljk4MTIyMjU5NTYyMTggODkxLjc1MzEyNjQ5NzQ0NjZRNTM1LjY1ODA4NTUxNjQ0NzcgODkxLjM3MDk1OTc0MzE4NSA1MzUuOTY5NzkxNTc1MDE4NSA4OTEuMTc3Nzc3NjE5MTQwNlE1MzguMjYyMzI3NTE2MjM2MiA4ODguMzMzMjM1NjU5ODM5NCA1MzkuNDgyMDkyMjE1NDg0NSA4ODUuNDYzMjYwMjEwNzM0UTU0MC43MDE4NTY5MTQ3MzI4IDg4Mi41OTMyODQ3NjE2Mjg2IDU0MC45Njc4Mzg4OTA4ODk3IDg4MC4wOTg3MDcxMjQzNjAyUTU0MS4zMDA1NDg2NTMyNjEzIDg3Ny40MzMzNDQ4MTk5MDI4IDU0MC43NTA2MzMyNjQ3NTk1IDg3Ni4zNzIwMDQ1OTg1MzY5UTU0MC4yMDA3MTc4NzYyNTc2IDg3NS4zMTA2NjQzNzcxNzEyIDU0MC4wMjI0NjczOTAxMTY4IDg3NS4xNjIyNzcxNjY4Mzc2TDU0Mi41MjM1ODE2Nzc2MzQyIDg3My42OTg0Nzk1OTg2MDA0UTU0Mi43NjIwMjMyOTk3NDEgODc1LjQwNTg2MTY4NjEzODkgNTQyLjEwNTQ3OTU4MTY2OCA4NzYuMzMwNDc4MDA5OTUwNFE1NDEuNDQ4OTM1ODYzNTk0OSA4NzcuMjU1MDk0MzMzNzYxOSA1MzkuODk3NDA2ODA1MzQxOCA4NzcuMzk2OTQ0ODkzODQ2N1E1MzcuNjkyNjAyMzU0MTQgODc3LjU5ODUyMjAwNTU0NTkgNTM2LjYxNTQwMTMyNjE2NzYgODc2LjE3MzY3OTU3NzI5ODFRNTM1LjUzODIwMDI5ODE5NTIgODc0Ljc0ODgzNzE0OTA1MDIgNTM1LjYzMzg2MjE5MTUxNDQgODczLjA5MzI1MTIwOTgyMzJRNTM1LjY1NTMzMDQ3OTY2NjkgODcxLjUyNjc5MDUxMzY2NjUgNTM2LjcwNTIzOTY4MDQyOTMgODcwLjQwMTUyNjI0Njg1ODZRNTM3Ljc1NTE0ODg4MTE5MTYgODY5LjI3NjI2MTk4MDA1MDggNTM5Ljc5NjYzNDQ4NDE1NjIgODY5LjA4OTYxNjUwNjI1NTJRNTQyLjU3MzA1NDkwNDE4OCA4NjguODM1Nzc4NjYxODkzMiA1NDQuMTYyODQyMjI1OTAzMiA4NzAuOTEzNjY0MTkwOTEzOVE1NDUuNzUyNjI5NTQ3NjE4MyA4NzIuOTkxNTQ5NzE5OTM0NiA1NDUuMjEyNzM1MTkyMDAxNCA4NzYuOTkzMzI2MDg2MDk2N1E1NDQuODIxMjI4MDQ2NzE4MSA4ODAuODE2ODUxOTY2MTE3OCA1NDIuNTQwMzU1NDE4Mjc5NyA4ODQuNjg5NjAyNTQ1ODUzMlE1NDAuMjU5NDgyNzg5ODQxMiA4ODguNTYyMzUzMTI1NTg4NSA1MzYuNjA4NTk5OTE0NDE0OSA4OTEuODYwNDUxNzAzNTQ1Wk01NTYuNDcxMzEzMjk0OTM2OSA5MjAuMzk1NTEwNjMyMjQzOFE1NTIuOTgxMzUzMjk0Mzc4OCA5MjAuODk4MzU3NzIwODM1MiA1NTAuMzEyNjE1MTEzMjQ5MiA5MTkuNjI1OTQ0MDYxNDUzM1E1NDcuNjQzODc2OTMyMTE5NyA5MTguMzUzNTMwNDAyMDcxNiA1NDcuNjI5Mzk0OTQyMTkxNCA5MTUuOTUzMDU5OTc0ODQ5NVE1NDcuNjc0MDgwNTExODU3IDkxNC41MzgyMjU5OTE3MDM4IDU0OC40OTYzNDc3ODMxMzEzIDkxMy42MzI3MDU5NTYyNTk1UTU0OS4zMTg2MTUwNTQ0MDU4IDkxMi43MjcxODU5MjA4MTU0IDU1MC40NTQ4ODExMDEwOTkxIDkxMi41NjM0NjgyNjQwNjQ3UTU1MS44MzQ2MzI3MjkyMjY4IDkxMi4zNjQ2NjgyNTIyOTYgNTUyLjc0MDE1Mjc2NDY3MDkgOTEzLjE4NjkzNTUyMzU3MDRRNTUzLjY0NTY3MjgwMDExNTIgOTE0LjAwOTIwMjc5NDg0NDggNTU0LjUwNTExMzMzMDA5OTQgOTE1LjA4NjY0OTc2NTg5MjhRNTU1LjM2NDU1Mzg2MDA4MzYgOTE2LjE2NDA5NjczNjk0MDkgNTU2LjUxMzU1OTQ3Njk2MjEgOTE2Ljk1MTI4MTY1MzE5NzNRNTU3LjY2MjU2NTA5Mzg0MDYgOTE3LjczODQ2NjU2OTQ1MzYgNTU5LjQ0ODEyNjAyNDM1ODcgOTE3LjQ4MTE5NTk2NTk4ODNRNTYxLjE1MjUyNTA5NDM5ODYgOTE3LjIzNTYxOTQ4MDg2MjMgNTYxLjkxMDgyMzE5ODc1NTIgOTE2LjE3MzYyMjc4MzYzMTZRNTYyLjY2OTEyMTMwMzExMiA5MTUuMTExNjI2MDg2NDAwNyA1NjIuNzEzMTA5OTA0ODgwNCA5MTMuMTE2OTY0OTYxNTY5MVE1NjIuNjYzNTQ1NTU5OTM0IDkxMC40NzMwMDg5NTI5MTI4IDU2MS4yNjQxNjE4NTA2MDU3IDkwOC44MTA1ODQ3NDg5MDY0UTU1OS44NjQ3NzgxNDEyNzc0IDkwNy4xNDgxNjA1NDQ5IDU1Ny43NDY5ODAyODk5MzQxIDkwNS45NjIwNTg4MzcyNjg2UTU1NS42MjkxODI0Mzg1OTA5IDkwNC43NzU5NTcxMjk2MzczIDU1My42MjE0MzMyNTk2MjU1IDkwMy40OTExNTIzODQwMTg4UTU1MS42MTM2ODQwODA2NiA5MDIuMjA2MzQ3NjM4NDAwNCA1NTAuMjgzNzY4MTEzNDcwNCA5MDAuNDUxMDY3NDU1NTc2NVE1NDguOTUzODUyMTQ2MjgwOCA4OTguNjk1Nzg3MjcyNzUyNyA1NDkuMDY2NjExNTIyMjkwNyA4OTYuMDI4NDQzMDI3NDE3N1E1NDkuMTU2Njc5NjI5NTE5MSA4OTMuNzc4NjAyMjAyODEyNCA1NTAuNTE2Nzk5MTc2NDQ1OSA4OTEuNzE4NTc3OTc1MjY4NVE1NTEuODc2OTE4NzIzMzcyOCA4ODkuNjU4NTUzNzQ3NzI0OCA1NTQuMjI5MjE4NzQxNDQzIDg4OC4xNTk3NzAwMzI1MTIxUTU1Ni41ODE1MTg3NTk1MTMzIDg4Ni42NjA5ODYzMTcyOTk0IDU1OS41MDMzNDU3MzY3MjQ3IDg4Ni4yMzk5OTgwNTcwODMzUTU2Mi45OTMzMDU3MzcyODI4IDg4NS43MzcxNTA5Njg0OTIgNTY1LjI4NDc3Mjk0Mzk3MjkgODg2LjY5MTExMjcyOTA3OThRNTY3LjU3NjI0MDE1MDY2MyA4ODcuNjQ1MDc0NDg5NjY3NSA1NjcuNjI1MTA3NTI3NzEyMSA4ODkuNzA5MjAzMzU2NjM3OVE1NjcuNjczMjc3OTM2ODY0IDg5MS4xOTM1MDUwODE5MjIyIDU2Ni43Njk4NDg4MDUxMTE1IDg5Mi4xMTA3MTkyMzU3MDU4UTU2NS44NjY0MTk2NzMzNTg5IDg5My4wMjc5MzMzODk0ODk0IDU2NC44MTEzMTU0ODcxNDM3IDg5My4xNzk5NTY5Mjc5MDA4UTU2My4xODgwNzgyNzc1ODE5IDg5My40MTM4MzkyOTQ2ODc1IDU2Mi4zMDAwOTk0MTk2NDY2IDg5Mi43MTMzMTQ4MTQxMzAyUTU2MS40MTIxMjA1NjE3MTE0IDg5Mi4wMTI3OTAzMzM1NzI5IDU2MC43NjcyNzg4MDEyNjE4IDg5MC45ODcyNjk5MjcxNTQ2UTU2MC4xMjI0MzcwNDA4MTIyIDg4OS45NjE3NDk1MjA3MzY0IDU1OS4yMzQ0NTgxODI4NzcgODg5LjI2MTIyNTA0MDE3OTJRNTU4LjM0NjQ3OTMyNDk0MTcgODg4LjU2MDcwMDU1OTYyMTkgNTU2LjU2MDkxODM5NDQyMzcgODg4LjgxNzk3MTE2MzA4NzJRNTU1LjAxODg0MzA0NTMzOTggODg5LjA0MDE1OTQxMTUzNDUgNTU0LjMyNDE2NTYyMzk1MjIgODg5Ljk2ODcxOTE5OTcwODlRNTUzLjYyOTQ4ODIwMjU2NDYgODkwLjg5NzI3ODk4Nzg4MzIgNTUzLjU0OTcyMDI3Nzg4MTEgODkyLjA2ODYyNzM4OTU5NDRRNTUzLjQ4MzA0MDQwNzMzMTMgODk0LjQ4MDc5MTkzNTE1NTggNTU0Ljg3NjU3NzA1NzQ5IDg5Ni4xMDI2MzUyMDg5MjMyUTU1Ni4yNzAxMTM3MDc2NDg2IDg5Ny43MjQ0Nzg0ODI2OTA2IDU1OC4zOTM3NTg2MTgxNjE1IDg5OC45NTExNjExMjA1NjFRNTYwLjUxNzQwMzUyODY3NDQgOTAwLjE3Nzg0Mzc1ODQzMTQgNTYyLjU3NzQyNzc1NjIxODIgOTAxLjUzNzk2MzMwNTM1ODNRNTY0LjYzNzQ1MTk4Mzc2MiA5MDIuODk4MDgyODUyMjg1MSA1NjYuMDEzNzk1OTQwMzYwMyA5MDQuNjg4MDk2OTA2MTc4M1E1NjcuMzkwMTM5ODk2OTU4NyA5MDYuNDc4MTEwOTYwMDcxNiA1NjcuMzU4NTQyMzgxNDI2OSA5MDkuMTMzNzYxMDg3MDY3M1E1NjcuMjU2NzgwMTU1ODU5MSA5MTEuMzAyNDQwMDUxMTk0NSA1NjUuOTE0NTUwMjcwMzg5OSA5MTMuNzc0MTIwNjQwMjk4NFE1NjQuNTcyMzIwMzg0OTIwNyA5MTYuMjQ1ODAxMjI5NDAyMyA1NjIuMTg1NjM0OTc5NzI5NyA5MTguMDgwOTI2NTA0ODY2N1E1NTkuNzk4OTQ5NTc0NTM4NyA5MTkuOTE2MDUxNzgwMzMxMSA1NTYuNDcxMzEzMjk0OTM2OSA5MjAuMzk1NTEwNjMyMjQzOFpNNjIyLjc1MTM0OTAwODY1NTYgOTA2LjA5MjMxMTM2OTY2MjhRNjE1LjgzMzgwNjU2NjkxNjggOTA4LjE0NjE1MjI5OTkwNTkgNjEwLjgyMTgzOTA0NzE2OSA5MDcuMTEwODUzOTk0NTg4NlE2MDUuODA5ODcxNTI3NDIxMSA5MDYuMDc1NTU1Njg5MjcxNCA2MDIuNDg4NTU4NDI0OTE3MSA5MDIuOTU1ODQ1NTYyNDkxM1E1OTkuMTY3MjQ1MzIyNDEzIDg5OS44MzYxMzU0MzU3MTExIDU5Ny4zMTQyOTIxNDc4NjQzIDg5NS40Njc4NTQ0NzcxNDk3UTU5NS40NjEzMzg5NzMzMTU2IDg5MS4wOTk1NzM1MTg1ODgzIDU5NC45MTcwOTQ1NTczMzI5IDg4Ni4zODU1MDE2MDQwMjUzUTU5NC4yNjcxODAwNjIwNjE0IDg4MC4xNjMxMjE0MjA0NTkyIDU5NS43MDg0MDcyNTAxNjUxIDg3NC42NDU3MTE3NzUzMjA1UTU5Ny4xNDk2MzQ0MzgyNjg5IDg2OS4xMjgzMDIxMzAxODE2IDYwMC4yNjg3MDA0NDI0MjA0IDg2NC42NTI0MTg3MjQ0NDUyUTYwMy4zODc3NjY0NDY1NzE3IDg2MC4xNzY1MzUzMTg3MDg3IDYwNy42MzAxMTY2NDI3MDYzIDg1Ny4wMzUxMzQwNjg3MzE4UTYxMS44NzI0NjY4Mzg4NDEgODUzLjg5MzczMjgxODc1NSA2MTYuNzQ2MTg5OTIyNzkzNCA4NTIuNDQ2NzA4NTI2OTkyN1E2MTkuOTY5MTM1ODMzMTQ4OSA4NTEuNDg5ODA1MzY2MzExMiA2MjMuNDgwNzQyMDkzNjYyOCA4NTEuMjE3MDM5MDM1NjkxMlE2MjYuOTkyMzQ4MzU0MTc2NyA4NTAuOTQ0MjcyNzA1MDcxMiA2MjkuMTAzNzUwNzIwNjg5NyA4NTEuNDI5MzgzMDQ5OTIzNlE2MjkuNzQ3MzY2MTg0NDc1NSA4NTEuNTgwNDQzMDg2OTE1IDYyOS45MTkzMzEwMjcyMzM1IDg1MS44NzE1Mzc3MzI3ODY3UTYzMC4wOTEyOTU4Njk5OTE3IDg1Mi4xNjI2MzIzNzg2NTg1IDYzMC4yNjk0MTc1NDk0MzQxIDg1My4wNTA2NjQyODUzNTU5TDYzMi4xMDk2MjYyMjAxODc1IDg2My4yODIwNzQ3NDc2NTdRNjMyLjIwMjk4MjYyNjEwNzcgODYzLjU5NjUwODQ5NTAwODcgNjMxLjgwOTk0MDQ0MTkxNzkgODYzLjcxMzIwNDAwMjQwODlRNjMxLjQxNjg5ODI1NzcyODIgODYzLjgyOTg5OTUwOTgwOTEgNjMxLjI0NDkzMzQxNDk3MDIgODYzLjUzODgwNDg2MzkzNzNRNjI4LjM5Mzk4MjY4ODIzNjMgODU3Ljk2OTkxOTUyMTgxMjQgNjIzLjkyMzAzODk3MTMyNzUgODU1Ljg3NTg0MTYxNDg5NjNRNjE5LjQ1MjA5NTI1NDQxODcgODUzLjc4MTc2MzcwNzk4MDMgNjE0LjE4NTMyOTk4NjI3NjcgODU1LjM0NTQ4MzUwNzE0MjdRNjA5LjU0NzQzMjIxMjgzODEgODU2LjcyMjQ5MDQ5NDQ2NDkgNjA2LjQ0MjQ3MDA1NTE0MDEgODYwLjM4MTU3NjQ0NTgwMDZRNjAzLjMzNzUwNzg5NzQ0MjIgODY0LjA0MDY2MjM5NzEzNjUgNjAyLjE3MTQxMDIzODI3MTIgODY5LjQ3NjM4NTE4NzA5NTNRNjAxLjAwNTMxMjU3OTEwMDMgODc0LjkxMjEwNzk3NzA1MzkgNjAxLjg5NzIwOTIyMTU3IDg4MS42NjE0MDgxMTcwMDU1UTYwMi42NDI5MTQ0MTg0NzUxIDg4Ny4zNDIxMjAzNzUxMDQgNjA0LjYyODUyODIxNzM2MjkgODkyLjAxMzE2NTUzMDI3NzFRNjA2LjYxNDE0MjAxNjI1MDggODk2LjY4NDIxMDY4NTQ1MDEgNjA5LjQwMTE2MTE3NzgyODMgODk5Ljg3NzAxNjUzNTAxMjdRNjEyLjE4ODE4MDMzOTQwNTcgOTAzLjA2OTgyMjM4NDU3NTEgNjE1LjYwODkzNTU4NzExMzYgOTA0LjM2MzcxMjA3NjY1ODJRNjE5LjAyOTY5MDgzNDgyMTQgOTA1LjY1NzYwMTc2ODc0MTMgNjIyLjgwMjg5NTgwMzA0MjYgOTA0LjUzNzMyNDg5NzY5OTZRNjI2Ljg5MDUzNDUxODYxNTUgOTAzLjMyMzY5MTYyMDczNzcgNjMwLjE5MzIzNDkxNjI2NSA4OTkuMTc4MjA3MDc5MjkyUTYzMy40OTU5MzUzMTM5MTQ2IDg5NS4wMzI3MjI1Mzc4NDYyIDYzNS44NjUwNzE2NTIzNjI4IDg4Ny43NDI5MDA1MjI4ODI5UTYzNi4wMDc1NDA1NTY5NTY0IDg4Ny4zNTg0NDk0NzEwOTEgNjM2LjQxOTYyNjI3NjQyNzMgODg3LjQ0OTk0NDYwNjUyNTdRNjM2LjgzMTcxMTk5NTg5ODEgODg3LjU0MTQzOTc0MTk2MDQgNjM2Ljc5OTc4MTc2MjAyMDIgODg3LjcyMTk5NTcxNzExNjNMNjM3LjIzNjA2Mzk5NzgwMTkgODk3LjI1ODI0MzkyMTI0NDdRNjM3LjIwMTY5OTQ2ODIxMDYgODk4LjI5NDkwMTU2OTIyMDEgNjM3LjExMDIwNDMzMjc3NTkgODk4LjcwNjk4NzI4ODY5MDlRNjM3LjAxODcwOTE5NzM0MTIgODk5LjExOTA3MzAwODE2MTggNjM2LjM1NzkxMTQ2ODc1OTggODk5LjQ4NjM0MTc5NTE1OFE2MzIuOTAyODYyNzg4ODYxMyA5MDEuOTY2MzAxMTkzOTI0NyA2MjkuMzU5OTcwNDE3MDk4MyA5MDMuNTc0MTkzODAyOTMzUTYyNS44MTcwNzgwNDUzMzUzIDkwNS4xODIwODY0MTE5NDEzIDYyMi43NTEzNDkwMDg2NTU2IDkwNi4wOTIzMTEzNjk2NjI4Wk02NTUuNTc4NTU0OTMwMDQ1MiA4OTIuNzUxNDc1MDk1NzM5IDY1NC43ODc4MTIxMzI1MTA4IDg5Mi45ODM1MzA3NTMxNzM3UTY1My45NzY2OTc4Mjc2OTA5IDg4OC43OTk3OTgyNTg3OTU0IDY1My4zNTQ1NDk0MTA4MjE0IDg4NC4zMTgyNjM5OTYxMzY0UTY1Mi43MzI0MDA5OTM5NTIgODc5LjgzNjcyOTczMzQ3NzMgNjUyLjQ0NjA1MTIzODAyNjEgODc1LjUyODc1ODg4NjYzMDZRNjUyLjE1OTcwMTQ4MjEwMDMgODcxLjIyMDc4ODAzOTc4MzkgNjUyLjQ2Mjc4MTg4OTcxMzQgODY3LjYwMjkzNDYzMzg5MjNRNjUyLjc2NTg2MjI5NzMyNjQgODYzLjk4NTA4MTIyODAwMDggNjUzLjc1MTgwNjI3NjY3MDggODYxLjUwNjExNjAyNjYzMjVRNjU0LjczNzc1MDI1NjAxNTEgODU5LjAyNzE1MDgyNTI2NDQgNjU2LjU2MTYwMTEwMzgzNTMgODU4LjI4NzgzMjE2MjYzOTJRNjU3LjcwMTUwNzg4MzcyMjkgODU3LjgyNTc1Nzk5ODQ5ODYgNjU5LjE2Mzg0ODAwMzE0NDcgODU3Ljk0MDgyOTE3MjY4ODZRNjYwLjYyNjE4ODEyMjU2NjUgODU4LjA1NTkwMDM0Njg3ODYgNjYxLjgwMTk5MjcyMzU1MTUgODU4Ljc3Mzc2NzAwNjAxN1E2NjIuOTc3Nzk3MzI0NTM2NSA4NTkuNDkxNjMzNjY1MTU1NCA2NjMuMjQyNjk1MDc2OTc1NyA4NjAuNzk5OTQ5MDYzMTk3UTY2My40OTExNzE3ODE5MTI1IDg2MS44NDk0NzgxNjA5ODUgNjYzLjA2Mjg5NjM2NzMwMzcgODYzLjA4NDg1NTQ5OTc5MzVRNjYyLjYzNDYyMDk1MjY5NSA4NjQuMzIwMjMyODM4NjAyMSA2NjEuMzQyNzI2NjAyMTU1NyA4NjQuODQzOTE2ODkxMjk0OFE2NjAuMjAyODE5ODIyMjY4MSA4NjUuMzA1OTkxMDU1NDM1NSA2NTkuMjM0NDM5MzA3NDY0MyA4NjQuOTkwNjg3NzQzNDUxMlE2NTguMjY2MDU4NzkyNjYwNCA4NjQuNjc1Mzg0NDMxNDY2OSA2NTcuMzczNjcyMDYzMTgyNCA4NjQuMzI5Mjc2MTc1MjA2NlE2NTYuNDgxMjg1MzMzNzA0NSA4NjMuOTgzMTY3OTE4OTQ2MyA2NTUuNzIxMzQ3NDgwNDQ2MSA4NjQuMjkxMjE3MzYxNzA2N1E2NTQuODA5NDIyMDU2NTM1OSA4NjQuNjYwODc2NjkzMDE5MiA2NTQuMzYyNjI2NTIyODU5MyA4NjYuODMyODExMDI2OTkxM1E2NTMuOTE1ODMwOTg5MTgyNyA4NjkuMDA0NzQ1MzYwOTYzMyA2NTMuODA4OTA4NDE3OTA2OSA4NzIuMjMzNDAwNzQxMTEwMlE2NTMuNzAxOTg1ODQ2NjMxIDg3NS40NjIwNTYxMjEyNTcyIDY1My45MjQ2ODg1NjMyNzYzIDg3OS4xNzY0NjA1ODIyNzA5UTY1NC4xNDczOTEyNzk5MjE0IDg4Mi44OTA4NjUwNDMyODQ2IDY1NC42MjA2Njk3NzMwNjkgODg2LjQ1OTQ1NTMwNjY2OTNRNjU1LjA5Mzk0ODI2NjIxNjcgODkwLjAyODA0NTU3MDA1NCA2NTUuNTc4NTU0OTMwMDQ1MiA4OTIuNzUxNDc1MDk1NzM5Wk02NTIuNTYxMzM2MDE2Njk5NiA4OTUuNTY3MTk1NjEyNTc4MlE2NTEuMTkzNDQ3ODgwODM0NSA4OTYuMTIxNjg0NjA5NTQ3IDY1MC42NzU4NzUyODAzMjczIDg5Ni4xNTQ1MjY3MDQ1NTE1UTY1MC4xNTgzMDI2Nzk4MjAyIDg5Ni4xODczNjg3OTk1NTYxIDY1MC4wNjU4ODc4NDY5OTIgODk1Ljk1OTM4NzQ0MzU3ODZRNjQ5Ljk0MjY2ODA2OTg4NzkgODk1LjY1NTQxMjMwMjI3NTMgNjQ5LjY5MDExNzA2MzQ5NCA4OTMuNzIyNzI1NTc0MTI0OFE2NDkuNDM3NTY2MDU3MSA4OTEuNzkwMDM4ODQ1OTc0MSA2NDguOTcxNDE3NTkxNTAyMiA4ODkuNzY2OTc0NDM1NzIzOUw2NDUuMzkwMTQzMTM1OTE1IDg3Mi42Mzc2OTE2MzQ4MDc5UTY0NC45OTk5ODg0NTU2NDMgODcwLjU4MzgyMjI4MDI4MTcgNjQ0LjQ1NDcyODU1Nzc4OTYgODY5LjU2NjExNjcwMjEzNFE2NDMuOTA5NDY4NjU5OTM2MiA4NjguNTQ4NDExMTIzOTg2MyA2NDMuMzQ0NjcwMDY3NjUwOCA4NjguMjQ2NDczMTMzNDExNFE2NDIuNzc5ODcxNDc1MzY1MyA4NjcuOTQ0NTM1MTQyODM2NyA2NDIuMTcxOTIxMTkyNzU4NiA4NjguMTkwOTc0Njk3MDQ1UTY0MS4zMzU5ODk1NTQxNzQ0IDg2OC41Mjk4MjkwODQwODE1IDY0MC41MTk1MzQ2ODkxODUzIDg2OS43ODk4Mzc5OTQxNDM1UTYzOS43MDMwNzk4MjQxOTYyIDg3MS4wNDk4NDY5MDQyMDU0IDYzOC44ODk2ODA2ODUyOTk4IDg3Mi45NzIyMjQwMzcwMzk0UTYzOC43NTQxMTQxNjIxNTA0IDg3My4yOTI2MjAyMjU4NDUgNjM4LjMyNjkxOTI0Mzc0MjkgODczLjExMTg2NDg2MTY0NThRNjM3Ljg5OTcyNDMyNTMzNTMgODcyLjkzMTEwOTQ5NzQ0NjYgNjM4LjAwNDQ4NTkwNDIwODcgODcyLjUzNDcxOTUyMzMxNTJRNjM5LjM1NjA3NjgzNDI0NTUgODY4LjQ0NzYwMDAwNDg5NjEgNjQwLjkyOTQxMzgyNjQwMDIgODY2LjIxNzE3MzQyOTMwMTdRNjQyLjUwMjc1MDgxODU1NDkgODYzLjk4Njc0Njg1MzcwNzQgNjQ0LjU1NDU4MzAyMjM1MjYgODYzLjE1NTAxMzM1ODI1NDJRNjQ2LjE1MDQ1MjUxNDE5NTIgODYyLjUwODEwOTUyODQ1NzIgNjQ3LjI3MTgzOTE3NTAxNSA4NjIuOTgyNTkyMzU5NDgwMVE2NDguMzkzMjI1ODM1ODM0OCA4NjMuNDU3MDc1MTkwNTAzIDY0OS4yMzgzMjQ2NTI2OTc0IDg2NS4xMDUzMjU0NzE3ODIzUTY1MC4wODM0MjM0Njk1NjAxIDg2Ni43NTM1NzU3NTMwNjE2IDY1MC43NjcyNDM2OTU4MTg3IDg2OS43NTAxNzU0NzU3NzRMNjU1LjU3ODU1NDkzMDA0NTIgODkyLjc1MTQ3NTA5NTczOVE2NTUuOTgxMDU2MzU2MzYyNCA4OTQuMTgwOTczMTIwMTU2MiA2NTIuNTYxMzM2MDE2Njk5NiA4OTUuNTY3MTk1NjEyNTc4MlpNNjg2LjI0NDc1MjE5NjczODggODgxLjE2ODY3MzQzODkwNlE2ODIuMTI1OTY0MzMzOTQzNiA4ODMuMTk4OTU2ODAzNjgzMiA2NzguNzM5MTAyMDU3MDU3OCA4ODIuMjYyOTQ5OTAzMzgzNVE2NzUuMzUyMjM5NzgwMTcyMiA4ODEuMzI2OTQzMDAzMDgzNyA2NzMuMDIyMDM5MTM1MzIzNCA4NzguMzYxNjI1ODI3MDA1MVE2NzAuNjkxODM4NDkwNDc0OCA4NzUuMzk2MzA4NjUwOTI2NiA2NjkuNjE0NTgzMzE4ODUxNCA4NzEuMzU2MjY4ODg2ODYzNVE2NjguNzUxNzM5NTE4NDU5MSA4NjguMzA3NTkxNzAyMjI2OCA2NjguOTAwNDY1MTUzNzIzIDg2NC43MTQ1Njg3ODQ3NjM2UTY2OS4wNDkxOTA3ODg5ODY3IDg2MS4xMjE1NDU4NjczMDA1IDY3MC4yNDIxMDIwOTkxNjQ0IDg1Ny42OTk0NjgxOTM0MjMyUTY3MS40MzUwMTM0MDkzNDIyIDg1NC4yNzczOTA1MTk1NDU3IDY3My43MDYyODYxMjgzMzIgODUxLjQ2NjUxNzEyNTc0NTdRNjc1Ljk3NzU1ODg0NzMyMTcgODQ4LjY1NTY0MzczMTk0NTcgNjc5LjM2MDg0ODg3NzQ3NSA4NDYuOTg3OTEwOTY4MDIxNVE2ODIuMjI5MjkwNDI0Nzc4NyA4NDUuNTczOTYzNjI0Njk0NiA2ODQuMTcxMDgyMDM5NjI0OSA4NDUuODk2Njg2OTE4NzI5OFE2ODYuMTEyODczNjU0NDcxMSA4NDYuMjE5NDEwMjEyNzY1MSA2ODYuODM0ODU1ODY2ODk2NSA4NDguMjQwNDY5NzU3ODkwMlE2ODcuNTIwNTgzMDE5MjM2NiA4NTAuMTg3OTc5NTE5NzUxMSA2ODYuNjQ0MTU3MDI0NTMyNyA4NTIuNzY4MzkzMzM4NDY0NVE2ODUuNzY3NzMxMDI5ODI4NyA4NTUuMzQ4ODA3MTU3MTc3OSA2ODMuNjA2NzgyOTg1NzM1MiA4NTguMTA1Mjk3OTYwODUwMVE2ODEuNDQ1ODM0OTQxNjQxNyA4NjAuODYxNzg4NzY0NTIyMSA2NzguNDYwMzEwOTA5MzMzMyA4NjMuNTIxOTIzNzcwOTY2MlE2NzUuNDc0Nzg2ODc3MDI0OSA4NjYuMTgyMDU4Nzc3NDEwMSA2NzIuMDE0ODI4MDc0MzI2OCA4NjguNDM2MTEwNDgxMjYwOEw2NzEuNjkwNjExODU5NzQ2MiA4NjcuNDA3NDUzMTc4NjU1NlE2NzYuNjYwOTQwMzc3MDk0NCA4NjMuOTUxNzg2MTc2NTIxOSA2NzkuMzc3MTUwNjE2NDk2OSA4NjAuMjgxNjQxMjI5MDYyMVE2ODIuMDkzMzYwODU1ODk5NSA4NTYuNjExNDk2MjgxNjAyMyA2ODEuMDUwMjgxNDE4MTc0MiA4NTMuMDExNzE1NTU0MDMwOFE2ODAuNTQ3OTA4ODkyNDQ3OCA4NTEuMDY1MjQ1NDU1MjYzNSA2NzkuMzAzODAwNTU1NTE3OSA4NTAuNTgxNDUzNzE3MDMxNVE2NzguMDU5NjkyMjE4NTg4IDg1MC4wOTc2NjE5Nzg3OTk1IDY3Ni42NjIyNDYzMzY1NjgzIDg1MC43ODY1MDgxMjA0MjAzUTY3NC43NDk5NTE5NzE2OTkgODUxLjcyOTEzOTY4MjYzODMgNjczLjk0ODYzNTI1NDg5OTcgODUzLjk5ODI2NjUwMTM0NThRNjczLjE0NzMxODUzODEwMDMgODU2LjI2NzM5MzMyMDA1MzQgNjczLjM0OTc3Mzc4Mzc1NTIgODU5LjM2NzMzNDEwNTUzNzNRNjczLjU1MjIyOTAyOTQxMDEgODYyLjQ2NzI3NDg5MTAyMTQgNjc0LjU5NjM0ODEzMDIyODkgODY1Ljg4MzcwMDk5MTk3OVE2NzUuODU1OTE4MjY1MzcyNSA4NzAuMTA4MTM1MDQ1NzQ5MyA2NzcuOTQ4MzgxNjkzNDc5NSA4NzIuOTYyMDg3ODgzODM4UTY4MC4wNDA4NDUxMjE1ODY2IDg3NS44MTYwNDA3MjE5MjY3IDY4Mi44MDQwOTM3MzUzNjY5IDg3Ni43ODUxODM2OTMwMzExUTY4NS41NjczNDIzNDkxNDczIDg3Ny43NTQzMjY2NjQxMzU1IDY4OC41ODI4ODM0NjI5Nzk1IDg3Ni4yNjc4NjkyMDA2Mzc4UTY5MC4xMjc0Mjg5MTE1Mjc3IDg3NS41MDY1MTI5Mzg4NDY0IDY5MS43MTIzODgwNzI1MzU1IDg3NC4wODUyODc5NTM4NjQzUTY5My4yOTczNDcyMzM1NDMzIDg3Mi42NjQwNjI5Njg4ODIzIDY5NC4zNzI2NTYyMjcxNjk3IDg3MC41Nzk4NTAyNzE0Mjg4UTY5NC40NDcyNDU2NzM1Mjc1IDg3MC4zNjAyNDA1ODQ3Mjk3IDY5NC44NDk2OTAxNTUyOTM0IDg3MC41Mjc1NDcwMDc0ODhRNjk1LjI1MjEzNDYzNzA1OTMgODcwLjY5NDg1MzQzMDI0NjIgNjk1LjE3NzU0NTE5MDcwMTUgODcwLjkxNDQ2MzExNjk0NTJRNjkzLjY1MTU4MDUyOTY0NzcgODc0Ljg2NjM5NzgxNDQzMzkgNjkxLjMwODgzNzM1MzU4MDkgODc3LjM0NjgxNzAxNTA5MThRNjg4Ljk2NjA5NDE3NzUxNDIgODc5LjgyNzIzNjIxNTc0OTYgNjg2LjI0NDc1MjE5NjczODggODgxLjE2ODY3MzQzODkwNlpNNzE0LjIzNDU4OTU5MTMxOTcgODY2LjE2OTY0MDk1MTYyMDdRNzEwLjI3OTIwNjU5MTk2NjcgODY4LjUwMjMyMzgxMjI4MzQgNzA2LjgzMTgxODc3OTMyMDcgODY3LjgyMjI3ODAyNzYzNDJRNzAzLjM4NDQzMDk2NjY3NDYgODY3LjE0MjIzMjI0Mjk4NTEgNzAwLjgzODk1MTE5NDgyMzMgODY0LjM1OTUyMjQ2MDkzODlRNjk4LjI5MzQ3MTQyMjk3MTggODYxLjU3NjgxMjY3ODg5MjcgNjk2LjkxNzAzNzI2MTU1MDQgODU3LjYyODY3MDIwNDM1MlE2OTUuODI4NTY4MTk1MzA1NSA4NTQuNjUzMDc0OTU0MzUxMiA2OTUuNzA4MTE3MzUzMzU3MiA4NTEuMDU4OTkzMDY5NTQ3NVE2OTUuNTg3NjY2NTExNDA5IDg0Ny40NjQ5MTExODQ3NDM4IDY5Ni41MjEyNjI4NjQ5NjM5IDg0My45NjMxOTAwNTgxMjIxUTY5Ny40NTQ4NTkyMTg1MTg4IDg0MC40NjE0Njg5MzE1MDAzIDY5OS41MDk1MTQzNDQ0NDQ4IDgzNy40ODg1Nzc4NjE1OTc4UTcwMS41NjQxNjk0NzAzNzA5IDgzNC41MTU2ODY3OTE2OTUzIDcwNC44MTMyMzQwNzY5ODIyIDgzMi41OTk1NTQ0NDE4NjUzUTcwNy41Njc4NzU4MDg2NzQ0IDgzMC45NzUwMDc0NDk2MTggNzA5LjUyODM2NzM4OTY4NjMgODMxLjE1MTU3OTcwMzMzMjZRNzExLjQ4ODg1ODk3MDY5ODEgODMxLjMyODE1MTk1NzA0NzIgNzEyLjM1OTk5NDc4MTA0MDQgODMzLjI4OTU0NDkzMTQyNTJRNzEzLjE4OTQ3NTU0MDI5OTQgODM1LjE4MDMwNjA2NjUyOSA3MTIuNTA4NTIxMDE3ODEzMyA4MzcuODE5MDQ3OTg5OTI4NVE3MTEuODI3NTY2NDk1MzI3MyA4NDAuNDU3Nzg5OTEzMzI3OSA3MDkuODc4ODU5MTI4MzEyNiA4NDMuMzY4MTk4NDA2NjA1NFE3MDcuOTMwMTUxNzYxMjk3NyA4NDYuMjc4NjA2ODk5ODgzIDcwNS4xNTE5NzA5Nzk0OTQ1IDg0OS4xNTQ2MDgyMTEzNjA1UTcwMi4zNzM3OTAxOTc2OTE1IDg1Mi4wMzA2MDk1MjI4Mzc4IDY5OS4wOTIxMjg1NDA0ODMgODU0LjUzNzE1MzExMjY0Nkw2OTguNjkxODc2NTU0OTQ5IDg1My41MzU2MjkwOTk5MTU0UTcwMy4zODk3OTUyNjAwNDY4IDg0OS43MTc4NjAxMzg4MjE1IDcwNS44MjM4Njc1MDE0OTQ1IDg0NS44NTQ4MjMyMDg3MDg5UTcwOC4yNTc5Mzk3NDI5NDIyIDg0MS45OTE3ODYyNzg1OTYyIDcwNi45NDg1MTcxNTgzODg3IDgzOC40ODAxMTMxMDI1OTNRNzA2LjMwMTk1NTEyODc2MTIgODM2LjU3NjY3MzcwNDU5NjggNzA1LjAyNTE0NDI4Mzc0NjMgODM2LjE4NzI5NzE5NTIyMjhRNzAzLjc0ODMzMzQzODczMTQgODM1Ljc5NzkyMDY4NTg0ODggNzAyLjQwNjMyODQ5MjUyMjMgODM2LjU4OTM2NjY1NjQzMDdRNzAwLjU2OTkwMDY3MTM5NDIgODM3LjY3MjM5Nzk4NDU5NTYgNjk5Ljk0MDU2MDU5Mzg0MzcgODM5Ljk5NTEwNjc2MjQ2NDRRNjk5LjMxMTIyMDUxNjI5MzEgODQyLjMxNzgxNTU0MDMzMzIgNjk5Ljc0NDk4NTYzNDczMjEgODQ1LjM5MzkyODE1NTYzNjFRNzAwLjE3ODc1MDc1MzE3MDkgODQ4LjQ3MDA0MDc3MDkzOSA3MDEuNDc1NDk1MDc0ODMyMSA4NTEuNzk4Nzk1MjE3MzEwN1E3MDMuMDQ3NTI2MjI4Nzc3NSA4NTUuOTE3MTc4MTU4NTkwNiA3MDUuMzQ3NjA0Njk0MzcyNCA4NTguNjA2NjE4NDQ0NjE3OVE3MDcuNjQ3NjgzMTU5OTY3MyA4NjEuMjk2MDU4NzMwNjQ1MiA3MTAuNDc1NjgyOTQ0NDQ0NSA4NjIuMDU1Nzk0MzU1MDU0OFE3MTMuMzAzNjgyNzI4OTIxNyA4NjIuODE1NTI5OTc5NDY0MyA3MTYuMTk5NTg4MTM5MTYyMyA4NjEuMTA3NjcyODg1MDUwNFE3MTcuNjgyODU2NzYzOTE5NiA4NjAuMjMyOTE2ODEyMzAxOSA3MTkuMTU3MDY3Mzg4MTkwOSA4NTguNjk3MTE3NjYwMzAxM1E3MjAuNjMxMjc4MDEyNDYyIDg1Ny4xNjEzMTg1MDgzMDA2IDcyMS41NDc2NzQ0NDczNTIyIDg1NS4wMDI1MTEwNjU3MjQ4UTcyMS42MDU2MjgwMjM3MzQgODU0Ljc3NzkzNzI4NTAxIDcyMi4wMTk0NTk2NjU1MjY2IDg1NC45MTQ2NzE5NjMzMTUyUTcyMi40MzMyOTEzMDczMTkyIDg1NS4wNTE0MDY2NDE2MjA0IDcyMi4zNzUzMzc3MzA5Mzc0IDg1NS4yNzU5ODA0MjIzMzUyUTcyMS4xNDkyNTQ2MjY0MzM1IDg1OS4zMzA5ODY3MzgwOTQ4IDcxOC45OTg2MTExMzU0NDg1IDg2MS45Nzk2OTUzOTk4MTc0UTcxNi44NDc5Njc2NDQ0NjM3IDg2NC42Mjg0MDQwNjE1NCA3MTQuMjM0NTg5NTkxMzE5NyA4NjYuMTY5NjQwOTUxNjIwN1pNNzM0LjQyOTQ3MTI4NTc2NzcgODUzLjM4NzEwODcyNDUxOTRRNzMzLjIyMzAyNjUwNzI3NTkgODU0LjIzNzQ0MjE4NjQzMjkgNzMyLjcyNjM5Njc1MjAxMDUgODU0LjM4NjgzNzI1MzkwNVE3MzIuMjI5NzY2OTk2NzQ1IDg1NC41MzYyMzIzMjEzNzcgNzMyLjA4ODA0NDc1MzA5MjcgODU0LjMzNTE1ODE5MTYyODRRNzMxLjg5OTA4MTc2MTU1NjQgODU0LjA2NzA1OTM1MTk2MzUgNzMxLjIwNDgwMDgzODcwMzcgODUyLjI5OTE3OTI2NTQ4NjNRNzMwLjUxMDUxOTkxNTg1MTEgODUwLjUzMTI5OTE3OTAwOSA3MjkuNTUwMzU5MzEwNTI5OCA4NDguNTk5NjkzNzI5NjUxMkw3MTEuMjUwMzYzNTMzMjU5MSA4MDguODI5MzY4NDc4ODgzMVE3MDkuNzA3OTY4MzA1Njg5MyA4MDUuNTAyMzU1MjU5NDk3MSA3MDguMzMwNzI3MjQyOTc5NSA4MDUuNDY5ODU4MjU2NzcwMVE3MDYuOTUzNDg2MTgwMjY5OCA4MDUuNDM3MzYxMjU0MDQzIDcwNS4wNjM0NzkzNTk0Mzg0IDgwOC44NzYyMzIzMjEyOTkxUTcwNC44ODk4NjIwMTU1NDE3IDgwOS4xOTkyNDQ3MzI2Njc4IDcwNC40NzIzNjgxMDg0MDQ3IDgwOC44OTE1Nzc5Njg5Mzg3UTcwNC4wNTQ4NzQyMDEyNjc4IDgwOC41ODM5MTEyMDUyMDk2IDcwNC4yNzU3MzIyOTMwNDg2IDgwOC4zMjc5MjM1MDM3NTdMNzEwLjY2MDAwNjA5MzE2MTkgNzk2LjYwNDk5NTE5ODcxMzZRNzEwLjgzMzYyMzQzNzA1ODYgNzk2LjI4MTk4Mjc4NzM0NDkgNzExLjMwMDU3NzI0OTI3NTkgNzk2LjMwMzk4NTkwNjU3MzJRNzExLjc2NzUzMTA2MTQ5MzEgNzk2LjMyNTk4OTAyNTgwMTYgNzExLjg0MjIyODU5NTIyOSA3OTYuNTc0MzAzOTAzNDM0NEw3MjkuODE1OTc3NDUxNzAzNiA4MzUuMTcwMDc5NDc1OTU0OUw3MzYuNzk2MzIzODk5ODMyNSA4NDkuOTEzMTA4MDQ3NTkxN1E3MzcuMzExNTMzODEyMTY1IDg1MS4zNTU3NTY1NjU1MDM4IDczNC40Mjk0NzEyODU3Njc3IDg1My4zODcxMDg3MjQ1MTk0Wk03NTEuNDMzOTYzNjQyNDUzOCA4NDEuNTAyMjI0MjE5NzYyOFE3NDkuNzU4MzQ1ODk0NTQ4NSA4NDIuNjgzMjQyOTE2ODY0OSA3NDcuNzk5ODg1NTYxODIxMiA4NDIuNjA4OTU4ODMyODc3M1E3NDUuODQxNDI1MjI5MDkzOSA4NDIuNTM0Njc0NzQ4ODg5OCA3NDIuNTA0NzA4NDgxNDI2IDg0MS4wNzQyNzI5NzM0MDc2TDczMy45ODc2ODIwMTM2NDU0IDgzNy4yNDU4MTQ3Nzg4OTU1UTczMi40MDAwNzY3NDI2NTM2IDgzNi41NTkwMTgyMjcxMjg1IDczMS42MDc4OTEzNjE4NzEzIDgzNi43MTYwODYxMTg0MjA0UTczMC44MTU3MDU5ODEwODkxIDgzNi44NzMxNTQwMDk3MTIzIDcyOS42OTE2MzE1NjAxNTMyIDgzOC4yNjczNTc5NzQ3NzUzTDczNC42NDYxOTQ4ODAwNjM1IDgzMS4wNjMzNjg5MTk0NjcyTDc0NC42NTYzNDUxMjMwNjc2IDgzNS40NDQ1NzQyNDU5MTM4UTc0Ny43MTcyOTAyMDcyNTA5IDgzNi43OTgzODMzODc0MTU1IDc0OS4xNjE1NTU5Nzk4NzY4IDgzNi43ODM2Mzk2NDIyNTg0UTc1MC42MDU4MjE3NTI1MDI3IDgzNi43Njg4OTU4OTcxMDE0IDc1MS40NzcxNDI5ODE0MTM1IDgzNi4xNTQ3NjYxNzQ2MDgzUTc1Mi4yMTQ0MTQ3OTA0OTE5IDgzNS42MzUxMTc5NDc4ODM0IDc1Mi44NjU0Nzk4MzAxMDQ1IDgzNC40MjM4MjE0MDUyNTA2UTc1My41MTY1NDQ4Njk3MTcxIDgzMy4yMTI1MjQ4NjI2MTc4IDc1My45NjcxMzc2ODIwNjM2IDgzMS4yODk3OTYwNDIwNDQ4UTc1NC4wNDYyNzM1MzAxOTIxIDgzMC44MzI3MzQyMTA4NDM3IDc1NC41MjY5NTU3MzUzMzU0IDgzMC45NDUzODI0MTM5MzAyUTc1NS4wMDc2Mzc5NDA0Nzg1IDgzMS4wNTgwMzA2MTcwMTY5IDc1NC44ODEyNjEzNDQ0NjYgODMxLjQ0ODA2NzczODMwMTlRNzU0LjA0NzkyNzMyOTE4NjEgODM5LjY1OTgzNTA1MjI4MzYgNzUxLjQzMzk2MzY0MjQ1MzggODQxLjUwMjIyNDIxOTc2MjhaTTcyOS42OTE2MzE1NjAxNTMyIDgzOC4yNjczNTc5NzQ3NzUzIDcyOC45MzU3Nzk1OTQwMDc4IDgzNy4xOTQ5NjI2MTYxMTU4UTczMi4zNDMxMzI0NjY0ODc1IDgzMy40ODkxOTY1MTQxNjAyIDczNC4xNzc2MjM4MTMxMzI1IDgzMC41NDA4OTk2MzMwNjM0UTczNi4wMTIxMTUxNTk3Nzc1IDgyNy41OTI2MDI3NTE5NjY2IDczNi4yNTYxODAxNzU3NTE4IDgyNS4xNjMzNTIxOTUxMTIyUTczNi41MDAyNDUxOTE3MjYxIDgyMi43MzQxMDE2MzgyNTc4IDczNS4xODk2MTUzODkxODQgODIwLjQ0NzU4ODY3NzI4NjhRNzM0LjM5ODYzMzgxMzM2NyA4MTguODk4MzQ3NTI1Mzk0IDczMy4zNjI1NzE4NjkzNDQ1IDgxOC40MjQ3MzYyNDE1ODgxUTczMi4zMjY1MDk5MjUzMjIxIDgxNy45NTExMjQ5NTc3ODIxIDczMS4xODcwODk4NTY3NDY0IDgxOC43NTQyMTc2NzE4MTE1UTcyOC4yMzgwMDI2MjA0MzMgODIwLjgzMjgxMDU3ODcxMTEgNzI3Ljg3NjI0OTE4NDQ5NyA4MjUuMzAxMjc0NTcxMTM1UTcyNy41MTQ0OTU3NDg1NjEgODI5Ljc2OTczODU2MzU1ODggNzI5LjgxNTk3NzQ1MTcwMzYgODM1LjE3MDA3OTQ3NTk1NDlMNzI1LjQ1NDEwNjA5MzI2MDIgODM0LjUzMjU1NDM3NjUzNDNRNzI0Ljk4NDEwNjIyNDM0OTcgODMwLjQ0OTY4OTE5MTAwMjkgNzI1Ljc0MzU2OTYwNTM5MDYgODI2LjQwMzE1NzQyMDEwODVRNzI2LjUwMzAzMjk4NjQzMTMgODIyLjM1NjYyNTY0OTIxNCA3MjguMzkzMDM5ODA3MjYyOCA4MTguOTE3NzU0NTgxOTU4UTczMC4yODMwNDY2MjgwOTQyIDgxNS40Nzg4ODM1MTQ3MDIgNzMzLjE2NTEwOTE1NDQ5MTMgODEzLjQ0NzUzMTM1NTY4NjVRNzM1LjE3NTg1MDQ1MTk3NzggODEyLjAzMDMwODkxOTE2NCA3MzYuNTc2NzExODg4NjI5NSA4MTIuMDk2MzE4Mjc2ODQ5MlE3MzcuOTc3NTczMzI1MjgxMiA4MTIuMTYyMzI3NjM0NTM0MiA3MzguOTA3MDQyNjM1MzIzMyA4MTIuOTExNzEwNTgxODI0OVE3MzkuODM2NTExOTQ1MzY1MyA4MTMuNjYxMDkzNTI5MTE1NSA3NDAuMTU1MDg2MDQyMzQxNSA4MTQuNTQwMDg3NTgxODQ2MVE3NDEuMjg0NDI1Njc3MTY3MSA4MTYuODU0MDU3MzI4NjY5MiA3NDAuNTE3Mjg5NDcyMzA2NCA4MjAuNjA1MDMzNDc0MDQ2OVE3MzkuNzUwMTUzMjY3NDQ1NyA4MjQuMzU2MDA5NjE5NDI0NCA3MzcuMDIzOTU0ODI3Mzc1MyA4MjguODg1ODU2MjAyNDA2OFE3MzQuMjk3NzU2Mzg3MzA0OCA4MzMuNDE1NzAyNzg1Mzg5MyA3MjkuNjkxNjMxNTYwMTUzMiA4MzguMjY3MzU3OTc0Nzc1M1oiLz4KPC9nPgo8L3N2Zz4=";
const DSO_BG_CSS = `.dso-fly-load{position:absolute;width:0;height:0;overflow:hidden;opacity:0;visibility:hidden;pointer-events:none}html.dso-bg-gallery,html.dso-bg-gallery body,html.dso-bg-gallery #root{background:#07080d!important;background-image:none!important}html.dso-bg-gallery #root>div{background-color:transparent!important;box-shadow:none!important}html.dso-bg-logs,html.dso-bg-logs body,html.dso-bg-logs #root{background:#141820!important}html.dso-bg-logs #root>div{background-color:transparent!important;box-shadow:none!important}html.dso-bg-site,html.dso-bg-site body,html.dso-bg-site #root,html.dso-bg-logs,html.dso-bg-logs body,html.dso-bg-logs #root{background-color:#141820!important;background-image:none!important;color:#e8e4dc!important}html.dso-bg-site #root>div,html.dso-bg-logs #root>div{background-color:transparent!important;box-shadow:none!important}.dso-light{background:transparent!important;color:#e8e4dc!important;min-height:30vh}.dso-light h1,.dso-light h2,.dso-light h3,.dso-light p{color:#e8e4dc!important;-webkit-text-fill-color:#e8e4dc!important}.dso-callout,.dso-callout>div,.dso-callout section{background:rgba(12,14,20,.88)!important;border:1px solid rgba(232,228,220,.12)!important;box-shadow:none!important;border-radius:12px}.dso-callout,.dso-callout p,.dso-callout span,.dso-callout div{color:#F3E9D2!important;-webkit-text-fill-color:#F3E9D2!important}.dso-hero-name{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 2px #000,0 2px 16px rgba(0,0,0,.95),0 0 28px rgba(0,0,0,.85)!important}.dso-site-grid{position:fixed;inset:0;pointer-events:none;z-index:0;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:10px;color:#c8c2b4;opacity:.32}.dso-site-grid span{position:absolute}.dso-page-body{position:relative;z-index:1}html.dso-bg-site h1,html.dso-bg-site h2,html.dso-bg-site h3,html.dso-bg-site h4,html.dso-bg-site h5,html.dso-bg-site h6,html.dso-bg-site p,html.dso-bg-site li,html.dso-bg-site td,html.dso-bg-site th,html.dso-bg-site dt,html.dso-bg-site dd,html.dso-bg-site label,html.dso-bg-site a,html.dso-bg-logs h1,html.dso-bg-logs h2,html.dso-bg-logs h3,html.dso-bg-logs h4,html.dso-bg-logs h5,html.dso-bg-logs h6,html.dso-bg-logs p{color:#e8e4dc!important;-webkit-text-fill-color:#e8e4dc!important}html.dso-bg-site section,html.dso-bg-site article,html.dso-bg-site aside,html.dso-bg-site header,html.dso-bg-site main,html.dso-bg-site footer,html.dso-bg-site table,html.dso-bg-site thead,html.dso-bg-site tbody,html.dso-bg-site tr,html.dso-bg-site td,html.dso-bg-site th,html.dso-bg-logs section,html.dso-bg-logs article,html.dso-bg-logs header{background-color:transparent!important;box-shadow:none!important;border-color:rgba(232,228,220,.12)!important}html.dso-bg-site #root div,html.dso-bg-logs #root div{background-color:transparent!important;box-shadow:none!important}html.dso-bg-site #root .dso-callout,html.dso-bg-site #root .dso-callout div,html.dso-bg-site #root .dso-callout section{background:rgba(12,14,20,.88)!important;border:1px solid rgba(232,228,220,.12)!important;box-shadow:none!important}html.dso-bg-site #root .dso-eq-product,html.dso-bg-logs #root .dso-eq-product{background:#141820!important}html.dso-bg-site button,html.dso-bg-site button span,html.dso-bg-logs button,html.dso-bg-logs button span{color:#f3ead0!important;-webkit-text-fill-color:#f3ead0!important;background:rgba(232,228,220,.14)!important;border-color:rgba(232,228,220,.16)!important}.dso-nav{position:relative;z-index:40}html.dso-bg-site #root .dso-nav,html.dso-bg-site #root .dso-nav div,html.dso-bg-logs #root .dso-nav,html.dso-bg-logs #root .dso-nav div,html.dso-bg-gallery #root .dso-nav,html.dso-bg-gallery #root .dso-nav div{background:rgba(12,14,20,.88)!important;background-image:none!important;color:#e8e4dc!important;box-shadow:0 8px 28px rgba(0,0,0,.45)!important;border-color:rgba(232,228,220,.14)!important}html.dso-bg-site #root .dso-nav button,html.dso-bg-site #root .dso-nav button span,html.dso-bg-logs #root .dso-nav button,html.dso-bg-logs #root .dso-nav button span,html.dso-bg-gallery #root .dso-nav button,html.dso-bg-gallery #root .dso-nav button span{background:transparent!important;color:#e8e4dc!important;-webkit-text-fill-color:#e8e4dc!important;box-shadow:none!important}html.dso-bg-site #root .dso-nav button[style*="070707"],html.dso-bg-site #root .dso-nav button[style*="070707"] span,html.dso-bg-logs #root .dso-nav button[style*="070707"],html.dso-bg-logs #root .dso-nav button[style*="070707"] span,html.dso-bg-gallery #root .dso-nav button[style*="070707"],html.dso-bg-gallery #root .dso-nav button[style*="070707"] span,html.dso-bg-site #root .dso-nav button[style*="2f2f2f"],html.dso-bg-logs #root .dso-nav button[style*="2f2f2f"],html.dso-bg-gallery #root .dso-nav button[style*="2f2f2f"],html.dso-bg-site #root .dso-nav button.dso-nav-active,html.dso-bg-site #root .dso-nav button.dso-nav-active span,html.dso-bg-logs #root .dso-nav button.dso-nav-active,html.dso-bg-logs #root .dso-nav button.dso-nav-active span,html.dso-bg-gallery #root .dso-nav button.dso-nav-active,html.dso-bg-gallery #root .dso-nav button.dso-nav-active span{background:#d4af37!important;color:#141820!important;-webkit-text-fill-color:#141820!important}.dso-eq-product{background:#141820!important}.dso-gal,.dso-logs{position:relative;isolation:isolate;box-sizing:border-box;width:100vw;max-width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);padding:24px max(24px,calc(50vw - 560px)) 72px;min-height:calc(100vh - 64px)}.dso-gal{background-color:#07080d!important;color:#e8e4dc!important}.dso-gal-wash{position:fixed!important;inset:0!important;overflow:hidden!important;pointer-events:none!important;z-index:0!important}.dso-gal-wash img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.dso-gal-vignette{position:absolute;inset:0;background:radial-gradient(ellipse 85% 75% at 50% 45%,rgba(5,6,12,0) 0%,rgba(5,6,12,.22) 62%,rgba(5,6,12,.58) 100%)}.dso-gal-content,.dso-logs-content{position:relative;z-index:1}.dso-gal-content,.dso-gal-content>*,.dso-gal-content section{background:transparent!important;box-shadow:none!important;border-color:transparent!important}.dso-gal-heading{font-family:Georgia,'Times New Roman',serif!important;font-weight:400!important;font-size:clamp(40px,5.2vw,56px)!important;line-height:1.08!important;letter-spacing:.005em;color:#f3ead0!important;-webkit-text-fill-color:#f3ead0!important;margin:0 0 10px!important}.dso-gal-subhead{font-family:Georgia,'Times New Roman',serif!important;font-weight:400!important;font-size:clamp(26px,3vw,32px)!important;line-height:1.15!important;color:#f3ead0!important;-webkit-text-fill-color:#f3ead0!important;margin:36px 0 8px!important}.dso-gal-intro{font-size:16px!important;line-height:1.45!important;color:#c8c2b4!important;-webkit-text-fill-color:#c8c2b4!important;max-width:72ch;margin:0 0 22px!important}.dso-gal-filters{display:flex;flex-wrap:wrap!important;gap:8px 10px;align-items:center;margin:0 0 18px;max-width:100%}.dso-gal-filters button,.dso-gal-filters button span{color:#e8e4dc!important;-webkit-text-fill-color:#e8e4dc!important;white-space:nowrap}.dso-gal-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;width:100%;align-items:stretch}.dso-gal-card{display:flex;flex-direction:column;height:100%;cursor:pointer;background:#0c0e14!important;border-radius:10px;overflow:hidden;border:1px solid rgba(232,228,220,.10)!important;box-shadow:0 16px 40px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.4)!important;color:#e8e4dc!important}.dso-gal-media{position:relative;flex:0 0 auto}.dso-gal-tag{position:absolute;top:8px;left:8px;z-index:2;pointer-events:none;font-family:system-ui,sans-serif!important;font-size:11px!important;font-weight:600!important;letter-spacing:.08em;text-transform:uppercase;padding:4px 8px;border-radius:999px;background:rgba(10,12,16,.75)!important;color:#f3ead0!important;-webkit-text-fill-color:#f3ead0!important;line-height:1.2;box-shadow:0 1px 4px rgba(0,0,0,.45)}.dso-thumb,.dso-thumb>div{background-color:#0a0c10!important}.dso-gal-cap{padding:10px 14px 12px!important;background:#0c0e14!important;color:#e8e4dc!important;min-height:58px;box-sizing:border-box;margin:0!important}.dso-gal-name{font-family:Georgia,'Times New Roman',serif!important;font-weight:500!important;font-size:17px!important;letter-spacing:.01em;color:#f3ead0!important;-webkit-text-fill-color:#f3ead0!important;line-height:1.25!important;margin:0 0 3px!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.dso-gal-cat{font-size:12px!important;line-height:1.3!important;color:#a8a297!important;-webkit-text-fill-color:#a8a297!important;margin:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dso-eq-product{max-width:420px;background:#141820!important;border-radius:8px;overflow:hidden}.dso-logs,.dso-page-grid{background-color:#141820!important;background-image:repeating-linear-gradient(to right,rgba(200,194,180,.16) 0 1px,transparent 1px 80px),repeating-linear-gradient(to bottom,rgba(200,194,180,.16) 0 1px,transparent 1px 50px)!important;color:#e8e4dc!important}.dso-logs-content,.dso-logs-content>*,.dso-logs-content section{background:transparent!important;box-shadow:none!important;border-color:transparent!important}.dso-logs-content h1,.dso-logs-content h2,.dso-logs-content h3,.dso-logs-content p{color:#e8e4dc!important;-webkit-text-fill-color:#e8e4dc!important}.dso-page-grid{position:relative;isolation:isolate;box-sizing:border-box;width:100%;min-height:calc(100vh - 64px)}.dso-page-grid-content{position:relative;z-index:1;background:transparent!important}.dso-logs-grid{position:absolute;inset:0;pointer-events:none;z-index:0;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:10px;color:#c8c2b4;opacity:.32}.dso-logs-grid span{position:absolute}.dso-ledger{display:flex;flex-direction:column;border-top:1px solid rgba(212,175,55,.28);margin-top:8px}.dso-log-row{display:grid;grid-template-columns:148px 1.15fr .95fr;gap:0 28px;padding:9px 4px 9px 0;border-bottom:1px solid rgba(200,194,180,.12);align-items:start}.dso-log-date{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;letter-spacing:.04em;color:#d4af37;padding-top:5px}.dso-log-names{font-size:16px;line-height:1.25;color:#e8e4dc;padding-top:2px}.dso-fields{display:grid;grid-template-columns:72px 1fr;gap:2px 10px;align-items:baseline;margin:0}.dso-fields dt{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#e0c56a!important;-webkit-text-fill-color:#e0c56a!important;font-weight:500}.dso-fields dd{font-size:13px;color:#e8e4dc;margin:0}.dso-logs button,.dso-logs button span{color:#f3ead0!important;-webkit-text-fill-color:#f3ead0!important;background:rgba(232,228,220,.18)!important}.dso-fly-title{color:#f3ead0!important;-webkit-text-fill-color:#f3ead0!important}.dso-fly-sub{color:#F3E9D2!important;-webkit-text-fill-color:#F3E9D2!important}.dso-fly-lockup{display:flex;flex-wrap:wrap;align-items:center;gap:16px 22px;max-width:100%}.dso-fly-lockup-text{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:min(100%,280px)}@media (max-width:800px){.dso-log-row{grid-template-columns:1fr;gap:6px}.dso-gal,.dso-logs{padding-left:20px;padding-right:20px}.dso-gal-grid{grid-template-columns:1fr}}`;
function SoulWash() {
  return /* @__PURE__ */ React.createElement("div", { className: "dso-gal-wash", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("img", { src: SOUL_WASH_SRC, alt: "" }), /* @__PURE__ */ React.createElement("div", { className: "dso-gal-vignette" }));
}
function logLedger(rows, go, imagingLogs) {
  const status = imagingLogs ? imagingLogs.status : "loading";
  const byId = imagingLogs && imagingLogs.byId;
  return /* @__PURE__ */ React.createElement("div", { className: "dso-ledger" }, rows.map((l) => {
    let action = null;
    if (status === "ready" && byId) {
      const found = logsForLedgerRow(l, byId);
      action = found.length ? /* @__PURE__ */ React.createElement("dl", { className: "dso-fields" }, /* @__PURE__ */ React.createElement("dt", null, "Log"), /* @__PURE__ */ React.createElement("dd", null, found.map((log) => /* @__PURE__ */ React.createElement(Button, { key: log.log_id, label: found.length > 1 ? logLinkLabel(log) : "Open log", onClick: () => go({ v: "darkstar-log", id: log.log_id, from: l.targets && l.targets[0] }) })))) : /* @__PURE__ */ React.createElement("p", { className: "dso-logs-coming" }, "Log coming");
    }
    return /* @__PURE__ */ React.createElement("article", { className: "dso-log-row", key: l.file }, /* @__PURE__ */ React.createElement("div", { className: "dso-log-date" }, showDate(l.date)), /* @__PURE__ */ React.createElement("div", { className: "dso-log-names" }, l.targets.map((id) => BY_ID[id] ? BY_ID[id].name : id).join("; ")), action);
  }));
}
function galleryCard(it, go) {
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "dso-gal-card",
      key: it.id,
      role: "button",
      tabIndex: 0,
      onClick: () => go({ v: "image", id: it.id }),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go({ v: "image", id: it.id });
        }
      }
    },
    /* @__PURE__ */ React.createElement("div", { className: "dso-gal-media" }, it.role === "featured-default" ? /* @__PURE__ */ React.createElement("span", { className: "dso-gal-tag", style: { background: "rgba(10,12,16,0.75)", color: "#f3ead0" } }, "Featured") : null, it.role === "alternate" ? /* @__PURE__ */ React.createElement("span", { className: "dso-gal-tag", style: { background: "rgba(10,12,16,0.75)", color: "#f3ead0" } }, "Alternate") : null, versionNote(it), frame(it, "thumb")),
    /* @__PURE__ */ React.createElement("div", { className: "dso-gal-cap" }, /* @__PURE__ */ React.createElement("h2", { className: "dso-gal-name" }, it.name), /* @__PURE__ */ React.createElement("p", { className: "dso-gal-cat" }, it.catalog))
  );
}
function pageGrid(inner) {
  return /* @__PURE__ */ React.createElement("div", { className: "dso-page-grid" }, /* @__PURE__ */ React.createElement("div", { className: "dso-logs-grid", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "18%" } }, "+60\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "36%" } }, "+30\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "54%" } }, "0\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "72%" } }, "\u221230\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "90%" } }, "\u221260\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: "8%", bottom: 10 } }, "0h"), /* @__PURE__ */ React.createElement("span", { style: { left: "28%", bottom: 10 } }, "8h"), /* @__PURE__ */ React.createElement("span", { style: { left: "48%", bottom: 10 } }, "16h"), /* @__PURE__ */ React.createElement("span", { style: { left: "68%", bottom: 10 } }, "0h"), /* @__PURE__ */ React.createElement("span", { style: { left: "88%", bottom: 10 } }, "8h")), /* @__PURE__ */ React.createElement("div", { className: "dso-page-grid-content" }, inner));
}

const dsoRouteInit = { done: false };
function dsoSerialize(f) {
  return "#/" + f.v + (f.id ? "/" + encodeURIComponent(f.id) : "");
}
function dsoParse(h) {
  const m = /^#\/([a-z]+(?:-[a-z]+)*)(?:\/(.*))?$/.exec(h || "");
  if (!m) return null;
  const v = m[1];
  let id;
  try { id = m[2] ? decodeURIComponent(m[2]) : undefined; } catch (e) { return null; }
  if (["home", "skymap", "gallery", "logs", "equipment", "about"].indexOf(v) >= 0) return { v };
  if (v === "image" && id && BY_ID[id]) return { v, id };
  if (v === "log" && id && (PRIMARY.some((l) => l.file === id) || EARLIER.some((l) => l.file === id))) return { v, id };
  if (v === "darkstar-log" && id) return { v, id };
  if (v === "equip" && id && EQUIP.some((e) => e.id === id)) return { v, id };
  return null;
}
function dsoInitialStack() {
  if (typeof window === "undefined") return [{ v: "home" }];
  const f = dsoParse(window.location.hash);
  if (!f || f.v === "home") return [{ v: "home" }];
  if (f.v === "image") return [{ v: "gallery" }, f];
  if (f.v === "log") return [{ v: "logs" }, f];
  if (f.v === "darkstar-log") return [{ v: "logs" }, f];
  if (f.v === "equip") return [{ v: "equipment" }, f];
  return [f];
}
function wrap180(lon) {
  return ((lon + 180) % 360 + 360) % 360 - 180;
}
function mollweideTheta(decDeg) {
  const target = Math.PI * Math.sin(decDeg * Math.PI / 180);
  let theta = decDeg * Math.PI / 180;
  for (let i = 0; i < 12; i++) {
    const fp = 2 + 2 * Math.cos(2 * theta);
    if (Math.abs(fp) < 1e-9) break;
    const next = theta - (2 * theta + Math.sin(2 * theta) - target) / fp;
    if (Math.abs(next - theta) < 1e-12) return next;
    theta = next;
  }
  return theta;
}
function projectEquatorial(raDeg, decDeg) {
  const lon = wrap180(raDeg - 170.9015);
  const theta = mollweideTheta(decDeg);
  const X = (2 * Math.SQRT2 / Math.PI) * (-lon * Math.PI / 180) * Math.cos(theta);
  const Y = Math.SQRT2 * Math.sin(theta);
  return { x: 49.7411 + 17.6879 * X, y: 49.9902 - 35.3353 * Y };
}
function solarEvening(now) {
  const t = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 1, 0, 0));
  if (now.getTime() > t.getTime()) t.setUTCDate(t.getUTCDate() + 1);
  return t;
}
function equatorOfDate(Astronomy, body, date) {
  const ofDate = Astronomy.RotateVector(Astronomy.Rotation_EQJ_EQD(date), Astronomy.GeoVector(body, date, true));
  return Astronomy.EquatorFromVector(ofDate);
}
function splitProjected(points) {
  const segs = [];
  let cur = [];
  for (const p of points) {
    const prev = cur[cur.length - 1];
    if (prev && Math.abs(p.x - prev.x) > 30) {
      if (cur.length > 1) segs.push(cur);
      cur = [];
    }
    cur.push(p);
  }
  if (cur.length > 1) segs.push(cur);
  return segs;
}
function solarImageIds(kind) {
  if (kind === "sun") return IMAGES.filter((im) => im.id === "sun-whitelight" || im.id.indexOf("eclipse-") === 0).map((im) => im.id);
  if (kind === "moon") return IMAGES.filter((im) => im.role !== "iteration" && (im.id.indexOf("moon-") === 0 || im.id === "lunar-eclipse")).map((im) => im.id);
  return [];
}
const SOLAR_SPEC = [
  { body: "Sun", color: "#f6c445", labelColor: "#f0d078", kind: "sun" },
  { body: "Moon", color: "#f4f1e6", labelColor: "#f3ead0", kind: "moon" },
  { body: "Jupiter", color: "#e8c39a", labelColor: "#f3ead0", ids: ["jupiter"] },
  { body: "Saturn", color: "#ead7a8", labelColor: "#f3ead0", ids: ["saturn"] }
];
function buildSolarLayer(Astronomy, now) {
  const whenDate = now || new Date();
  const instant = solarEvening(whenDate);
  const when = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(whenDate);
  const year = instant.getUTCFullYear();
  const pathPts = [];
  for (let i = 0; i <= 366; i += 2) {
    const eq = equatorOfDate(Astronomy, "Sun", new Date(Date.UTC(year, 0, 1 + i, 1, 0, 0)));
    pathPts.push(projectEquatorial(eq.ra * 15, eq.dec));
  }
  const moonPct = Math.round(Astronomy.Illumination("Moon", instant).phase_fraction * 100);
  const bodies = SOLAR_SPEC.map((spec) => {
    const eq = equatorOfDate(Astronomy, spec.body, instant);
    const p = projectEquatorial(eq.ra * 15, eq.dec);
    const ids = spec.ids || solarImageIds(spec.kind);
    const names = ids.map((id) => BY_ID[id] ? BY_ID[id].name : id);
    const text = spec.body === "Sun" ? "Sun (daytime)" : spec.body === "Moon" ? "Moon " + moonPct + "% lit" : spec.body;
    return { body: spec.body, color: spec.color, labelColor: spec.labelColor, ids, names, x: p.x, y: p.y, text };
  });
  return { when, bodies, paths: splitProjected(pathPts) };
}
const IMAGING_LOGS_VERSION = "8ff9fb167450";
let imagingLogsPromise = null;
function fetchImagingLogsOnce() {
  const url = new URL("assets/logs/logs.json", import.meta.url);
  url.searchParams.set("v", IMAGING_LOGS_VERSION);
  return fetch(url.href).then((res) => {
    if (!res.ok) throw new Error("logs.json " + res.status);
    return res.json();
  }).then((data) => {
    const logs = Array.isArray(data && data.logs) ? data.logs : [];
    return { byId: indexImagingLogs(logs), logs };
  });
}
function loadImagingLogs() {
  if (!imagingLogsPromise) {
    imagingLogsPromise = fetchImagingLogsOnce().catch(() => fetchImagingLogsOnce()).catch((err) => {
      imagingLogsPromise = null;
      throw err;
    });
  }
  return imagingLogsPromise;
}
function relatedEntryId(raw) {
  const s = String(raw || "").trim();
  const id = s.split(/[\s(]/)[0];
  return id || "";
}
function indexImagingLogs(logs) {
  const byId = {};
  if (!Array.isArray(logs)) return byId;
  for (const log of logs) {
    const seen = {};
    const entries = log && log.site_entries || [];
    for (const entry of entries) {
      const ids = [entry && entry.id].concat(entry && entry.also_related || []);
      for (const raw of ids) {
        const id = relatedEntryId(raw);
        if (!id || seen[id]) continue;
        seen[id] = true;
        if (!byId[id]) byId[id] = [];
        byId[id].push(log);
      }
    }
  }
  return byId;
}
function pdfUrl(log) {
  if (!log || !log.pdf) return "";
  try {
    return new URL(log.pdf, import.meta.url).href;
  } catch (e) {
    return String(log.pdf);
  }
}
function logPageSrc(log, n) {
  return new URL("assets/logs/pages/" + log.log_id + "/page-" + n + ".webp", import.meta.url).href;
}
function logSessionDate(log) {
  const header = log && log.header || {};
  return header.date ? String(header.date).trim() : "";
}
function logLinkLabel(log) {
  const date = logSessionDate(log);
  if (log.site_session_differs) return date ? "Later session, " + date : "Later session";
  return date || (log.header && log.header.target) || "Open log";
}
function logPageTitle(log) {
  if (!log) return "Imaging log";
  const target = log.header && log.header.target ? String(log.header.target).trim() : "";
  const date = logSessionDate(log);
  if (target && date) return target + " \u00b7 " + date;
  return target || date || "Imaging log";
}
function logImageId(log, fromId) {
  if (fromId && BY_ID[fromId]) return fromId;
  const entries = log && log.site_entries || [];
  for (const entry of entries) {
    if (entry && entry.id && BY_ID[entry.id]) return entry.id;
  }
  return "";
}
function isoFromLogDate(text) {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(text || "").trim());
  if (!m) return "";
  const mm = m[1].length === 1 ? "0" + m[1] : m[1];
  const dd = m[2].length === 1 ? "0" + m[2] : m[2];
  return m[3] + "-" + mm + "-" + dd;
}
function logIsoDates(log) {
  const out = [];
  const header = log.header || {};
  const listed = header.dates_iso || [];
  for (const d of listed) {
    if (d && out.indexOf(d) < 0) out.push(d);
  }
  for (const row of log.session_rows || []) {
    const d = isoFromLogDate(row && row.date);
    if (d && out.indexOf(d) < 0) out.push(d);
  }
  return out;
}
function logsForLedgerRow(row, byId) {
  if (!byId || !row) return [];
  const date = row.date || "";
  const targets = row.targets || [];
  const seen = {};
  const matched = [];
  for (const id of targets) {
    const logs = byId[id] || [];
    for (const log of logs) {
      if (!log || !log.log_id || seen[log.log_id]) continue;
      const headerDates = log.header && log.header.dates_iso || [];
      const headerHit = headerDates.indexOf(date) >= 0;
      const sessionHit = logIsoDates(log).indexOf(date) >= 0;
      let siteHit = false;
      if (log.site_session_differs) {
        for (const entry of log.site_entries || []) {
          if (entry && entry.id === id && entry.site_date_of_record === date) siteHit = true;
        }
      }
      if (!(headerHit || sessionHit || siteHit)) continue;
      seen[log.log_id] = true;
      matched.push({ log, headerHit, sessionHit });
    }
  }
  const direct = matched.filter((item) => item.headerHit || item.sessionHit);
  const pool = direct.length ? direct : matched;
  const headers = pool.filter((item) => item.headerHit);
  return (headers.length ? headers : pool).map((item) => item.log);
}
function findDarkStarLog(logs, id) {
  if (!id || !Array.isArray(logs)) return null;
  for (const log of logs) if (log && log.log_id === id) return log;
  return null;
}
function imagingLogSlot(img, imagingLogs, go) {
  const status = imagingLogs ? imagingLogs.status : "loading";
  if (status === "error") {
    return /* @__PURE__ */ React.createElement("p", { className: "dso-log-load-error" }, "The imaging log could not be loaded. Reload the page to try again.");
  }
  if (status !== "ready" || !imagingLogs.byId) return null;
  const matched = imagingLogs.byId[img.id] || [];
  if (!matched.length) return null;
  return /* @__PURE__ */ React.createElement(Section, { heading: "Dark Star Imaging Log" }, matched.map((log) => /* @__PURE__ */ React.createElement(Button, { key: log.log_id, label: logLinkLabel(log), onClick: () => go({ v: "darkstar-log", id: log.log_id, from: img.id }) })));
}
function darkStarLogPage(log, go, fromId) {
  const pages = Number(log.pdf_pages) || 0;
  const sheets = [];
  for (let n = 1; n <= pages; n++) {
    const src = logPageSrc(log, n);
    sheets.push(/* @__PURE__ */ React.createElement("a", { key: n, className: "dso-dslog-page", href: src, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement("img", { src, alt: "Page " + n + " of " + pages, width: 1275, height: 1650 })));
  }
  const imageId = logImageId(log, fromId);
  const imageName = imageId && BY_ID[imageId] ? BY_ID[imageId].name : "";
  const href = pdfUrl(log);
  return /* @__PURE__ */ React.createElement("div", { className: "dso-dslog" }, /* @__PURE__ */ React.createElement(Section, { heading: logPageTitle(log) }, /* @__PURE__ */ React.createElement("div", { className: "dso-dslog-actions" }, imageId ? /* @__PURE__ */ React.createElement(Button, { label: "Back to " + imageName, onClick: () => go({ v: "image", id: imageId }) }) : null, href ? /* @__PURE__ */ React.createElement("a", { className: "dso-log-pdf", href, target: "_blank", rel: "noopener noreferrer" }, "Open / download PDF") : null), sheets.length ? /* @__PURE__ */ React.createElement("div", { className: "dso-dslog-pages" }, sheets) : null));
}
function App() {
  const [stack, setStack] = useState(() => dsoInitialStack());
  const [filter, setFilter] = useState("all");
  const [equipFocus, setEquipFocus] = useState(null);
  const [returnHist, setReturnHist] = useState([]);
  const [showFly, setShowFly] = useState(false);
  const [imagingLogs, setImagingLogs] = useState({ status: "loading", byId: null, logs: null });
  useEffect(() => {
    let live = true;
    loadImagingLogs().then((pack) => {
      if (live) setImagingLogs({ status: "ready", byId: pack.byId, logs: pack.logs });
    }).catch(() => {
      if (live) setImagingLogs({ status: "error", byId: null, logs: null });
    });
    return () => {
      live = false;
    };
  }, []);
  const cur = stack[stack.length - 1];
  useEffect(() => {
    const home = cur.v === "home";
    const root = document.documentElement;
    root.classList.toggle("dso-home-hero", home);
    root.classList.toggle("dso-not-home", !home);
    root.classList.toggle("dso-view-skymap", cur.v === "skymap");
    root.classList.remove("dso-home-open");
  }, [cur.v]);
  useEffect(() => {
    if (cur.v !== "skymap") return;
    const center = () => {
      const sc = document.querySelector(".dso-sky-scroll");
      if (!sc) return;
      sc.scrollLeft = Math.max(0, (sc.scrollWidth - sc.clientWidth) / 2);
    };
    center();
    const t = window.setTimeout(center, 60);
    return () => window.clearTimeout(t);
  }, [cur.v]);
  useEffect(() => {
    if (cur.v !== "home") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancel = false;
    const start = () => {
      if (!cancel) setShowFly(true);
    };
    let idle = 0;
    let timer = 0;
    if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 700 });
    else timer = window.setTimeout(start, 250);
    return () => {
      cancel = true;
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
      if (timer) window.clearTimeout(timer);
    };
  }, [cur.v]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const want = dsoSerialize(cur);
    if (window.location.hash !== want) {
      if (!dsoRouteInit.done) window.history.replaceState(null, "", want);
      else window.history.pushState(null, "", want);
    }
    dsoRouteInit.done = true;
  }, [cur]);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onPop = () => {
      const f = dsoParse(window.location.hash) || { v: "home" };
      const key = dsoSerialize(f);
      setStack((s) => {
        for (let i = s.length - 1; i >= 0; i--) if (dsoSerialize(s[i]) === key) return s.slice(0, i + 1);
        return [...s, f];
      });
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);
  const theme = useGrokTheme();
  const topRef = useRef(null);
  const restoreScroll = useRef(null);
  useEffect(() => {
    if (typeof document === "undefined") return;
    let s = document.getElementById("dso-bg-css");
    if (!s) {
      s = document.createElement("style");
      s.id = "dso-bg-css";
      document.head.appendChild(s);
    }
    s.textContent = DSO_BG_CSS;
  }, []);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const cls = cur.v === "gallery" ? "dso-bg-gallery" : cur.v === "logs" ? "dso-bg-logs" : "dso-bg-site";
    document.documentElement.classList.remove("dso-bg-gallery", "dso-bg-logs", "dso-bg-site", "dso-bg-light");
    document.body.classList.remove("dso-bg-gallery", "dso-bg-logs", "dso-bg-site", "dso-bg-light");
    document.documentElement.classList.add(cls);
    document.body.classList.add(cls);
    return () => {
      document.documentElement.classList.remove("dso-bg-gallery", "dso-bg-logs", "dso-bg-site", "dso-bg-light");
      document.body.classList.remove("dso-bg-gallery", "dso-bg-logs", "dso-bg-site", "dso-bg-light");
    };
  }, [cur.v]);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const labels = { home: "Home", skymap: "Sky Map", gallery: "Gallery", logs: "Logs", equipment: "Equipment", about: "About" };
    const want = labels[cur.v];
    document.querySelectorAll(".dso-nav button").forEach((btn) => {
      const t = (btn.textContent || "").trim();
      if (want && t === want) btn.classList.add("dso-nav-active");
      else btn.classList.remove("dso-nav-active");
    });
  }, [cur.v, cur]);
  useEffect(() => {
    if (restoreScroll.current != null) {
      const y = restoreScroll.current;
      restoreScroll.current = null;
      const run2 = () => {
        if (typeof window !== "undefined") window.scrollTo(0, y);
        const se = document.scrollingElement;
        if (se) se.scrollTop = y;
        document.documentElement.scrollTop = y;
        document.body.scrollTop = y;
      };
      run2();
      const t2 = window.setTimeout(run2, 50);
      const t22 = window.setTimeout(run2, 160);
      return () => {
        window.clearTimeout(t2);
        window.clearTimeout(t22);
      };
    }
    const run = () => {
      if (typeof window !== "undefined") {
        window.scrollTo(0, 0);
        const se = document.scrollingElement;
        if (se) se.scrollTop = 0;
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
      const el = topRef.current;
      if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "start", behavior: "auto" });
    };
    run();
    const t = setTimeout(run, 0);
    return () => clearTimeout(t);
  }, [cur.v, cur.id]);
  useEffect(() => {
    if (cur.v !== "equipment" || !equipFocus) return;
    let cancelled = false;
    const t = window.setTimeout(() => {
      if (cancelled) return;
      const el = document.getElementById("equip-" + equipFocus);
      if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [cur.v, equipFocus]);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const id = "dso-skymap-anim";
    if (document.getElementById(id)) return;
    const s = document.createElement("style");
    s.id = id;
    s.textContent = "@keyframes dsoMarkerPulse{0%,100%{box-shadow:0 0 7px rgba(255,220,140,0.6),0 0 2px rgba(255,245,210,0.5);}50%{box-shadow:0 0 16px rgba(255,230,160,0.95),0 0 3px rgba(255,255,255,0.65);}}";
    document.head.appendChild(s);
  }, []);
  const [mapTip, setMapTip] = useState(null);
  const [mapPick, setMapPick] = useState(null);
  const [solarOn, setSolarOn] = useState(false);
  const [solarLayer, setSolarLayer] = useState(null);
  const solarOnce = useRef(null);
  const hideTimer = useRef(null);
  const touchTimer = useRef(null);
  const lastPointer = useRef("mouse");
  function clearTipTimers() {
    if (hideTimer.current != null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    if (touchTimer.current != null) {
      window.clearTimeout(touchTimer.current);
      touchTimer.current = null;
    }
  }
  function closeMapTip() {
    clearTipTimers();
    setMapTip(null);
  }
  function openMapTip(m, fromTouch) {
    if (hideTimer.current != null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    setMapTip(m);
    if (touchTimer.current != null) {
      window.clearTimeout(touchTimer.current);
      touchTimer.current = null;
    }
    if (fromTouch || lastPointer.current === "touch") {
      touchTimer.current = window.setTimeout(() => setMapTip(null), 3e3);
    }
  }
  function scheduleHideMapTip() {
    if (hideTimer.current != null) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setMapTip(null), 150);
  }
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        closeMapTip();
        setMapPick(null);
      }
    };
    const onScroll = () => closeMapTip();
    const onPointerDown = (e) => {
      if (e.pointerType === "touch") lastPointer.current = "touch";
      else if (e.pointerType === "mouse" || e.pointerType === "pen") lastPointer.current = "mouse";
      const el = e.target;
      if (el && el.closest && (el.closest("[data-sky-mark]") || el.closest(".dso-chooser"))) return;
      if (el && el.closest && el.closest(".dso-chooser-back")) {
        setMapPick(null);
        closeMapTip();
        return;
      }
      closeMapTip();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("pointerdown", onPointerDown, true);
      clearTipTimers();
    };
  }, []);
  function resolveNearestHit(e, m) {
    const host = e.currentTarget.parentElement;
    if (!host) return m;
    const r = host.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 100;
    const y = (e.clientY - r.top) / r.height * 100;
    let best = m;
    let bestD = Infinity;
    for (const mk of MAP_MARKS) {
      const dx = (mk.x - x) / 100 * r.width;
      const dy = (mk.y - y) / 100 * r.height;
      const d = dx * dx + dy * dy;
      if (d < bestD) {
        bestD = d;
        best = mk;
      }
    }
    return best;
  }
  function choicesOf(marks) {
    const out = [];
    const seen = {};
    for (const mk of marks) {
      for (let i = 0; i < mk.ids.length; i++) {
        const id = mk.ids[i];
        if (seen[id]) continue;
        seen[id] = true;
        out.push({ id, name: mk.names[i] });
      }
    }
    return out;
  }
  function skyChooser(pick, go, close) {
    if (!pick || !pick.marks) return null;
    const opts = choicesOf(pick.marks);
    if (opts.length < 2) return null;
    const narrow = typeof window !== "undefined" && window.innerWidth <= 700;
    let style = { left: "50%", top: "50%", transform: "translate(-50%, -50%)" };
    if (!narrow && pick.ax != null && pick.ay != null) {
      const w = 400;
      const h = Math.min(window.innerHeight * 0.72, 96 + opts.length * 80);
      let left = pick.ax + 22;
      let top = pick.ay - 28;
      if (left + w > window.innerWidth - 12) left = pick.ax - w - 22;
      if (left < 12) left = 12;
      if (top + h > window.innerHeight - 12) top = Math.max(12, window.innerHeight - h - 12);
      if (top < 12) top = 12;
      style = { left: left + "px", top: top + "px", transform: "none" };
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "dso-chooser-back", onPointerDown: (e) => {
      e.stopPropagation();
      close();
    } }), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "dso-chooser" + (narrow ? " is-sheet" : ""),
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Choose an image",
        "data-grok-keep-colors": "",
        style,
        onPointerDown: (e) => e.stopPropagation()
      },
      /* @__PURE__ */ React.createElement("div", { className: "dso-chooser-head" }, /* @__PURE__ */ React.createElement("h2", null, "Several images sit on this part of the sky"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "dso-chooser-x", onClick: close }, "Close")),
      /* @__PURE__ */ React.createElement("p", { className: "dso-chooser-lead" }, "Choose one"),
      opts.map((m) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: m.id,
          type: "button",
          className: "dso-chooser-choice",
          onClick: () => {
            close();
            go({ v: "image", id: m.id });
          }
        },
        /* @__PURE__ */ React.createElement("img", { src: verSrc(m.id), alt: "", width: 96, height: 64 }),
        /* @__PURE__ */ React.createElement("span", { className: "dso-chooser-copy" }, /* @__PURE__ */ React.createElement("span", { className: "dso-chooser-name" }, m.name), DISTANCE[m.id] ? /* @__PURE__ */ React.createElement("span", { className: "dso-chooser-dist" }, DISTANCE[m.id]) : null)
      ))
    ));
  }
  function clusterMarks(m) {
    let box = null;
    if (typeof document !== "undefined") {
      const chart = document.querySelector(".dso-sky-chart");
      box = chart ? chart.getBoundingClientRect() : null;
    }
    const near = MAP_MARKS.filter((mk) => {
      if (box && box.width > 0 && box.height > 0) {
        const dx = (mk.x - m.x) / 100 * box.width;
        const dy = (mk.y - m.y) / 100 * box.height;
        return dx * dx + dy * dy <= 32 * 32;
      }
      const dx = mk.x - m.x;
      const dy = (mk.y - m.y) / 2;
      return dx * dx + dy * dy <= 2.3 * 2.3;
    });
    return near.length ? near : [m];
  }
  function openMark(m, e) {
    const marks = clusterMarks(m);
    const opts = choicesOf(marks);
    if (opts.length <= 1) {
      setMapPick(null);
      closeMapTip();
      go({ v: "image", id: opts[0] ? opts[0].id : m.ids[0] });
      return;
    }
    const host = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null;
    setMapPick({
      marks,
      ax: host ? host.left + host.width / 2 : null,
      ay: host ? host.top + host.height / 2 : null
    });
    openMapTip(m, e && e.pointerType === "touch");
  }
  function toggleSolar() {
    setSolarOn((prev) => {
      const next = !prev;
      if (next && !solarOnce.current) {
        solarOnce.current = import("./astronomy-engine.js").then((Astronomy) => {
          setSolarLayer(buildSolarLayer(Astronomy, new Date()));
        }).catch((err) => {
          console.warn("solar positions unavailable", err);
          solarOnce.current = null;
          setSolarOn(false);
        });
      }
      return next;
    });
  }
  function openSolar(b) {
    if (!b.ids.length) return;
    if (b.ids.length === 1) {
      setMapPick(null);
      closeMapTip();
      go({ v: "image", id: b.ids[0] });
      return;
    }
    closeMapTip();
    setMapPick({ marks: [{ ids: b.ids, names: b.names, x: b.x, y: b.y }], ax: null, ay: null });
  }
  function originLabel(f) {
    if (f.v === "skymap") return "Sky map";
    if (f.v === "image") {
      const im = f.id ? BY_ID[f.id] : void 0;
      return im ? im.name : "image";
    }
    if (f.v === "gallery") return "Gallery";
    if (f.v === "logs") return "Logs";
    if (f.v === "log") return f.id || "log";
    if (f.v === "equipment") return "Equipment";
    if (f.v === "equip") {
      const item = EQUIP.find((e) => e.id === f.id);
      return item ? item.name : "Equipment";
    }
    if (f.v === "about") return "About";
    if (f.v === "home") return "Home";
    return "previous page";
  }
  function rememberReturn() {
    const mapIds = mapTip ? mapTip.ids.join(",") : mapPick && mapPick[0] ? mapPick[0].ids.join(",") : void 0;
    const scroll = typeof window !== "undefined" ? window.scrollY || (document.scrollingElement ? document.scrollingElement.scrollTop : 0) : 0;
    const frame2 = { v: cur.v, id: cur.id };
    setReturnHist((h) => [...h, { frame: frame2, label: originLabel(frame2), mapIds, scroll }]);
  }
  function go(f) {
    rememberReturn();
    setStack((s) => [...s, f]);
  }
  function jump(f) {
    setStack([f]);
    setReturnHist([]);
  }
  function goEquip(id) {
    rememberReturn();
    setEquipFocus(id);
    setStack((s) => [...s, { v: "equipment" }]);
  }
  function back() {
    setStack((s) => s.length > 1 ? s.slice(0, -1) : s);
  }
  function returnBack() {
    const prev = returnHist[returnHist.length - 1];
    if (!prev) return;
    setReturnHist((h) => h.slice(0, -1));
    restoreScroll.current = prev.scroll != null ? prev.scroll : 0;
    if (prev.mapIds && (prev.frame.v === "skymap" || prev.frame.v === "home")) {
      const mark = MAP_MARKS.find((m) => m.ids.join(",") === prev.mapIds);
      if (mark) {
        setMapTip(mark);
        setMapPick(mark.ids.length > 1 ? { marks: clusterMarks(mark), ax: null, ay: null } : null);
      }
    }
    setStack([prev.frame]);
  }
  const visible = useMemo(() => {
    if (filter === "all") return LISTED;
    return LISTED.filter((im) => groupOf(im) === filter);
  }, [filter]);
  const img = cur.id && (cur.v === "image" || cur.v === "log" || cur.v === "equip") ? BY_ID[cur.id] : void 0;
  const log = cur.v === "log" && cur.id ? PRIMARY.find((l) => l.file === cur.id) || EARLIER.find((l) => l.file === cur.id) : void 0;
  const eq = cur.v === "equip" && cur.id ? EQUIP.find((e) => e.id === cur.id) : void 0;
  const title = cur.v === "home" || cur.v === "skymap" || cur.v === "image" && img || cur.v === "darkstar-log" ? "" : cur.v === "log" && log ? log.file : cur.v === "equip" && eq ? eq.name : cur.v === "gallery" || cur.v === "logs" || cur.v === "about" ? "" : cur.v === "equipment" ? "Equipment" : "Dark Star Observatory";
  const returnTo = returnHist.length ? returnHist[returnHist.length - 1] : void 0;
  const nav = /* @__PURE__ */ React.createElement("div", { className: "dso-nav" }, /* @__PURE__ */ React.createElement(Floating, { edge: "top", align: "center", bar: true }, returnTo ? /* @__PURE__ */ React.createElement(Button, { label: "\u2190 Back to " + returnTo.label, onClick: returnBack }) : stack.length > 1 ? /* @__PURE__ */ React.createElement(Button, { label: "Back", onClick: back }) : null, /* @__PURE__ */ React.createElement(Button, { label: "Home", onClick: () => jump({ v: "home" }), variant: cur.v === "home" ? "primary" : void 0 }), /* @__PURE__ */ React.createElement(Button, { label: "Sky Map", onClick: () => jump({ v: "skymap" }), variant: cur.v === "skymap" ? "primary" : void 0 }), /* @__PURE__ */ React.createElement(Button, { label: "Gallery", onClick: () => jump({ v: "gallery" }), variant: cur.v === "gallery" ? "primary" : void 0 }), /* @__PURE__ */ React.createElement(Button, { label: "Logs", onClick: () => jump({ v: "logs" }), variant: cur.v === "logs" ? "primary" : void 0 }), /* @__PURE__ */ React.createElement(Button, { label: "Equipment", onClick: () => jump({ v: "equipment" }), variant: cur.v === "equipment" ? "primary" : void 0 }), /* @__PURE__ */ React.createElement(Button, { label: "About", onClick: () => jump({ v: "about" }), variant: cur.v === "about" ? "primary" : void 0 })));
  const tipIm = mapTip ? mapTip.ids.indexOf("m31") >= 0 && BY_ID["m31"] ? BY_ID["m31"] : BY_ID[mapTip.ids[0]] : void 0;
  const skyChart = /* @__PURE__ */ React.createElement("div", { className: "dso-sky-scroll" }, /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "dso-sky-chart",
      style: {
        position: "relative",
        width: "100%",
        aspectRatio: "2 / 1",
        overflow: "hidden",
        backgroundColor: "#050810"
      }
    },
    /* @__PURE__ */ React.createElement("div", { style: { pointerEvents: "none" } }, /* @__PURE__ */ React.createElement(
      Image,
      {
        src: MAP,
        alt: "Oval all-sky Mollweide map of the night sky, with the Milky Way as a glowing band and constellation stick figures. Gold rings mark images on this site.",
        ratio: "3600/1800"
      }
    )),
    /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", className: "dso-season-labels", style: { position: "absolute", inset: 0, pointerEvents: "none" } }, SEASON_LABELS.map((s, k) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: k,
        className: "dso-season-label",
        style: {
          position: "absolute",
          left: s[1] + "%",
          top: "80%",
          transform: "translate(-50%, -50%)",
          fontFamily: "Georgia, 'Noto Serif', serif",
          fontSize: 16,
          fontWeight: 400,
          letterSpacing: "0.32em",
          paddingLeft: "0.32em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          color: s[2],
          WebkitTextFillColor: s[2],
          textShadow: "0 0 6px rgba(0,0,0,.95), 0 0 12px rgba(0,0,0,.8)"
        }
      },
      s[0]
    ))),
    MAP_MARKS.map((m) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: m.ids.join(","),
        type: "button",
        "aria-label": m.names.join(", "),
        title: m.names.join(", "),
        "data-sky-mark": "1",
        onPointerDown: (e) => {
          lastPointer.current = e.pointerType === "touch" ? "touch" : "mouse";
        },
        onClick: (e) => openMark(resolveNearestHit(e, m), e),
        onMouseEnter: (e) => openMapTip(resolveNearestHit(e, m)),
        onMouseMove: (e) => {
          const r = resolveNearestHit(e, m);
          if (!mapTip || mapTip.ids.join(",") !== r.ids.join(",")) openMapTip(r);
        },
        onMouseLeave: () => scheduleHideMapTip(),
        onFocus: () => openMapTip(m),
        style: {
          position: "absolute",
          left: m.x + "%",
          top: m.y + "%",
          width: "max(18px, 1.25%)",
          aspectRatio: "1 / 1",
          transform: "translate(-50%, -50%)",
          borderRadius: 9999,
          border: mapTip && mapTip.ids.join(",") === m.ids.join(",") ? "2px solid rgba(255, 250, 230, 1)" : "2px solid rgba(255, 230, 160, 0.92)",
          background: "transparent",
          boxShadow: mapTip && mapTip.ids.join(",") === m.ids.join(",") ? "0 0 18px rgba(255,220,140,1), 0 0 3px rgba(255,255,255,0.75)" : "0 0 11px rgba(255,210,120,0.75), 0 0 2px rgba(255,245,210,0.55)",
          animation: mapTip && mapTip.ids.join(",") === m.ids.join(",") ? void 0 : "dsoMarkerPulse 3.6s ease-in-out infinite",
          cursor: "pointer",
          padding: 0,
          zIndex: 2,
          pointerEvents: "auto"
        }
      }
    )),
    mapTip && !mapPick ? /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "dso-map-tip",
        style: {
          position: "absolute",
          left: mapTip.x + "%",
          top: mapTip.y + "%",
          transform: mapTip.y > 72 ? "translate(-50%, calc(-100% - 12px))" : "translate(-50%, 16px)",
          width: 160,
          background: "rgba(8, 10, 16, 0.92)",
          border: "1px solid rgba(212, 175, 55, 0.4)",
          borderRadius: 8,
          padding: 8,
          zIndex: 4,
          pointerEvents: "none",
          boxShadow: "0 8px 24px rgba(0,0,0,0.55)"
        }
      },
      tipIm ? frame(tipIm, "thumb") : null,
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "dso-map-tip-name",
          style: {
            color: "#f3ead0",
            fontFamily: theme.font.family,
            fontSize: theme.font.body1.fontSize,
            lineHeight: theme.font.body1.lineHeight,
            marginTop: 6
          }
        },
        mapTip.names.join(", "),
        tipDistance(mapTip.ids) ? /* @__PURE__ */ React.createElement("div", { className: "dso-map-tip-dist" }, tipDistance(mapTip.ids)) : null
      )
    ) : null,
    solarOn && solarLayer ? /* @__PURE__ */ React.createElement(
      "svg",
      {
        className: "dso-solar-ecliptic",
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        "aria-hidden": "true"
      },
      solarLayer.paths.map((seg, i) => /* @__PURE__ */ React.createElement("polyline", {
        key: i,
        points: seg.map((p) => p.x.toFixed(2) + "," + p.y.toFixed(2)).join(" "),
        fill: "none",
        stroke: "#d9b44a",
        strokeOpacity: 0.55,
        strokeWidth: 1.6,
        strokeDasharray: "4 3",
        strokeLinecap: "round",
        vectorEffect: "non-scaling-stroke"
      }))
    ) : null,
    solarOn && solarLayer ? solarLayer.bodies.map((b) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: b.body,
        type: "button",
        className: "dso-solar-body is-" + b.body.toLowerCase(),
        "data-solar": b.body,
        "data-x": b.x.toFixed(2),
        "data-y": b.y.toFixed(2),
        "aria-label": b.text,
        title: b.text,
        onClick: () => openSolar(b),
        style: {
          left: b.x + "%",
          top: b.y + "%",
          background: b.color,
          boxShadow: "0 0 10px " + b.color + ", 0 0 3px " + b.color
        }
      },
      /* @__PURE__ */ React.createElement("span", { className: "dso-solar-label is-" + b.body.toLowerCase(), style: { color: b.labelColor } }, b.text)
    )) : null
  ));
  const closePick = () => {
    setMapPick(null);
    closeMapTip();
  };
  let body = null;
  if (cur.v === "home") {
    body = showFly ? /* @__PURE__ */ React.createElement(FlyIntro, { onOpenSky: () => jump({ v: "skymap" }) }) : null;
  } else if (cur.v === "skymap") {
    body = /* @__PURE__ */ React.createElement("div", { className: "dso-skymap-stage" }, skyChart, /* @__PURE__ */ React.createElement("div", { className: "dso-solar-hud" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "dso-solar-switch" + (solarOn ? " is-on" : ""),
        "aria-pressed": solarOn ? "true" : "false",
        onClick: toggleSolar
      },
      /* @__PURE__ */ React.createElement("span", null, "Solar System"),
      /* @__PURE__ */ React.createElement("span", { className: "dso-solar-track", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { className: "dso-solar-knob" }))
    ), solarOn && solarLayer ? /* @__PURE__ */ React.createElement("div", { className: "dso-solar-legend" }, "Positions for tonight, ", solarLayer.when, " \u00b7 dashed line = the Sun and planets' path \u00b7 gold ring = you have photos") : null), /* @__PURE__ */ React.createElement("p", { className: "dso-skymap-hint" }, "Tap a gold marker to open that image."), skyChooser(mapPick, go, closePick));
  } else if (cur.v === "gallery") {
    body = /* @__PURE__ */ React.createElement("div", { className: "dso-gal", style: { backgroundColor: "#07080d", color: "#e8e4dc" } }, /* @__PURE__ */ React.createElement(SoulWash, null), /* @__PURE__ */ React.createElement("div", { className: "dso-gal-content" }, /* @__PURE__ */ React.createElement("h1", { className: "dso-gal-heading" }, "Gallery"), /* @__PURE__ */ React.createElement("div", { className: "dso-gal-filters" }, /* @__PURE__ */ React.createElement(
      Segmented,
      {
        options: [
          { value: "all", label: "All", count: LISTED.length },
          { value: "nebulae", label: "Nebulae", count: LISTED.filter((im) => groupOf(im) === "nebulae").length },
          { value: "galaxies", label: "Galaxies", count: LISTED.filter((im) => groupOf(im) === "galaxies").length },
          { value: "clusters", label: "Clusters", count: LISTED.filter((im) => groupOf(im) === "clusters").length },
          { value: "solar", label: "Solar System", count: LISTED.filter((im) => groupOf(im) === "solar").length }
        ],
        value: filter,
        onChange: (value) => setFilter(value)
      }
    )), /* @__PURE__ */ React.createElement("p", { className: "dso-gal-intro" }, "Fifty-eight curated stills. Lunar, planetary, comet, and eclipse images are grouped in the Solar System section. Saturn, the white-light Sun, and the April 8, 2024 total solar eclipse from Carmel, Indiana, are in that section and are not marked on the sky map. The sky map uses the 33-hour Andromeda image and the one 29-hour Triangulum image (M33_Subselect). Soul still has more than one version, with a featured default marked until a final choice is made. Alternates are labeled."), filter !== "all" ? /* @__PURE__ */ React.createElement("p", { className: "dso-gal-intro" }, "Showing ", visible.length, " of ", LISTED.length, ".") : null, filter !== "solar" ? /* @__PURE__ */ React.createElement("div", { className: "dso-gal-grid" }, visible.filter((it) => groupOf(it) !== "solar").map((it) => galleryCard(it, go))) : null, filter === "all" || filter === "solar" ? /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("h2", { className: "dso-gal-subhead" }, "Solar System"), /* @__PURE__ */ React.createElement("p", { className: "dso-gal-intro" }, "Lunar, planetary, comet, and eclipse images from the gallery, grouped here. These objects are not marked on the sky map because they have no fixed sky position."), /* @__PURE__ */ React.createElement("div", { className: "dso-gal-grid" }, LISTED.filter((it) => groupOf(it) === "solar").map((it) => galleryCard(it, go)))) : null));
  } else if (cur.v === "image" && img) {
    let seqAt = LISTED.findIndex((x) => x.id === img.id);
    if (seqAt < 0) {
      const fam = FAMILY[img.id] || [];
      const keyId = fam.find((id) => BY_ID[id] && BY_ID[id].role !== "iteration");
      seqAt = keyId ? LISTED.findIndex((x) => x.id === keyId) : -1;
    }
    const prevI = seqAt > 0 ? LISTED[seqAt - 1] : void 0;
    const nextI = seqAt >= 0 && seqAt < LISTED.length - 1 ? LISTED[seqAt + 1] : void 0;
    const record = DISTANCE_RECORD[img.id];
    const props = [
      ...record ? [
        { label: "Catalog", value: record.catalog },
        { label: "Distance", value: record.distance },
        { label: "Date of record", value: record.recorded }
      ] : [],
      { label: "Catalog", value: img.catalog },
      ...!record && DISTANCE[img.id] ? [{ label: "Distance", value: DISTANCE[img.id] }] : [],
      ...img.dor ? [{ label: "Date of record", value: img.dor }] : img.id === "saturn" ? [{ label: "Date of record", value: "not recorded" }] : [],
      ...img.integ ? [{ label: "Integration", value: img.integ }] : [],
      ...img.filter ? [{ label: "Filter", value: gearLinks(img.filter, goEquip) }] : [],
      ...img.gear ? [{ label: "Equipment", value: gearLinks(img.gear, goEquip) }] : img.id === "saturn" ? [{ label: "Equipment", value: "not recorded" }, { label: "Camera", value: "not recorded" }] : [],
      ...img.constellation ? [{ label: "Constellation", value: img.constellation }] : []
    ];
    body = pageGrid(
      /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: "100%" } }, frame(img, "hero"), /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "dso-hero-name",
          style: {
            position: "absolute",
            left: 16,
            bottom: 16,
            right: 16,
            color: "#ffffff",
            fontFamily: theme.font.family,
            fontSize: theme.font.heading1.fontSize,
            lineHeight: theme.font.heading1.lineHeight,
            letterSpacing: theme.font.heading1.letterSpacing,
            fontWeight: theme.weight.semibold,
            textShadow: "0 1px 2px rgba(0,0,0,1), 0 2px 14px rgba(0,0,0,0.95), 0 0 28px rgba(0,0,0,0.85)",
            pointerEvents: "none"
          }
        },
        img.name
      )), versionRow(img, go), /* @__PURE__ */ React.createElement(Section, { heading: img.name }, img.role === "featured-default" ? /* @__PURE__ */ React.createElement(Status, { tone: "success" }, "Featured version") : null, img.role === "alternate" || img.role === "iteration" ? /* @__PURE__ */ React.createElement(Status, { tone: "accent" }, "Alternate version") : null, /* @__PURE__ */ React.createElement(Properties, { items: props }), /* @__PURE__ */ React.createElement(Text, null, draftStory(img)), img.logNote ? /* @__PURE__ */ React.createElement(Text, null, img.logNote) : null), imagingLogSlot(img, imagingLogs, go), img.astrobin ? /* @__PURE__ */ React.createElement(Section, { heading: "AstroBin" }, /* @__PURE__ */ React.createElement(Text, null, img.astrobin)) : null, /* @__PURE__ */ React.createElement(Section, { heading: "Continue" }, prevI ? /* @__PURE__ */ React.createElement(Button, { label: "Previous: " + prevI.name, onClick: () => setStack([{ v: "image", id: prevI.id }]) }) : null, nextI ? /* @__PURE__ */ React.createElement(Button, { label: "Next: " + nextI.name, onClick: () => setStack([{ v: "image", id: nextI.id }]) }) : null, /* @__PURE__ */ React.createElement(Button, { label: "Back to gallery", onClick: () => jump({ v: "gallery" }) })))
    );
  } else if (cur.v === "darkstar-log") {
    const found = findDarkStarLog(imagingLogs.logs, cur.id);
    if (imagingLogs.status === "error") {
      body = /* @__PURE__ */ React.createElement("p", { className: "dso-log-load-error" }, "The imaging log could not be loaded. Reload the page to try again.");
    } else if (imagingLogs.status === "loading") {
      body = null;
    } else if (!found) {
      body = pageGrid(/* @__PURE__ */ React.createElement(Section, { heading: "Imaging log" }, /* @__PURE__ */ React.createElement(Text, null, "This log is not on the site."), /* @__PURE__ */ React.createElement(Button, { label: "All logs", onClick: () => jump({ v: "logs" }) })));
    } else {
      body = pageGrid(darkStarLogPage(found, go, cur.from));
    }
  } else if (cur.v === "logs") {
    body = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "dso-logs" }, /* @__PURE__ */ React.createElement("div", { className: "dso-logs-grid", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "18%" } }, "+60\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "36%" } }, "+30\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "54%" } }, "0\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "72%" } }, "\u221230\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: 12, top: "90%" } }, "\u221260\xB0"), /* @__PURE__ */ React.createElement("span", { style: { left: "8%", bottom: 10 } }, "0h"), /* @__PURE__ */ React.createElement("span", { style: { left: "28%", bottom: 10 } }, "8h"), /* @__PURE__ */ React.createElement("span", { style: { left: "48%", bottom: 10 } }, "16h"), /* @__PURE__ */ React.createElement("span", { style: { left: "68%", bottom: 10 } }, "0h"), /* @__PURE__ */ React.createElement("span", { style: { left: "88%", bottom: 10 } }, "8h")), /* @__PURE__ */ React.createElement("div", { className: "dso-logs-content" }, /* @__PURE__ */ React.createElement("p", { className: "dso-logs-note" }, "Imaging logs are being converted; links will appear here as they're ready."), imagingLogs.status === "error" ? /* @__PURE__ */ React.createElement("p", { className: "dso-log-load-error" }, "The imaging log list could not be loaded. Reload the page to try again.") : null, /* @__PURE__ */ React.createElement(Section, { heading: "Logs for site images" }, /* @__PURE__ */ React.createElement(Text, null, "These are the date-matched logs that go with the gallery images. Every sky-map target now has a linked log, including the Western Veil (both nights, 7 and 8 Sep 2025) and the Lion (1 Oct 2025) after the typo filenames were corrected on WGSASTRO on 28 Nov 2026. Where an original-log render exists, it is named on the log page."), logLedger(PRIMARY, go, imagingLogs)), /* @__PURE__ */ React.createElement(Section, { heading: "Earlier sessions", collapsible: true, defaultOpen: false }, /* @__PURE__ */ React.createElement(Text, null, "Other log filenames that name a site target but are not the linked log for the current gallery image. Unparsed filename dates are not guessed."), logLedger(EARLIER, go, imagingLogs)))));
  } else if (cur.v === "log" && log) {
    body = pageGrid(
      /* @__PURE__ */ React.createElement(Section, { heading: log.file }, /* @__PURE__ */ React.createElement(
        Properties,
        {
          items: [
            { label: "Filename", value: log.file },
            ...showDate(log.date) ? [{ label: "Date of record (from filename)", value: showDate(log.date) }] : [],
            { label: "Linked images", value: log.targets.map((id) => BY_ID[id] ? BY_ID[id].name : id).join("; ") }
          ]
        }
      ), /* @__PURE__ */ React.createElement(Text, null, "This page cites the original log filename."), log.render ? /* @__PURE__ */ React.createElement(Text, null, "Original-log render on file: ", log.render) : null, log.targets.map((id) => {
        const it = BY_ID[id];
        if (!it) return null;
        return /* @__PURE__ */ React.createElement(Button, { key: id, label: "Open " + it.name, onClick: () => go({ v: "image", id }) });
      }), /* @__PURE__ */ React.createElement(Button, { label: "All logs", onClick: () => jump({ v: "logs" }) }))
    );
  } else if (cur.v === "equipment") {
    body = pageGrid(
      /* @__PURE__ */ React.createElement(Section, { heading: "Equipment" }, /* @__PURE__ */ React.createElement(Text, null, "Current confirmed kit, as of 28 Nov 2026. The Askar 120 APO is the main deep-sky setup; the Celestron C8, NexStar 6SE, and ASI678MC make up the planetary setup."), /* @__PURE__ */ EQUIP_GROUPS.map((g) => {
        const items = EQUIP.filter((e) => e.group === g);
        if (!items.length) return null;
        return /* @__PURE__ */ React.createElement(Section, { heading: g, key: g }, /* @__PURE__ */ React.createElement(Grid, { columns: 2 }, items.map((e) => /* @__PURE__ */ React.createElement(
          "div",
          {
            key: e.id,
            id: "equip-" + e.id,
            style: equipFocus === e.id ? {
              outline: "2px solid #d4af37",
              outlineOffset: 6,
              borderRadius: 12,
              boxShadow: "0 0 0 6px rgba(212,175,55,0.28)"
            } : void 0
          },
          /* @__PURE__ */ React.createElement(Section, { heading: e.name }, equipPhoto(e), e.specs ? /* @__PURE__ */ React.createElement(Properties, { items: e.specs }) : null, e.note ? /* @__PURE__ */ React.createElement(Text, null, e.note) : null, /* @__PURE__ */ React.createElement(Text, null, e.use), /* @__PURE__ */ React.createElement(Button, { label: "Open", onClick: () => go({ v: "equip", id: e.id }) }))
        ))));
      }))
    );
  } else if (cur.v === "equip" && eq) {
    const used = imagesForEquip(eq.id);
    body = pageGrid(
      /* @__PURE__ */ React.createElement(Section, { heading: eq.name }, equipPhoto(eq), eq.specs ? /* @__PURE__ */ React.createElement(Properties, { items: eq.specs }) : null, eq.note ? /* @__PURE__ */ React.createElement(Text, null, eq.note) : null, /* @__PURE__ */ React.createElement(Text, null, eq.use), eq.link ? /* @__PURE__ */ React.createElement(LinkCards, { links: [{ title: eq.hrefLabel || eq.name, href: eq.link }] }) : null, used.length ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Text, null, "Site images recorded with this gear:"), used.map((it) => /* @__PURE__ */ React.createElement(Button, { key: it.id, label: it.name, onClick: () => go({ v: "image", id: it.id }) }))) : null, /* @__PURE__ */ React.createElement(Button, { label: "All equipment", onClick: () => jump({ v: "equipment" }) }))
    );
  } else if (cur.v === "about") {
    body = /* @__PURE__ */ React.createElement(Section, { heading: "About" }, /* @__PURE__ */ React.createElement(Text, null, "Astrophotography by William “Giff” Swayne, Smith Mountain Lake area of Virginia."), /* @__PURE__ */ React.createElement("div", { className: "dso-about-photo", style: { display: "flex", justifyContent: "center", margin: "18px 0 8px" } }, /* @__PURE__ */ React.createElement("img", { src: "assets/about/giff-cutout.png", alt: "William G. Swayne in a stars-and-stripes jacket", width: 744, height: 1600, decoding: "async", style: { height: "auto", width: "auto", maxWidth: "min(100%, 240px)", maxHeight: "50vh", filter: "drop-shadow(0 8px 22px rgba(0,0,0,0.5))" } })));
  }
  return /* @__PURE__ */ React.createElement(Page, { title, summary: "", width: "wide" }, /* @__PURE__ */ React.createElement("div", { ref: topRef, style: { height: 0, width: 0, overflow: "hidden" } }), /* @__PURE__ */ React.createElement("div", { className: "dso-page-body" }, body), nav, /* @__PURE__ */ React.createElement("div", { className: "dso-nav" }, /* @__PURE__ */ React.createElement(Floating, { edge: "bottom", align: "end" }, /* @__PURE__ */ React.createElement(BackToTop, null))));
}
export {
  App as default
};
