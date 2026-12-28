// What staff can edit at /keystatic, and where each thing is saved (the content folder).
import { config, collection, singleton, fields } from "@keystatic/core";

const repo = process.env.NEXT_PUBLIC_KEYSTATIC_REPO;

const text = (label: string, description?: string) => fields.text({ label, description });
const long = (label: string) => fields.text({ label, multiline: true });
const photo = (folder: string) =>
  fields.image({ label: "Photo (optional)", directory: `public/img/${folder}`, publicPath: `/img/${folder}/` });

const people = (label: string) =>
  fields.array(
    fields.object({ name: text("Name"), office: text("Office"), bio: long("Short biography"), photo: photo("executives") }),
    { label, itemLabel: (p) => `${p.fields.office.value}: ${p.fields.name.value}` },
  );

const banner = (label: string) => fields.object({ title: text("Heading"), lead: long("Introduction") }, { label });

export default config({
  storage: repo ? { kind: "github", repo: repo as `${string}/${string}` } : { kind: "local" },
  ui: { brand: { name: "ACHN website" } },
  collections: {
    news: collection({
      label: "News",
      path: "content/news/*",
      slugField: "title",
      format: "json",
      schema: {
        title: fields.slug({ name: { label: "Headline" } }),
        date: fields.date({ label: "Date" }),
        summary: long("Two-sentence summary"),
        photo: photo("news"),
      },
    }),
    events: collection({
      label: "Events",
      path: "content/events/*",
      slugField: "name",
      format: "json",
      schema: {
        name: fields.slug({ name: { label: "Event name" } }),
        date: fields.date({ label: "Date" }),
        place: text("Venue and city, or Online"),
        summary: long("What it covers and who should attend"),
      },
    }),
  },
  singletons: {
    settings: singleton({
      label: "Contact details",
      path: "content/settings",
      format: "json",
      schema: {
        generalEmail: text("General email", "Leave empty until the mailbox exists."),
        membershipEmail: text("Membership email"),
        partnershipEmail: text("Partnership email"),
        phone: text("Phone"),
        office: text("Office address"),
        postalAddress: text("Postal address"),
        privacyDate: fields.date({ label: "Privacy notice effective date" }),
      },
    }),
    executives: singleton({
      label: "Executives",
      path: "content/executives",
      format: "json",
      schema: { top: people("President and Deputy"), others: people("Other executives") },
    }),
    pages: singleton({
      label: "Page headings",
      path: "content/pages",
      format: "json",
      schema: {
        home: banner("Home"),
        about: banner("About"),
        whatWeDo: banner("What We Do"),
        membership: banner("Membership"),
        partners: banner("Partners"),
        resources: banner("Resources"),
        news: banner("News and Events"),
        contact: banner("Contact"),
        register: banner("Register your company"),
        partnerWithUs: banner("Register as a partner"),
      },
    }),
    facts: singleton({
      label: "About: figures",
      path: "content/facts",
      format: "json",
      schema: {
        items: fields.array(
          fields.object({
            figure: text("Figure"),
            text: long("What it means"),
            sourceNote: text("Text before the link"),
            sourceName: text("Source name"),
            sourceUrl: fields.url({ label: "Source link" }),
          }),
          { label: "Figures", itemLabel: (p) => p.fields.figure.value },
        ),
      },
    }),
    faqs: singleton({
      label: "Membership: questions",
      path: "content/faqs",
      format: "json",
      schema: {
        items: fields.array(fields.object({ question: text("Question"), answer: long("Answer") }), {
          label: "Questions",
          itemLabel: (p) => p.fields.question.value,
        }),
      },
    }),
    checklist: singleton({
      label: "Resources: funding checklist",
      path: "content/checklist",
      format: "json",
      schema: { items: fields.array(text("Item"), { label: "Items", itemLabel: (p) => p.value }) },
    }),
  },
});
