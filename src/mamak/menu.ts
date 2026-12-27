export const chapters = [
  {
    id: "projects",
    numeral: "i",
    label: "things I’ve built",
    short: "projects",
    title: "Things I’ve built",
    delay: 760,
  },
  {
    id: "journey",
    numeral: "ii",
    label: "my journey",
    short: "journey",
    title: "My journey",
    delay: 980,
  },
  {
    id: "passes",
    numeral: "iii",
    label: "hackathon passes",
    short: "passes",
    title: "Hackathon passes",
    delay: 720,
  },
  {
    id: "after-hours",
    numeral: "iv",
    label: "after hours",
    short: "after hours",
    title: "After hours",
    delay: 770,
  },
  {
    id: "contact",
    numeral: "v",
    label: "let’s connect",
    short: "contact",
    title: "Let’s connect",
    delay: 760,
  },
] as const

export type Chapter = (typeof chapters)[number]
export type Destination = Chapter["id"]

export const print = "/mamak/letterpress.webp"
