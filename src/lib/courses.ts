/*
  Course copy follows the brief: no durations, certificates, prices or guarantees.
  American English throughout.
*/

export type Course = {
  slug: string;
  path: string;
  number: string;
  title: string;
  /** Arabic word shown on the course card and page header. */
  glyph: string;
  /** Who the course suits, shown on cards. */
  level: string;
  /** Card description. */
  short: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lede: string;
  whoFor: string[];
  learn: string[];
  howItRuns: string[];
  related: string[];
};

export const courses: Course[] = [
  {
    slug: "noorani-qaida",
    path: "/noorani-qaida",
    number: "01",
    title: "Noorani Qaida",
    glyph: "أ ب ت",
    level: "Beginners and young children",
    short:
      "Learn Arabic letters, pronunciation, letter recognition, and foundational reading skills. An ideal starting point for children and beginners.",
    seoTitle: "Online Noorani Qaida Classes for Beginners",
    seoDescription:
      "One-to-one online Noorani Qaida classes. Learn Arabic letters, sounds and vowels step by step with a live teacher. A gentle start for children and adult beginners.",
    h1: "Online Noorani Qaida Classes",
    lede: "Noorani Qaida is where Quran reading begins. Students learn the Arabic letters, how each one sounds, and how the vowel marks change them, until they can read short lines with confidence.",
    whoFor: [
      "Young children who are starting to read Arabic.",
      "Adults and sisters who have never learned the Arabic letters, or who want to begin again from the basics.",
      "New learners who want a patient, private place to start.",
    ],
    learn: [
      "The Arabic letters, their shapes, and where each sound is made.",
      "Short vowels, long vowels, tanween and sukoon.",
      "Shaddah and the letters of stretching.",
      "Joining letters into words and reading short lines aloud.",
    ],
    howItRuns: [
      "Lessons are one-to-one, so the teacher hears every sound the student makes.",
      "Each lesson revisits the previous page, introduces one new idea, and ends with a small amount to practice.",
      "The pace follows the student, not a calendar. The teacher moves on when the current page is comfortable.",
    ],
    related: ["online-quran-reading", "quran-classes-for-kids", "quran-classes-for-adults"],
  },
  {
    slug: "online-quran-reading",
    path: "/online-quran-reading",
    number: "02",
    title: "Quran Reading (Nazra)",
    glyph: "اقرأ",
    level: "Students who know the Arabic letters",
    short:
      "Develop Quran reading fluency through guided practice, correct pronunciation, and progressive reading exercises.",
    seoTitle: "Online Quran Reading (Nazra) Classes",
    seoDescription:
      "Learn to read the Quran fluently with one-to-one online Nazra classes. Guided practice, correct pronunciation and steady progress with a live teacher.",
    h1: "Online Quran Reading (Nazra) Classes",
    lede: "Nazra means reading the Quran from the text. These lessons help students move from reading letters to reading the Quran smoothly and correctly, with a teacher following along.",
    whoFor: [
      "Students who have finished Noorani Qaida and are ready to read the Quran itself.",
      "Children and adults who can read the letters but not yet fluently.",
      "Anyone who wants guided practice to read with accuracy and confidence.",
    ],
    learn: [
      "Reading the Quran page by page, at a steady, comfortable pace.",
      "Correct pronunciation of letters and words.",
      "Recognizing common patterns so reading becomes smoother over time.",
      "Gaining the confidence to read aloud without hesitation.",
    ],
    howItRuns: [
      "The student reads aloud and the teacher follows along, gently correcting mistakes as they happen.",
      "Weak spots are noted and returned to until they are secure.",
      "Practice between lessons keeps reading fresh.",
    ],
    related: ["noorani-qaida", "quran-with-tajweed", "online-hifz-classes"],
  },
  {
    slug: "quran-with-tajweed",
    path: "/quran-with-tajweed",
    number: "03",
    title: "Quran with Tajweed",
    glyph: "تجويد",
    level: "Students who can read the Quran",
    short:
      "Understand and apply essential Tajweed rules to improve recitation, articulation, and reading accuracy.",
    seoTitle: "Learn Quran with Tajweed Online",
    seoDescription:
      "One-to-one online Tajweed classes. Apply the rules of Tajweed to your own recitation and improve pronunciation with a live teacher who listens and corrects.",
    h1: "Learn Quran with Tajweed Online",
    lede: "Tajweed is the craft of giving every letter its due: the right place in the mouth, the right quality, the right length. It is best learned by being heard, which is why these lessons are live and one-to-one.",
    whoFor: [
      "Students who can read the Quran and want to recite correctly.",
      "Adults and sisters who read fluently but were never taught the rules.",
      "Hifz students who want their recitation checked before they memorize.",
    ],
    learn: [
      "The points of articulation, so each letter comes from the right place.",
      "The qualities of letters, such as heavy and light sounds.",
      "The rules of noon sakinah, tanween and meem sakinah.",
      "The types of madd, or stretching, and where each is used.",
      "Stopping and starting correctly while reciting.",
    ],
    howItRuns: [
      "Each rule is taught on its own, then found in the verses the student is reading.",
      "The teacher listens closely and corrects pronunciation as the student recites.",
      "Repeated mistakes are tracked and revisited until they stop.",
    ],
    related: ["online-quran-reading", "online-hifz-classes", "quran-classes-for-adults"],
  },
  {
    slug: "online-hifz-classes",
    path: "/online-hifz-classes",
    number: "04",
    title: "Quran Memorization (Hifz)",
    glyph: "حفظ",
    level: "Students who read the Quran fluently",
    short:
      "Build a structured memorization routine with regular revision and personalized learning goals.",
    seoTitle: "Online Hifz Classes: Quran Memorization",
    seoDescription:
      "Structured online Hifz classes with a live one-to-one teacher. Build a memorization routine with regular revision and goals set around the student.",
    h1: "Online Hifz Classes for Quran Memorization",
    lede: "Memorizing the Quran is held together by revision more than by new pages. These lessons build a steady routine of new learning and regular revision, with the teacher listening to every verse.",
    whoFor: [
      "Students who can already read the Quran with reasonable fluency.",
      "Children whose families want a consistent Hifz routine at home.",
      "Adults and sisters who want to memorize selected Surahs or portions.",
    ],
    learn: [
      "How to learn a new portion in small pieces that can be repeated accurately.",
      "How to keep what has been learned through regular revision.",
      "How to avoid confusing similar verses.",
      "Correct Tajweed while memorizing, so mistakes are not memorized with the words.",
    ],
    howItRuns: [
      "Many Hifz programs divide the work into new lessons, recent revision and older revision. The teacher builds a routine around the student's goals.",
      "The student recites to the teacher, who corrects words and pronunciation.",
      "Between lessons the student repeats the same portions at home, so the lesson is for checking rather than first learning.",
    ],
    related: ["quran-with-tajweed", "online-quran-reading", "quran-classes-for-kids"],
  },
  {
    slug: "quran-classes-for-kids",
    path: "/quran-classes-for-kids",
    number: "05",
    title: "Quran Classes for Kids",
    glyph: "أطفال",
    level: "Young learners",
    short:
      "Engaging, age-appropriate Quran lessons designed to help young learners develop reading skills and a positive connection with the Quran.",
    seoTitle: "Online Quran Classes for Kids in the USA",
    seoDescription:
      "Gentle one-to-one online Quran classes for children across the USA. Age-appropriate lessons in Qaida, reading, Tajweed and memorization with a patient live teacher.",
    h1: "Online Quran Classes for Kids in the USA",
    lede: "Children learn best with a teacher who knows their name and teaches at their pace. These one-to-one lessons are designed to build reading skills and a warm, positive connection with the Quran.",
    whoFor: [
      "Children who are beginning Quran reading, or who already read and want to improve.",
      "Families whose evenings are too full for travel to a local class.",
      "Parents who want to see their child's progress without having to teach the Quran themselves.",
    ],
    learn: [
      "Noorani Qaida first, for children who are not yet reading Arabic.",
      "Quran reading and Tajweed, once the letters are comfortable.",
      "Short Surahs and memorization, when the child is ready.",
    ],
    howItRuns: [
      "Lessons are one-to-one on video, from home.",
      "Teachers use encouragement and repetition, so children build confidence.",
      "Young children should have a parent or another adult close by during the lesson.",
    ],
    related: ["noorani-qaida", "online-quran-reading", "online-hifz-classes"],
  },
  {
    slug: "quran-classes-for-adults",
    path: "/quran-classes-for-adults",
    number: "06",
    title: "Quran Classes for Adults and Sisters",
    glyph: "أخوات",
    level: "Adults and sisters, beginners to improving",
    short:
      "Personalized lessons for adults and women who want to begin Quran learning or improve their existing recitation.",
    seoTitle: "Online Quran Classes for Adults and Sisters",
    seoDescription:
      "Personalized one-to-one online Quran classes for adults and sisters. Start from the basics or improve your recitation and Tajweed with a live teacher, from home.",
    h1: "Online Quran Classes for Adults and Sisters",
    lede: "It is never too late to begin, and never too late to improve. These private lessons suit adults and sisters who want to learn the Quran from the basics or refine the recitation they already have.",
    whoFor: [
      "Adults who have never learned to read the Quran in Arabic.",
      "Sisters who prefer a supportive, comfortable learning arrangement.",
      "Readers who want to correct their pronunciation and learn Tajweed.",
    ],
    learn: [
      "Arabic letters and reading, for those starting from the beginning.",
      "Fluent, accurate Quran reading.",
      "Tajweed rules applied to your own recitation.",
      "Selected Surahs for memorization, if you would like them.",
    ],
    howItRuns: [
      "Lessons are one-to-one and private, at a schedule agreed with the academy.",
      "The teacher begins by listening to where you are, then plans lessons around your level and goals.",
      "Progress is reviewed regularly, so you know what to practice next.",
    ],
    related: ["noorani-qaida", "quran-with-tajweed", "female-quran-tutors"],
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
