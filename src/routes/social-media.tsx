import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead, type RestoredPageData } from "@/components/page/RestoredPage";

const canonical = "https://techbliss.in/social-media";
const description = "We plan, create, and run social media campaigns across Instagram, Facebook, and LinkedIn that build real audiences and measurable engagement.";
const page: RestoredPageData = {
  title: "Social Media Marketing | TechBliss Solutions",
  description,
  canonical,
  heading: "Connect Engage Grow Your Brand",
  intro: description,
  variant: "hub",
  html: `<h2>Get Every Single Update</h2>
    <ul>
      <li>How to Plan a Social Media Content Calendar That Actually Converts</li>
      <li>5 Metrics That Matter More Than Follower Count</li>
      <li>Why Most Small Business Social Pages Stall After Month Two</li>
      <li>Building a Content Calendar Around Festivals and Sale Cycles</li>
      <li>Instagram vs LinkedIn: Where Should Your Brand Post First?</li>
      <li>Organic vs Paid Social: Building the Right Mix for Your Budget</li>
      <li>Turning Customer Comments Into Your Next Content Idea</li>
      <li>Reels, Carousels, or Stories: What Actually Drives Engagement</li>
    </ul>
    <p>Practical, no-fluff insights from the TechBliss team on what actually works for growing businesses.</p>
    <p><a href="/blog">TechBliss Blog</a> · <a href="https://www.youtube.com/watch?v=_sI_Ps7JSEk">Watch Our Story</a></p>`,
  schema: [{ "@context": "https://schema.org", "@type": "WebPage", name: "Social Media Marketing", url: canonical, description }],
  landing: {
    intro: {
      title: "We Are Increasing Business Success With Social Media",
      text: "Our social strategy is built on content calendars, audience data, and platform-specific creative — not one-size-fits-all posting.",
    },
    services: {
      title: "We Provide Exclusive Social Media Marketing",
      items: [
        { icon: "users", title: "Social Media Management", text: "Handling content creation, posting, and engagement across platforms." },
        { icon: "globe", title: "Social Media Advertising", text: "Running targeted ad campaigns on Facebook, Instagram, LinkedIn, and more." },
        { icon: "sparkles", title: "Content Creation", text: "Developing high-quality graphics, videos, and copy to enhance brand storytelling and audience engagement." },
        { icon: "zap", title: "Website Optimization", text: "Improve speed, responsiveness, and aesthetics for better performance." },
        { icon: "comments", title: "Community Management", text: "Engaging with your audience, responding to comments, and fostering brand loyalty." },
      ],
    },
    whyChoose: {
      title: "More Than 13+ Years Experience In Social Media Marketing",
      text: "Our social media team brings hands-on experience across organic content, paid promotion, and community management. We track engagement, reach, and conversion together, so every post and campaign is judged by real business impact.",
      items: [],
    },
    process: {
      title: "How it works",
      steps: [
        { title: "Select a project", text: "Decide whether the campaign needs organic content, paid promotion, community management, or a combination." },
        { title: "Project analysis", text: "Review audience data and recent posts to choose the platforms and formats that fit the campaign." },
        { title: "Plan and execute", text: "Build a content calendar and create posts, videos, and ads for the channels selected." },
        { title: "Review results", text: "Use reach, engagement, and conversions to decide what to keep and what to change in the next campaign." },
      ],
    },
    finalCta: {
      title: "Ready to Grow on Social Media?",
      text: "Talk to our team about social strategy and content — no obligation, just a clear plan.",
      primaryCta: { href: "/contact", text: "Talk to Us" },
      secondaryCta: { href: "tel:+919716813099", text: "Call +91 9716813099" },
    },
    related: {
      title: "Social Media Resources",
      items: [
        { icon: "users", text: "Social Media Management", href: "/social-media-management" },
        { icon: "globe", text: "TechBliss Blog", href: "/blog" },
        { icon: "comments", text: "About Us", href: "/about" },
      ],
    },
  },
};

export const Route = createFileRoute("/social-media")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
