import { site } from "./site";

export type Faq = { q: string; a: string };

const trialAnswer = site.freeTrial
  ? "Send an enquiry through the form or on WhatsApp, request a free trial class and share your preferred schedule. The academy will reply to confirm the details."
  : "Send an enquiry through the form or on WhatsApp and share your preferred schedule. The academy will reply to confirm the next steps.";

export const faqs: Faq[] = [
  {
    q: "How do online Quran classes work?",
    a: "Lessons are live, one-to-one video calls from your home. You and your teacher look at the same page on screen, the student reads aloud, and the teacher listens and corrects as they go.",
  },
  {
    q: "Do you offer Quran classes for kids in the USA?",
    a: "Yes. The academy teaches children across the United States, with lessons designed around each child's level, goals and progress. Young children should have an adult nearby during the lesson.",
  },
  {
    q: "Can beginners learn Quran online?",
    a: "Yes. Students who do not yet read Arabic begin with Noorani Qaida, which teaches the letters, sounds and vowel marks step by step. Online one-to-one lessons are well suited to beginners because the teacher hears every sound.",
  },
  {
    q: "Are female Quran tutors available?",
    a: "The academy is female-led and offers a female Quran learning environment for sisters and families. Mention your preference when you enquire and the academy will confirm tutor availability for your schedule.",
  },
  {
    q: "Do you offer one-to-one Quran lessons?",
    a: "Yes. Lessons are one student with one teacher, so the teaching can follow the student's level and pace.",
  },
  {
    q: "Can adults learn Quran from the beginning?",
    a: "Yes. Many adults and sisters begin with the Arabic letters and Noorani Qaida. Lessons are private and adapted to an adult's pace and goals.",
  },
  {
    q: "What is the difference between Noorani Qaida and Nazra Quran?",
    a: "Noorani Qaida teaches the Arabic letters, their sounds and the vowel marks. It is the foundation. Nazra is reading the Quran itself from the text. Most students complete Qaida first and then move on to Nazra.",
  },
  {
    q: "Do you teach Quran with Tajweed?",
    a: "Yes. Students learn the rules of Tajweed and apply them to their own recitation, with the teacher listening and correcting.",
  },
  {
    q: site.freeTrial ? "How can I book a free trial class?" : "How can I get started?",
    a: trialAnswer,
  },
  {
    q: "What equipment do I need for online Quran lessons?",
    a: `A computer, tablet or phone with a camera and microphone, a stable internet connection, and a quiet place to read aloud. Headphones help.${site.platforms.length ? ` Live lessons run on platforms such as ${site.platforms.join(", ")}, and the academy will confirm which one to use.` : ""} The academy will tell you which Qaida or copy of the Quran to have ready.`,
  },
  {
    q: "Can I choose a convenient class schedule?",
    a: "Yes. Share your preferred days and times in your enquiry and the academy will confirm the schedule that works.",
  },
  {
    q: "How do I enroll my child in Quran classes?",
    a: "Choose a course, or tell us you are not sure, and send an enquiry with your child's age and preferred schedule. The academy will get in touch to discuss your child's level and begin a personalized learning plan.",
  },
];
