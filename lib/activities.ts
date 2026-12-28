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
  /** A coded message for the teams to work out. */
  message?: string;
  /** A hint stays hidden until somebody taps to show it. */
  sections: { title: string; items: { title: string; text: string; hint?: string }[] }[];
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
  {
    id: "secret-message",
    number: 4,
    name: "Secret Message",
    points: 30,
    minutes: 30,
    open: false,
    prompt: "Decode the secret message.",
    message: "MPUK GLLZOHU IOHP HUK ALSS OPT AOL ADV XBHSPAPLZ PU ZBYHO HS XHZHZ HFHO ADLUAF ZPE",
    sections: [
      {
        title: "How it runs",
        items: [
          { title: "Decode", text: "Work out what the message says, then do what it asks." },
          { title: "Unlock hints", text: "There are three hints. Complete a challenge before you open its hint." },
        ],
      },
      {
        title: "Challenges",
        items: [
          {
            title: "Words of appreciation",
            text: "One team member appreciates every other teammate with 2 to 3 sentences of genuine praise each.",
            hint: "Every letter is shifted by the same number.",
          },
          {
            title: "Push-ups",
            text: "One team member completes 15 push-ups.",
            hint: "The first word is FIND.",
          },
          {
            title: "Team plank",
            text: "The entire team holds a plank together for 1 minute.",
            hint: "Move every letter back by 7.",
          },
        ],
      },
    ],
  },
];

export const OPEN_ACTIVITIES = ACTIVITIES.filter((activity) => activity.open);
