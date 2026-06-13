import type { Metadata } from "next";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Africa Joe — Pierre",
  description: "The Heritage Thread — bridging ancestral heritage and modern streetwear through a digital-first design ecosystem. UX/UI case study by Pierre.",
};

export default function AfricaJoePage() {
  return (
    <CaseStudyLayout
      project={{
        name: "Africa Joe",
        tagline: "Bridging ancestral heritage and modern streetwear through a digital-first design ecosystem.",
        category: "UX/UI Design · Web Platform",
        image: "/africa-joe.jpg",
        year: "2024",
        duration: "4 weeks",
        role: "UX/UI Designer",
        team: "Solo project",
        tools: ["Figma", "FigJam", "Adobe Creative Suite"],
        overview: {
          problem:
            "The primary hurdle was balancing a high-density, culturally rich aesthetic with a frictionless user experience across a multi-device ecosystem. Africa Joe's community felt like spectators rather than participants.",
          background:
            "The Africa Joe Design Competition was created to transform a passive digital audience into an active 'Digital Tribe.' The project required moving away from sterile, minimalist trends towards a Neo-African Maximalist interface that reflects South African street culture.",
          solution:
            "A responsive digital hub leveraging a fluid grid system and brand-heavy textures. A three-phase submission ecosystem: a hero-focused landing page, a frictionless 2-step registration/upload flow, and an editorial-style winner announcement.",
        },
        research: {
          insights: [
            "Africa Joe's digital audience were passive consumers — they viewed content but had no mechanism to participate or feel ownership over the brand.",
            "South African street culture is rich in texture, color, and community narrative — sterile, minimalist interfaces actively contradict the brand's identity.",
            "A one-time submission experience without lifecycle thinking leads to drop-off. Users needed a reason to return at each phase.",
            "The 'Digital Tribe' concept only works if every touchpoint reinforces belonging — language, visual identity, and interaction all had to speak the same cultural dialect.",
          ],
          painPoints: [
            "Users felt like spectators, not participants — the brand had no digital mechanism for community ownership or contribution.",
            "Existing design competition platforms are generic and culturally agnostic — none of them could carry the weight of the Africa Joe brand.",
            "Submission flows are typically abandoned mid-process when the cognitive load is too high or the payoff isn't clear early enough.",
            "Winner announcements are often anticlimactic — no celebration, no community moment, just a name on a page.",
          ],
        },
        persona: {
          name: "Amahle Dlamini",
          age: 24,
          location: "Johannesburg, South Africa",
          role: "Fashion Design Student",
          quote: "I don't want to enter a contest — I want to join a tribe.",
          background:
            "Amahle has followed Africa Joe for two years on Instagram and owns three pieces. She's a fashion design student who creates her own streetwear concepts but has never found a platform that felt like it was actually built for someone like her — proudly South African, visually opinionated, community-first.",
        },
        decisions: [
          {
            num: "01",
            title: "Neo-African Maximalist visual language over minimalism",
            description:
              "Minimalism was the obvious default. It was rejected. Africa Joe's identity is rooted in texture, pattern, and cultural density. The interface uses earth-toned palettes, rich textures, and layered compositions that feel like a piece of the brand, not a neutral container for it.",
          },
          {
            num: "02",
            title: "Three-phase lifecycle replaces a single-event model",
            description:
              "A design competition is not a single moment — it's a story with a beginning, middle, and end. The Invitation, Participation, and Celebration phases each have distinct visual states and interaction patterns, giving users a reason to return and something to look forward to.",
          },
          {
            num: "03",
            title: "Language redesigned around tribe membership, not contest entry",
            description:
              "Renaming the role from 'contestant' to 'Lead Weaver' was not cosmetic. It changes the user's mental model from competing against others to contributing to something larger. Every microcopy decision reinforced this — 'Join the Tribe' instead of 'Register,' 'Your Heritage' instead of 'Your Submission.'",
          },
          {
            num: "04",
            title: "Frictionless 2-step upload flow with immediate confirmation",
            description:
              "Submission flows fail when the cognitive load peaks at the wrong moment. The registration and upload were collapsed into two steps with real-time progress feedback and an immediate celebration state on completion — removing the anxiety of 'did it actually go through?'",
          },
          {
            num: "05",
            title: "Editorial winner announcement as a cultural moment",
            description:
              "The winner reveal was designed as an editorial spread, not a notification. The announcement screen carries the visual weight of a magazine feature — the winner is celebrated as a cultural contributor, not just the top vote-getter.",
          },
        ],
        colorPalette: [
          { name: "Earth Core", hex: "#4A2C0A", role: "Primary brand" },
          { name: "Warm Terracotta", hex: "#C4721A", role: "CTAs, highlights" },
          { name: "Bone White", hex: "#F5F0E8", role: "Text, backgrounds" },
          { name: "Forest Deep", hex: "#1A3320", role: "Secondary panels" },
          { name: "Gold Thread", hex: "#D4A843", role: "Awards, celebration" },
          { name: "Tribal Dark", hex: "#1A1008", role: "App background" },
        ],
        reflections: [
          {
            num: "01",
            title: "Maximalism requires more structural discipline, not less",
            description:
              "The biggest challenge was that a visually dense interface can't rely on whitespace to create hierarchy — every element needs to earn its place through deliberate structure. The grid system became more important, not less, when the visual language got louder.",
          },
          {
            num: "02",
            title: "Cultural authenticity can't be faked in the design process",
            description:
              "The visual decisions came from research into South African street culture, not from applying 'African-inspired' patterns generically. The difference is felt. A real version of this project would involve cultural consultants and community validation before any visual direction was locked.",
          },
          {
            num: "03",
            title: "The lifecycle model needed more testing at the transition points",
            description:
              "The phase transitions — particularly between Invitation and Participation — were designed but not usability-tested. Real users would likely need clearer signposting that the competition has moved to a new phase, especially for users who return after time away.",
          },
          {
            num: "04",
            title: "Mobile-first was critical but desktop wasn't an afterthought",
            description:
              "The target audience accesses most content on mobile, so mobile was designed first. But the editorial winner announcement and the hero landing page genuinely benefited from the larger canvas — the final desktop versions were stronger for having been designed with both contexts in mind simultaneously.",
          },
        ],
        nextProject: { name: "MediJourney", href: "/projects/medi-journey" },
      }}
    />
  );
}
