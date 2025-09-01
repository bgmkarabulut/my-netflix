import { Profile } from "./Profile";
interface AuthorizedUser {
  email: string;
  profiles: Profile[];
}

export const authorizedUsers: AuthorizedUser[] = [
  {
    email: "begumkrbulut121@gmail.com",
    profiles: [{ id: 1, name: "Begüm", img: "profil1.jpg" }],
  },
  {
    email: "sahinsahin02468@gmail.com",
    profiles: [{ id: 2, name: "Hatice", img: "profil2.jpg" }],
  },
];
