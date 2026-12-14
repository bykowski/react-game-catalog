/* co najmniej 10 gier w tablicy games,
uzupełnienie informacji o grach,
grafiki do gier,
taka sama struktura każdego obiektu (id, title, genre, price, year, description, image).
cena podana w złotych, data oraz cena uznajmy za stale na przestrzeni dni/tygodni
zdjecia pobrane z https://www.google.com/?hl=pl
rating ze strony https://www.metacritic.com/
*/


export const games = [
  {
    id: 1,
    title: "The Witcher 3: Wild Hunt - Remastered",
    genre: "RPG",
    price: 99.99,
    year: 2015,
    description:
      "Gra RPG z otwartym światem, w której wcielasz się w wiedźmina Geralta z Rivii.",
    image: "/images/wiedzmin.png",
    rating:99

  },
  {
    id: 2,
    title: "Portal 2",
    genre: "Logiczna",
    price: 39.99,
    year: 2011,
    description:
      "Gra logiczna, w której rozwiązujesz zagadki za pomocą portali.",
    image: "/images/portal.jpg",
    rating: 99
  },
  { 
    id:3,
    title: "Cyberpunk 2077",
    genre:" Action RPG" ,
    price: 209.99,
    year: 2020,
    description:"Fabularna gra akcji z otwartym światem, w której wcielasz się w najemnika V walczącego o przetrwanie w futurystycznej metropolii Night City.",
    image:"/images/cp2077.jpg",
    rating: 86

  },
   { 
    id:4,
    title: "Far Cry 5",
    genre:"FPS i akcja" ,
    price: 299.99,
    year: 2018,
    description:"Pierwszoosobowa strzelanka akcji z otwartym światem, w której wcielasz się w zastępcę szeryfa walczącego z fanatycznym kultem w amerykańskim stanie Montana.",
    image:"/images/far.jpg",
    rating: 81

  },
   { 
    id:5,
    title:"Grand Theft Auto V",
    genre:"Przygodowa gra akcji z otwartym światem" ,
    price: 95.99,
    year: 2013,
    description:"Przygodowa gra akcji z otwartym światem, w której wcielasz się w trzech przestępców planujących zuchwałe napady w słonecznej metropolii Los Santos.",
    image:"/images/gta.jpg",
    rating: 97

  },
   { 
    id:6,
    title: "GTA VI",
    genre:"Przygodowa gra akcji z elementami strzelanki i otwartego świata" ,
    price: 429.00,
    year: 2026,
    description:"Przygodowa gra akcji z otwartym światem, w której wcielasz się w parę przestępców — Lucię i Jasona — walczących o lepsze życie w skąpanym w słońcu stanie Leonida oraz neonowym Vice City",
    image:"/images/gta6.jpg",
    rating: 99

  },
   { 
    id:7,
    title: "Ghost of Tsushima",
    genre:"Przygodowa gra akcji w otwartym świecie " ,
    price:169.99,
    year: 2020,
    description:"Przygodowa gra akcji z otwartym światem, w której wcielasz się w samuraja Jina Sakaia, walczącego o wolność swojego ludu w rozdartej wojną, malowniczej feudalnej Japonii na wyspie Cuszima",
    image:"ghost.jpg",
    rating: 83

  },
   { 
    id:8,
    title: "Dark Deception",
    genre:"Zręcznościowa gra arcade horror z widokiem z pierwszej osoby" ,
    price: 85.50  ,
    year: 2018,
    description:"Wcielasz się w uwięzionego w zaświatach Douga Housera, walczącego o drugą szansę na życie poprzez ucieczkę przed przerażającymi potworami i zbieranie odłamków dusz w mrocznych, koszmarnych labiryntach",
    image:"dark.jpg",
    rating: 72

  },
   { 
    id:9,
    title: "Path of Exile",
    genre:"Darmowa gra z gatunku fabularnych gier akcji (Action RPG / ARPG) typu hack'n'slash" ,
    price:" free-to-play",
    year: 2013,
    description:"Wcielasz się w wygnańca wyrzuconego na brzeg przeklętego kontynentu Wraeclast, walczącego o przetrwanie i potęgę poprzez eksplorację pełnych potworów krain oraz rozwijanie postaci za pomocą rozbudowanego systemu umiejętności i łupów",
    image:"path.jpg",
    rating: 86

  },
   { 
    id:10,
    title: "Minecraft",
    genre:"gra sandboksowa oraz survivalowa z otwartym światem, łącząca elementy przygodowe i konstrukcyjne" ,
    price: 80,
    year: 2009,
    description:"Wcielasz się w odkrywcę w nieskończonej, zbudowanej z sześciennych bloków krainie, walczącego o przetrwanie i realizującego własne wizje poprzez wydobywanie surowców, wznoszenie budowli oraz odpieranie nocnych potworów",
    image:"mine.jpg",
    rating: 93

  },

   { 
    id:11,
    title: "EA FC 27",
    genre:"symulator piłki nożnej" ,
    price:309.99,
    year: 2026,
    description:"Symulator piłki nożnej, w którym wcielasz się w menedżera, zawodnika lub tworzysz własny zespół marzeń, walczącego o najwyższe trofea i sportową chwałę na najbardziej prestiżowych, licencjonowanych stadionach świata",
    image:"ea.jpg",
    rating: 74

  },
   { 
    id:12,
    title: "Counter-Strike 2",
    genre:"wieloosobowa strzelanka pierwszoosobowa FPS oraz strzelanka taktyczna" ,
    price:"free-to-play",
    year: 2023,
    description:"Taktyczna strzelanka pierwszoosobowa, w której wcielasz się w operatora elitarnych jednostek antyterrorystycznych lub terrorystów, walczącego o zwycięstwo w dynamicznych, drużynowych starciach opartych na precyzji, strategii i ekonomii na kultowych mapach całego świata",
    image:"cs.webp",
    rating: 82

  },
   { 
    id:13,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  }, { 
    id:14,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   { 
    id:15,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   { 
    id:16,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   { 
    id:17,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   { 
    id:18,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
 { 
    id:19,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },

   { 
    id:20,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },

   { 
    id:21,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },

   { 
    id:22,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   { 
    id:23,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   { 
    id:24,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   { 
    id:25,
    title: "",
    genre:"" ,
    price:"",
    year: 1234,
    description:"",
    image:"",
    rating: 99

  },
   

];
