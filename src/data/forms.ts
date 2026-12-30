export type FormField = {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
  options?: string[];
  optional?: boolean;
  autoComplete?: string;
  wide?: boolean;
};

const person: FormField[] = [
  { name: "name", label: "Your name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "name@example.com", autoComplete: "email" },
];

const club: FormField = { name: "club", label: "Your club", placeholder: "Rotary Club of" };

export const forms: Record<string, { title: string; accent: string; intro: string; button: string; fields: FormField[] }> = {
  event: {
    title: "Submit",
    accent: "an event",
    intro: "Send your event early. The district reviews it, then it appears on the calendar and on your club page.",
    button: "Submit event",
    fields: [
      ...person,
      club,
      { name: "title", label: "Event name" },
      { name: "date", label: "Date", type: "date" },
      { name: "venue", label: "Venue" },
      { name: "details", label: "What should people know?", type: "textarea", wide: true },
    ],
  },
  project: {
    title: "Submit",
    accent: "a project",
    intro: "Tell other clubs what you did or what you are planning. Include results if the project is finished.",
    button: "Submit project",
    fields: [
      ...person,
      club,
      { name: "title", label: "Project name" },
      { name: "status", label: "Status", type: "select", options: ["Looking for partners", "In progress", "Completed"] },
      { name: "place", label: "City or town" },
      { name: "details", label: "What did the project do, and for whom?", type: "textarea", wide: true },
    ],
  },
  story: {
    title: "Submit",
    accent: "a story",
    intro: "Two or three paragraphs are enough. Say who did what, where, and why it mattered.",
    button: "Submit story",
    fields: [...person, club, { name: "title", label: "Headline" }, { name: "details", label: "Your story", type: "textarea", wide: true }],
  },
  request: {
    title: "Ask other clubs",
    accent: "for help",
    intro: "Post what your project is missing. Any club in the district can respond.",
    button: "Post request",
    fields: [
      ...person,
      club,
      { name: "type", label: "What do you need?", type: "select", options: ["Volunteers", "Equipment", "Funding partner", "Something else"] },
      { name: "details", label: "Describe the project and the help you need", type: "textarea", wide: true },
    ],
  },
  offer: {
    title: "Offer help",
    accent: "to a club",
    intro: "Tell us which request you can help with. We will put you in touch with the club.",
    button: "Send offer",
    fields: [...person, club, { name: "request", label: "Which request?" }, { name: "details", label: "How can you help?", type: "textarea", wide: true }],
  },
  message: {
    title: "Contact",
    accent: "the district",
    intro: "Questions about a club, a grant or an event all start here. We'll pass your message to the right committee.",
    button: "Send message",
    fields: [
      ...person,
      { name: "topic", label: "Topic", type: "select", options: ["A club", "Membership", "Grants", "Events and training", "Media", "Something else"] },
      { name: "details", label: "Your message", type: "textarea", wide: true },
    ],
  },
  "club-update": {
    title: "Update",
    accent: "a club page",
    intro: "Club presidents and secretaries can send changes to meeting times, venues and officers.",
    button: "Send update",
    fields: [...person, club, { name: "role", label: "Your role in the club" }, { name: "details", label: "What should change?", type: "textarea", wide: true }],
  },
  conference: {
    title: "District Conference",
    accent: "registration",
    intro: "Dates, venue and fees will be posted here once the district confirms them.",
    button: "Register",
    fields: [...person, club, { name: "guests", label: "Number of guests", optional: true }],
  },
};

export const interestFields: FormField[] = [
  { name: "first", label: "First name", autoComplete: "given-name" },
  { name: "last", label: "Last name", autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", placeholder: "name@example.com", autoComplete: "email" },
  { name: "mobile", label: "Mobile number", type: "tel", placeholder: "09XX XXX XXXX", autoComplete: "tel" },
  { name: "city", label: "City or town", placeholder: "Where you live or work" },
  { name: "club", label: "Type of club", type: "select", options: ["Rotary", "Rotaract", "Interact", "Not sure yet"] },
];
