export interface DevEvent {
    id: number;
    image: string;
    title: string;
    textContent: string;
    dateTime: string;
}
export const EVENTS: DevEvent[] = [
    {
        id: 1,
        image: "/images/event1.png",
        title: "Next.js Global Conference",
        textContent: "Join us for the biggest Next.js event of the year. Learn about App Router, Server Actions, and the future of React.",
        dateTime: "2026-09-15T09:00:00",
    },
    {
        id: 2,
        image: "/images/event2.png",
        title: "Tailwind CSS Masterclass",
        textContent: "Discover how to build beautiful, responsive layouts quickly using Tailwind CSS v4 and custom design systems.",
        dateTime: "2026-10-02T13:30:00",
    },
    {
        id: 3,
        image: "/images/event1.png",
        title: "React Summit 2026",
        textContent: "The ultimate gathering for React developers. Deep dive into concurrent rendering, hooks, and state management.",
        dateTime: "2026-10-20T10:00:00",
    },
    {
        id: 4,
        image: "/images/event2.png",
        title: "AI in Web Development",
        textContent: "Learn how to integrate OpenAI and other LLMs directly into your full-stack applications.",
        dateTime: "2026-11-05T15:00:00",
    },
    {
        id: 5,
        image: "/images/event1.png",
        title: "TypeScript Fundamentals",
        textContent: "Stop guessing your variable types! A complete workshop on setting up and mastering TypeScript in modern apps.",
        dateTime: "2026-11-18T08:30:00",
    },
    {
        id: 6,
        image: "/images/event2.png",
        title: "DevOps & CI/CD Workshop",
        textContent: "Automate your deployments using GitHub Actions, Docker, and Vercel for a seamless developer experience.",
        dateTime: "2026-12-01T11:00:00",
    },
    {
        id: 7,
        image: "/images/event1.png",
        title: "Web Accessibility (a11y) Meetup",
        textContent: "Ensure your applications are usable by everyone. Learn semantic HTML, ARIA attributes, and screen reader testing.",
        dateTime: "2026-12-12T14:00:00",
    },
    {
        id: 8,
        image: "/images/event2.png",
        title: "Fullstack Serverless Apps",
        textContent: "Build scalable backends using serverless functions, Supabase, and Prisma ORM.",
        dateTime: "2027-01-15T09:30:00",
    },
    {
        id: 9,
        image: "/images/event1.png",
        title: "UI/UX Design for Developers",
        textContent: "Bridge the gap between design and code. Learn Figma basics and how to translate designs into pixel-perfect CSS.",
        dateTime: "2027-01-28T10:00:00",
    },
    {
        id: 10,
        image: "/images/event2.png",
        title: "Open Source Code Jam",
        textContent: "Contribute to open-source projects, meet maintainers, and write code together in this 24-hour hackathon.",
        dateTime: "2027-02-10T18:00:00",
    }
];