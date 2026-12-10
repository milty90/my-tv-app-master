export async function fetchTvData() {
  const url = `https://tv-scraper.onrender.com/`;

  try {
    const response = await fetch(url);
    const result = await response.json();
    console.log(result.info);
    return result;
  } catch (error) {
    console.error(error);
    return [];
  }
}
export const simpleData = [
 {
      "Kanal": "ARD",
      "KanalLogo": "https://images.tvmovie.de/ard-programm-heute,id=a3d06aed,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Eiskunstlauf: Grand Prix",
        "Start": "16:15",
        "End": "16:45",
        "Category": "Eiskunstlauf",
        "Link": "https://www.tvmovie.de/tv/eiskunstlauf-grand-prix-epg-237995391",
        "Thumbnail": "https://images.tvmovie.de/eiskunstlauf-,id=e8a580cf,b=tvmovie,w=120,ca=9.67,0,76.33,100,rm=sk.webp",
        "Progress": 93
      },
      "after": {
        "Program": "Para-Biathlon: Weltcup",
        "Start": "16:45",
        "End": "17:15",
        "Category": "Behindertensport",
        "Link": "https://www.tvmovie.de/tv/para-biathlon-weltcup-epg-242642253",
        "Thumbnail": "https://images.tvmovie.de/para-biathlon-weltcup,id=b8a4dcc0,b=tvmovie,w=120,ca=12.66,0,79.34,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ZDF",
      "KanalLogo": "https://images.tvmovie.de/zdf-fernsehsender-logo,id=4bc9948d,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Die Rosenheim-Cops",
        "Start": "16:10",
        "End": "17:00",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/die-rosenheim-cops-epg-237960723",
        "Thumbnail": "https://images.tvmovie.de/b55129318d0458b8055d261aa62e2faef9eb2f11,id=c07fb2f9,b=tvmovie,w=120,ca=0.00,0.00,66.69,100.00,rm=sk.webp",
        "Progress": 66
      },
      "after": {
        "Program": "heute",
        "Start": "17:00",
        "End": "17:10",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/heute-epg-237960747",
        "Thumbnail": "https://images.tvmovie.de/6c2c56a7641e5689be66c1abed61aaa015f8b42a,id=a5764c1e,b=tvmovie,w=120,ca=42.87,0.00,99.12,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "RTL",
      "KanalLogo": "https://images.tvmovie.de/rtl-logo-1,id=ea582ac5,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Ulrich Wetzel - Das Strafgericht",
        "Start": "15:55",
        "End": "17:00",
        "Category": "Gerichtsshow",
        "Link": "https://www.tvmovie.de/tv/ulrich-wetzel-das-strafgericht-epg-238193535",
        "Thumbnail": "https://images.tvmovie.de/4f8a9b17767f0633d1b23f57816690bb65593959,id=d10d6b3b,b=tvmovie,w=120,ca=16.65,0.00,83.35,100.00,rm=sk.webp",
        "Progress": 74
      },
      "after": {
        "Program": "Ulrich Wetzel - Das Jugendgericht",
        "Start": "17:00",
        "End": "17:30",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/ulrich-wetzel-das-jugendgericht-epg-238193538",
        "Thumbnail": "https://images.tvmovie.de/70258377fd8ab3993e2139301ec9ec70d43b05d9,id=7a053c34,b=tvmovie,w=120,ca=14.65,0.00,81.35,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "SAT.1",
      "KanalLogo": "https://images.tvmovie.de/sat1-3d-bm-rgb-1,id=da2e0d7c,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Auf Streife",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/auf-streife-epg-237999216",
        "Thumbnail": "https://images.tvmovie.de/auf-streife,id=71b97ee6,b=tvmovie,w=120,ca=25.67,0,92.33,100,rm=sk.webp",
        "Progress": 71
      },
      "after": {
        "Program": "Notruf",
        "Start": "17:00",
        "End": "17:30",
        "Category": "Reportage",
        "Link": "https://www.tvmovie.de/tv/notruf-epg-237999218",
        "Thumbnail": "https://images.tvmovie.de/notruf,id=e373a7b9,b=tvmovie,w=120,ca=27.66,0,94.34,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "PRO 7",
      "KanalLogo": "https://images.tvmovie.de/989baf10-df22-11e5-9740-93b852ac6756-1,id=87aefbd7,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "The Big Bang Theory",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Sitcom",
        "Link": "https://www.tvmovie.de/tv/the-big-bang-theory-epg-238017857",
        "Thumbnail": "https://images.tvmovie.de/6bd0da80bc00f72c471d2172853df18e6faa9838,id=7baf9f61,b=tvmovie,w=120,ca=7.00,0.00,85.00,100.00,rm=sk.webp",
        "Progress": 43
      },
      "after": {
        "Program": "taff",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Boulevardmagazin",
        "Link": "https://www.tvmovie.de/tv/taff-epg-238017863",
        "Thumbnail": "https://images.tvmovie.de/taff,id=abbd2b0f,b=tvmovie,w=120,ca=0.64,0,67.36,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "RTL2",
      "KanalLogo": "https://images.tvmovie.de/rtlzwei-logo-2019,id=c0b6592e,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hartz und herzlich - Tag für Tag Rostock",
        "Start": "16:10",
        "End": "17:10",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/hartz-und-herzlich-tag-fuer-tag-rostock-epg-238276379",
        "Thumbnail": "https://images.tvmovie.de/7076beb3bc6d14e7fec7475245a672439ec98736,id=5ca34832,b=tvmovie,w=120,ca=25.86,0.00,82.14,100.00,rm=sk.webp",
        "Progress": 55
      },
      "after": {
        "Program": "Hartz und herzlich - Tag für Tag",
        "Start": "17:10",
        "End": "18:10",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/hartz-und-herzlich-tag-fuer-tag-epg-240238721",
        "Thumbnail": "https://images.tvmovie.de/062cd5632f38d1ef202d653d472f83806b105705,id=9b5c5e70,b=tvmovie,w=120,ca=21.92,0.00,78.08,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "KABEL 1",
      "KanalLogo": "https://images.tvmovie.de/k1-2d-bm-rgb-1,id=c8c242d7,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Monk",
        "Start": "16:00",
        "End": "16:55",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/monk-epg-238182733",
        "Thumbnail": "https://images.tvmovie.de/0e309edffa8a3ef6818f597b9427ebf427356416,id=1fbf397f,b=tvmovie,w=120,ca=0.00,0.00,66.67,100.00,rm=sk.webp",
        "Progress": 78
      },
      "after": {
        "Program": "Abenteuer Leben täglich",
        "Start": "16:55",
        "End": "17:55",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/abenteuer-leben-taeglich-epg-238182738",
        "Thumbnail": "https://images.tvmovie.de/abenteuer-leben,id=d8cdfc79,b=tvmovie,w=120,ca=15.67,0,82.33,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "VOX",
      "KanalLogo": "https://images.tvmovie.de/98b55190-df22-11e5-9740-93b852ac6756-1,id=c2707854,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Das Duell - Zwischen Tüll und Tränen",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/das-duell-zwischen-tuell-und-traenen-epg-238222088",
        "Thumbnail": "https://images.tvmovie.de/das-duell-zwischen-tuell-und-traenen,id=f91fe102,b=tvmovie,w=120,ca=0,0,56.24,100,rm=sk.webp",
        "Progress": 71
      },
      "after": {
        "Program": "Zwischen Tüll und Tränen",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/zwischen-tuell-und-traenen-epg-238222097",
        "Thumbnail": "https://images.tvmovie.de/das-duell-zwischen-tuell-und-traenen,id=f91fe102,b=tvmovie,w=120,ca=0,0,56.24,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ARTE",
      "KanalLogo": "https://images.tvmovie.de/9c808a60-df22-11e5-9740-93b852ac6756-1,id=ed828617,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Das Comeback des Kaninchenkauzes",
        "Start": "16:35",
        "End": "17:30",
        "Category": "Naturdokumentation",
        "Link": "https://www.tvmovie.de/tv/das-comeback-des-kaninchenkauzes-epg-237452480",
        "Thumbnail": "https://images.tvmovie.de/d541af166be7d221785b6d9b55ad6ae5663733e6,id=5eddb22f,b=tvmovie,w=120,ca=15.00,0.00,81.00,100.00,rm=sk.webp",
        "Progress": 14
      },
      "after": {
        "Program": "Skandinavien",
        "Start": "17:30",
        "End": "18:25",
        "Category": "Naturdokumentation",
        "Link": "https://www.tvmovie.de/tv/skandinavien-epg-237452479",
        "Thumbnail": "https://images.tvmovie.de/5bc92e96407c6aeacd1119eb4de4f668d78b2dc2,id=69ea6bd6,b=tvmovie,w=120,ca=34.00,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "3SAT",
      "KanalLogo": "https://images.tvmovie.de/3sat-2019,id=74b96f06,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Die schönsten Bahnstrecken von oben",
        "Start": "16:17",
        "End": "17:01",
        "Category": "Naturdokumentation",
        "Link": "https://www.tvmovie.de/tv/die-schoensten-bahnstrecken-von-oben-epg-237722491",
        "Thumbnail": "https://images.tvmovie.de/0d2053bedfe5ec7084200b8f06dba4e3f051c7c0,id=aa736d3e,b=tvmovie,w=120,ca=11.61,0.00,78.39,100.00,rm=sk.webp",
        "Progress": 59
      },
      "after": {
        "Program": "Die schönsten Bahnstrecken von oben",
        "Start": "17:01",
        "End": "17:45",
        "Category": "Naturdokumentation",
        "Link": "https://www.tvmovie.de/tv/die-schoensten-bahnstrecken-von-oben-epg-237722495",
        "Thumbnail": "https://images.tvmovie.de/9d5be25f4fe680a1c65db68a7346c51f96383964,id=b2a22690,b=tvmovie,w=120,ca=10.86,0.00,67.14,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Tele 5",
      "KanalLogo": "https://images.tvmovie.de/tele5-logo-1,id=2cb4ecdd,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Stargate",
        "Start": "16:10",
        "End": "17:10",
        "Category": "Science-Fiction-Serie",
        "Link": "https://www.tvmovie.de/tv/stargate-epg-238152000",
        "Thumbnail": "https://images.tvmovie.de/64044d772ed08c1924a4f12d86e4d73c5d251ddb,id=d9bffd3e,b=tvmovie,w=120,ca=17.77,0.00,94.23,100.00,rm=sk.webp",
        "Progress": 55
      },
      "after": {
        "Program": "Stargate Atlantis",
        "Start": "17:10",
        "End": "18:10",
        "Category": "Science-Fiction-Serie",
        "Link": "https://www.tvmovie.de/tv/stargate-atlantis-epg-238154128",
        "Thumbnail": "https://images.tvmovie.de/558d9883f0daeb34306ad00cb2edba328a32b126,id=f7801f00,b=tvmovie,w=120,ca=1.10,0.00,72.90,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ZDF neo",
      "KanalLogo": "https://images.tvmovie.de/zdfneo-logo,id=2d7fa3d9,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "The Rookie",
        "Start": "16:25",
        "End": "17:05",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/the-rookie-epg-237981589",
        "Thumbnail": "https://images.tvmovie.de/3aef17414fc7dcbe670f589d9c87faadd34b0597,id=f2a16dd5,b=tvmovie,w=120,ca=33.18,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "Suits",
        "Start": "17:05",
        "End": "17:45",
        "Category": "Anwaltsserie",
        "Link": "https://www.tvmovie.de/tv/suits-epg-237981590",
        "Thumbnail": "https://images.tvmovie.de/0c7ca79df844bc0ef6833f1fcb2cee4e53e9ae19,id=c9b86cbe,b=tvmovie,w=120,ca=0.79,0.00,67.21,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "NITRO",
      "KanalLogo": "https://images.tvmovie.de/nitro-tv-programm-heute,id=c77d1f7d,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "M.A.S.H.",
        "Start": "16:30",
        "End": "16:55",
        "Category": "Comedyserie",
        "Link": "https://www.tvmovie.de/tv/mash-epg-238195625",
        "Thumbnail": "https://images.tvmovie.de/d88f4e927a40130115904a1745fe22c138e95b55,id=fbacb0fc,b=tvmovie,w=120,ca=0.00,0.00,78.98,100.00,rm=sk.webp",
        "Progress": 52
      },
      "after": {
        "Program": "M.A.S.H.",
        "Start": "16:55",
        "End": "17:25",
        "Category": "Comedyserie",
        "Link": "https://www.tvmovie.de/tv/mash-epg-238195592",
        "Thumbnail": "https://images.tvmovie.de/d88f4e927a40130115904a1745fe22c138e95b55,id=a918ac48,b=tvmovie,w=120,ca=0.00,0.00,78.98,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ONE",
      "KanalLogo": "https://images.tvmovie.de/one-logo,id=80e076a3,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Die Heiland - Wir sind Anwalt",
        "Start": "16:15",
        "End": "17:05",
        "Category": "Anwaltsserie",
        "Link": "https://www.tvmovie.de/tv/die-heiland-wir-sind-anwalt-epg-238003722",
        "Thumbnail": "https://images.tvmovie.de/3ee28b0ba51774ddcf12971eb4a05ad3dd229de1,id=5b401c5e,b=tvmovie,w=120,ca=18.00,0.00,84.00,100.00,rm=sk.webp",
        "Progress": 56
      },
      "after": {
        "Program": "Rote Rosen",
        "Start": "17:05",
        "End": "17:50",
        "Category": "Telenovela",
        "Link": "https://www.tvmovie.de/tv/rote-rosen-epg-238003724",
        "Thumbnail": "https://images.tvmovie.de/rote-rosen,id=8b3ef27d,b=tvmovie,w=120,ca=0,0,66,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "sixx",
      "KanalLogo": "https://images.tvmovie.de/9937a0f0-df22-11e5-9740-93b852ac6756-1,id=2177231c,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Grey's Anatomy - Die jungen Ärzte",
        "Start": "15:50",
        "End": "16:45",
        "Category": "Arztserie",
        "Link": "https://www.tvmovie.de/tv/greys-anatomy-die-jungen-aerzte-epg-238159002",
        "Thumbnail": "https://images.tvmovie.de/954d2dcebfeb06cef7d140afc816fb2678fa1687,id=5707c266,b=tvmovie,w=120,ca=12.67,0.00,79.33,100.00,rm=sk.webp",
        "Progress": 96
      },
      "after": {
        "Program": "Desperate Housewives",
        "Start": "16:45",
        "End": "17:40",
        "Category": "Dramedyserie",
        "Link": "https://www.tvmovie.de/tv/desperate-housewives-epg-238159005",
        "Thumbnail": "https://images.tvmovie.de/4e90d0b46bab3220669b6d9d0ab044ff7e50445c,id=9c61753d,b=tvmovie,w=120,ca=0.00,0.00,66.67,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "SAT.1 Gold",
      "KanalLogo": "https://images.tvmovie.de/sat1gold,id=9cdd0e14,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Mord ist ihr Hobby",
        "Start": "16:20",
        "End": "17:15",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/mord-ist-ihr-hobby-epg-238175105",
        "Thumbnail": "https://images.tvmovie.de/8a72338dfe905847e0add94b9855c5ba21744615,id=af36e261,b=tvmovie,w=120,ca=27.92,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 42
      },
      "after": {
        "Program": "Cold Case - Kein Opfer ist je vergessen",
        "Start": "17:15",
        "End": "18:05",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/cold-case-kein-opfer-ist-je-vergessen-epg-238174990",
        "Thumbnail": "https://images.tvmovie.de/c42b7faf33ade201b31efe6d2523486ea31d076d,id=5544ddb7,b=tvmovie,w=120,ca=4.42,0.00,69.58,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "RTLup",
      "KanalLogo": "https://images.tvmovie.de/rtlup-logo,id=b87c671f,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Der Blaulicht-Report",
        "Start": "15:55",
        "End": "16:45",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/der-blaulicht-report-epg-238238953",
        "Thumbnail": "https://images.tvmovie.de/bf5d86aad2c74fa642c51cf00ce33a67882aa05c,id=15f59318,b=tvmovie,w=120,ca=0.00,0.00,56.24,100.00,rm=sk.webp",
        "Progress": 96
      },
      "after": {
        "Program": "Der Blaulicht-Report",
        "Start": "16:45",
        "End": "17:40",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/der-blaulicht-report-epg-238238874",
        "Thumbnail": "https://images.tvmovie.de/bf5d86aad2c74fa642c51cf00ce33a67882aa05c,id=ef4c8d53,b=tvmovie,w=120,ca=0.00,0.00,56.24,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Disney TV",
      "KanalLogo": "https://images.tvmovie.de/disney-tv-logo,id=8e4f8754,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Miraculous - Geschichten von Ladybug und Cat Noir",
        "Start": "16:20",
        "End": "16:50",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/miraculous-geschichten-von-ladybug-und-cat-noir-epg-238254163",
        "Thumbnail": "https://images.tvmovie.de/e6c46014c788f84da9dc2656eb3f2b68ccb98e40,id=4c4adb33,b=tvmovie,w=120,ca=6.88,0.00,63.13,100.00,rm=sk.webp",
        "Progress": 77
      },
      "after": {
        "Program": "Miraculous - Geschichten von Ladybug und Cat Noir",
        "Start": "16:50",
        "End": "17:15",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/miraculous-geschichten-von-ladybug-und-cat-noir-epg-238254165",
        "Thumbnail": "https://images.tvmovie.de/a694ba4f55893511f3c1da3dda1ff8e1fb5b2681,id=704d2fc1,b=tvmovie,w=120,ca=6.88,0.00,63.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Super RTL",
      "KanalLogo": "https://images.tvmovie.de/super-rtl-logo,id=4a15a5cf,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Willkommen bei den Louds",
        "Start": "16:25",
        "End": "16:45",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/willkommen-bei-den-louds-epg-238220811",
        "Thumbnail": "https://images.tvmovie.de/e74dd8afe76f0b17f91eeb59a8444df479a4fc85,id=832dedfc,b=tvmovie,w=120,ca=43.76,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 91
      },
      "after": {
        "Program": "SpongeBob Schwammkopf",
        "Start": "16:45",
        "End": "16:55",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/spongebob-schwammkopf-epg-238220814",
        "Thumbnail": "https://images.tvmovie.de/aceaab69486bcfcbec9b1c9e7ac1ab847c2a672b,id=a5a72531,b=tvmovie,w=120,ca=0.00,0.00,98.59,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sport1",
      "KanalLogo": "https://images.tvmovie.de/sport1-logo,id=26d1df06,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Axel",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Comedyserie",
        "Link": "https://www.tvmovie.de/tv/axel-epg-241826398",
        "Thumbnail": "https://images.tvmovie.de/axel-wills-wissen,id=102dd919,b=tvmovie,w=120,ca=10.01,0,81.99,100,rm=sk.webp",
        "Progress": 44
      },
      "after": {
        "Program": "Ladykracher",
        "Start": "17:00",
        "End": "17:30",
        "Category": "Sketch",
        "Link": "https://www.tvmovie.de/tv/ladykracher-epg-241826402",
        "Thumbnail": "https://images.tvmovie.de/ladykracher,id=1f3193a0,b=tvmovie,w=120,ca=21.88,0,78.13,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Eurosport 1",
      "KanalLogo": "https://images.tvmovie.de/eurosport-1-logo,id=40902d54,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Snooker: Shoot Out",
        "Start": "15:35",
        "End": "18:00",
        "Category": "Billard",
        "Link": "https://www.tvmovie.de/tv/snooker-shoot-out-epg-238265965",
        "Thumbnail": "https://images.tvmovie.de/snooker,id=ccc6a90b,b=tvmovie,w=120,ca=9.72,0,76.28,100,rm=sk.webp",
        "Progress": 47
      },
      "after": {
        "Program": "Wintersport",
        "Start": "18:00",
        "End": "19:00",
        "Category": "Wintersport",
        "Link": "https://www.tvmovie.de/tv/wintersport-epg-242375160",
        "Thumbnail": "https://images.tvmovie.de/wintersport,id=7934b6c4,b=tvmovie,w=120,ca=5.00,14.99,56.20,91.75,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ProSieben MAXX",
      "KanalLogo": "https://images.tvmovie.de/prosieben-maxx-tv-programm-heute,id=3def6398,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Storage Wars - Geschäfte in Texas",
        "Start": "16:15",
        "End": "16:45",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/storage-wars-geschaefte-in-texas-epg-238019187",
        "Thumbnail": "https://images.tvmovie.de/1fdd8a3adaa8eab6b9cca2d92c29e13318d9393f,id=27a8e92e,b=tvmovie,w=120,ca=6.88,0.00,63.13,100.00,rm=sk.webp",
        "Progress": 94
      },
      "after": {
        "Program": "My Hero Academia",
        "Start": "16:45",
        "End": "17:10",
        "Category": "Animeserie",
        "Link": "https://www.tvmovie.de/tv/my-hero-academia-epg-238019188",
        "Thumbnail": "https://images.tvmovie.de/my-hero-academia,id=3d1c0552,b=tvmovie,w=120,ca=13.88,0,70.13,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "DMAX",
      "KanalLogo": "https://images.tvmovie.de/9943d5f0-df22-11e5-9740-93b852ac6756-1,id=fea9cf86,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Kings Of Cash - Die Pfandleiher",
        "Start": "16:15",
        "End": "17:15",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/kings-of-cash-die-pfandleiher-epg-238162007",
        "Thumbnail": "https://cdn.tvmovie.de/images/tvmovie/epgThumbnailFallback.jpeg?v=1.2489.0",
        "Progress": 47
      },
      "after": {
        "Program": "Mr. Oro: Ca$h für Gold",
        "Start": "17:15",
        "End": "17:50",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/mr-oro-cah-fuer-gold-epg-238161932",
        "Thumbnail": "https://images.tvmovie.de/mr-oro-cash-fuer-gold,id=8c9fcedf,b=tvmovie,w=120,ca=35.9,0,92.1,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "WDR",
      "KanalLogo": "https://images.tvmovie.de/wdr-tv-programm-heute,id=70cbc03f,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hier und heute",
        "Start": "16:15",
        "End": "18:00",
        "Category": "Reportage",
        "Link": "https://www.tvmovie.de/tv/hier-und-heute-epg-238241043",
        "Thumbnail": "https://images.tvmovie.de/1-hier-und-heute-2020,id=0fbeb62d,b=tvmovie,w=120,ca=23.99,0,80.01,100,rm=sk.webp",
        "Progress": 27
      },
      "after": {
        "Program": "WDR aktuell / Lokalzeit",
        "Start": "18:00",
        "End": "18:15",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/wdr-aktuell-lokalzeit-epg-238241049",
        "Thumbnail": "https://images.tvmovie.de/wdr-aktuell,id=70f706fb,b=tvmovie,w=120,ca=7.43,0,64.57,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "NDR",
      "KanalLogo": "https://images.tvmovie.de/ndr-dachmarke,id=438e9c89,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Gefragt - Gejagt",
        "Start": "16:15",
        "End": "17:00",
        "Category": "Quiz",
        "Link": "https://www.tvmovie.de/tv/gefragt-gejagt-epg-237889257",
        "Thumbnail": "https://images.tvmovie.de/gefragt-gejagt-2025,id=a5300ee4,b=tvmovie,w=120,ca=44.3,0,100,100,rm=sk.webp",
        "Progress": 63
      },
      "after": {
        "Program": "NDR Info",
        "Start": "17:00",
        "End": "17:10",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/ndr-info-epg-237889261",
        "Thumbnail": "https://images.tvmovie.de/ndr-info-team,id=946bcc68,b=tvmovie,w=120,ca=11.99,0,68.01,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "MDR",
      "KanalLogo": "https://images.tvmovie.de/mdr-typogramm-blau-srgb,id=7af54937,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "MDR um vier",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/mdr-um-vier-epg-237884662",
        "Thumbnail": "https://images.tvmovie.de/mdr-um-vier,id=3d0060a4,b=tvmovie,w=120,ca=15.43,0,72.57,100,rm=sk.webp",
        "Progress": 44
      },
      "after": {
        "Program": "MDR um vier",
        "Start": "17:00",
        "End": "17:45",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/mdr-um-vier-epg-237884666",
        "Thumbnail": "https://images.tvmovie.de/mdr-um-vier,id=3d0060a4,b=tvmovie,w=120,ca=15.43,0,72.57,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "BR Fernsehen",
      "KanalLogo": "https://images.tvmovie.de/br-230410-rgb,id=4471fada,b=tvmovie,w=100,ca=0,0,100.00,100.00,rm=sk.webp",
      "now": {
        "Program": "Wir in Bayern",
        "Start": "16:15",
        "End": "17:30",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/wir-in-bayern-epg-238244303",
        "Thumbnail": "https://images.tvmovie.de/wir-in-bayern,id=69c3e0bc,b=tvmovie,w=120,ca=20.15,0,75.85,100,rm=sk.webp",
        "Progress": 38
      },
      "after": {
        "Program": "Frankenschau aktuell",
        "Start": "17:30",
        "End": "18:00",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/frankenschau-aktuell-epg-238244307",
        "Thumbnail": "https://images.tvmovie.de/frankenschau-aktuell,id=69d47019,b=tvmovie,w=120,ca=13.15,0,68.85,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "SWR Fernsehen",
      "KanalLogo": "https://images.tvmovie.de/9cf4d000-df22-11e5-9740-93b852ac6756-1,id=883a316a,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Kaffee oder Tee",
        "Start": "16:05",
        "End": "17:00",
        "Category": "Ratgeber",
        "Link": "https://www.tvmovie.de/tv/kaffee-oder-tee-epg-238180962",
        "Thumbnail": "https://images.tvmovie.de/kaffee-oder-tee,id=a3e556ec,b=tvmovie,w=120,ca=20.99,0,77.01,100,rm=sk.webp",
        "Progress": 69
      },
      "after": {
        "Program": "SWR Aktuell Baden-Württemberg",
        "Start": "17:00",
        "End": "17:05",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/swr-aktuell-baden-wuerttemberg-epg-238181017",
        "Thumbnail": "https://images.tvmovie.de/swr-aktuell-baden-wuerttemberg,id=6838e278,b=tvmovie,w=120,ca=21.99,0,78.01,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "HR",
      "KanalLogo": "https://images.tvmovie.de/hr-tv-programm-heute,id=7033da6f,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "hallo hessen",
        "Start": "16:00",
        "End": "16:45",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/hallo-hessen-epg-237470969",
        "Thumbnail": "https://images.tvmovie.de/hallo-hessen-moderatorenteam,id=ae1a15db,b=tvmovie,w=120,ca=13.81,0,88.19,100,rm=sk.webp",
        "Progress": 96
      },
      "after": {
        "Program": "hessenschau",
        "Start": "16:45",
        "End": "17:00",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/hessenschau-epg-237470914",
        "Thumbnail": "https://images.tvmovie.de/hessenschau-moderatoren,id=1f482349,b=tvmovie,w=120,ca=17,0,83,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "rbb",
      "KanalLogo": "https://images.tvmovie.de/rbb-logo,id=2d4f4b3b,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "In aller Freundschaft - Die jungen Ärzte",
        "Start": "16:15",
        "End": "17:05",
        "Category": "Arztserie",
        "Link": "https://www.tvmovie.de/tv/in-aller-freundschaft-die-jungen-aerzte-epg-238208528",
        "Thumbnail": "https://images.tvmovie.de/2-iaf-die-jungen-aerzte-logo-2023-1,id=10db5c49,b=tvmovie,w=120,ca=0,0,100,100,rm=sk.webp",
        "Progress": 56
      },
      "after": {
        "Program": "Panda, Gorilla & Co.",
        "Start": "17:05",
        "End": "17:53",
        "Category": "Reportage",
        "Link": "https://www.tvmovie.de/tv/panda-gorilla-und-co-epg-238208530",
        "Thumbnail": "https://images.tvmovie.de/9cd8d5eab3d2995f0dfe220280452e8059a1fe81,id=6d06a73f,b=tvmovie,w=120,ca=30.48,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ARD Alpha",
      "KanalLogo": "https://images.tvmovie.de/ard-alpha,id=cbb03336,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "alpha-thema: Die Kraft des Helfens",
        "Start": "16:30",
        "End": "17:15",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/alpha-thema-die-kraft-des-helfens-epg-237982870",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 29
      },
      "after": {
        "Program": "Gefühlswelten",
        "Start": "17:15",
        "End": "17:30",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/gefuehlswelten-epg-237982872",
        "Thumbnail": "https://images.tvmovie.de/c94f93210b3fee5e48cb204e7827cfece09622cb,id=18c30526,b=tvmovie,w=120,ca=0.66,0.00,67.34,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ZDFinfo",
      "KanalLogo": "https://images.tvmovie.de/9cb296e0-df22-11e5-9740-93b852ac6756-1,id=de87b670,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Entscheidung auf dem Schlachtfeld",
        "Start": "16:30",
        "End": "17:15",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/entscheidung-auf-dem-schlachtfeld-epg-237996707",
        "Thumbnail": "https://images.tvmovie.de/5eb6ccf264e704fc15f4704349b7431022f7fd41,id=539d9522,b=tvmovie,w=120,ca=39.88,0.00,96.13,100.00,rm=sk.webp",
        "Progress": 29
      },
      "after": {
        "Program": "Entscheidung auf dem Schlachtfeld",
        "Start": "17:15",
        "End": "18:00",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/entscheidung-auf-dem-schlachtfeld-epg-237996709",
        "Thumbnail": "https://images.tvmovie.de/140fe64c3e904f271c714e509146342f5b17b2dd,id=68ea0815,b=tvmovie,w=120,ca=16.88,0.00,73.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Phoenix",
      "KanalLogo": "https://images.tvmovie.de/phoenix-1,id=8fd4deea,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "phoenix vor ort",
        "Start": "13:00",
        "End": "17:30",
        "Category": "Aktuelle Berichte",
        "Link": "https://www.tvmovie.de/tv/phoenix-vor-ort-epg-242642845",
        "Thumbnail": "https://images.tvmovie.de/phoenix-vor-ort,id=5192dc5e,b=tvmovie,w=120,ca=7.88,0,64.13,100,rm=sk.webp",
        "Progress": 83
      },
      "after": {
        "Program": "phoenix vor ort",
        "Start": "17:30",
        "End": "18:00",
        "Category": "Aktuelle Berichte",
        "Link": "https://www.tvmovie.de/tv/phoenix-vor-ort-epg-242676903",
        "Thumbnail": "https://images.tvmovie.de/phoenix-vor-ort,id=5192dc5e,b=tvmovie,w=120,ca=7.88,0,64.13,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "KiKA",
      "KanalLogo": "https://images.tvmovie.de/kika-logo,id=ff814fa1,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Peter Pan - Neue Abenteuer",
        "Start": "16:35",
        "End": "17:00",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/peter-pan-neue-abenteuer-epg-238253065",
        "Thumbnail": "https://images.tvmovie.de/d882447cb37c3213c2ecb40830d8b011167d3541,id=fdacf52a,b=tvmovie,w=120,ca=0.00,0.00,56.25,100.00,rm=sk.webp",
        "Progress": 33
      },
      "after": {
        "Program": "Die drei Musketiere - Eine für alle, alle für Eine",
        "Start": "17:00",
        "End": "17:20",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/die-drei-musketiere-eine-fuer-alle-alle-fuer-eine-epg-238253068",
        "Thumbnail": "https://images.tvmovie.de/446912c6a519a2abbff31c1cf7ec64df7d4a5097,id=d5b9f400,b=tvmovie,w=120,ca=19.87,0.00,76.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Comedy Central",
      "KanalLogo": "https://images.tvmovie.de/comedy-central-1,id=87f37c59,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "South Park",
        "Start": "16:20",
        "End": "16:45",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/south-park-epg-237445800",
        "Thumbnail": "https://images.tvmovie.de/a459ddcfba34b8c5fcd18f4675a95bf27131ea58,id=522d439a,b=tvmovie,w=120,ca=30.87,0.00,87.13,100.00,rm=sk.webp",
        "Progress": 93
      },
      "after": {
        "Program": "American Dad!",
        "Start": "16:45",
        "End": "17:05",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/american-dad-epg-237446193",
        "Thumbnail": "https://images.tvmovie.de/cfc03caf71fb1875f5bb860f7adfb32eb5edb905,id=59fe4956,b=tvmovie,w=120,ca=0.53,0.00,89.47,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "DF1",
      "KanalLogo": "https://images.tvmovie.de/df1-tv-programm-heute,id=3a4b029d,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Quizjagd Classics",
        "Start": "16:25",
        "End": "17:20",
        "Category": "Spielshow",
        "Link": "https://www.tvmovie.de/tv/quizjagd-classics-epg-238255823",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 33
      },
      "after": {
        "Program": "Quizjagd",
        "Start": "17:20",
        "End": "18:20",
        "Category": "Spielshow",
        "Link": "https://www.tvmovie.de/tv/quizjagd-epg-242117484",
        "Thumbnail": "https://images.tvmovie.de/quizjagd,id=546b57a5,b=tvmovie,w=120,ca=36.33,0,89.67,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "TLC",
      "KanalLogo": "https://images.tvmovie.de/9c70fa00-df22-11e5-9740-93b852ac6756-1,id=3812a4f3,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hardcore Pawn: Das härteste Pfandhaus Detroits",
        "Start": "16:20",
        "End": "16:50",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/hardcore-pawn-das-haerteste-pfandhaus-detroits-epg-238226137",
        "Thumbnail": "https://images.tvmovie.de/hardcore-pawn,id=9b246c64,b=tvmovie,w=120,ca=1.88,0,58.13,100,rm=sk.webp",
        "Progress": 77
      },
      "after": {
        "Program": "Hardcore Pawn: Das härteste Pfandhaus Detroits",
        "Start": "16:50",
        "End": "17:15",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/hardcore-pawn-das-haerteste-pfandhaus-detroits-epg-238226144",
        "Thumbnail": "https://images.tvmovie.de/5e8384438a21b8dc231f066873ea6108bb441f7c,id=4b5fe00f,b=tvmovie,w=120,ca=41.88,0.00,98.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "VOXup",
      "KanalLogo": "https://images.tvmovie.de/voxup-tv-programm-heute,id=d5dc63ad,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "CSI: Den Tätern auf der Spur",
        "Start": "15:55",
        "End": "16:50",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/csi-den-taetern-auf-der-spur-epg-238234871",
        "Thumbnail": "https://images.tvmovie.de/9514d0c7ce08d51571798484761562749244b797,id=28af7609,b=tvmovie,w=120,ca=14.63,0.00,91.37,100.00,rm=sk.webp",
        "Progress": 88
      },
      "after": {
        "Program": "CSI: Miami",
        "Start": "16:50",
        "End": "17:35",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/csi-miami-epg-238234872",
        "Thumbnail": "https://images.tvmovie.de/8a9c74d2979f55cd9f641eff8e9f555a052be929,id=77f52974,b=tvmovie,w=120,ca=15.21,0.00,90.79,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "HGTV",
      "KanalLogo": "https://images.tvmovie.de/hgtv-logo-1,id=39d6dfab,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Jenny & Dave: Alte Häuser, neuer Look",
        "Start": "16:10",
        "End": "17:10",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/jenny-und-dave-alte-haeuser-neuer-look-epg-238204404",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 55
      },
      "after": {
        "Program": "Jenny & Dave: Alte Häuser, neuer Look",
        "Start": "17:10",
        "End": "18:10",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/jenny-und-dave-alte-haeuser-neuer-look-epg-238204405",
        "Thumbnail": "https://images.tvmovie.de/d6aee08d5a314c3a352f7e654d97a1f253906e18,id=dc6c0cab,b=tvmovie,w=120,ca=14.88,0.00,71.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Kabel eins Doku",
      "KanalLogo": "https://images.tvmovie.de/e50faa83-38dd-4ae9-afa4-ed485b8dfcb4-1,id=fcf917d0,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Mountain Men - Überleben in der Wildnis",
        "Start": "16:25",
        "End": "17:05",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/mountain-men-ueberleben-in-der-wildnis-epg-238002663",
        "Thumbnail": "https://images.tvmovie.de/e491804a77d2decf37ea73fdc25314e364dab095,id=4c405649,b=tvmovie,w=120,ca=14.69,0.00,75.31,100.00,rm=sk.webp",
        "Progress": 46
      },
      "after": {
        "Program": "Forged in Fire - Wettkampf der Schmiede",
        "Start": "17:05",
        "End": "17:50",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/forged-in-fire-wettkampf-der-schmiede-epg-238002652",
        "Thumbnail": "https://images.tvmovie.de/1b7b1a62f4af1bc45d69e8a47afac77a6cdfae20,id=aacfd8da,b=tvmovie,w=120,ca=42.87,0.00,99.12,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Cinema Premiere",
      "KanalLogo": "https://images.tvmovie.de/sky-cinema-premieren,id=ff801a41,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Fast & Furious 6",
        "Start": "15:45",
        "End": "17:55",
        "Category": "Actionthriller",
        "Link": "https://www.tvmovie.de/tv/fast-und-furious-6-epg-238163470",
        "Thumbnail": "https://images.tvmovie.de/bbe254d9ba8204dbdc97d68c6976367b77d7cf1f,id=cf6d011f,b=tvmovie,w=120,ca=3.33,0.00,80.67,100.00,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "Fast & Furious 7",
        "Start": "17:55",
        "End": "20:15",
        "Category": "Actionthriller",
        "Link": "https://www.tvmovie.de/tv/fast-und-furious-7-epg-238163471",
        "Thumbnail": "https://images.tvmovie.de/ae32a6e85a1a118a2f73523bbafa9fe3547cf153,id=8f6a634f,b=tvmovie,w=120,ca=10.44,0.00,51.56,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Cinema Blockbuster",
      "KanalLogo": "https://images.tvmovie.de/sky-cinema-blockbuster-logo-2026,id=abee1713,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Welcome to the Jungle",
        "Start": "16:30",
        "End": "18:15",
        "Category": "Actionkomödie",
        "Link": "https://www.tvmovie.de/tv/welcome-to-the-jungle-epg-1238251392",
        "Thumbnail": "https://images.tvmovie.de/7c17dc06d4e5c3903eb7a330fcb622c78942f4a1,id=f53cec89,b=tvmovie,w=120,ca=0.00,0.00,65.43,100.00,rm=sk.webp",
        "Progress": 13
      },
      "after": {
        "Program": "The Hitman's Wife's Bodyguard",
        "Start": "18:15",
        "End": "20:15",
        "Category": "Actionkomödie",
        "Link": "https://www.tvmovie.de/tv/the-hitmans-wifes-bodyguard-epg-1238251393",
        "Thumbnail": "https://images.tvmovie.de/caf21a3735cbf9057bc0670bc41e8d387bfe548e,id=69e02b21,b=tvmovie,w=120,ca=22.66,0.00,89.34,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Cinema Classics",
      "KanalLogo": "https://images.tvmovie.de/sky-logo-cinema-classics-1,id=36ba6b53,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Barbarella",
        "Start": "16:10",
        "End": "17:50",
        "Category": "Science-Fiction",
        "Link": "https://www.tvmovie.de/tv/barbarella-epg-238164916",
        "Thumbnail": "https://images.tvmovie.de/90f1da3ffe8b297f741e0b78a316c4383b3a2335,id=e193bdb2,b=tvmovie,w=120,ca=11.63,0.00,80.37,100.00,rm=sk.webp",
        "Progress": 33
      },
      "after": {
        "Program": "Schwarzer Sonntag",
        "Start": "17:50",
        "End": "20:15",
        "Category": "Politthriller",
        "Link": "https://www.tvmovie.de/tv/schwarzer-sonntag-epg-238164917",
        "Thumbnail": "https://images.tvmovie.de/1a439a3dbbab065a149eecca807e2ded3d201c8c,id=221f862b,b=tvmovie,w=120,ca=26.87,0.00,69.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Cinema Action",
      "KanalLogo": "https://images.tvmovie.de/sky-cinema-action,id=a7177ae5,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Sniper - Der Scharfschütze",
        "Start": "15:15",
        "End": "16:55",
        "Category": "Actionfilm",
        "Link": "https://www.tvmovie.de/tv/sniper-der-scharfschuetze-epg-238160889",
        "Thumbnail": "https://images.tvmovie.de/c6af418dcea86a0dc43814efda5032a2e8a90950,id=f16f9fd2,b=tvmovie,w=120,ca=11.83,0.00,78.17,100.00,rm=sk.webp",
        "Progress": 88
      },
      "after": {
        "Program": "Halloween: H20",
        "Start": "16:55",
        "End": "18:25",
        "Category": "Horrorfilm",
        "Link": "https://www.tvmovie.de/tv/halloween-h20-epg-238160879",
        "Thumbnail": "https://images.tvmovie.de/6ae6077631daaaa718eb768b1b155a159610448f,id=ff670e1b,b=tvmovie,w=120,ca=0.00,0.00,65.14,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Cinema Feelgood",
      "KanalLogo": "https://images.tvmovie.de/sky-cinema-feelgood-logo-2026,id=a535101c,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Ballermann 6",
        "Start": "15:20",
        "End": "16:50",
        "Category": "Komödie",
        "Link": "https://www.tvmovie.de/tv/ballermann-6-epg-238254225",
        "Thumbnail": "https://images.tvmovie.de/580fc1bc37cb718ba343f2352251ae56a1f1540f,id=d9a51c2a,b=tvmovie,w=120,ca=10.18,0.00,75.82,100.00,rm=sk.webp",
        "Progress": 92
      },
      "after": {
        "Program": "Der Zoowärter",
        "Start": "16:50",
        "End": "18:35",
        "Category": "Komödie",
        "Link": "https://www.tvmovie.de/tv/der-zoowaerter-epg-238254176",
        "Thumbnail": "https://images.tvmovie.de/09429c0d61ffe8cb729d9ed160f6499958e8cc58,id=891f8bab,b=tvmovie,w=120,ca=0.00,0.00,66.67,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Atlantic",
      "KanalLogo": "https://images.tvmovie.de/sky-atlantic-1,id=1e87a3d1,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "A Discovery Of Witches",
        "Start": "16:00",
        "End": "16:50",
        "Category": "Fantasyserie",
        "Link": "https://www.tvmovie.de/tv/a-discovery-of-witches-epg-238151182",
        "Thumbnail": "https://images.tvmovie.de/cc239ef94ac6184f38545a0e0581aaaabe8f0a7b,id=e5891a8a,b=tvmovie,w=120,ca=19.68,0.00,86.33,100.00,rm=sk.webp",
        "Progress": 87
      },
      "after": {
        "Program": "A Discovery Of Witches",
        "Start": "16:50",
        "End": "17:40",
        "Category": "Fantasyserie",
        "Link": "https://www.tvmovie.de/tv/a-discovery-of-witches-epg-238151185",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Crime",
      "KanalLogo": "https://images.tvmovie.de/sky-crime-tv-programm-heute,id=d3413cb4,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Unknown Serial Killers of America",
        "Start": "16:20",
        "End": "17:05",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/unknown-serial-killers-of-america-epg-1238160723",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 52
      },
      "after": {
        "Program": "Anwälte der Toten - Die schlimmsten Serienkiller der Welt",
        "Start": "17:05",
        "End": "17:55",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/anwaelte-der-toten-die-schlimmsten-serienkiller-der-welt-epg-1238160726",
        "Thumbnail": "https://images.tvmovie.de/anwaelte-der-toten-die-schlimmsten-serienkiller-der-welt,id=46349577,b=tvmovie,w=120,ca=4.88,0,61.13,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Warner TV Film",
      "KanalLogo": "https://images.tvmovie.de/warner-tv-film-tv-programm-heute,id=67c24efa,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Die Herrschaft des Feuers",
        "Start": "16:25",
        "End": "18:10",
        "Category": "Fantasyaction",
        "Link": "https://www.tvmovie.de/tv/die-herrschaft-des-feuers-epg-237377967",
        "Thumbnail": "https://images.tvmovie.de/ddaa84572e90c61a8291c64292910a84d1bad8c4,id=fbd06a94,b=tvmovie,w=120,ca=10.32,0.00,75.67,100.00,rm=sk.webp",
        "Progress": 17
      },
      "after": {
        "Program": "Planet der Affen",
        "Start": "18:10",
        "End": "20:15",
        "Category": "Science-Fiction",
        "Link": "https://www.tvmovie.de/tv/planet-der-affen-epg-237377269",
        "Thumbnail": "https://images.tvmovie.de/8d735ee368669dd30d9bf85546cfa9ecb0e19345,id=51bdd225,b=tvmovie,w=120,ca=33.29,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Krimi",
      "KanalLogo": "https://images.tvmovie.de/sky-krimi-1,id=66443bb7,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Alles auf Rot",
        "Start": "15:15",
        "End": "16:50",
        "Category": "Krimi",
        "Link": "https://www.tvmovie.de/tv/alles-auf-rot-epg-238148958",
        "Thumbnail": "https://images.tvmovie.de/48240ba87e93c7c8e256b4b18e514acdfb3076b6,id=d3a402de,b=tvmovie,w=120,ca=0.00,0.00,56.30,100.00,rm=sk.webp",
        "Progress": 93
      },
      "after": {
        "Program": "Alarm für Cobra 11 - Die Autobahnpolizei",
        "Start": "16:50",
        "End": "17:40",
        "Category": "Actionserie",
        "Link": "https://www.tvmovie.de/tv/alarm-fuer-cobra-11-die-autobahnpolizei-epg-238148971",
        "Thumbnail": "https://images.tvmovie.de/alarm-fuer-cobra-11-die-autobahnpolizei,id=09e69d06,b=tvmovie,w=120,ca=20.88,0,77.12,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky ONE",
      "KanalLogo": "https://images.tvmovie.de/sky-one-1,id=b7a080b9,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "S.W.A.T.",
        "Start": "16:30",
        "End": "17:15",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/swat-epg-238167601",
        "Thumbnail": "https://images.tvmovie.de/a604bb5b7f7ad3455cd5fd21ea50c13d73979f3b,id=e5952a88,b=tvmovie,w=120,ca=4.19,0.00,73.81,100.00,rm=sk.webp",
        "Progress": 30
      },
      "after": {
        "Program": "S.W.A.T.",
        "Start": "17:15",
        "End": "18:00",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/swat-epg-238167616",
        "Thumbnail": "https://images.tvmovie.de/7850c37ea77fd8ea0455dcdffa3fcf16b678d123,id=c8b8f427,b=tvmovie,w=120,ca=20.23,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Crime + Investigation",
      "KanalLogo": "https://images.tvmovie.de/crimeinvestigation-logo-schwarz,id=74d44e54,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "The First 48 - Momente der Entscheidung",
        "Start": "16:00",
        "End": "16:50",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/the-first-48-momente-der-entscheidung-epg-236107417",
        "Thumbnail": "https://images.tvmovie.de/6e608d0ac8c570cbd24f96ab432abfa75b5aaf29,id=ba91ebc5,b=tvmovie,w=120,ca=0.00,0.00,56.26,100.00,rm=sk.webp",
        "Progress": 87
      },
      "after": {
        "Program": "Am Ort des Verbrechens - Forensiker auf Spurensuche",
        "Start": "16:50",
        "End": "17:40",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/am-ort-des-verbrechens-forensiker-auf-spurensuche-epg-236107367",
        "Thumbnail": "https://images.tvmovie.de/1747aeffacb7592b01f2fba3d6ba7dda3b02866e,id=80e2edd5,b=tvmovie,w=120,ca=5.50,0.00,80.50,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Warner TV Serie",
      "KanalLogo": "https://images.tvmovie.de/wb-tv-serie-1,id=cdfa76aa,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Navy CIS",
        "Start": "16:20",
        "End": "17:10",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/navy-cis-epg-236119831",
        "Thumbnail": "https://images.tvmovie.de/def1b4e78c72050d906b6f01c7b0445b9911c20d,id=bfd1a1da,b=tvmovie,w=120,ca=33.33,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 47
      },
      "after": {
        "Program": "Navy CIS",
        "Start": "17:10",
        "End": "17:55",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/navy-cis-epg-236119833",
        "Thumbnail": "https://images.tvmovie.de/def1b4e78c72050d906b6f01c7b0445b9911c20d,id=1ab103ba,b=tvmovie,w=120,ca=33.33,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "RTL Crime",
      "KanalLogo": "https://images.tvmovie.de/rtlcrime-1,id=6319033e,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "CSI: Miami",
        "Start": "16:00",
        "End": "17:05",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/csi-miami-epg-238261397",
        "Thumbnail": "https://images.tvmovie.de/a791fe41cb634372fdca3091bc9e28c288fe62f2,id=1840bc03,b=tvmovie,w=120,ca=14.76,0.00,81.24,100.00,rm=sk.webp",
        "Progress": 67
      },
      "after": {
        "Program": "CSI: Miami",
        "Start": "17:05",
        "End": "17:50",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/csi-miami-epg-238261386",
        "Thumbnail": "https://images.tvmovie.de/73f3f31e4b4b4a6da7d82788aeaeffee5e5720b0,id=a00473ea,b=tvmovie,w=120,ca=33.52,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "13TH STREET",
      "KanalLogo": "https://images.tvmovie.de/a125cf80-df22-11e5-9740-93b852ac6756-1,id=d41518d9,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Numb3rs - Die Logik des Verbrechens",
        "Start": "16:20",
        "End": "17:10",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/numb3rs-die-logik-des-verbrechens-epg-238133425",
        "Thumbnail": "https://images.tvmovie.de/4ee40bc07cfb0f835e7ead42f742e77aa9512fb2,id=688e62c5,b=tvmovie,w=120,ca=33.33,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 47
      },
      "after": {
        "Program": "Numb3rs - Die Logik des Verbrechens",
        "Start": "17:10",
        "End": "17:55",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/numb3rs-die-logik-des-verbrechens-epg-238133421",
        "Thumbnail": "https://images.tvmovie.de/c11c4e5806a7541eb66285366aabf34462073f93,id=7054bcbd,b=tvmovie,w=120,ca=0.00,0.00,68.29,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "SAT.1 emotions",
      "KanalLogo": "https://images.tvmovie.de/s1e-logo-rgb-dark-1,id=54dca31e,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Das Küstenrevier",
        "Start": "16:05",
        "End": "16:40",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/das-kuestenrevier-epg-238131766",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Die Landarztpraxis",
        "Start": "16:40",
        "End": "17:15",
        "Category": "Arztserie",
        "Link": "https://www.tvmovie.de/tv/die-landarztpraxis-epg-238131771",
        "Thumbnail": "https://images.tvmovie.de/die-landarztpraxis,id=c86a990c,b=tvmovie,w=120,ca=21.66,0,88.34,100,rm=sk.webp",
        "Progress": 9
      }
    },
    {
      "Kanal": "ProSieben FUN",
      "KanalLogo": "https://images.tvmovie.de/prosieben-fun-tv-programm-heute,id=77c332b3,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "American Dad!",
        "Start": "16:15",
        "End": "16:40",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/american-dad-epg-238147590",
        "Thumbnail": "https://images.tvmovie.de/0d25ccc32199e01b28ac4bb8ee89dec18e1a150a,id=eeb2b641,b=tvmovie,w=120,ca=16.88,0.00,73.13,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "American Dad!",
        "Start": "16:40",
        "End": "17:00",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/american-dad-epg-238147593",
        "Thumbnail": "https://images.tvmovie.de/3e0563b4ad1b072b493b6c30853fa2c30c626ea5,id=ce963626,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 17
      }
    },
    {
      "Kanal": "Sky Sci-Fi",
      "KanalLogo": "https://images.tvmovie.de/sky-sci-fi-2026-stacked-logo,id=bc9ca87c,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Star Trek - Raumschiff Voyager",
        "Start": "16:10",
        "End": "17:00",
        "Category": "Science-Fiction-Serie",
        "Link": "https://www.tvmovie.de/tv/star-trek-raumschiff-voyager-epg-241587751",
        "Thumbnail": "https://images.tvmovie.de/8eced9824555cf22c07e5ff559250945d1fafa03,id=5a97f73a,b=tvmovie,w=120,ca=11.64,0.00,78.36,100.00,rm=sk.webp",
        "Progress": 67
      },
      "after": {
        "Program": "Star Trek - Raumschiff Voyager",
        "Start": "17:00",
        "End": "17:50",
        "Category": "Science-Fiction-Serie",
        "Link": "https://www.tvmovie.de/tv/star-trek-raumschiff-voyager-epg-241587756",
        "Thumbnail": "https://images.tvmovie.de/5660e06ad13fb808f179409f55fcea70065fbfcf,id=cd970eaa,b=tvmovie,w=120,ca=23.67,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Universal TV",
      "KanalLogo": "https://images.tvmovie.de/universal-tv-tv-programm-heute,id=15403b4b,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Chicago PD",
        "Start": "16:30",
        "End": "17:15",
        "Category": "Actionserie",
        "Link": "https://www.tvmovie.de/tv/chicago-pd-epg-1238125427",
        "Thumbnail": "https://images.tvmovie.de/f99fee55272baae539868f3dd39a82b71114c17a,id=f9afc02d,b=tvmovie,w=120,ca=11.67,0.00,78.33,100.00,rm=sk.webp",
        "Progress": 30
      },
      "after": {
        "Program": "Chicago PD",
        "Start": "17:15",
        "End": "18:00",
        "Category": "Actionserie",
        "Link": "https://www.tvmovie.de/tv/chicago-pd-epg-1238125409",
        "Thumbnail": "https://images.tvmovie.de/a0ef267769289a388fa2a3e4441ac631a348b8ab,id=2a4406fa,b=tvmovie,w=120,ca=0.00,0.00,56.25,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "RTL Passion",
      "KanalLogo": "https://images.tvmovie.de/rtlpassion-1,id=ffbb38ad,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Gute Zeiten, schlechte Zeiten",
        "Start": "16:15",
        "End": "16:40",
        "Category": "Daily Soap",
        "Link": "https://www.tvmovie.de/tv/gute-zeiten-schlechte-zeiten-epg-238191396",
        "Thumbnail": "https://images.tvmovie.de/gute-zeiten-schlechte-zeiten,id=1cef0540,b=tvmovie,w=120,ca=20.88,0,77.13,100,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Gute Zeiten, schlechte Zeiten",
        "Start": "16:40",
        "End": "17:10",
        "Category": "Daily Soap",
        "Link": "https://www.tvmovie.de/tv/gute-zeiten-schlechte-zeiten-epg-238191398",
        "Thumbnail": "https://images.tvmovie.de/gute-zeiten-schlechte-zeiten,id=1cef0540,b=tvmovie,w=120,ca=20.88,0,77.13,100,rm=sk.webp",
        "Progress": 11
      }
    },
    {
      "Kanal": "Romance TV",
      "KanalLogo": "https://images.tvmovie.de/romance-tv-1,id=b6ca2259,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Das Traumschiff",
        "Start": "15:25",
        "End": "17:00",
        "Category": "Unterhaltungsreihe",
        "Link": "https://www.tvmovie.de/tv/das-traumschiff-epg-237966351",
        "Thumbnail": "https://images.tvmovie.de/8e613cf1382756f6af9460687b7460061194398b,id=fc583c4e,b=tvmovie,w=120,ca=33.32,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 82
      },
      "after": {
        "Program": "Rosamunde Pilcher: Wer immer du bist",
        "Start": "17:00",
        "End": "18:35",
        "Category": "Melodram",
        "Link": "https://www.tvmovie.de/tv/rosamunde-pilcher-wer-immer-du-bist-epg-237966352",
        "Thumbnail": "https://images.tvmovie.de/feb3381de34dbb8a67e671264cdaaa30502dd78e,id=1d9bd895,b=tvmovie,w=120,ca=2.88,0.00,59.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Warner TV Comedy",
      "KanalLogo": "https://images.tvmovie.de/wb-tv-commedy-1,id=00973e7e,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "King of Queens",
        "Start": "16:10",
        "End": "16:35",
        "Category": "Sitcom",
        "Link": "https://www.tvmovie.de/tv/king-of-queens-epg-237152944",
        "Thumbnail": "https://images.tvmovie.de/142145e154a22b491a7949ff8fbf175a73b3af17,id=ff3b4e6a,b=tvmovie,w=120,ca=4.77,0.00,81.23,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "King of Queens",
        "Start": "16:35",
        "End": "17:00",
        "Category": "Sitcom",
        "Link": "https://www.tvmovie.de/tv/king-of-queens-epg-237152945",
        "Thumbnail": "https://images.tvmovie.de/5086cf48defa79a2f4ee4a24b1198c8509eddedf,id=efddada6,b=tvmovie,w=120,ca=23.55,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 34
      }
    },
    {
      "Kanal": "kabel eins classics",
      "KanalLogo": "https://images.tvmovie.de/kabel-1-classics-1,id=04bfc0ff,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "RoboCop 2",
        "Start": "14:55",
        "End": "16:50",
        "Category": "Science-Fiction",
        "Link": "https://www.tvmovie.de/tv/robocop-2-epg-238010734",
        "Thumbnail": "https://images.tvmovie.de/4b15f47485d811ae2ce57013ac951fe1584f2724,id=415b9484,b=tvmovie,w=120,ca=7.12,0.00,72.88,100.00,rm=sk.webp",
        "Progress": 94
      },
      "after": {
        "Program": "RoboCop 3",
        "Start": "16:50",
        "End": "18:35",
        "Category": "Science-Fiction",
        "Link": "https://www.tvmovie.de/tv/robocop-3-epg-238010733",
        "Thumbnail": "https://images.tvmovie.de/87f0f592a4c5b9117874c65dec8000107e63425d,id=ea0c3248,b=tvmovie,w=120,ca=26.20,0.00,93.80,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sony Entertainment",
      "KanalLogo": "https://images.tvmovie.de/a90fdf60-df22-11e5-9740-93b852ac6756-1,id=59b0713d,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Cedar Cove",
        "Start": "16:20",
        "End": "17:05",
        "Category": "Dramaserie",
        "Link": "https://www.tvmovie.de/tv/cedar-cove-epg-236242496",
        "Thumbnail": "https://images.tvmovie.de/e4f2edab58bc9c3cbf6ecdd5ae31509b4b1b6f9e,id=bc253a77,b=tvmovie,w=120,ca=16.67,0.00,83.33,100.00,rm=sk.webp",
        "Progress": 52
      },
      "after": {
        "Program": "Professor T: Verschlüsselt",
        "Start": "17:05",
        "End": "17:55",
        "Category": "Krimireihe",
        "Link": "https://www.tvmovie.de/tv/professor-t-verschluesselt-epg-236242472",
        "Thumbnail": "https://images.tvmovie.de/3db13ddb9294a35f9c72d1539ed30258e53e68e1,id=e2e892a1,b=tvmovie,w=120,ca=43.75,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Kinowelt TV",
      "KanalLogo": "https://images.tvmovie.de/kw-logo-blue-rgb-white-scaled,id=dbed69af,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Das Ereignis",
        "Start": "14:55",
        "End": "16:35",
        "Category": "Drama",
        "Link": "https://www.tvmovie.de/tv/das-ereignis-epg-236335441",
        "Thumbnail": "https://images.tvmovie.de/a2ba2d300e6092e946041a377972a8a44ef94ec7,id=06373b29,b=tvmovie,w=120,ca=20.67,0.00,87.33,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Der Wein und der Wind",
        "Start": "16:35",
        "End": "18:25",
        "Category": "Komödie",
        "Link": "https://www.tvmovie.de/tv/der-wein-und-der-wind-epg-236335443",
        "Thumbnail": "https://images.tvmovie.de/35b93b3a50ceff529f19b909094673b5e1844797,id=c5946c07,b=tvmovie,w=120,ca=0.00,0.00,66.65,100.00,rm=sk.webp",
        "Progress": 8
      }
    },
    {
      "Kanal": "Silverline",
      "KanalLogo": "https://images.tvmovie.de/a2a7dba0-df22-11e5-9740-93b852ac6756-1,id=78cdea93,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "All Eyez on Me",
        "Start": "15:05",
        "End": "17:20",
        "Category": "Biografie",
        "Link": "https://www.tvmovie.de/tv/all-eyez-on-me-epg-238923516",
        "Thumbnail": "https://images.tvmovie.de/0183f2cf529e907940daa1bf148d03545f5608e0,id=ca75fc54,b=tvmovie,w=120,ca=6.70,0.00,73.30,100.00,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "Kosmokiller - Sie fressen alles",
        "Start": "17:20",
        "End": "18:40",
        "Category": "Science-Fiction-Horror",
        "Link": "https://www.tvmovie.de/tv/kosmokiller-sie-fressen-alles-epg-238923517",
        "Thumbnail": "https://images.tvmovie.de/6d47e63af52293bf0b933c1a6987fd7fc30d12eb,id=f4925e12,b=tvmovie,w=120,ca=5.88,0.00,62.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "AXN White",
      "KanalLogo": "https://images.tvmovie.de/axnwhite-1,id=8a118c08,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Murdoch Mysteries",
        "Start": "18:45",
        "End": "19:30",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/murdoch-mysteries-epg-236242500",
        "Thumbnail": "https://images.tvmovie.de/d017b3163e40fa7b93288ed3966f05d40d9a1852,id=96afe21d,b=tvmovie,w=120,ca=43.75,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Murdoch Mysteries",
        "Start": "19:30",
        "End": "20:15",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/murdoch-mysteries-epg-236242470",
        "Thumbnail": "https://images.tvmovie.de/562f60778b3f25ccecf72e0f62e90b28a4eba88b,id=52315be9,b=tvmovie,w=120,ca=11.88,0.00,68.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "AXN Black",
      "KanalLogo": "https://images.tvmovie.de/axn-black-1,id=91c9a20b,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Sea Patrol",
        "Start": "16:30",
        "End": "17:15",
        "Category": "Abenteuerserie",
        "Link": "https://www.tvmovie.de/tv/sea-patrol-epg-236241287",
        "Thumbnail": "https://images.tvmovie.de/4adbd6680ac2519cded7d1cd4aa48bc71e4cb5eb,id=d7ed089f,b=tvmovie,w=120,ca=19.68,0.00,86.32,100.00,rm=sk.webp",
        "Progress": 30
      },
      "after": {
        "Program": "Sea Patrol",
        "Start": "17:15",
        "End": "18:00",
        "Category": "Abenteuerserie",
        "Link": "https://www.tvmovie.de/tv/sea-patrol-epg-236241288",
        "Thumbnail": "https://images.tvmovie.de/572c024c2a23b50dea1a04bde266ad8486d37278,id=4626f014,b=tvmovie,w=120,ca=12.68,0.00,79.32,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Nature",
      "KanalLogo": "https://images.tvmovie.de/sky-nature-tv-programm-heute,id=767d8f38,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hai Squad",
        "Start": "15:50",
        "End": "16:45",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/hai-squad-epg-238269315",
        "Thumbnail": "https://images.tvmovie.de/05d07cac8156b0fccdb92ceea93fb9fe7f4ceb0b,id=3496cadb,b=tvmovie,w=120,ca=31.87,0.00,88.13,100.00,rm=sk.webp",
        "Progress": 97
      },
      "after": {
        "Program": "Costa Rica - Das Jaguar-Paradies",
        "Start": "16:45",
        "End": "17:40",
        "Category": "Tierdokumentation",
        "Link": "https://www.tvmovie.de/tv/costa-rica-das-jaguar-paradies-epg-238269317",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Documentaries",
      "KanalLogo": "https://images.tvmovie.de/sky-documentaries-programm,id=7b0b7722,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Life Below Zero - Überleben in Alaska",
        "Start": "16:00",
        "End": "16:50",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/life-below-zero-ueberleben-in-alaska-epg-238213802",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 87
      },
      "after": {
        "Program": "Life Below Zero - Überleben in Alaska",
        "Start": "16:50",
        "End": "17:45",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/life-below-zero-ueberleben-in-alaska-epg-238213920",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Showcase",
      "KanalLogo": "https://images.tvmovie.de/sky-showcase-programm,id=406e922b,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hubert ohne Staller",
        "Start": "16:10",
        "End": "17:05",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/hubert-ohne-staller-epg-238146367",
        "Thumbnail": "https://images.tvmovie.de/1-xiii-hubert-ohne-staller,id=6d11bcd5,b=tvmovie,w=120,ca=39.15,0,94.85,100,rm=sk.webp",
        "Progress": 61
      },
      "after": {
        "Program": "Hubert ohne Staller",
        "Start": "17:05",
        "End": "17:55",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/hubert-ohne-staller-epg-238146374",
        "Thumbnail": "https://images.tvmovie.de/1-xiii-hubert-ohne-staller,id=6d11bcd5,b=tvmovie,w=120,ca=39.15,0,94.85,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "nickelodeon",
      "KanalLogo": "https://images.tvmovie.de/nickelodeon-2023-logo-outline,id=1e5006c8,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Schere, Stein, Papier",
        "Start": "16:15",
        "End": "16:45",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/schere-stein-papier-epg-242638350",
        "Thumbnail": "https://images.tvmovie.de/af96faccf16a540fa87685aaf96ce28cbddf5c9d,id=dfb3490d,b=tvmovie,w=120,ca=0.00,0.00,56.25,100.00,rm=sk.webp",
        "Progress": 95
      },
      "after": {
        "Program": "Die Patrick Star Show",
        "Start": "16:45",
        "End": "17:10",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/die-patrick-star-show-epg-237302396",
        "Thumbnail": "https://images.tvmovie.de/e0cfd3cfa5e4fce01c6b68e282a4add66f61284c,id=5c012ed1,b=tvmovie,w=120,ca=22.88,0.00,79.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "TOGGO Plus",
      "KanalLogo": "https://images.tvmovie.de/toggoplus-logo,id=8316fde4,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Witch Detectives",
        "Start": "16:15",
        "End": "16:45",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/witch-detectives-epg-240202988",
        "Thumbnail": "https://images.tvmovie.de/witch-detectives,id=efb5c350,b=tvmovie,w=120,ca=20.85,0,77.15,100,rm=sk.webp",
        "Progress": 95
      },
      "after": {
        "Program": "Wild Kat",
        "Start": "16:45",
        "End": "17:15",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/wild-kat-epg-240202990",
        "Thumbnail": "https://images.tvmovie.de/wild-kat,id=9b4460fe,b=tvmovie,w=120,ca=30.59,0,71.41,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Nick jr.",
      "KanalLogo": "https://images.tvmovie.de/nick-jr-tv-programm-heute,id=ec09942f,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Dora: Sag \"Hallo\" zum Abenteuer",
        "Start": "16:30",
        "End": "16:50",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/dora-sag-hallo-zum-abenteuer-epg-237483765",
        "Thumbnail": "https://images.tvmovie.de/97629bfcc8cd51b19c7342206cd7b70d2c57edd4,id=e1a09fab,b=tvmovie,w=120,ca=14.88,0.00,71.13,100.00,rm=sk.webp",
        "Progress": 67
      },
      "after": {
        "Program": "Dora: Sag \"Hallo\" zum Abenteuer",
        "Start": "16:50",
        "End": "17:00",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/dora-sag-hallo-zum-abenteuer-epg-237484179",
        "Thumbnail": "https://images.tvmovie.de/29d0bfdc819965534e7a87175a11c4be171324e9,id=743a9923,b=tvmovie,w=120,ca=0.00,0.00,56.25,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Fix und Foxi",
      "KanalLogo": "https://images.tvmovie.de/a39ebec0-df22-11e5-9740-93b852ac6756-1,id=034818d7,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Malo Korrigan",
        "Start": "16:20",
        "End": "16:50",
        "Category": "Animationsserie",
        "Link": "https://www.tvmovie.de/tv/malo-korrigan-epg-237559143",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 78
      },
      "after": {
        "Program": "Arsène Lupin, der Meisterdieb",
        "Start": "16:50",
        "End": "17:15",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/arsene-lupin-der-meisterdieb-epg-237559146",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Cartoon Network",
      "KanalLogo": "https://images.tvmovie.de/a20de590-df22-11e5-9740-93b852ac6756-1,id=e6f46cde,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Clarence",
        "Start": "16:25",
        "End": "16:35",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/clarence-epg-237372610",
        "Thumbnail": "https://images.tvmovie.de/608cf9fd0e95902a17b41182fa90ef857faf6d82,id=b29e7ff7,b=tvmovie,w=120,ca=26.57,0.00,69.43,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Adventure Time: Side Quests",
        "Start": "16:35",
        "End": "16:50",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/adventure-time-side-quests-epg-237372671",
        "Thumbnail": "https://images.tvmovie.de/a856c4e21f22165be601246d886055d61aaa0a33,id=dcdd02ea,b=tvmovie,w=120,ca=0.00,0.00,56.25,100.00,rm=sk.webp",
        "Progress": 56
      }
    },
    {
      "Kanal": "Cartoonito",
      "KanalLogo": "https://images.tvmovie.de/cartoonito-1,id=cdec7517,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Dino Ranch: Island Explorers",
        "Start": "16:35",
        "End": "16:55",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/dino-ranch-island-explorers-epg-236259204",
        "Thumbnail": "https://images.tvmovie.de/468e4421f391c0de59eb2015dcf7630e9a12fbf4,id=c2e9ad0f,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 43
      },
      "after": {
        "Program": "Mr. Bean - Die Cartoon-Serie",
        "Start": "16:55",
        "End": "17:05",
        "Category": "Zeichentrickserie",
        "Link": "https://www.tvmovie.de/tv/mr-bean-die-cartoon-serie-epg-236259265",
        "Thumbnail": "https://images.tvmovie.de/3ac56f3232f175e520a0fc7a2748652ce9609894,id=5f02651b,b=tvmovie,w=120,ca=24.88,0.00,81.12,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sportdigital1+",
      "KanalLogo": "https://images.tvmovie.de/sportdigital1-logo-2025,id=207d7980,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Fußball: AFC Champions League",
        "Start": "15:40",
        "End": "17:35",
        "Category": "Fußball",
        "Link": "https://www.tvmovie.de/tv/fussball-afc-champions-league-epg-239035729",
        "Thumbnail": "https://images.tvmovie.de/c5ad4def32b431eb19242f154c188a0533ee49f3,id=a402bebb,b=tvmovie,w=120,ca=14.88,0.00,71.13,100.00,rm=sk.webp",
        "Progress": 55
      },
      "after": {
        "Program": "Going Pro",
        "Start": "17:35",
        "End": "18:00",
        "Category": "Motorsport",
        "Link": "https://www.tvmovie.de/tv/going-pro-epg-239527484",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Eurosport 2",
      "KanalLogo": "https://images.tvmovie.de/eurosport2-1,id=74f316c1,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Skispringen: Weltcup",
        "Start": "16:30",
        "End": "17:30",
        "Category": "Skispringen",
        "Link": "https://www.tvmovie.de/tv/skispringen-weltcup-epg-240091148",
        "Thumbnail": "https://images.tvmovie.de/skispringen,id=de7d5c0b,b=tvmovie,w=120,ca=17.40,9.41,54.20,74.78,rm=sk.webp",
        "Progress": 23
      },
      "after": {
        "Program": "Marathon: Valencia-Marathon",
        "Start": "17:30",
        "End": "19:00",
        "Category": "Marathon",
        "Link": "https://www.tvmovie.de/tv/marathon-valencia-marathon-epg-240091149",
        "Thumbnail": "https://images.tvmovie.de/marathon,id=f88ee077,b=tvmovie,w=120,ca=28.67,0,95.33,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport News",
      "KanalLogo": "https://images.tvmovie.de/skysportnewshd-1,id=262b60dc,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Sky Sport News",
        "Start": "15:00",
        "End": "18:00",
        "Category": "Sportnachrichten",
        "Link": "https://www.tvmovie.de/tv/sky-sport-news-epg-238334956",
        "Thumbnail": "https://images.tvmovie.de/sky-sport-news,id=36918c64,b=tvmovie,w=120,ca=20.27,0,77.73,100,rm=sk.webp",
        "Progress": 58
      },
      "after": {
        "Program": "Transfer Update",
        "Start": "18:00",
        "End": "18:30",
        "Category": "Fußballmagazin",
        "Link": "https://www.tvmovie.de/tv/transfer-update-epg-238334960",
        "Thumbnail": "https://images.tvmovie.de/fussballmagazin,id=690d6e7a,b=tvmovie,w=120,ca=16.51,0,91.49,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport F1",
      "KanalLogo": "https://images.tvmovie.de/sky-sport-f1,id=12c11a00,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Formel 2: FIA-Meisterschaft",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Motorsport",
        "Link": "https://www.tvmovie.de/tv/formel-2-fia-meisterschaft-epg-238201562",
        "Thumbnail": "https://images.tvmovie.de/formel-2,id=fd3dcc62,b=tvmovie,w=120,ca=6.66,0,73.34,100,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "Formel 2: FIA-Meisterschaft",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Motorsport",
        "Link": "https://www.tvmovie.de/tv/formel-2-fia-meisterschaft-epg-238201565",
        "Thumbnail": "https://images.tvmovie.de/formel-2,id=fd3dcc62,b=tvmovie,w=120,ca=6.66,0,73.34,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport Bundesliga",
      "KanalLogo": "https://images.tvmovie.de/sky-sportbundesliga-programm,id=016a2418,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Sendepause",
        "Start": "14:00",
        "End": "18:00",
        "Category": "Sendeschluss",
        "Link": "https://www.tvmovie.de/tv/sendepause-epg-1241499929",
        "Thumbnail": "https://images.tvmovie.de/sendepause,id=c128ac34,b=tvmovie,w=120,ca=14.67,0,81.33,100,rm=sk.webp",
        "Progress": 68
      },
      "after": {
        "Program": "Sendepause",
        "Start": "18:00",
        "End": "22:00",
        "Category": "Sendeschluss",
        "Link": "https://www.tvmovie.de/tv/sendepause-epg-1241500098",
        "Thumbnail": "https://images.tvmovie.de/sendepause,id=c128ac34,b=tvmovie,w=120,ca=14.67,0,81.33,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "More Than Sports TV",
      "KanalLogo": "https://images.tvmovie.de/morethansportstv-1,id=eb08b392,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Breakthrough",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/breakthrough-epg-242210137",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "Geniale Zufälle",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/geniale-zufaelle-epg-242210138",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Auto Motor Sport",
      "KanalLogo": "https://images.tvmovie.de/a32f3410-df22-11e5-9740-93b852ac6756-1,id=d3b1cde0,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Garage 21",
        "Start": "16:15",
        "End": "16:45",
        "Category": "Automagazin",
        "Link": "https://www.tvmovie.de/tv/garage-21-epg-240231889",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 95
      },
      "after": {
        "Program": "Eastside Motors - Kaufrausch in Dresden",
        "Start": "16:45",
        "End": "17:35",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/eastside-motors-kaufrausch-in-dresden-epg-240231895",
        "Thumbnail": "https://images.tvmovie.de/d03b059660340fad22c1148fc6f0f49d2e816bf0,id=783e97f6,b=tvmovie,w=120,ca=0.00,0.00,75.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport Austria 1",
      "KanalLogo": "https://images.tvmovie.de/skysportaustria-1,id=9d4c1874,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Die UEFA Champions League am Dienstag",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Fußballmagazin",
        "Link": "https://www.tvmovie.de/tv/die-uefa-champions-league-am-dienstag-epg-238229025",
        "Thumbnail": "https://images.tvmovie.de/fussballmagazin,id=690d6e7a,b=tvmovie,w=120,ca=16.51,0,91.49,100,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "UEL & UECL Magazin",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Fußballmagazin",
        "Link": "https://www.tvmovie.de/tv/uel-und-uecl-magazin-epg-238228969",
        "Thumbnail": "https://images.tvmovie.de/fussballmagazin,id=690d6e7a,b=tvmovie,w=120,ca=16.51,0,91.49,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sportdigital Fußball",
      "KanalLogo": "https://images.tvmovie.de/sportdigitalfusball-1,id=8f53a177,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Fußball: Scottish Premiership",
        "Start": "14:45",
        "End": "16:45",
        "Category": "Fußball",
        "Link": "https://www.tvmovie.de/tv/fussball-scottish-premiership-epg-239247716",
        "Thumbnail": "https://images.tvmovie.de/ef60260fff8b1e7743cd183ecbc6894ba587fb74,id=81361bfb,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 99
      },
      "after": {
        "Program": "scooore Schottland! Alle Tore",
        "Start": "16:45",
        "End": "17:15",
        "Category": "Fußballmagazin",
        "Link": "https://www.tvmovie.de/tv/scooore-schottland-alle-tore-epg-239247719",
        "Thumbnail": "https://images.tvmovie.de/1049fa493107f89b100257569e3277be645f13aa,id=4420d6a7,b=tvmovie,w=120,ca=0.00,0.00,56.25,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "DAZN",
      "KanalLogo": "https://images.tvmovie.de/dazn-programm,id=bf296d67,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Boxen: Pressekonferenz",
        "Start": "16:57",
        "End": "19:57",
        "Category": "Pressekonferenz",
        "Link": "https://www.tvmovie.de/tv/boxen-pressekonferenz-epg-238322533",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Boxen",
        "Start": "19:27",
        "End": "22:27",
        "Category": "Boxen",
        "Link": "https://www.tvmovie.de/tv/boxen-epg-242187149",
        "Thumbnail": "https://images.tvmovie.de/boxen,id=c7c63a27,b=tvmovie,w=120,ca=0,0,66.67,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "MagentaSport",
      "KanalLogo": "https://images.tvmovie.de/magentasport-tv-programm-heute,id=939792a3,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Basketball: Euroleague",
        "Start": "18:30",
        "End": "21:00",
        "Category": "Basketball",
        "Link": "https://www.tvmovie.de/tv/basketball-euroleague-epg-237968053",
        "Thumbnail": "https://images.tvmovie.de/basketball,id=814be6d7,b=tvmovie,w=120,ca=0,0,74.35,100,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Basketball: Euroleague",
        "Start": "18:45",
        "End": "21:15",
        "Category": "Basketball",
        "Link": "https://www.tvmovie.de/tv/basketball-euroleague-epg-237968054",
        "Thumbnail": "https://images.tvmovie.de/basketball,id=814be6d7,b=tvmovie,w=120,ca=0,0,74.35,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport Top Event",
      "KanalLogo": "https://images.tvmovie.de/sky-sport-top-event-programm,id=34b299f2,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Tennis: Next Gen ATP Finals",
        "Start": "16:00",
        "End": "18:00",
        "Category": "Tennis",
        "Link": "https://www.tvmovie.de/tv/tennis-next-gen-atp-finals-epg-1238211066",
        "Thumbnail": "https://images.tvmovie.de/tennis,id=e46384de,b=tvmovie,w=120,ca=30.99,0,89.01,100,rm=sk.webp",
        "Progress": 36
      },
      "after": {
        "Program": "Tennis: WTA Finals",
        "Start": "18:00",
        "End": "18:35",
        "Category": "Tennis",
        "Link": "https://www.tvmovie.de/tv/tennis-wta-finals-epg-1238880768",
        "Thumbnail": "https://images.tvmovie.de/tennis,id=e46384de,b=tvmovie,w=120,ca=30.99,0,89.01,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport Mix",
      "KanalLogo": "https://images.tvmovie.de/sky-sport-mix-programm,id=ba534f91,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Fußball: 3. Liga",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Fußballmagazin",
        "Link": "https://www.tvmovie.de/tv/fussball-3-liga-epg-1238328484",
        "Thumbnail": "https://images.tvmovie.de/fussballmagazin,id=690d6e7a,b=tvmovie,w=120,ca=16.51,0,91.49,100,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "scooore Argentinien! Alle Tore",
        "Start": "17:00",
        "End": "17:30",
        "Category": "Fußballmagazin",
        "Link": "https://www.tvmovie.de/tv/scooore-argentinien-alle-tore-epg-1238328494",
        "Thumbnail": "https://images.tvmovie.de/fussballmagazin,id=690d6e7a,b=tvmovie,w=120,ca=16.51,0,91.49,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport Premier League",
      "KanalLogo": "https://images.tvmovie.de/sky-sport-premier-league-programm,id=24e25d9c,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Fußball: Premier League",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Fußball",
        "Link": "https://www.tvmovie.de/tv/fussball-premier-league-epg-238189557",
        "Thumbnail": "https://images.tvmovie.de/premier-league,id=a6f82598,b=tvmovie,w=120,ca=22.87,0,79.13,100,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "Fußball: Premier League",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Fußball",
        "Link": "https://www.tvmovie.de/tv/fussball-premier-league-epg-238189530",
        "Thumbnail": "https://images.tvmovie.de/premier-league,id=a6f82598,b=tvmovie,w=120,ca=22.87,0,79.13,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport Tennis",
      "KanalLogo": "https://images.tvmovie.de/was-laeuft-auf-sky-sport-golf-hd-sky-sport-golf-hd-zeigt-die-vier-majors-der-herren-live-das-masters-in-augusta-die-pga-championship-die-us-open-und-the-open-dazu-kommen-die-majors-der-frauen-ausgewaehlte-turniere-der-lpga-tour-und-der-ladies-european-tour-sowie-wiederholungen-und-golfmagazine-wenn-mehrere-turniere-parallel-laufen-lohnt-sich-auch-ein-blick-ins-programm-von-sky-sport-top-event-sky-sport-golf-heute-morgen-und-in-den-naechsten-7-tagen-oben-siehst-du-wann-die-uebertragungen-beginnen-und-welche-davon-live-laufen-fuer-die-naechste-turnierrunde-oder-eine-wiederholung-kannst-du-zu-morgen-wechseln-oder-den-gewuenschten-tag-in-der-7-tage-vorschau-auswaehlen-uebertragungen-weiterer-sportarten-findest-du-unter-sport-heute-im-tv-und-stream-wie-empfaengst-du-sky-sport-golf-hd-in-deutschland-gehoert-sky-sport-golf-hd-zum-sky-sport-paket-du-kannst-den-sender-ueber-sky-stream-oder-sky-q-per-satellit-empfangen-beim-kabelempfang-haengt-die-verfuegbarkeit-vom-anbieter-ab-live-golf-kannst-du-auch-mit-sky-go-streamen-der-sender-ist-ausserdem-im-abo-wow-live-sport-enthalten,id=286e6633,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Tennis: Next Gen ATP Finals",
        "Start": "16:00",
        "End": "18:00",
        "Category": "Tennis",
        "Link": "https://www.tvmovie.de/tv/tennis-next-gen-atp-finals-epg-1238238361",
        "Thumbnail": "https://images.tvmovie.de/tennis,id=e46384de,b=tvmovie,w=120,ca=30.99,0,89.01,100,rm=sk.webp",
        "Progress": 36
      },
      "after": {
        "Program": "Tennis: WTA Finals",
        "Start": "18:00",
        "End": "18:30",
        "Category": "Tennis",
        "Link": "https://www.tvmovie.de/tv/tennis-wta-finals-epg-1238238359",
        "Thumbnail": "https://images.tvmovie.de/tennis,id=e46384de,b=tvmovie,w=120,ca=30.99,0,89.01,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Sky Sport Golf",
      "KanalLogo": "https://images.tvmovie.de/sky-sport-golf-programm,id=28c619f0,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Golf: US Masters",
        "Start": "15:00",
        "End": "18:00",
        "Category": "Golf",
        "Link": "https://www.tvmovie.de/tv/golf-us-masters-epg-239196165",
        "Thumbnail": "https://images.tvmovie.de/golfsport,id=377fb37c,b=tvmovie,w=120,ca=24.87,0,81.13,100,rm=sk.webp",
        "Progress": 58
      },
      "after": {
        "Program": "Golf: US Masters",
        "Start": "18:00",
        "End": "21:00",
        "Category": "Golf",
        "Link": "https://www.tvmovie.de/tv/golf-us-masters-epg-239196211",
        "Thumbnail": "https://images.tvmovie.de/golfsport,id=377fb37c,b=tvmovie,w=120,ca=24.87,0,81.13,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Dyn Highlights",
      "KanalLogo": "https://images.tvmovie.de/dyn-highlights-programm,id=732a420d,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Handball: Europameisterschaft der Damen",
        "Start": "14:45",
        "End": "17:00",
        "Category": "Handball",
        "Link": "https://www.tvmovie.de/tv/handball-europameisterschaft-der-damen-epg-238667255",
        "Thumbnail": "https://images.tvmovie.de/handball,id=8a7f5680,b=tvmovie,w=120,ca=8.64,0,75.36,100,rm=sk.webp",
        "Progress": 88
      },
      "after": {
        "Program": "Handball: Champions League",
        "Start": "18:35",
        "End": "20:45",
        "Category": "Handball",
        "Link": "https://www.tvmovie.de/tv/handball-champions-league-epg-239287850",
        "Thumbnail": "https://images.tvmovie.de/handball,id=8a7f5680,b=tvmovie,w=120,ca=8.64,0,75.36,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ANIMAL PLANET",
      "KanalLogo": "https://images.tvmovie.de/animal-planet-logo,id=f7293557,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Tierarzt Dr. Jeff",
        "Start": "16:25",
        "End": "17:10",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/tierarzt-dr-jeff-epg-238257578",
        "Thumbnail": "https://images.tvmovie.de/0cf14099c893e97b16f4fbd7cc4cbdfb2c673433,id=309cde55,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 41
      },
      "after": {
        "Program": "Tierarzt Dr. Jeff",
        "Start": "17:10",
        "End": "17:55",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/tierarzt-dr-jeff-epg-238257580",
        "Thumbnail": "https://images.tvmovie.de/71c89cc709e6317e8582c62d5ca2c5422c4ddd2f,id=555e81bc,b=tvmovie,w=120,ca=8.88,0.00,65.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ANIXE HD Serie",
      "KanalLogo": "https://images.tvmovie.de/anixe-heute-im-tv-das-aktuelle-programm,id=1f54340e,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Reppa Münzengalerie",
        "Start": "16:20",
        "End": "16:50",
        "Category": "Verkaufsshow",
        "Link": "https://www.tvmovie.de/tv/reppa-muenzengalerie-epg-240763377",
        "Thumbnail": "https://images.tvmovie.de/verkaufsshow,id=e1336d80,b=tvmovie,w=120,ca=0,0,66.75,100,rm=sk.webp",
        "Progress": 79
      },
      "after": {
        "Program": "Reisen mit Kreta.de",
        "Start": "16:50",
        "End": "17:00",
        "Category": "Werbung",
        "Link": "https://www.tvmovie.de/tv/reisen-mit-kretade-epg-240763379",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ATV",
      "KanalLogo": "https://images.tvmovie.de/a729e150-df22-11e5-9740-93b852ac6756-1,id=8d29184f,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hawaii Five-0",
        "Start": "16:00",
        "End": "16:50",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/hawaii-five-0-epg-239111721",
        "Thumbnail": "https://images.tvmovie.de/139eaecfb2ba7bffaa4c0ca58d836944c7170a48,id=6d711ffa,b=tvmovie,w=120,ca=0.00,0.00,66.40,100.00,rm=sk.webp",
        "Progress": 87
      },
      "after": {
        "Program": "ATV Aktuell",
        "Start": "16:50",
        "End": "16:55",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/atv-aktuell-epg-239111880",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Baby TV",
      "KanalLogo": "https://images.tvmovie.de/a30abc20-df22-11e5-9740-93b852ac6756-1,id=ebcd01af,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Mona and Sketch",
        "Start": "16:35",
        "End": "16:43",
        "Category": "Kindermagazin",
        "Link": "https://www.tvmovie.de/tv/mona-and-sketch-epg-240745058",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Mice Builders",
        "Start": "16:43",
        "End": "16:44",
        "Category": "Kinderserie",
        "Link": "https://www.tvmovie.de/tv/mice-builders-epg-240745023",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 64
      }
    },
    {
      "Kanal": "BBC World",
      "KanalLogo": "https://images.tvmovie.de/9d9f40d0-df22-11e5-9740-93b852ac6756-1,id=367de499,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Verified Live",
        "Start": "16:30",
        "End": "17:00",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/verified-live-epg-240118137",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "Verified Live",
        "Start": "17:00",
        "End": "17:30",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/verified-live-epg-240118442",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Beate-Uhse.TV",
      "KanalLogo": "https://images.tvmovie.de/beate-uhse-tv-logo,id=a2c499ee,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Sendepause",
        "Start": "05:45",
        "End": "20:15",
        "Category": "Sendeschluss",
        "Link": "https://www.tvmovie.de/tv/sendepause-epg-238155602",
        "Thumbnail": "https://images.tvmovie.de/sendepause,id=c128ac34,b=tvmovie,w=120,ca=14.67,0,81.33,100,rm=sk.webp",
        "Progress": 76
      },
      "after": {
        "Program": "Sexy Adventskalender",
        "Start": "20:15",
        "End": "20:20",
        "Category": "Erotikclip",
        "Link": "https://www.tvmovie.de/tv/sexy-adventskalender-epg-238155853",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Bergblick",
      "KanalLogo": "https://images.tvmovie.de/bergblick-1,id=7b21a2aa,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "K2: The Impossible Descent",
        "Start": "15:30",
        "End": "16:40",
        "Category": "Dokumentarfilm",
        "Link": "https://www.tvmovie.de/tv/k2-the-impossible-descent-epg-238639888",
        "Thumbnail": "https://images.tvmovie.de/1955bc02fbfd24ea61529caca23ca24633bd7b8c,id=3eba2f82,b=tvmovie,w=120,ca=5.66,0.00,72.34,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Von Hirtinnen und Wölfen",
        "Start": "16:40",
        "End": "17:30",
        "Category": "Dokumentation",
        "Link": "https://www.tvmovie.de/tv/von-hirtinnen-und-woelfen-epg-238639889",
        "Thumbnail": "https://images.tvmovie.de/a58afe90e68638957270d697f342a6162a96372e,id=e8bfc0e1,b=tvmovie,w=120,ca=38.88,0.00,95.13,100.00,rm=sk.webp",
        "Progress": 7
      }
    },
    {
      "Kanal": "Bibel-TV",
      "KanalLogo": "https://images.tvmovie.de/9dd6a480-df22-11e5-9740-93b852ac6756-1,id=b9a60dbe,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Weltweit - am Leben dran",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/weltweit-am-leben-dran-epg-237765385",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "Erlebt-TV",
        "Start": "17:00",
        "End": "17:26",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/erlebt-tv-epg-237765389",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "BonGusto",
      "KanalLogo": "https://images.tvmovie.de/a2d79e30-df22-11e5-9740-93b852ac6756-1,id=49a7da08,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Nordlichter - Kulinarisch skandinavisch",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/nordlichter-kulinarisch-skandinavisch-epg-239314002",
        "Thumbnail": "https://images.tvmovie.de/0fa40f851327cf2a44e0a8bbf5015a811ecb0c87,id=8b65a233,b=tvmovie,w=120,ca=11.67,0.00,84.33,100.00,rm=sk.webp",
        "Progress": 45
      },
      "after": {
        "Program": "Genuss Weltweit",
        "Start": "17:00",
        "End": "17:55",
        "Category": "Reportage",
        "Link": "https://www.tvmovie.de/tv/genuss-weltweit-epg-239314003",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Classica",
      "KanalLogo": "https://images.tvmovie.de/stingray-classica-tv-programm-heute,id=1597f74d,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Strauss' Metamorphosen & Mozart's Requiem",
        "Start": "15:16",
        "End": "16:55",
        "Category": "Konzert",
        "Link": "https://www.tvmovie.de/tv/strauss-metamorphosen-und-mozarts-requiem-epg-240034477",
        "Thumbnail": "https://images.tvmovie.de/81c753940192ad1910534892187dd7e4f8d8e063,id=4ca01409,b=tvmovie,w=120,ca=0.00,0.00,66.97,100.00,rm=sk.webp",
        "Progress": 89
      },
      "after": {
        "Program": "Berlioz - La damnation de Faust",
        "Start": "16:55",
        "End": "19:15",
        "Category": "Oper",
        "Link": "https://www.tvmovie.de/tv/berlioz-la-damnation-de-faust-epg-240034478",
        "Thumbnail": "https://images.tvmovie.de/828bcd1550665541bf9279e3f08233627f25d6aa,id=0fb7ec8c,b=tvmovie,w=120,ca=28.56,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "CNN",
      "KanalLogo": "https://images.tvmovie.de/9dacfc70-df22-11e5-9740-93b852ac6756-1,id=967f9f90,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Connect the World",
        "Start": "16:00",
        "End": "17:00",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/connect-the-world-epg-237096428",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "One World",
        "Start": "17:00",
        "End": "17:30",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/one-world-epg-237096430",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Curiosity Channel",
      "KanalLogo": "https://images.tvmovie.de/curiositychannel-color-pos-1,id=20d7b5b7,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Die Augen der Atacama",
        "Start": "16:20",
        "End": "17:15",
        "Category": "Reisedokumentation",
        "Link": "https://www.tvmovie.de/tv/die-augen-der-atacama-epg-237290459",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 43
      },
      "after": {
        "Program": "Demolition Man - Abreißen und Abkassieren",
        "Start": "17:15",
        "End": "17:40",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/demolition-man-abreissen-und-abkassieren-epg-237290464",
        "Thumbnail": "https://images.tvmovie.de/573ebb609b652892254711155b1a73aca42d0f84,id=e51be547,b=tvmovie,w=120,ca=19.87,0.00,76.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "DELUXE MUSIC TV",
      "KanalLogo": "https://images.tvmovie.de/9d6bd4c0-df22-11e5-9740-93b852ac6756-1,id=aea08f60,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Update Deluxe Classics",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Musikmagazin",
        "Link": "https://www.tvmovie.de/tv/update-deluxe-classics-epg-237761218",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "YOU DELUXE",
        "Start": "17:00",
        "End": "19:00",
        "Category": "Musikmagazin",
        "Link": "https://www.tvmovie.de/tv/you-deluxe-epg-237760966",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Discovery Channel",
      "KanalLogo": "https://images.tvmovie.de/discovery-channel-logo-2019,id=e0401bf9,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Home Rescue - Wohnen in der Wildnis",
        "Start": "16:30",
        "End": "18:00",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/home-rescue-wohnen-in-der-wildnis-epg-238209315",
        "Thumbnail": "https://images.tvmovie.de/1d84ef77189a87549d722fa1b6cf9a8639ea81ef,id=9aba8601,b=tvmovie,w=120,ca=0.00,0.00,56.23,100.00,rm=sk.webp",
        "Progress": 15
      },
      "after": {
        "Program": "Home Rescue - Wohnen in der Wildnis",
        "Start": "18:00",
        "End": "19:30",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/home-rescue-wohnen-in-der-wildnis-epg-238209348",
        "Thumbnail": "https://images.tvmovie.de/1d84ef77189a87549d722fa1b6cf9a8639ea81ef,id=2c58903a,b=tvmovie,w=120,ca=0.00,0.00,56.23,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "EURONEWS",
      "KanalLogo": "https://images.tvmovie.de/9db783c0-df22-11e5-9740-93b852ac6756-1,id=78252f70,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "News",
        "Start": "16:42",
        "End": "17:00",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/news-epg-238819674",
        "Thumbnail": "https://images.tvmovie.de/dmax-news,id=740bb044,b=tvmovie,w=120,ca=22.87,0,79.13,100,rm=sk.webp",
        "Progress": 10
      },
      "after": {
        "Program": "Europe Tonight",
        "Start": "17:00",
        "End": "17:30",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/europe-tonight-epg-241875095",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "fashiontv",
      "KanalLogo": "https://images.tvmovie.de/a272c1e0-df22-11e5-9740-93b852ac6756-1,id=875a7566,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Fashion Teens",
        "Start": "16:30",
        "End": "17:00",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/fashion-teens-epg-241420840",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 46
      },
      "after": {
        "Program": "Top Photoshoots",
        "Start": "17:00",
        "End": "17:30",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/top-photoshoots-epg-241420846",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Goldstar TV",
      "KanalLogo": "https://images.tvmovie.de/a1e4d9c0-df22-11e5-9740-93b852ac6756-1,id=0394ce98,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "SchlagerBox",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Clips",
        "Link": "https://www.tvmovie.de/tv/schlagerbox-epg-240716381",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "SoftHits",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Clips",
        "Link": "https://www.tvmovie.de/tv/softhits-epg-240715503",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Gute Laune TV",
      "KanalLogo": "https://images.tvmovie.de/gute-laune-tv-programm,id=6acdf1e1,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Schmankerl der Volksmusik",
        "Start": "16:00",
        "End": "19:00",
        "Category": "Musik",
        "Link": "https://www.tvmovie.de/tv/schmankerl-der-volksmusik-epg-241992283",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 24
      },
      "after": {
        "Program": "Schlager aktuell",
        "Start": "19:00",
        "End": "21:00",
        "Category": "Musikmagazin",
        "Link": "https://www.tvmovie.de/tv/schlager-aktuell-epg-241992285",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Heimatkanal",
      "KanalLogo": "https://images.tvmovie.de/a1eca1f0-df22-11e5-9740-93b852ac6756-1,id=dc36ff60,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Morgens um sieben ist die Welt noch in Ordnung",
        "Start": "16:35",
        "End": "18:05",
        "Category": "Komödie",
        "Link": "https://www.tvmovie.de/tv/morgens-um-sieben-ist-die-welt-noch-in-ordnung-epg-237955639",
        "Thumbnail": "https://images.tvmovie.de/746bc8810f3201fc5a17b148ed61b41ed632be43,id=83a2c0cc,b=tvmovie,w=120,ca=0.00,0.00,79.82,100.00,rm=sk.webp",
        "Progress": 10
      },
      "after": {
        "Program": "Ein Heim für Tiere",
        "Start": "18:05",
        "End": "18:55",
        "Category": "Tierarztserie",
        "Link": "https://www.tvmovie.de/tv/ein-heim-fuer-tiere-epg-237955690",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "HSE",
      "KanalLogo": "https://images.tvmovie.de/hse-tv-1,id=ef44853f,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Helena Vera Kombimode",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Verkaufsshow",
        "Link": "https://www.tvmovie.de/tv/helena-vera-kombimode-epg-240034488",
        "Thumbnail": "https://images.tvmovie.de/verkaufsshow,id=e1336d80,b=tvmovie,w=120,ca=0,0,66.75,100,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "Judith Williams Fashion",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Verkaufsshow",
        "Link": "https://www.tvmovie.de/tv/judith-williams-fashion-epg-240034401",
        "Thumbnail": "https://images.tvmovie.de/verkaufsshow,id=e1336d80,b=tvmovie,w=120,ca=0,0,66.75,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Jukebox",
      "KanalLogo": "https://images.tvmovie.de/a2c32bd0-df22-11e5-9740-93b852ac6756-1,id=3791f918,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Jukebox Mix",
        "Start": "14:00",
        "End": "18:00",
        "Category": "Musikshow",
        "Link": "https://www.tvmovie.de/tv/jukebox-mix-epg-237761606",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 68
      },
      "after": {
        "Program": "Jukebox Top 50 Mix",
        "Start": "18:00",
        "End": "20:00",
        "Category": "Musikmagazin",
        "Link": "https://www.tvmovie.de/tv/jukebox-top-50-mix-epg-237761610",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "K-TV",
      "KanalLogo": "https://images.tvmovie.de/a7366470-df22-11e5-9740-93b852ac6756-1,id=31809960,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Kinderprogramm",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Kindermagazin",
        "Link": "https://www.tvmovie.de/tv/kinderprogramm-epg-240384888",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "Medizin mit Tiefgang - wo Heilung mehr meint als nur Therapie",
        "Start": "17:00",
        "End": "17:30",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/medizin-mit-tiefgang-wo-heilung-mehr-meint-als-nur-therapie-epg-240384900",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "LUST PUR",
      "KanalLogo": "https://images.tvmovie.de/a317db80-df22-11e5-9740-93b852ac6756-1,id=387e62ff,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Sendepause",
        "Start": "06:00",
        "End": "20:00",
        "Category": "Sendeschluss",
        "Link": "https://www.tvmovie.de/tv/sendepause-epg-238008635",
        "Thumbnail": "https://images.tvmovie.de/sendepause,id=c128ac34,b=tvmovie,w=120,ca=14.67,0,81.33,100,rm=sk.webp",
        "Progress": 77
      },
      "after": {
        "Program": "Tension",
        "Start": "20:00",
        "End": "20:20",
        "Category": "Erotikserie",
        "Link": "https://www.tvmovie.de/tv/tension-epg-238008636",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "LUXE TV",
      "KanalLogo": "https://images.tvmovie.de/a8a70b70-df22-11e5-9740-93b852ac6756-1,id=7679e69a,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Destination Special",
        "Start": "16:30",
        "End": "17:00",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/destination-special-epg-240844108",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 46
      },
      "after": {
        "Program": "LUXE.Today",
        "Start": "17:00",
        "End": "17:25",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/luxetoday-epg-240844136",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "MEZZO",
      "KanalLogo": "https://images.tvmovie.de/a8c6a160-df22-11e5-9740-93b852ac6756-1,id=16f10d83,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Keller Quartet Brahms: String Quartet No.2",
        "Start": "16:10",
        "End": "17:00",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/keller-quartet-brahms-string-quartet-no2-epg-239168006",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 68
      },
      "after": {
        "Program": "Concerto Budapest, András Keller: Bartók, Bluebeard's Castle",
        "Start": "17:00",
        "End": "18:57",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/concerto-budapest-andras-keller-bartok-bluebeards-castle-epg-239168007",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Motorvision+",
      "KanalLogo": "https://images.tvmovie.de/a16fd0d0-df22-11e5-9740-93b852ac6756-1,id=6d21a922,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "New Zealand Jetsprint Championship",
        "Start": "16:30",
        "End": "17:25",
        "Category": "Wassersport",
        "Link": "https://www.tvmovie.de/tv/new-zealand-jetsprint-championship-epg-239065872",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 25
      },
      "after": {
        "Program": "Australian Boat Racing",
        "Start": "17:25",
        "End": "18:15",
        "Category": "Wassersport",
        "Link": "https://www.tvmovie.de/tv/australian-boat-racing-epg-239065876",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "MTV",
      "KanalLogo": "https://images.tvmovie.de/a23ac1f0-df22-11e5-9740-93b852ac6756-1,id=71babba3,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Dallas Cowboys Cheerleaders: Making the Team",
        "Start": "16:10",
        "End": "17:05",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/dallas-cowboys-cheerleaders-making-the-team-epg-237396462",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 61
      },
      "after": {
        "Program": "Catfish: The TV Series",
        "Start": "17:05",
        "End": "17:55",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/catfish-the-tv-series-epg-237396463",
        "Thumbnail": "https://images.tvmovie.de/1f9a08ccc2968c5d5fb432d5711986c01a57b635,id=18dd60d2,b=tvmovie,w=120,ca=8.87,0.00,65.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "n-tv",
      "KanalLogo": "https://images.tvmovie.de/ntv-logo-rgb-1,id=39e05126,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "News Spezial",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/news-spezial-epg-238194196",
        "Thumbnail": "https://images.tvmovie.de/dmax-news,id=740bb044,b=tvmovie,w=120,ca=22.87,0,79.13,100,rm=sk.webp",
        "Progress": 47
      },
      "after": {
        "Program": "Nachrichten",
        "Start": "17:00",
        "End": "17:15",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/nachrichten-epg-238194204",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "N24 Doku",
      "KanalLogo": "https://images.tvmovie.de/96d3c06d-e034-4628-a3a1-c28f35460ac0-1,id=f9271c50,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Geheimnisvoller Bodensee - Auf der Jagd nach Schiffen und Schätzen",
        "Start": "15:50",
        "End": "16:50",
        "Category": "Reisedokumentation",
        "Link": "https://www.tvmovie.de/tv/geheimnisvoller-bodensee-auf-der-jagd-nach-schiffen-und-schaetzen-epg-238265761",
        "Thumbnail": "https://images.tvmovie.de/a9b70dda7ceae94afe0e50cc74035171be54d875,id=8bb4be6d,b=tvmovie,w=120,ca=17.88,0.00,74.13,100.00,rm=sk.webp",
        "Progress": 90
      },
      "after": {
        "Program": "Was wirklich geschah",
        "Start": "16:50",
        "End": "17:40",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/was-wirklich-geschah-epg-238265763",
        "Thumbnail": "https://images.tvmovie.de/004f8e2d906d9c3712b51ff3359d9fca5247206c,id=a951ead2,b=tvmovie,w=120,ca=17.94,0.00,74.06,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Nat Geo Wild",
      "KanalLogo": "https://images.tvmovie.de/a17faf50-df22-11e5-9740-93b852ac6756-1,id=2b1d0ec5,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Expedition Wild",
        "Start": "16:25",
        "End": "17:10",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/expedition-wild-epg-237285170",
        "Thumbnail": "https://images.tvmovie.de/ceeaaf39a0da5323e547d0349ec372459f8a4d85,id=7c5ee4e6,b=tvmovie,w=120,ca=30.73,0.00,97.28,100.00,rm=sk.webp",
        "Progress": 42
      },
      "after": {
        "Program": "Expedition Wild",
        "Start": "17:10",
        "End": "18:00",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/expedition-wild-epg-237285173",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "National Geographic",
      "KanalLogo": "https://images.tvmovie.de/a17723d0-df22-11e5-9740-93b852ac6756-1,id=33fc4061,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hitlers letzter Widerstand",
        "Start": "16:20",
        "End": "17:05",
        "Category": "Dokumentation",
        "Link": "https://www.tvmovie.de/tv/hitlers-letzter-widerstand-epg-236562060",
        "Thumbnail": "https://images.tvmovie.de/ef5988177b9945fc12ada243810e19a713b24092,id=0e8822f9,b=tvmovie,w=120,ca=33.32,0.00,100.00,100.00,rm=sk.webp",
        "Progress": 53
      },
      "after": {
        "Program": "Der Zweite Weltkrieg von oben",
        "Start": "17:05",
        "End": "17:50",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/der-zweite-weltkrieg-von-oben-epg-236562061",
        "Thumbnail": "https://images.tvmovie.de/a412744e339b9c7900ea1baf8db34b728b8306bb,id=35e10b66,b=tvmovie,w=120,ca=11.87,0.00,68.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "OKTO TV",
      "KanalLogo": "https://images.tvmovie.de/a7418800-df22-11e5-9740-93b852ac6756-1,id=663820ce,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Zwischenbrücken",
        "Start": "16:30",
        "End": "17:00",
        "Category": "Aktuelle Berichte",
        "Link": "https://www.tvmovie.de/tv/zwischenbruecken-epg-242002573",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 47
      },
      "after": {
        "Program": "Sterben ist das Allerletzte",
        "Start": "17:00",
        "End": "17:45",
        "Category": "Diskussion",
        "Link": "https://www.tvmovie.de/tv/sterben-ist-das-allerletzte-epg-242002576",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ORF 1",
      "KanalLogo": "https://images.tvmovie.de/orf1-1,id=ba560ff0,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "SOKO Kitzbühel",
        "Start": "16:10",
        "End": "16:55",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/soko-kitzbuehel-epg-239191456",
        "Thumbnail": "https://images.tvmovie.de/c7fb7e783b13325e6868e521dc48b25faa99eb34,id=f47930be,b=tvmovie,w=120,ca=12.76,0.00,79.24,100.00,rm=sk.webp",
        "Progress": 75
      },
      "after": {
        "Program": "SOKO Kitzbühel",
        "Start": "16:55",
        "End": "17:40",
        "Category": "Krimiserie",
        "Link": "https://www.tvmovie.de/tv/soko-kitzbuehel-epg-239191458",
        "Thumbnail": "https://images.tvmovie.de/78f8f52eab741ead08e9b73c31627fb5fede90e9,id=2b57441f,b=tvmovie,w=120,ca=11.76,0.00,78.24,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "ORF 2",
      "KanalLogo": "https://images.tvmovie.de/orf2-1,id=72ad6875,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hinter den Schlagzeilen",
        "Start": "16:20",
        "End": "16:53",
        "Category": "Gespräch",
        "Link": "https://www.tvmovie.de/tv/hinter-den-schlagzeilen-epg-239254279",
        "Thumbnail": "https://images.tvmovie.de/35e4d0a3114c6ea9da32fcdb0c350771bcf2fd40,id=ef989a5e,b=tvmovie,w=120,ca=0.00,0.00,66.66,100.00,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "\"Der ORF2 Adventkalender\"",
        "Start": "16:53",
        "End": "17:00",
        "Category": "Magazin",
        "Link": "https://www.tvmovie.de/tv/der-orf2-adventkalender-epg-239254154",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "PULS 4",
      "KanalLogo": "https://images.tvmovie.de/a73049f0-df22-11e5-9740-93b852ac6756-1,id=06b1a5f3,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "The Big Bang Theory",
        "Start": "16:25",
        "End": "16:50",
        "Category": "Sitcom",
        "Link": "https://www.tvmovie.de/tv/the-big-bang-theory-epg-239106843",
        "Thumbnail": "https://images.tvmovie.de/dfbecde7ae1b36a116b35e91df975603ee807218,id=c2bfb2fb,b=tvmovie,w=120,ca=12.67,0.00,79.33,100.00,rm=sk.webp",
        "Progress": 76
      },
      "after": {
        "Program": "The Big Bang Theory",
        "Start": "16:50",
        "End": "17:20",
        "Category": "Sitcom",
        "Link": "https://www.tvmovie.de/tv/the-big-bang-theory-epg-239106844",
        "Thumbnail": "https://images.tvmovie.de/66377426b55117a8245b35399a0202460f8c0093,id=ecb2e0c8,b=tvmovie,w=120,ca=13.02,0.00,78.98,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "QVC",
      "KanalLogo": "https://images.tvmovie.de/qvc-1,id=d70e34bd,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Dr. Michaela Fuchs - Schönheit & Wissenschaft",
        "Start": "16:00",
        "End": "17:00",
        "Category": "Verkaufsshow",
        "Link": "https://www.tvmovie.de/tv/dr-michaela-fuchs-schoenheit-und-wissenschaft-epg-241867245",
        "Thumbnail": "https://images.tvmovie.de/verkaufsshow,id=e1336d80,b=tvmovie,w=120,ca=0,0,66.75,100,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "Steffen Schraut Luxury Fashion",
        "Start": "17:00",
        "End": "18:00",
        "Category": "Verkaufsshow",
        "Link": "https://www.tvmovie.de/tv/steffen-schraut-luxury-fashion-epg-241867251",
        "Thumbnail": "https://images.tvmovie.de/verkaufsshow,id=e1336d80,b=tvmovie,w=120,ca=0,0,66.75,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "RTL Living",
      "KanalLogo": "https://images.tvmovie.de/rtlliving-1,id=5af93524,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Alan Titchmarsh - Die Hobbygärtner",
        "Start": "16:25",
        "End": "17:15",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/alan-titchmarsh-die-hobbygaertner-epg-238185585",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 38
      },
      "after": {
        "Program": "Guidos Deko Queen",
        "Start": "17:15",
        "End": "18:05",
        "Category": "Doku-Soap",
        "Link": "https://www.tvmovie.de/tv/guidos-deko-queen-epg-238185591",
        "Thumbnail": "https://images.tvmovie.de/c1bfa7c3ea0a28bf3810841f506b014ce126e9f4,id=056f2de7,b=tvmovie,w=120,ca=27.88,0.00,84.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "sonnenklar.TV",
      "KanalLogo": "https://images.tvmovie.de/sonnenklartv-tv-programm,id=2d65d0ff,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Die sonnenklar.TV Reisecharts",
        "Start": "16:15",
        "End": "16:45",
        "Category": "Reisemagazin",
        "Link": "https://www.tvmovie.de/tv/die-sonnenklartv-reisecharts-epg-240415461",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 97
      },
      "after": {
        "Program": "Nächste Ausfahrt Urlaub",
        "Start": "16:45",
        "End": "17:00",
        "Category": "Werbung",
        "Link": "https://www.tvmovie.de/tv/naechste-ausfahrt-urlaub-epg-240415469",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "Spiegel Geschichte",
      "KanalLogo": "https://images.tvmovie.de/spiegel-geschichte-tv-programm-heute,id=aff8e711,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Ultimate Processes",
        "Start": "15:50",
        "End": "16:40",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/ultimate-processes-epg-237281659",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      },
      "after": {
        "Program": "Flugpioniere",
        "Start": "16:40",
        "End": "17:05",
        "Category": "Dokumentation",
        "Link": "https://www.tvmovie.de/tv/flugpioniere-epg-237281660",
        "Thumbnail": "https://images.tvmovie.de/dokumentation,id=723c6292,b=tvmovie,w=120,ca=38.98,0,100,100,rm=sk.webp",
        "Progress": 16
      }
    },
    {
      "Kanal": "SRF 1",
      "KanalLogo": "https://images.tvmovie.de/9d911000-df22-11e5-9740-93b852ac6756-1,id=fe13ccb7,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hotel Sinestra",
        "Start": "15:40",
        "End": "17:05",
        "Category": "Komödie",
        "Link": "https://www.tvmovie.de/tv/hotel-sinestra-epg-238884713",
        "Thumbnail": "https://images.tvmovie.de/95131691dff68e378c41449ffb16f61e7ce94a5e,id=e4e96914,b=tvmovie,w=120,ca=12.67,0.00,79.33,100.00,rm=sk.webp",
        "Progress": 75
      },
      "after": {
        "Program": "SRF Kids News",
        "Start": "17:05",
        "End": "17:15",
        "Category": "Kindermagazin",
        "Link": "https://www.tvmovie.de/tv/srf-kids-news-epg-238884719",
        "Thumbnail": "https://images.tvmovie.de/cd9b92f3cab0b2c86b8dd850782e5344980deee2,id=e1717440,b=tvmovie,w=120,ca=0.00,0.00,56.23,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "SRF zwei",
      "KanalLogo": "https://images.tvmovie.de/9d98d830-df22-11e5-9740-93b852ac6756-1,id=f4407a13,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Unihockey: Weltmeisterschaft",
        "Start": "15:25",
        "End": "18:00",
        "Category": "Ballsport",
        "Link": "https://www.tvmovie.de/tv/unihockey-weltmeisterschaft-epg-242619869",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 51
      },
      "after": {
        "Program": "Best-of Play Suisse",
        "Start": "18:00",
        "End": "18:30",
        "Category": "Reportage",
        "Link": "https://www.tvmovie.de/tv/best-of-play-suisse-epg-242623842",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "tagesschau24",
      "KanalLogo": "https://images.tvmovie.de/tagesschau24-logo,id=7999de56,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Tagesschau-Nachrichten",
        "Start": "14:00",
        "End": "19:00",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/tagesschau-nachrichten-epg-238175491",
        "Thumbnail": "https://images.tvmovie.de/1-tagesschau,id=7c808a81,b=tvmovie,w=120,ca=23.43,0,80.57,100,rm=sk.webp",
        "Progress": 55
      },
      "after": {
        "Program": "Tagesschau in Einfacher Sprache",
        "Start": "19:00",
        "End": "19:08",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/tagesschau-in-einfacher-sprache-epg-238175495",
        "Thumbnail": "https://images.tvmovie.de/1-tagesschau,id=7c808a81,b=tvmovie,w=120,ca=23.43,0,80.57,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "The HISTORY Channel",
      "KanalLogo": "https://images.tvmovie.de/history-logo,id=3dade72f,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "History's Greatest Mysteries",
        "Start": "16:25",
        "End": "17:10",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/historys-greatest-mysteries-epg-236058338",
        "Thumbnail": "https://images.tvmovie.de/380429acaf0a3f55101e93109a0769d0a237beef,id=0013e6c0,b=tvmovie,w=120,ca=31.87,0.00,88.13,100.00,rm=sk.webp",
        "Progress": 43
      },
      "after": {
        "Program": "Ancient Aliens - Unerklärliche Phänomene",
        "Start": "17:10",
        "End": "17:55",
        "Category": "Doku-Reihe",
        "Link": "https://www.tvmovie.de/tv/ancient-aliens-unerklaerliche-phaenomene-epg-236058577",
        "Thumbnail": "https://images.tvmovie.de/9cfb11023dd3381629d8b0b0d5a185d1ea46b890,id=29024cdc,b=tvmovie,w=120,ca=25.57,0.00,66.42,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "TRACE",
      "KanalLogo": "https://images.tvmovie.de/traceurban,id=5a10691e,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Hits Non Stop",
        "Start": "13:00",
        "End": "19:00",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/hits-non-stop-epg-238921069",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 62
      },
      "after": {
        "Program": "Urban Hit 10",
        "Start": "19:00",
        "End": "19:45",
        "Category": "NN",
        "Link": "https://www.tvmovie.de/tv/urban-hit-10-epg-238921071",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "WELT",
      "KanalLogo": "https://images.tvmovie.de/welt-logo-1,id=54b02434,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Unter Vier",
        "Start": "16:15",
        "End": "16:55",
        "Category": "Gespräch",
        "Link": "https://www.tvmovie.de/tv/unter-vier-epg-241599844",
        "Thumbnail": "https://images.tvmovie.de/epg-16-9,id=62e71af4,b=tvmovie,w=120,ca=21.88,0.00,78.13,100.00,rm=sk.webp",
        "Progress": 73
      },
      "after": {
        "Program": "Börsenflash",
        "Start": "16:55",
        "End": "17:00",
        "Category": "Nachrichten",
        "Link": "https://www.tvmovie.de/tv/boersenflash-epg-238218495",
        "Thumbnail": "https://images.tvmovie.de/boersenflash,id=79540779,b=tvmovie,w=120,ca=3.87,0,60.13,100,rm=sk.webp",
        "Progress": 0
      }
    },
    {
      "Kanal": "wetter.com TV",
      "KanalLogo": "https://images.tvmovie.de/wettercom-icon,id=e6d7e48e,b=tvmovie,w=100,rm=sk.webp",
      "now": {
        "Program": "Wetterblick um die Welt",
        "Start": "16:32",
        "End": "16:47",
        "Category": "Wetter",
        "Link": "https://www.tvmovie.de/tv/wetterblick-um-die-welt-epg-237777917",
        "Thumbnail": "https://images.tvmovie.de/wetter,id=02ea4478,b=tvmovie,w=120,ca=18.67,0,85.33,100,rm=sk.webp",
        "Progress": 81
      },
      "after": {
        "Program": "wetter.com Livecams",
        "Start": "16:47",
        "End": "17:00",
        "Category": "Wetter",
        "Link": "https://www.tvmovie.de/tv/wettercom-livecams-epg-237777929",
        "Thumbnail": "https://images.tvmovie.de/wetter,id=02ea4478,b=tvmovie,w=120,ca=18.67,0,85.33,100,rm=sk.webp",
        "Progress": 0
      }
    }
];
