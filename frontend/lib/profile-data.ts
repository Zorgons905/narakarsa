export interface ProfileData {
  username: string;
  name: string;
  businessName: string;
  category: string;
  location: string;
  bio: string;
  email: string;
  phone: string;
  schedule: string;
  stats: {
    posts: string;
    customers: string;
    rating: string;
  };
}

export interface ProfileService {
  name: string;
  detail: string;
  category: string;
  price: string;
}

export const PROFILE_SERVICES: ProfileService[] = [
  {
    name: "Undangan digital",
    detail: "Desain personal untuk hari istimewamu",
    category: "Pernikahan",
    price: "Mulai Rp 25.000",
  },
  {
    name: "Undangan cetak",
    detail: "Kertas premium dengan sentuhan khusus",
    category: "Pernikahan",
    price: "Mulai Rp 35.000",
  },
  {
    name: "Stationery acara",
    detail: "Menu, kartu meja, dan signage",
    category: "Acara",
    price: "Mulai Rp 15.000",
  },
];

const DEFAULT_PROFILE: ProfileData = {
  username: "sahabat",
  name: "Sahabat Narakarsa",
  businessName: "Narakarsa Invitation & Wedding Organization",
  category: "Undangan & layanan acara",
  location: "Bandung, Jawa Barat",
  bio: "Membantu merancang undangan dan detail acara yang terasa personal, agar setiap perayaan punya cerita sendiri.",
  email: "halo@narakarsa.id",
  phone: "+62 857 9273 5207",
  schedule: "Senin–Jumat, 09.00–17.00",
  stats: {
    posts: "12",
    customers: "38",
    rating: "4,9",
  },
};

export function getProfileData(username: string): ProfileData {
  const normalizedUsername = decodeURIComponent(username).replace(/^@/, "").trim();
  if (!normalizedUsername || normalizedUsername.toLocaleLowerCase("id") === "sahabat") {
    return DEFAULT_PROFILE;
  }

  const name = normalizedUsername
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toLocaleUpperCase("id") + part.slice(1))
    .join(" ");

  return {
    ...DEFAULT_PROFILE,
    username: normalizedUsername,
    name: name || DEFAULT_PROFILE.name,
    businessName: `${name || DEFAULT_PROFILE.name} Events`,
  };
}
