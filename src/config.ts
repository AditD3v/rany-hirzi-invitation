export type OverlayPosition = {
  x: number;
  y: number;
  width: number;
};

export type Section = {
  id: string;
  label: string;
  type: "video" | "gallery" | "gift" | "rsvp";
  video?: string;
  background?: string;
  overlay?: "countdown" | "maps";
  overlayPosition?: OverlayPosition;
  aspectRatio?: number;
};

export type BankAccount = {
  bank: string;
  number: string;
  name: string;
};

export type NavigationIcon =
  | "home"
  | "couple"
  | "event"
  | "location"
  | "gallery"
  | "gift"
  | "rsvp";

export type NavigationItem = {
  id: string;
  label: string;
  icon: NavigationIcon;
};

export const wedding = {
  couple: "Rany & Hirzi",

  date: "Minggu, 27 Desember 2026",

  target: "2026-12-27T08:00:00+07:00",

  background: "/assets/images/background.jpeg",

  cover: "/assets/images/share-cover.jpeg",

  bride: {
    nickname: "Rany",
    name: "Maharany Bahari Putri",
    parents: "Bapak Bahariyanto & Ibu Tita Yugariah",
    description: "Putri pertama",
  },

  groom: {
    nickname: "Hirzi",
    name: "Hirzi Ilman Radifan",
    parents: "Bapak Muhammad Maksum (Alm.) & Ibu Pinartin",
    description: "Putra pertama",
  },

  theme: {
    primary: "#491F2B",
    secondary: "#414C29",
    background: "#130C10",
    text: "#F8F4E9",
    accent: "#234538",
    active: "#D9DCC0",
    border: "#9BA17C",
    inputBackground: "#F8F4E9",
    inputText: "#30272A",
    navigation: "#491F2B",
    navigationText: "#F8F4E9",
    button: "#414C29",
    buttonText: "#F8F4E9",
    maxWidth: "480px",
  },

  opening: {
    enabled: true,

    video: "/assets/videos/IMG_01.mp4",

    aspectRatio: 9 / 16,

    guestPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",

    defaultGuest: "Tamu Undangan",

    buttonText: "Buka Undangan",

    position: {
      x: 50,
      y: 87,
      width: 90,
    },
  },

  music: {
    enabled: true,

    src: "/assets/audio/cornfield-chase.mp3",

    title: "Cornfield Chase - Hans Zimmer",

    volume: 0.7,

    startAt: 32,

    loop: true,
  },

  event: {
    venue: "Gedung Grha Pindad",

    address:
      "Jl. Gatot Subroto No. 517, Sukapura, Kiaracondong, Kota Bandung, Jawa Barat 40285.",

    akad: {
      date: "Minggu, 27 Desember 2026",
      time: "08.00 WIB",
    },

    reception: {
      date: "Minggu, 27 Desember 2026",
      time: "11.00 WIB",
    },

    mapsUrl:
      "https://maps.app.goo.gl/EAouHD7hLh7nPRdv8?g_st=ic",

    mapsButtonText: "Lokasi Acara",
  },

  sections: [
    {
      id: "home",
      label: "Home",
      type: "video",
      video: "/assets/videos/IMG_01.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "quote",
      label: "Wedding Quote",
      type: "video",
      video: "/assets/videos/IMG_02.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "couple",
      label: "Bride & Groom",
      type: "video",
      video: "/assets/videos/IMG_03.mp4",
      aspectRatio: 9 / 16,
    },
    {
      id: "event",
      label: "Save the Date",
      type: "video",
      video: "/assets/videos/IMG_04.mp4",
      aspectRatio: 9 / 16,
      overlay: "countdown",
      overlayPosition: {
        x: 50,
        y: 70,
        width: 64,
      },
    },
    {
      id: "location",
      label: "Lokasi Akad & Resepsi",
      type: "video",
      video: "/assets/videos/IMG_05.mp4",
      aspectRatio: 9 / 16,
      overlay: "maps",
      overlayPosition: {
        x: 50,
        y: 67,
        width: 45,
      },
    },
    {
      id: "gallery",
      label: "Our Moments",
      type: "gallery",
    },
    {
      id: "gift",
      label: "Wedding Gift",
      type: "gift",
    },
    {
      id: "rsvp",
      label: "RSVP",
      type: "rsvp",
    },
    {
      id: "closing",
      label: "Closing",
      type: "video",
      video: "/assets/videos/IMG_06.mp4",
      aspectRatio: 9 / 16,
    },
  ] as Section[],

  navigation: {
    enabled: true,

    items: [
      {
        id: "home",
        label: "Home",
        icon: "home",
      },
      {
        id: "couple",
        label: "Couple",
        icon: "couple",
      },
      {
        id: "event",
        label: "Event",
        icon: "event",
      },
      {
        id: "location",
        label: "Map",
        icon: "location",
      },
      {
        id: "gallery",
        label: "Gallery",
        icon: "gallery",
      },
      {
        id: "gift",
        label: "Gift",
        icon: "gift",
      },
      {
        id: "rsvp",
        label: "RSVP",
        icon: "rsvp",
      },
    ] as NavigationItem[],

    aliases: {
      quote: "home",
      closing: "rsvp",
    } as Record<string, string>,
  },

  gallery: [
    "/assets/images/gallery/gallery-01.jpeg",
    "/assets/images/gallery/gallery-02.jpeg",
    "/assets/images/gallery/gallery-03.jpeg",
    "/assets/images/gallery/gallery-04.jpeg",
    "/assets/images/gallery/gallery-05.jpeg",
    "/assets/images/gallery/gallery-06.jpeg",
    "/assets/images/gallery/gallery-07.jpeg",
    "/assets/images/gallery/gallery-08.jpeg",
    "/assets/images/gallery/gallery-09.jpeg",
    "/assets/images/gallery/gallery-10.jpeg",
  ] as string[],

  accounts: [
    {
      bank: "BNI",
      number: "0753804981",
      name: "Maharany Bahari",
    },
    {
      bank: "Mandiri",
      number: "1760006833154",
      name: "Maharany Bahari",
    },
    {
      bank: "BCA",
      number: "6670719969",
      name: "Hirzi Ilman",
    },
  ] as BankAccount[],

  gift: {
    title: "Wedding Gift",

    description:
      "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening berikut:",

    address:
      "Puteraco Gading Regency Barat 2 No. 17, RT 002/RW 008, Cisaranten Endah, Arcamanik, Kota Bandung (Kediaman Mempelai Wanita).",

    showAddress: true,

    defaultExpanded: false,
  },

  rsvp: {
    enabled: true,

    apiUrl: "https://script.google.com/macros/s/AKfycbwqINx-fOeZovak0Af20l6Gq-mWNriH-SR2NNnbcY5lCuOoZ6lW8Bm-fZkmVsBUEivctQ/exec",

    title: "Konfirmasi Kehadiran dan Ucapan Doa",

    wishesTitle: "Ucapan Tamu",

    maxGuests: 5,

    submitText: "Kirim",
  },
};