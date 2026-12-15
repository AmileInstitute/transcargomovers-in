/** Photos reused as city-page hero images (alt text describes the photo, not the city). */
export const HERO = {
  sofa: {
    src: "/images/movers-sofa.webp",
    alt: "Two Trans Cargo movers carrying a stretch-wrapped sofa to the moving truck",
  },
  cartons: {
    src: "/images/household-shifting.webp",
    alt: "Two Trans Cargo movers in navy uniforms carrying packed cartons through an apartment",
  },
  doorstep: {
    src: "/images/doorstep.webp",
    alt: "Trans Cargo mover handing a sealed carton to a couple at the door of their new home",
  },
  wrapping: { src: "/images/packing-moving.webp", alt: "Trans Cargo packer wrapping a ceramic vase in bubble wrap" },
  loading: {
    src: "/images/quote-mover-boxes.webp",
    alt: "Trans Cargo mover carrying cartons up the ramp into a moving truck",
  },
  highway: { src: "/images/truck-highway.webp", alt: "Trans Cargo truck on a highway through the hills" },
} as const;

/*
 * Openly licensed photos of the towns themselves, from Wikimedia Commons (checked
 * 2026-11-13). The credit is shown under the hero image and in ImageObject schema,
 * as the licences require. Files are resized copies in /public/images/cities.
 */
const BY_SA_4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const TOWN = {
  pinjore: {
    src: "/images/cities/pinjore.webp",
    alt: "White Mughal-style palace with terraced lawns and a water channel at Pinjore Gardens (Yadavindra Gardens) in Pinjore",
    caption: "Pinjore Gardens, also called Yadavindra Gardens, the 17th-century terraced garden the town is known for.",
    width: 2000,
    height: 1285,
    credit: { author: "Kanad Sanyal", ...BY_SA_4, sourceUrl: commons("Pinjore_Gardens,_Panchkula,_Haryana.jpg") },
  },
  shimla: {
    src: "/images/cities/shimla.webp",
    alt: "Houses with tin roofs spread down a hillside in Shimla, with forested ridges behind",
    caption: "Hillside housing in Shimla. In the older parts of town most homes are reached by steps, not by road.",
    width: 2000,
    height: 1331,
    focus: "center 72%",
    credit: { author: "Navneet Sharma", ...BY_SA_4, sourceUrl: commons("Landscape_of_Shimla_,_Himachal_Pradesh.jpg") },
  },
  solan: {
    src: "/images/cities/solan.webp",
    alt: "Solan town spread below a forested hill, seen from the north-west at dusk",
    caption: "Solan seen from the north-west, below the forested hills that surround the town.",
    width: 2000,
    height: 1140,
    credit: {
      author: "Bhanu Sharma Solan",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: commons("Solan_city_north-west_view.jpg"),
    },
  },
  dharampur: {
    src: "/images/cities/dharampur.webp",
    alt: "Pine-covered hills around Dharampur in Solan district, seen from the Dagshai side",
    caption: "Dharampur and the hills around it, seen from the Dagshai side.",
    width: 2000,
    height: 1500,
    credit: {
      author: "Harvinder Chandigarh",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      sourceUrl: commons("Dharampur,_district_Solan,Himachal_Pradesh.jpg"),
    },
  },
  mandi: {
    src: "/images/cities/mandi.webp",
    alt: "Houses and red roofs of Mandi town above the river valley, with forested hills behind",
    caption: "Mandi town above the river valley.",
    width: 2000,
    height: 1399,
    credit: { author: "Harvinder Chandigarh", ...BY_SA_4, sourceUrl: commons("Mandi_town_,Himachal_Pardesh.jpg") },
  },
  kullu: {
    src: "/images/cities/kullu.webp",
    alt: "Multi-storey houses on the bank of the Beas river in Kullu town, with forested slopes behind",
    caption: "Houses on the Beas in Kullu. The river decides where the road runs, and where it breaks in a flood.",
    width: 2000,
    height: 1330,
    credit: {
      author: "Biswarup Ganguly",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      sourceUrl: commons("Kullu_Townscape_with_River_Beas_-_Kullu_-_Himachal_Pradesh_-_2014-05-09_2195.JPG"),
    },
  },
  manali: {
    src: "/images/cities/manali.webp",
    alt: "Old Manali in winter, with snow on the ground and snow-capped mountains behind",
    caption: "Old Manali in late January, when snow sits on the ground for weeks.",
    width: 2000,
    height: 1500,
    credit: { author: "Chennai Passangai", ...BY_SA_4, sourceUrl: commons("Old_Manali.jpg") },
  },
  hamirpur: {
    src: "/images/cities/hamirpur.webp",
    alt: "Hamirpur town on its ridge, with the snow-capped Dhauladhar range behind",
    caption: "Hamirpur town, with the Dhauladhar range on the skyline.",
    width: 1600,
    height: 1569,
    focus: "center 78%",
    credit: { author: "Anshul Kapil", ...BY_SA_4, sourceUrl: commons("Hamirpur_City.jpg") },
  },
  palampur: {
    src: "/images/cities/palampur.webp",
    alt: "Tea garden terraces in Palampur with the Dhauladhar range in haze behind",
    caption: "Tea gardens in Palampur, below the Dhauladhar range.",
    width: 2000,
    height: 1333,
    credit: { author: "UnpetitproleX", ...BY_SA_4, sourceUrl: commons("Palampur_tea_plantation,_Himachal_Pradesh,_India.jpg") },
  },
  dharamshala: {
    src: "/images/cities/dharamshala.webp",
    alt: "Houses of Dharamshala spread across the valley below the snow-capped Dhauladhar range",
    caption: "Dharamshala below the Dhauladhar. Lower Dharamshala sits around 1,200 m; McLeod Ganj is about 600 m higher.",
    width: 2000,
    height: 997,
    credit: { author: "Amit Phulera", ...BY_SA_4, sourceUrl: commons("Dharamshala_03_(Cropped).jpg") },
  },
  kangra: {
    src: "/images/cities/kangra.webp",
    alt: "View from Kangra Fort over a river gorge, with a road bridge and winding hill roads",
    caption: "The view from Kangra Fort: a river gorge, a road bridge and the hill roads around town.",
    width: 2000,
    height: 1500,
    credit: { author: "Anantika Singh", ...BY_SA_4, sourceUrl: commons("Beautiful_Roads.jpg") },
  },
  patiala: {
    src: "/images/cities/patiala.webp",
    alt: "Sheesh Mahal in Patiala's Old Moti Bagh Palace, with its domed towers and the Lachman Jhoola suspension bridge",
    caption: "Sheesh Mahal and the Lachman Jhoola bridge, part of the Old Moti Bagh Palace in Patiala.",
    width: 2000,
    height: 798,
    credit: { author: "Ssriram mt", ...BY_SA_4, sourceUrl: commons("Moti_Bhag_Palace.jpg") },
  },
  ambalaCantt: {
    src: "/images/cities/ambala-cantt.webp",
    alt: "Front of Ambala Cantt railway station at dusk, with its name lit in red in Hindi and English",
    caption: "Ambala Cantt Junction, headquarters of the Ambala railway division (photo cropped).",
    width: 2000,
    height: 872,
    credit: { author: "ArmouredCyborg", ...BY_SA_4, sourceUrl: commons("Ambala_Cantonment_railway_station.jpg") },
  },
  firozpur: {
    src: "/images/cities/firozpur.webp",
    alt: "The National Martyrs Memorial at Hussainiwala near Firozpur, a red wall with three golden busts",
    caption: "The National Martyrs Memorial at Hussainiwala, about 11 km from Firozpur city.",
    width: 2000,
    height: 1160,
    credit: {
      author: "Kuldeepburjbhalaike",
      ...BY_SA_4,
      sourceUrl: commons("Hussainiwala_National_Martyrs_Memorial,_Ferozepur.jpg"),
    },
  },
  fazilka: {
    src: "/images/cities/fazilka.webp",
    alt: "Yellow station sign reading Fazilka Junction in Punjabi, Hindi and English, beside the railway tracks",
    caption: "Fazilka Junction. Trains run to Firozpur, Abohar and Bathinda, but not to Chandigarh (photo cropped).",
    width: 2000,
    height: 872,
    credit: { author: "Stalinjeet", ...BY_SA_4, sourceUrl: commons("Fazilka_1.jpg") },
  },
} as const;

/** IMD 1991 to 2020 climatological normals (the source for every climate chart). */
export const IMD_NORMALS = "https://imdpune.gov.in/library/public/Climatological%20Tables%201991-2020.pdf";
