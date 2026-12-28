import type { ColorId, RetreatState } from "./retreat";

/**
 * The starting teams, used until an admin saves the first change.
 * Only full names belong here. Contact details from the form stay out of the code.
 */
const START: { name: string; color: ColorId; people: string[] }[] = [
  {
    name: "Team A",
    color: "orange",
    people: ["Muhammad Anas Yasin", "Muhammad Hassaan Saleem", "Shaheer Amjad", "Muhammad Talha Atif", "Ameer Hamza"],
  },
  {
    name: "Team B",
    color: "teal",
    people: ["Zain ul Abedin", "Muhammad Waqar", "Muhammad Taimoor", "Abdul Rehman", "Faisal Misbah"],
  },
  {
    name: "Team C",
    color: "yellow",
    people: ["Ali Shair", "Muhammad Toqeer", "Shafiq Ur Rehman", "Midhat Kazmi", "Abou Bakar"],
  },
  {
    name: "Team D",
    color: "pink",
    people: ["Muhammad Junaid Shaukat", "Wajahat Islam Gul", "Talha Amjad", "Usama Razzaq", "Kamran Haq"],
  },
  {
    name: "Team E",
    color: "lime",
    people: ["Abdullah Kazmi", "Muhammad Aqib", "Muhammad Salman", "Tahira Batool", "Muhammad Saqlain"],
  },
  {
    name: "Team F",
    color: "cream",
    people: ["Sheraz Hussain", "Asad", "Muhammad Ans Khan", "Abdul Moiz", "Moeez Ahmad"],
  },
];

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const SEED: RetreatState = {
  teams: START.map(({ name, color, people }) => ({
    id: slug(name),
    name,
    color,
    points: 0,
    people: people.map((person) => ({ id: slug(person), name: person })),
  })),
};
