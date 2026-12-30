export const roles = [
  { title: "District Governor", detail: "Leads the district for the Rotary year" },
  { title: "Governor-elect", detail: "Prepares next year's officers and plans" },
  { title: "Governor-nominee", detail: "Follows the governor-elect" },
  { title: "District Secretary", detail: "Club records, reports and official notices" },
  { title: "District Treasurer", detail: "District dues, budget and financial reports" },
  { title: "Rotary Foundation Chair", detail: "Giving, district grants and global grants" },
  { title: "Membership Chair", detail: "New clubs, new members and retention" },
] as const;

/** Names by Rotary year. Add a name against a title to publish it. */
export const leadership: Record<string, Partial<Record<(typeof roles)[number]["title"], string>>> = {
  "2026–27": { "District Governor": "Eric B. Santos" },
  "2025–26": { "District Governor": "Jeremie S. Lo" },
  "2024–25": { "District Governor": "Arnold Mendoza" },
};

export const goals = [
  { title: "Membership", text: "Help every club keep its members and welcome new ones from professions it doesn't have yet." },
  { title: "The Rotary Foundation", text: "Get more clubs qualified for grants, and more projects funded through them." },
  { title: "Service", text: "Pair clubs that have volunteers with clubs that have projects." },
  { title: "Public image", text: "Give every club a page, a correct logo and photos worth sharing." },
];

export const focusAreas = [
  "Peacebuilding and conflict prevention",
  "Disease prevention and treatment",
  "Water, sanitation, and hygiene",
  "Maternal and child health",
  "Basic education and literacy",
  "Community economic development",
  "Environment",
] as const;

export type FocusArea = (typeof focusAreas)[number];

export type Project = {
  title: string;
  focus: FocusArea;
  status: "Looking for partners" | "Completed";
  note: string;
  photo: string;
  alt: string;
};

export const projects: Project[] = [
  { title: "School bags and supplies for the new school year", focus: "Basic education and literacy", status: "Completed", note: "Club, city and results to be added.", photo: "/photos/students.jpg", alt: "Volunteers hand school bags to students in uniform" },
  { title: "Tree planting with local families", focus: "Environment", status: "Looking for partners", note: "Needs partner clubs with volunteers.", photo: "/photos/tree-planting.jpg", alt: "Volunteers and a child plant a sapling together" },
  { title: "Food packs for families", focus: "Community economic development", status: "Completed", note: "Club, city and results to be added.", photo: "/photos/volunteers.jpg", alt: "Volunteers give a food pack to a resident" },
];

export const requests = [
  { type: "Volunteers", text: "Doctors, nurses and dentists for a one-day medical mission" },
  { type: "Equipment", text: "A projector and sound system for a reading program" },
  { type: "Funding partner", text: "A second club to co-sponsor a district grant application" },
];

export const grants = [
  { label: "Best for", district: "Small, short-term projects in your community", global: "Larger projects with lasting, measurable results" },
  { label: "Budget", district: "Set by the district each year", global: "At least US$30,000 in total" },
  { label: "Partners", district: "Your club, or several clubs in the district", global: "A host club and an international partner" },
  { label: "Before you apply", district: "Your club must be qualified for the current Rotary year", global: "A community assessment and club qualification" },
];

export type EventType = "Training" | "Youth" | "Conference" | "Club events";

export const events: { title: string; type: EventType; detail: string; more: string; date: string | null }[] = [
  { title: "Presidents-elect Training Seminar", type: "Training", detail: "For club presidents-elect. Covers planning, budgets and goals.", more: "Bring your club's draft plan and budget. You will leave with goals you can enter in Rotary Club Central.", date: null },
  { title: "District Training Assembly", type: "Training", detail: "For next year's club presidents, secretaries, treasurers and chairs.", more: "Sessions are grouped by role, so each officer can go straight to the topics they need.", date: null },
  { title: "Grant Management Seminar", type: "Training", detail: "Required for clubs that want to qualify for grants.", more: "Covers who can apply, how funds are handled, and what goes in the final report.", date: null },
  { title: "Rotary Youth Leadership Awards", type: "Youth", detail: "Leadership camp for young people nominated by a club.", more: "Clubs nominate and sponsor participants. Ask your club president how to join.", date: null },
  { title: "Club Secretary Workshop", type: "Training", detail: "Hands-on help with My Rotary and club reports.", more: "Bring a laptop and your My Rotary login.", date: null },
  { title: "District Conference", type: "Conference", detail: "Club awards, project stories and fellowship with members from all four areas.", more: "Open to members, partners and guests.", date: null },
];

export const themes = [
  ["July", "Maternal and child health"],
  ["August", "Membership and new clubs"],
  ["September", "Basic education and literacy"],
  ["October", "Community economic development"],
  ["November", "The Rotary Foundation"],
  ["December", "Disease prevention and treatment"],
  ["January", "Vocational service"],
  ["February", "Peacebuilding and conflict prevention"],
  ["March", "Water, sanitation, and hygiene"],
  ["April", "Environment"],
  ["May", "Youth service"],
  ["June", "Rotary fellowships"],
];

export const youthPrograms = [
  { title: "RYLA", text: "A leadership camp where young people learn to lead a team and plan a project." },
  { title: "Youth Exchange", text: "Students live with a host family abroad and learn another culture and language." },
  { title: "Interact", text: "Service clubs for students aged 12 to 18." },
  { title: "Rotaract", text: "Clubs for adults 18 and older who want to lead projects." },
];

export const joiningSteps = [
  { title: "Tell us where you live or work", text: "We suggest clubs whose meetings you can get to." },
  { title: "Visit a meeting", text: "Come as a guest, meet the members and hear about their projects." },
  { title: "Talk with the club", text: "Ask about dues, meeting attendance and how members serve." },
  { title: "Get invited and inducted", text: "The club votes on new members, then welcomes you at a meeting." },
];

export const questions = [
  { title: "How much does it cost?", text: "Each club sets its own dues, which cover district and Rotary International fees. Ask the club for its current amount." },
  { title: "How much time does it take?", text: "Most clubs meet at least twice a month. Project and committee work is extra, at a level you choose." },
  { title: "Do I need an invitation?", text: "No. You can contact a club yourself, and it will invite you to a meeting." },
  { title: "Can I transfer from another district?", text: "Yes. Contact the club you want to join and tell them your current club." },
];

/** Add a file to /public/files and set its path in `file` to turn a download on. */
export const memberGuides: { title: string; detail: string; file: string | null }[] = [
  { title: "New member guide", detail: "What to expect in your first year, and who to ask for help", file: null },
  { title: "Start a new club", detail: "How to charter a club in a town that doesn't have one", file: null },
  { title: "Strengthen your club", detail: "Ideas for keeping members and filling professions you lack", file: null },
];

export type DocType = "Forms" | "Templates" | "Policies";

export const documents: { title: string; detail: string; type: DocType; format: string; file: string | null }[] = [
  { title: "Event submission form", detail: "Add a club event to the district calendar", type: "Forms", format: "Online form", file: "/submit/event" },
  { title: "Project report form", detail: "Share results and photos after a project", type: "Forms", format: "Online form", file: "/submit/project" },
  { title: "District grant application", detail: "For clubs qualified in the current Rotary year", type: "Forms", format: "DOCX", file: null },
  { title: "Club meeting minutes", detail: "Template with attendance and action items", type: "Templates", format: "DOCX", file: null },
  { title: "Club budget template", detail: "Dues, project funds and administration in one sheet", type: "Templates", format: "XLSX", file: null },
  { title: "District policies", detail: "Current manual of procedure", type: "Policies", format: "PDF", file: null },
  { title: "Photo consent form", detail: "Needed for photos of children and project beneficiaries", type: "Forms", format: "PDF", file: null },
];

const quarters = ["July to September", "October to December", "January to March", "April to June"];

export const toolkit: Record<string, { quarter: string; tasks: string[] }[]> = Object.fromEntries(
  Object.entries({
    President: [
      ["Enter club goals in Rotary Club Central", "Confirm officers in My Rotary", "Hold the first board meeting"],
      ["Host the governor's visit", "Join World Polio Day", "Elect next year's officers"],
      ["Review goals at midyear", "Plan the club's anniversary project", "Send your president-elect to training"],
      ["Finish and report grant projects", "Check progress on the Rotary Citation", "Hand over files to the next team"],
    ],
    Secretary: [
      ["Update the member list in My Rotary", "Share the meeting calendar", "Send the officer list to the district"],
      ["Prepare records for the governor's visit", "Record the club election", "Check member details before January"],
      ["Report next year's officers", "Update the member list in My Rotary", "Update the club page on this site"],
      ["File minutes and attendance", "Confirm the final member list", "Turn over records to the next secretary"],
    ],
    Treasurer: [
      ["Pay the July club invoice", "Present the budget for approval", "Collect member dues"],
      ["Report club finances to the board", "Track Foundation giving", "Check who has unpaid dues"],
      ["Pay the January club invoice", "Review the budget at midyear", "Draft next year's budget"],
      ["Settle project accounts", "Prepare the year-end report", "Turn over bank access and records"],
    ],
    "Committee chairs": [
      ["Set committee goals with the president", "Recruit committee members", "List planned projects"],
      ["Apply for district grants", "Post a project update", "Report progress to the board"],
      ["Look for partner clubs", "Take photos with signed consent forms", "Report progress to the board"],
      ["Finish project reports", "Submit stories for the news page", "Brief the next chair"],
    ],
  }).map(([role, lists]) => [role, lists.map((tasks, i) => ({ quarter: quarters[i], tasks }))]),
);

export type NewsType = "Announcements" | "Club stories";

export type Story = {
  slug: string;
  title: string;
  type: NewsType;
  photo?: string;
  alt?: string;
  date: string | null;
};

export const stories: Story[] = [
  { slug: "tree-planting", title: "Members and families plant trees together", type: "Club stories", photo: "/photos/tree-planting.jpg", alt: "Volunteers and a child plant a sapling together", date: null },
  { slug: "school-bags", title: "New school bags for local students", type: "Club stories", photo: "/photos/students.jpg", alt: "Volunteers hand school bags to students in uniform", date: null },
  { slug: "midyear-planning", title: "District leaders plan the second half of the year", type: "Announcements", photo: "/photos/leaders.jpg", alt: "District leaders review plans around a table", date: null },
  { slug: "conference-registration", title: "District Conference registration opens", type: "Announcements", date: null },
  { slug: "grant-applications", title: "Grant applications now accepted", type: "Announcements", date: null },
  { slug: "officer-training", title: "Club officer training schedule", type: "Announcements", date: null },
  { slug: "new-members", title: "A club welcomes its newest members", type: "Club stories", date: null },
];

/** Add a PDF path to publish an issue. */
export const letters: { month: string; file: string | null }[] = [
  "July 2026", "August 2026", "September 2026", "October 2026", "November 2026", "December 2026",
  "January 2027", "February 2027", "March 2027", "April 2027", "May 2027", "June 2027",
].map((month) => ({ month, file: null }));
