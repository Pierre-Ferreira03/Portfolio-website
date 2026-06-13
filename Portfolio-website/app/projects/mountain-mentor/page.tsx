import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Mountain Mentor — Pierre",
  description: "A mentorship platform for free solo climbers. UX/UI case study by Pierre.",
};

export default function MountainMentorPage() {
  return (
    <CaseStudyLayout
      project={{
        name: "Mountain Mentor",
        tagline: "When are you actually ready for the next level?",
        category: "UX/UI Design · Mobile App",
        image: "/mountain-mentor.jpg",
        year: "2024",
        duration: "6 weeks",
        role: "UX/UI Designer",
        team: "Solo project",
        tools: ["Figma", "FigJam", "Space Grotesk", "Inter"],
        overview: {
          problem:
            "Solo climbing has one of the highest consequence margins of any human activity. The gap between capable and ready is invisible — and there is no existing platform that helps climbers navigate it with structured, verified guidance.",
          background:
            "Inspired by the documentary Free Solo and Alex Honnold's philosophy of obsessive preparation. The app takes that same ethos — systematic, verified readiness — and makes it accessible to climbers earlier in their progression journey.",
          solution:
            "Mountain Mentor is a mentorship platform for free solo climbers that provides structured, verified progression guidance through expert mentors, a progression gating system, video-based mentorship sessions, and a pre-session safety brief flow.",
        },
        research: {
          insights: [
            "No platform provides structured mentorship for free soloists specifically. The community relies on informal networks, forum threads, and self-assessment.",
            "Experienced free soloists avoid public coaching due to ethical and liability exposure, making meaningful guidance nearly impossible to find.",
            "Free solo culture prizes self-reliance above everything — designing an app that asks those same people to seek guidance required navigating a genuine psychological tension.",
            "Self-assessment consistently leads to overestimation of readiness. Without external validation, climbers advance before they're ready.",
          ],
          painPoints: [
            "No external validation of readiness — no reliable framework to know if genuinely prepared or overestimating from repetition.",
            "No free-solo specific mentorship — general climbing content exists but nothing tailored to the mental model of free soloists.",
            "Mental preparation has no structure — route visualisation and exposure management are critical skills with no consistent teaching system.",
            "Fear response becomes physical — on exposed traverses, calves lock and breathing shortens causing hesitation mid-sequence.",
          ],
        },
        persona: {
          name: "Luca Marek",
          age: 28,
          location: "Chamonix, France",
          role: "Freelance Alpine Photographer",
          quote: "The mountain doesn't care whether I believe I'm ready or not.",
          background:
            "Luca downloaded Mountain Mentor three weeks after backing off a solo ascent of L'Index Direct halfway through the route. He was physically capable of the move but under exposure his right foot began vibrating uncontrollably and he couldn't commit. He realised he had been training his body obsessively while completely ignoring his mental readiness.",
        },
        decisions: [
          {
            num: "01",
            title: "Progression dashboard replaces location feed",
            description:
              "The original home screen showed 'Climbs Near You' — a location discovery feed designed for the wrong user. A climber who doesn't know if they're ready for harder routes doesn't need nearby climb suggestions. They need to see their current level, their mentor, and their next milestone.",
          },
          {
            num: "02",
            title: "Dual flow splits mentor and mentee from screen one",
            description:
              "Mentors and mentees have completely different needs, mental models, and goals. The onboarding forks at screen one — the split itself is the first trust signal, communicating immediately that Mountain Mentor was built for two distinct people.",
          },
          {
            num: "03",
            title: "Credibility system built for high-stakes decisions",
            description:
              "In a high-stakes physical activity, a bio and a star rating aren't enough. Mentor profiles show verified routes completed, disciplines, mentee count, session completion rate, and real reviews — because the consequence of choosing an unqualified mentor isn't a wasted afternoon.",
          },
          {
            num: "04",
            title: "Safety check replaces generic scheduling confirmation",
            description:
              "No mentorship platform accounts for the conditions-dependent, psychology-dependent nature of free solo climbing. The pre-session brief replaces a generic confirmation with a structured flow: conditions check, route visualisation, physical readiness, mental state self-rating, and emergency contact verification.",
          },
          {
            num: "05",
            title: "Progression gates require mentor sign-off, not self-assessment",
            description:
              "Without structure, climbers self-assess readiness and consistently overestimate it. Achievements in Mountain Mentor are progression gates — advancing to the next level requires mentor sign-off on completed milestones. The mentor is the key that unlocks the next level.",
          },
        ],
        colorPalette: [
          { name: "Void", hex: "#0F1114", role: "App background" },
          { name: "Deep Slate", hex: "#1A1D21", role: "Card surfaces" },
          { name: "Ice Blue", hex: "#4A8FD4", role: "CTAs, active states" },
          { name: "Chalk White", hex: "#F5F4F0", role: "All headings" },
          { name: "Warm Sand", hex: "#C4A882", role: "Profile, reviews" },
          { name: "Summit Green", hex: "#2ECC71", role: "Milestone unlocked" },
        ],
        reflections: [
          {
            num: "01",
            title: "Mentor verification is unsolved",
            description:
              "The hardest product problem is how you verify that a mentor is genuinely qualified without a costly manual review process. The current design shows a verified badge but doesn't explain the mechanism behind it. A real version would need a tiered credential system — video evidence, community endorsement, or structured assessment.",
          },
          {
            num: "02",
            title: "The persona needed real research",
            description:
              "Luca Marek was built from reasoning about free solo culture rather than interviews with actual practitioners. A real research phase would have involved speaking to climbers at different progression levels to validate whether the pain points — particularly the mental readiness gap — are as universal as the design assumes.",
          },
          {
            num: "03",
            title: "Accessibility was not tested",
            description:
              "The dark palette creates specific contrast challenges for visually impaired users that were not addressed. Before any real deployment, the full colour system needs WCAG 2.1 AA contrast checking — particularly #7A8A9A against card backgrounds and the small data labels throughout.",
          },
          {
            num: "04",
            title: "A community layer is missing",
            description:
              "Free soloists don't only need mentors — they need peers at the same progression level. A cohort-based progression group would add horizontal learning that one-to-one mentorship alone cannot provide.",
          },
        ],
        nextProject: { name: "Africa Joe", href: "/projects/africa-joe" },
      }}
    />
  );
}
