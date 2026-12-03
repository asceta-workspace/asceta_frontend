export interface AcademicPosition {
  id: string;
  number: string;
  title: string;
  scale: string;
  category: "academic";
  specializations?: string[];
  requirements: string[];
}

export interface NonTeachingPosition {
  id: string;
  number: string;
  title: string;
  scale: string;
  category: "non-teaching";
  tenureNote?: string;
  requirements: string[];
  subList?: string[];
  footnote?: string;
}

export type RecruitmentPosition = AcademicPosition | NonTeachingPosition;

export const GENERAL_REQUIREMENTS = [
  "All applicants must possess NYSC discharge/exemption certificates, where applicable.",
  "Applicant must not be above (50) years of age as at 30th November 2026.",
  "Applicants with professional qualifications or certifications in Education or other education-related disciplines will enjoy an added advantage.",
];

export const ACADEMIC_POSITIONS: AcademicPosition[] = [
  {
    id: "lecturer-1",
    number: "1",
    title: "Lecturer I",
    scale: "CONPCASS 5",
    category: "academic",
    specializations: ["Physical and Health Education", "Business Education"],
    requirements: [
      "Ph.D. in the relevant area, two good publications (at least one in a reputable journal), three years’ cognate experience, and five (5) publication points; or",
      "A Master’s degree in the subject of specialization, at least six years’ post-qualification cognate experience, and two good publications, one of which must appear in a learned journal.",
      "A good first degree in the subject of specialization.",
      "Applicants must demonstrate the ability to initiate and supervise research projects.",
    ],
  },
  {
    id: "lecturer-2",
    number: "2",
    title: "Lecturer II",
    scale: "CONPCASS 3",
    category: "academic",
    specializations: [
      "Physical and Health Education",
      "English Language",
      "Integrated Science Education",
    ],
    requirements: [
      "A Master’s degree with three (3) years’ experience as a Lecturer III and one seminar/conference paper;",
      "A good first degree in the subject of specialization, with at least six (6) years’ cognate experience and two seminar/conference papers; or",
      "A Ph.D. and presentation of two seminar/conference papers/exhibitions on first appointment will be an added advantage.",
    ],
  },
  {
    id: "lecturer-3",
    number: "3",
    title: "Lecturer III",
    scale: "CONPCASS 2",
    category: "academic",
    specializations: [
      "Music",
      "Physics Education",
      "Home Economics Education",
      "Computer Science Education",
      "Industrial Technology Education (Electrical/Electronics)",
    ],
    requirements: [
      "A good first degree in the relevant subject/area, evidence of post-secondary teaching qualification in the relevant field, and at least two (2) years’ experience.",
      "A Master’s Degree in view will be an added advantage.",
    ],
  },
  {
    id: "librarian-1",
    number: "4",
    title: "Librarian I",
    scale: "CONPCASS 5",
    category: "academic",
    requirements: [
      "A Ph.D. in Library Studies/Library Science, with two good publications, at least one of which must be in a reputable journal; or",
      "A Master’s Degree in the subject of specialization, at least six (6) years’ post-qualification cognate experience, and two good publications, one of which must appear in a learned journal. Applicants must have five (5) publication points.",
    ],
  },
];

export const NON_TEACHING_POSITIONS: NonTeachingPosition[] = [
  {
    id: "director-physical-planning",
    number: "1",
    title: "Director, Physical Planning",
    scale: "CONTEDISS 15",
    category: "non-teaching",
    tenureNote: "Senior management position with a minimum tenure of five (5) years.",
    requirements: [
      "i. Applicants must possess a good first degree or its equivalent, with fifteen (15) years of post-qualification experience in any of the following fields from a recognized institution:",
    ],
    subList: [
      "Architecture",
      "Quantity Surveying",
      "Building/Building Technology",
      "Urban and Regional Planning/Town Planning",
      "Estate Management",
      "Civil/Structural Engineering or other relevant Engineering",
    ],
    footnote:
      "ii. At least fifteen (15) years’ post-qualification cognate experience, with demonstrable experience in Campus/large-estate physical planning and development control. | iii. Must not be below the rank of Deputy Director of Physical Planning in a University, Polytechnic, College of Education or similar institution. | iv. Must be a registered member of the relevant professional body, with a current practicing license where applicable. | v. Proven integrity, managerial ability and transparency. | vi. NYSC Discharge/Exemption Certificate, where applicable.",
  },
  {
    id: "nursing-officer",
    number: "2",
    title: "Nursing Officer",
    scale: "CONTEDISS 8",
    category: "non-teaching",
    requirements: [
      "i. Applicants must possess a good Honours degree in Nursing from a recognized institution of higher learning, plus at least three (3) years of post-qualification cognate experience and an NYSC certificate.",
      "ii. Must possess the N.R.N. or N.R.M. certificate, duly registered with the Nursing and Midwifery Council of Nigeria, plus at least six (6) years of post-qualification cognate experience.",
    ],
  },
  {
    id: "auditor-2",
    number: "3",
    title: "Auditor II",
    scale: "CONTEDISS 8",
    category: "non-teaching",
    requirements: [
      "Listed under Section B (Non-Teaching Staff Positions – CONTEDISS 8) of the internal supplementary recruitment advert.",
      "Consult the designated online application portal or the Office of the Registrar for detailed qualification specifications where applicable.",
    ],
  },
  {
    id: "accounting-officer",
    number: "4",
    title: "Accounting Officer",
    scale: "CONTEDISS 8",
    category: "non-teaching",
    requirements: [
      "i. Applicants must possess a good first degree in Accountancy/Finance from a recognized University, plus an NYSC certificate.",
      "ii. Must possess the equivalent professional qualification as above, plus three (3) years of cognate work experience.",
    ],
  },
  {
    id: "administrative-officer-2",
    number: "5",
    title: "Administrative Officer II",
    scale: "CONTEDISS 8",
    category: "non-teaching",
    requirements: [
      "Applicants must possess a good first degree in Arts or Social Sciences from a recognized institution of higher learning, plus NYSC Discharge/Exemption Certificate.",
    ],
  },
  {
    id: "executive-officer-2",
    number: "5B",
    title: "Executive Officer II",
    scale: "CONTEDISS 8",
    category: "non-teaching",
    requirements: [
      "Applicants must possess Higher National Diploma (HND) in Public Administration, Business Administration or related area from a recognized higher institution, with NYSC Discharge or Exemption Certificate.",
    ],
  },
  {
    id: "stores-officer",
    number: "6",
    title: "Stores Officer",
    scale: "CONTEDISS 6",
    category: "non-teaching",
    requirements: [
      "i. Applicants must possess a National Diploma in Business Studies, Purchasing and Supply.",
      "ii. Membership of the Institute of Purchasing and Supply.",
      "iii. Intermediate Certificate of the Nigeria Institute of Chartered Accountants or Intermediate Certificate of the Institute of Cost and Management Accountants, plus at least three (3) years of post-qualification cognate experience.",
      "iv. Holder of NCE in Business Studies.",
    ],
  },
  {
    id: "clerical-officer",
    number: "7",
    title: "Clerical Officer",
    scale: "CONTEDISS 4",
    category: "non-teaching",
    requirements: [
      "Applicants must have obtained the General Certificate of Education (O/L) or its equivalent in four subjects, including English Language, made at one sitting or five subjects at two sittings. The passes should be at credit level.",
    ],
  },
  {
    id: "security-watchman",
    number: "8",
    title: "Security/Watchman",
    scale: "CONTEDISS 2",
    category: "non-teaching",
    requirements: [
      "Applicants must possess a minimum of JSS III Certificate or FSLC, must be physically fit and of good behaviour. Being an ex-serviceman will be an added advantage.",
    ],
  },
  {
    id: "driver-motor-mechanic",
    number: "9",
    title: "Driver/Motor Mechanic",
    scale: "CONTEDISS 2",
    category: "non-teaching",
    requirements: [
      "Minimum of SSCE/NECO, valid Driver’s License and relevant driving experience. Ability to undertake basic vehicle repairs and maintenance will be an added advantage. Applicants with relevant technical training or certification in automobile mechanics will also have an added advantage.",
    ],
  },
  {
    id: "messenger-cleaner",
    number: "10",
    title: "Messenger/Cleaner",
    scale: "CONTEDISS 2",
    category: "non-teaching",
    requirements: [
      "Applicants must possess the First School Leaving Certificate or its equivalent. Must be mentally and physically fit.",
    ],
  },
  {
    id: "carpenter",
    number: "11",
    title: "Carpenter",
    scale: "CONTEDISS 2",
    category: "non-teaching",
    requirements: [
      "Applicants must possess the FSLC plus Federal Ministry of Labour Trade Test Class III in the appropriate trade or equivalent qualification or the Certificate of the City and Guilds of London Institute in the appropriate trade.",
    ],
  },
];

export const ALL_RECRUITMENT_POSITIONS: RecruitmentPosition[] = [
  ...ACADEMIC_POSITIONS,
  ...NON_TEACHING_POSITIONS,
];

export const APPLICATION_STEPS = [
  "Interested applicants are required to access the designated online application portal through the link provided by the College.",
  "Applicants shall complete the online application form and upload all relevant academic, professional and other supporting documents.",
  "All applicants will be required to take an online assessment test as part of the recruitment process.",
  "Only candidates who successfully pass the assessment test will be shortlisted and invited for an oral interview.",
  "Applicants must ensure that all information and documents submitted are authentic and verifiable.",
];
