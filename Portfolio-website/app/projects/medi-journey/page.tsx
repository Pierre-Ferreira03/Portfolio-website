import type { Metadata } from "next";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export const metadata: Metadata = {
  title: "MediJourney — Pierre",
  description: "A patient-centred mobile app that streamlines the hospital experience from check-in to discharge. UX/UI case study by Pierre.",
};

export default function MediJourneyPage() {
  return (
    <CaseStudyLayout
      project={{
        name: "MediJourney",
        tagline: "Your journey starts with us. From check-in to discharge, guided every step.",
        category: "UX/UI Design · Mobile App",
        image: "/medi-journey.jpg",
        year: "2024",
        duration: "5 weeks",
        role: "UX/UI Designer",
        team: "Solo project",
        tools: ["Figma", "FigJam"],
        overview: {
          problem:
            "How might we create a digital system that reduces patient anxiety and improves hospital transparency by guiding them through every step of their visit?",
          background:
            "Hospitals are among the most high-stress environments a person can navigate. Patients face uncertainty about wait times, struggle to find their way around unfamiliar buildings, and often leave without fully understanding their discharge instructions or medications.",
          solution:
            "MediJourney is a unified digital companion for patients during their hospital stay. From check-in to discharge, it offers real-time updates, navigation, communication with doctors, and access to medical documents — empowering patients and families to feel more informed and supported.",
        },
        research: {
          insights: [
            "Patients value predictability above everything — uncertainty about wait times and test results increases anxiety more than the wait itself.",
            "Navigation inside hospitals is a major pain point, especially for elderly patients and those unfamiliar with large medical facilities.",
            "Family members want timely updates without overwhelming clinical staff — a third-party update system is needed.",
            "Patients want clear medication instructions after discharge — confusion at the point of going home leads to medication errors and readmissions.",
          ],
          painPoints: [
            "No real-time visibility into queue position or estimated wait times at check-in and triage.",
            "Hospital wayfinding relies on paper maps and signage that is frequently confusing or out of date.",
            "Communication between patients and clinical teams is mediated by nurses under time pressure — updates are inconsistent.",
            "Discharge documentation is handed over at a high-stress moment when patients are often too relieved to leave to retain the information.",
          ],
        },
        persona: {
          name: "Spencer Ndlovu",
          age: 52,
          location: "Cape Town, South Africa",
          role: "Secondary School Teacher",
          quote: "I don't need to know everything — I just need to know what happens next.",
          background:
            "Spencer was admitted for a cardiac monitoring procedure. His wife drove him to the hospital and waited in the family area for six hours with no updates. Spencer himself was moved between three different wards without knowing why or how long each step would take. By the time he was discharged, neither of them fully understood his medication schedule.",
        },
        decisions: [
          {
            num: "01",
            title: "Dashboard as a real-time status hub, not a menu screen",
            description:
              "The dashboard acts as the central hub of the app. Patients and their families can see real-time updates on tests, scans, and documents — replacing the anxiety of not knowing with a clear, current picture of where they are in their journey.",
          },
          {
            num: "02",
            title: "Interactive wayfinding with indoor hospital navigation",
            description:
              "A feature that allows patients to use an interactive map to find their way inside the hospital — from the doctor's office to triage, across multiple floors. Designed for the specific cognitive state of someone who is unwell and unfamiliar with the building.",
          },
          {
            num: "03",
            title: "QR-based smart check-in removes the queue at reception",
            description:
              "Smart check-in with QR code scanning eliminates the need to wait at a physical reception desk. Patients scan on arrival and receive an immediate confirmation with their queue position and estimated wait — the first moment of reduced anxiety in the hospital experience.",
          },
          {
            num: "04",
            title: "Medication scanner for post-discharge clarity",
            description:
              "Patients can scan their medication or prescriptions after discharge to access clear, plain-language information about dosage, timing, and interactions. Addresses the single most common point of confusion and a key driver of readmissions.",
          },
          {
            num: "05",
            title: "Secure family update system keeps relatives informed without burdening staff",
            description:
              "A controlled notification system that sends updates to nominated family contacts when key events occur — check-in confirmed, test complete, ready for discharge. Families are kept informed; clinical staff are not interrupted.",
          },
        ],
        colorPalette: [
          { name: "Trust Blue", hex: "#2563EB", role: "Primary CTAs" },
          { name: "Clinical White", hex: "#F8FAFF", role: "App background" },
          { name: "Warm Sand", hex: "#D5AB84", role: "Warmth, accents" },
          { name: "Slate", hex: "#333333", role: "Primary text" },
          { name: "Calm Green", hex: "#22C55E", role: "Success, progress" },
          { name: "Alert Amber", hex: "#F59E0B", role: "Warnings, urgency" },
        ],
        reflections: [
          {
            num: "01",
            title: "Healthcare UX demands accessible design as a default, not an afterthought",
            description:
              "The user base for MediJourney includes elderly patients, people under physical and emotional stress, and family members in a state of anxiety. Contrast ratios, touch target sizes, and reading levels should have been constraints applied from the first wireframe — not reviewed at the end.",
          },
          {
            num: "02",
            title: "Real hospital systems integration was out of scope but critical to validate",
            description:
              "MediJourney works as a design concept, but the actual value delivery depends on integration with hospital management systems — patient records, test queues, pharmacy databases. A real version of this would require extensive stakeholder research with clinical IT teams.",
          },
          {
            num: "03",
            title: "The wayfinding feature needed a pilot test in a real hospital environment",
            description:
              "Interactive hospital maps are technically complex and highly context-specific. The feature was designed at a concept level — a real implementation would need to be piloted in a single hospital to validate the information architecture against the actual physical layout.",
          },
          {
            num: "04",
            title: "Privacy and data sensitivity required deeper consideration",
            description:
              "MediJourney handles sensitive patient health data. The design touched on family notification and medical document access but did not work through the full consent and privacy model. A rigorous data privacy framework, co-designed with legal and clinical teams, would be the first real-world constraint.",
          },
        ],
        nextProject: { name: "Mountain Mentor", href: "/projects/mountain-mentor" },
      }}
    />
  );
}
