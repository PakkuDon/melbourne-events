const events = [
  {
    title: "Summer Night Market | Queen Victoria Market",
    startTime: "17:00:00+11:00",
    endTime: "22:00:00+11:00",
    startRecur: "2027-01-06",
    endRecur: "2027-02-25",
    daysOfWeek: [3],
    description: "",
    tags: ["Market", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://thenightmarket.com.au/",
      },
    ],
    location: "Queen Victoria Market",
  },
  {
    title: "Nintendo Pop-Up Store",
    start: "2027-01-08",
    end: "2027-02-09",
    description: "",
    tags: ["Gaming"],
    links: [
      {
        label: "Website",
        url: "https://www.nintendo.com/au/nintendo-pop-up-store-melbourne/",
      },
    ],
    location: "City Square",
  },
  {
    title: "The Very Hungry Caterpillar",
    start: "2027-01-09",
    end: "2027-01-12",
    description: "",
    tags: ["Theatre", "Family and kids"],
    links: [
      {
        label: "Website",
        url: "https://www.athenaeumtheatre.com.au/shows/the-very-hungry-caterpillar-3",
      },
    ],
    location: "Athenaeum Theatre",
  },
  {
    title: "DOG MAN: THE MUSICAL",
    start: "2027-01-14",
    end: "2027-01-18",
    description: "",
    tags: ["Musical", "Theatre", "Family and kids"],
    links: [
      {
        label: "Website",
        url: "https://www.athenaeumtheatre.com.au/shows/dog-man-the-musical",
      },
    ],
    location: "Athenaeum Theatre",
  },
  {
    title: "Midsumma Carnival",
    start: "2027-01-17T11:00:00+11:00",
    end: "2027-01-17T21:00:00+11:00",
    description: "",
    tags: ["Free", "Festival"],
    links: [
      {
        label: "Website",
        url: "https://www.midsumma.org.au/whats-on/events/midsumma-carnival/",
      },
    ],
    location: "Alexandra Gardens",
  },
  {
    title: "Midsumma Festival",
    start: "2027-01-17",
    end: "2027-02-08",
    description: "",
    tags: ["Festival"],
    links: [
      {
        label: "Website",
        url: "https://www.midsumma.org.au/",
      },
    ],
    location: "Various locations around Melbourne",
  },
  {
    title: "Alice in Wonderland",
    start: "2027-01-20",
    end: "2027-01-25",
    description: "",
    tags: ["Theatre", "Family and kids"],
    links: [
      {
        label: "Website",
        url: "https://www.athenaeumtheatre.com.au/shows/alice-in-wonderland-asc",
      },
    ],
    location: "Athenaeum Theatre",
  },
  {
    title: "Thelma Plum Candlelight Concert",
    start: "2027-02-09T20:30:00+11:00",
    end: "2027-02-09T21:30:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://fedsquare.com/events/thelma-plum-candlelight-concert",
      },
    ],
    location: "Fed Square",
  },
  {
    title: "Drifting Clouds Candlelight Concert",
    start: "2027-02-10T20:30:00+11:00",
    end: "2027-02-10T21:30:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://fedsquare.com/events/drifting-clouds-candlelight-concert",
      },
    ],
    location: "Fed Square",
  },
  {
    title: "The Necks @ Fed Square",
    start: "2027-02-12T19:00:00+11:00",
    end: "2027-02-12T21:00:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://fedsquare.com/events/the-necks",
      },
    ],
    location: "Fed Square",
  },
  {
    title: "Sidney Myer Free Concert: Under the Canopy",
    start: "2027-02-12T19:30:00+11:00",
    end: "2027-02-12T21:30:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://www.mso.com.au/performance/2027-smmb-under-the-canopy",
      },
    ],
    location: "Sidney Myer Music Bowl",
  },
  {
    title: "Garage Band feat. The Gnomes + Salmon Sisters",
    start: "2027-02-13T17:00:00+11:00",
    end: "2027-02-13T21:30:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://fedsquare.com/events/garage-band",
      },
    ],
    location: "Fed Square",
  },
  {
    title: "Sidney Myer Free Concert: The Call of Adventure",
    start: "2027-02-13T19:30:00+11:00",
    end: "2027-02-13T21:30:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://www.mso.com.au/performance/2027-smmb-the-call-of-adventure",
      },
    ],
    location: "Sidney Myer Music Bowl",
  },
  {
    title: "Sidney Myer Free Concert: Beethoven at the Bowl",
    start: "2027-02-19T19:30:00+11:00",
    end: "2027-02-19T21:30:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://www.mso.com.au/performance/2027-smmb-beethoven-at-the-bowl",
      },
    ],
    location: "Sidney Myer Music Bowl",
  },
  {
    title: "Laneway Festival",
    start: "2027-02-19T12:30:00+11:00",
    end: "2027-02-19T23:00:00+11:00",
    description: "",
    tags: ["Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://www.lanewayfestival.com/melbourne/home",
      },
    ],
    location: "Flemington Park",
  },
  {
    title: "Live at the Gardens: Carl Cox & Eric Powell's Mobile Disco",
    start: "2027-02-26T17:00:00+11:00",
    end: "2027-02-26T22:30:00+11:00",
    description: "",
    tags: ["Music", "Performance", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://liveatthegardens.com.au/events/carlandericsmobiledisco/",
      },
    ],
    location: "Royal Botanic Gardens Victoria",
  },
  {
    title: "Live at the Gardens: DJ Shadow",
    start: "2027-02-27T17:00:00+11:00",
    end: "2027-02-27T22:30:00+11:00",
    description: "",
    tags: ["Music", "Performance", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://liveatthegardens.com.au/events/djshadow/",
      },
    ],
    location: "Royal Botanic Gardens Victoria",
  },
  {
    title: "Tinariwen + Altin Gün",
    start: "2027-02-27T19:00:00+11:00",
    end: "2027-02-27T21:00:00+11:00",
    description: "",
    tags: ["Free", "Music", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://fedsquare.com/events/tinariwen-altin-gun",
      },
    ],
    location: "Fed Square",
  },
  {
    title: "Antipodes Festival",
    start: "2027-02-27",
    end: "2027-02-29",
    description: "",
    tags: ["Festival", "Free", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://www.antipodesfestival.com.au/",
      },
    ],
    location: "Lonsdale Street precinct",
  },
  {
    title: "Live at the Gardens: En Vogue",
    start: "2027-02-28T17:00:00+11:00",
    end: "2027-02-28T22:30:00+11:00",
    description: "",
    tags: ["Music", "Performance", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://liveatthegardens.com.au/events/envogue/",
      },
    ],
    location: "Royal Botanic Gardens Victoria",
  },
  {
    title: "Live at the Gardens: Fat Freddy's Drop",
    start: "2027-03-04T17:00:00+11:00",
    end: "2027-03-04T22:30:00+11:00",
    description: "",
    tags: ["Music", "Performance", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://liveatthegardens.com.au/events/fatfreddysdrop/",
      },
    ],
    location: "Royal Botanic Gardens Victoria",
  },
  {
    title: "Live at the Gardens: The Avalanches",
    start: "2027-03-05T17:00:00+11:00",
    end: "2027-03-05T22:30:00+11:00",
    description: "",
    tags: ["Music", "Performance", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://liveatthegardens.com.au/events/theavalanches/",
      },
    ],
    location: "Royal Botanic Gardens Victoria",
  },
  {
    title: "Melbourne Food and Wine Festival",
    start: "2027-03-05",
    end: "2027-03-22",
    description: "",
    tags: ["Festival", "Food"],
    links: [
      {
        label: "Website",
        url: "https://www.melbournefoodandwine.com.au/",
      },
    ],
    location: "Various locations around Melbourne",
  },
  {
    title: "Live at the Gardens: Leon Bridges",
    startRecur: "2027-03-06",
    endRecur: "2027-03-08",
    startTime: "17:00:00+11:00",
    endTime: "22:30:00+11:00",
    description: "",
    tags: ["Music", "Performance", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://liveatthegardens.com.au/events/leonbridges/",
      },
    ],
    location: "Royal Botanic Gardens Victoria",
  },
  {
    title: "Live at the Gardens: Disco Club: March 2027",
    start: "2027-03-12T17:00:00+11:00",
    end: "2027-03-12T22:30:00+11:00",
    description: "",
    tags: ["Music", "Performance", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://liveatthegardens.com.au/events/discoclubfestival/",
      },
    ],
    location: "Royal Botanic Gardens Victoria",
  },
  {
    title: "Baker's Dozen",
    startRecur: "2027-03-20",
    endRecur: "2027-03-22",
    startTime: "10:00:00+10:00",
    endTime: "15:00:00+10:00",
    description: "Part of Melbourne Food and Wine Festival",
    tags: ["Food", "Market", "Free", "Outdoor"],
    links: [
      {
        label: "Website",
        url: "https://www.melbournefoodandwine.com.au/events/bakers-dozen/",
      },
    ],
    location: "Fed Square",
  },
  {
    title: "Melbourne International Comedy Festival",
    start: "2027-03-24",
    end: "2027-04-19",
    description: "",
    tags: ["Festival", "Comedy"],
    links: [
      {
        label: "Website",
        url: "https://www.comedyfestival.com.au/",
      },
    ],
    location: "Various locations around Melbourne",
  },
  {
    title: "Disney's THE LION KING",
    start: "2027-03-25",
    end: "2027-06-14",
    description: "",
    tags: ["Musical", "Theatre"],
    links: [
      {
        label: "Website",
        url: "https://thelionkingmusical.com.au/",
      },
    ],
    location: "Regent Theatre",
  },
  {
    title: "Ben Quilty - The Unimpressionist",
    start: "2027-03-25",
    end: "2027-09-20",
    description: "",
    tags: ["Exhibition", "Art"],
    links: [
      {
        label: "Website",
        url: "https://www.ngv.vic.gov.au/exhibition/ben-quilty-the-unimpressionist/",
      },
    ],
    location: "The Ian Potter Centre: NGV Australia",
  },
  {
    title: "Little Shop of Horrors",
    start: "2027-05-05",
    end: "2027-05-17",
    description: "",
    tags: ["Musical", "Theatre"],
    links: [
      {
        label: "Website",
        url: "https://www.athenaeumtheatre.com.au/shows/little-shop-of-horrors",
      },
    ],
    location: "Athenaeum Theatre",
  },
  {
    title: "The Big Design Market",
    start: "2027-05-21",
    end: "2027-05-24",
    description: "",
    tags: ["Market"],
    links: [
      {
        label: "Website",
        url: "https://melbourne.thebigdesignmarket.com/",
      },
    ],
    location: "Royal Exhibition Building",
  },
  {
    title: "The Little Food Market",
    start: "2027-07-16",
    end: "2027-07-19",
    description: "",
    tags: ["Market"],
    links: [
      {
        label: "Website",
        url: "https://thelittlefoodmarket.com/melbourne",
      },
    ],
    location: "Royal Exhibition Building",
  },
  {
    title: "The Curious Case of Benjamin Button: The Musical",
    start: "2027-09-03",
    end: "2027-10-03",
    description: "",
    tags: ["Musical", "Theatre"],
    links: [
      {
        label: "Website",
        url: "https://benjaminbuttonmusical.com.au/",
      },
    ],
    location: "Playhouse Theatre",
  },
  {
    title: "The Big Design Market",
    start: "2027-12-03",
    end: "2027-12-06",
    description: "",
    tags: ["Market"],
    links: [
      {
        label: "Website",
        url: "https://melbourne.thebigdesignmarket.com/",
      },
    ],
    location: "Royal Exhibition Building",
  },
];

export default events;
