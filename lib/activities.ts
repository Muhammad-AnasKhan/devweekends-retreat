export type Activity = {
  id: string;
  number: number;
  name: string;
  points: number;
  minutes: number;
  /** Only activities that are open have a page. The others stay off the site. */
  open: boolean;
  /** The one line everybody should read first. */
  prompt: string;
  sections: { title: string; items: { title: string; text: string }[] }[];
};

const ACTIVITIES: Activity[] = [
  {
    id: "vision-2126",
    number: 1,
    name: "Vision 2126",
    points: 40,
    minutes: 45,
    open: true,
    prompt: "How can Muslims become a global superpower within three generations?",
    sections: [
      {
        title: "Answer three things",
        items: [
          { title: "Core problems", text: "What is holding us back from becoming a superpower?" },
          { title: "Solutions", text: "How can we overcome these challenges?" },
          { title: "Feasibility", text: "How practical and achievable are the proposed solutions?" },
        ],
      },
      {
        title: "How it runs",
        items: [
          { title: "Brainstorm", text: "10 to 15 minutes for each team." },
          { title: "Present", text: "3 to 5 minutes for each team to demonstrate its solution." },
          { title: "Judging", text: "Judges rank the teams on their demos." },
        ],
      },
    ],
  },
  {
    id: "brotherhood-blind",
    number: 2,
    name: "Brotherhood Blind",
    points: 30,
    minutes: 30,
    open: false,
    prompt: "Guide your blindfolded teammate through the obstacle course using only your voices.",
    sections: [
      {
        title: "How it runs",
        items: [
          { title: "Choose one walker", text: "One member of each team wears the blindfold." },
          { title: "Guide by voice", text: "The rest of the team gives verbal instructions." },
          { title: "Do not touch anything", text: "If the walker hits an obstacle, they are out." },
          { title: "Stay safe", text: "Walk slowly. A spotter stays close and can stop the attempt." },
        ],
      },
    ],
  },
];

export const OPEN_ACTIVITIES = ACTIVITIES.filter((activity) => activity.open);
