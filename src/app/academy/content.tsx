"use client";

import Link from "next/link";

import {
  BookOpen,
  ArrowRight,
  GraduationCap,
  Briefcase,
  MessageCircle,
  Lightbulb,
  MonitorSmartphone,
  BrainCircuit,
  BarChart3,
  Clock,
  CalendarDays,
  Zap,
  Globe,
  Bot,
  Handshake,
  FolderKanban,
  BriefcaseBusiness,
  Sun,
  Moon,
  UserCheck,
} from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScNC5cyZQbvBBkCp1F95kk67BVlOP2K5Y8jrc3wwvsNOe9bhA/viewform";

const roadmapModules = [
  {
    icon: BriefcaseBusiness,
    title: "Understanding Freelancing",
    description:
      "Learn the fundamentals of freelancing — how the gig economy works, what clients expect, and how to position yourself as a professional service provider.",
  },
  {
    icon: Globe,
    title: "Local & International Platforms",
    description:
      "Navigate platforms like Upwork, Fiverr, Mostaql, and Khamsat. Understand how to build a presence that attracts both local and global clients.",
  },
  {
    icon: UserCheck,
    title: "Professional LinkedIn Profile",
    description:
      "Craft a client-winning LinkedIn profile — headline optimization, portfolio showcase, endorsements, and networking strategies that generate leads.",
  },
  {
    icon: Zap,
    title: "Prompt Engineering",
    description:
      "Master the art of writing effective prompts for ChatGPT, Claude, Gemini, and other AI tools. Learn frameworks for consistent, high-quality outputs.",
  },
  {
    icon: Bot,
    title: "AI Agents",
    description:
      "Build and deploy AI agents that automate business tasks — from content generation to customer support. Hands-on with no-code and low-code tools.",
  },
  {
    icon: Handshake,
    title: "Communication & Negotiation Skills",
    description:
      "Develop professional communication, client handling, scope definition, and negotiation tactics that protect your time and maximize your rates.",
  },
  {
    icon: FolderKanban,
    title: "Project Management Fundamentals",
    description:
      "Manage freelance projects end-to-end — timelines, deliverables, client feedback loops, and tools like Trello, Notion, and Asana.",
  },
];

// Module roadmap for every course, shown together in the roadmap section.
const courseRoadmaps = [
  {
    icon: BrainCircuit,
    name: "AI for Freelance",
    subtitle: "From Zero to Freelance Ready",
    price: "8000 EGP",
    color: "text-imc-red",
    bgColor: "bg-imc-red/8",
    modules: roadmapModules,
  },
  {
    icon: Bot,
    name: "AI for You",
    subtitle: "Your Personal AI Companion",
    price: "12000 EGP",
    color: "text-imc-gold",
    bgColor: "bg-imc-gold/8",
    modules: [
      {
        icon: Clock,
        title: "Daily Productivity & Time Management",
        description:
          "Build habits that use AI to cut busywork — triage tasks, automate repetitive steps, and protect your focus for work that matters.",
      },
      {
        icon: MessageCircle,
        title: "Smart Writing & Email Assistance",
        description:
          "Draft, rewrite, and polish emails and documents faster while keeping your voice and accuracy intact.",
      },
      {
        icon: Bot,
        title: "Creative Content & Image Generation",
        description:
          "Generate and refine creative content and images for social posts, presentations, and personal projects.",
      },
      {
        icon: Zap,
        title: "Prompt Engineering for Everyday Life",
        description:
          "Learn prompt patterns that produce consistent, useful results from the AI tools you use every day.",
      },
      {
        icon: FolderKanban,
        title: "Building Your Personal AI Workflow",
        description:
          "Combine your favorite tools into one personal workflow that fits how you actually work.",
      },
      {
        icon: CalendarDays,
        title: "Personal Finance & Planning with AI",
        description:
          "Use AI for budgeting, planning, and goal setting with clear, careful financial decisions.",
      },
    ],
  },
  {
    icon: GraduationCap,
    name: "AI for Education",
    subtitle: "Smart Learning & Teaching",
    price: "8000 EGP",
    color: "text-imc-red",
    bgColor: "bg-imc-red/8",
    modules: [
      {
        icon: MonitorSmartphone,
        title: "AI in Modern Classrooms",
        description:
          "See how AI fits into everyday teaching — planning, differentiation, and classroom support that save time.",
      },
      {
        icon: BookOpen,
        title: "Smart Lesson Planning & Content",
        description:
          "Create lessons, materials, and activities that match your curriculum and your students' needs.",
      },
      {
        icon: GraduationCap,
        title: "Interactive Assessments & Quizzes",
        description:
          "Design quizzes, assessments, and feedback workflows that give students faster, clearer results.",
      },
      {
        icon: BrainCircuit,
        title: "Research & Study Assistants",
        description:
          "Use AI research and study assistants to support your own learning and your students' inquiry.",
      },
      {
        icon: Zap,
        title: "Prompt Engineering for Educators",
        description:
          "Write prompts that produce classroom-ready resources, from explanations to practice questions.",
      },
      {
        icon: MessageCircle,
        title: "Academic Integrity & AI Ethics",
        description:
          "Understand academic integrity, plagiarism, and ethical AI use so your classroom stays trustworthy.",
      },
    ],
  },
  {
    icon: BarChart3,
    name: "AI for Business",
    subtitle: "From Zero to Business Ready",
    price: "10000 EGP",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/8",
    modules: [
      {
        icon: BrainCircuit,
        title: "AI Strategy & Business Models",
        description:
          "Choose the right AI strategy for your business — use cases, models, and a roadmap that fits your goals.",
      },
      {
        icon: Bot,
        title: "Workflow Automation & AI Agents",
        description:
          "Automate repetitive workflows and build simple AI agents that reduce manual work.",
      },
      {
        icon: BarChart3,
        title: "Data Analysis & Decision Making",
        description:
          "Turn data into clearer decisions with AI-assisted analysis and reporting.",
      },
      {
        icon: Zap,
        title: "AI for Marketing & Sales",
        description:
          "Use AI for campaigns, content, and sales outreach that reach the right audience.",
      },
      {
        icon: FolderKanban,
        title: "Prompt Engineering for Teams",
        description:
          "Apply prompt engineering across a team so outputs stay consistent and useful.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Client & Project Management",
        description:
          "Manage clients and projects with AI-supported planning, communication, and delivery.",
      },
    ],
  },
  {
    icon: Briefcase,
    name: "Business Readiness Track",
    subtitle: "Corporate Preparation",
    price: "",
    color: "text-imc-red",
    bgColor: "bg-imc-red/8",
    modules: [
      {
        icon: MessageCircle,
        title: "Professional Communication",
        description:
          "Communicate clearly and confidently with colleagues, clients, and stakeholders in everyday workplace situations.",
      },
      {
        icon: UserCheck,
        title: "Workplace Etiquette & Culture",
        description:
          "Understand workplace norms, culture, and etiquette so you can collaborate from day one.",
      },
      {
        icon: BookOpen,
        title: "Email & Report Writing",
        description:
          "Write professional emails and reports that are clear, concise, and ready to send.",
      },
      {
        icon: CalendarDays,
        title: "Meeting Facilitation",
        description:
          "Facilitate meetings with structure, agenda, and follow-up that keep everyone aligned.",
      },
      {
        icon: Handshake,
        title: "Stakeholder Management Basics",
        description:
          "Work effectively with stakeholders by understanding their needs, expectations, and communication styles.",
      },
    ],
  },
];

const featuredCourse = {
  icon: BrainCircuit,
  name: "AI for Freelance",
  subtitle: "From Zero to Freelance Ready",
  tagline: "AI & Business Strategist-Led Training",
  status: "Enrolling Now",
  statusColor: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  description:
    "Learn how to use AI to build your career and start freelancing professionally. A practical, hands-on program that takes you from fundamentals to paid work — designed for students, graduates, career changers, and professionals ready to leverage AI for business.",
  features: [
    "7 modules: freelancing to project management",
    "15 hours total — 3 hours per session",
    "5-day course duration",
    "Instructor: Mohamed Talaat — AI & Business Strategist",
  ],
  color: "text-imc-red",
  bgColor: "bg-imc-red/8",
  borderColor: "hover:border-imc-red/20",
  cta: "Register Now",
  href: REGISTRATION_URL,
  external: true,
  price: "8000 EGP",
  image: "/ai_for_freelance_course.webp",
  imageAlt: "AI for Freelance – From Zero to Freelance Ready course poster",
  instructor: "Mohamed Talaat",
  instructorPosition: "AI & Business Strategist",
};

// All additional programs shown in the catalog grid (images + descriptions
// taken from the official course posters).
const courses = [
  {
    icon: Bot,
    name: "AI for You",
    subtitle: "Your Personal AI Companion",
    status: "Enrolling Now",
    statusColor:
      "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
    description:
      "Discover everyday AI tools to save time, boost creativity, and simplify daily life.",
    topics: [
      "Daily Productivity & Time Management",
      "Smart Writing & Email Assistance",
      "Creative Content & Image Generation",
      "Prompt Engineering for Everyday Life",
      "Building Your Personal AI Workflow",
      "Personal Finance & Planning with AI",
    ],
    price: "12000 EGP",
    color: "text-imc-gold",
    bgColor: "bg-imc-gold/8",
    cta: "Register Now",
    href: REGISTRATION_URL,
    external: true,
    image: "/ai_for_you_course.webp",
    imageAlt: "AI for You – Your Personal AI Companion course poster",
  },
  {
    icon: GraduationCap,
    name: "AI for Education",
    subtitle: "Smart Learning & Teaching",
    status: "Enrolling Now",
    statusColor:
      "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
    description:
      "Master AI tools to transform teaching, research, and student learning outcomes.",
    topics: [
      "AI in Modern Classrooms",
      "Smart Lesson Planning & Content",
      "Interactive Assessments & Quizzes",
      "Research & Study Assistants",
      "Prompt Engineering for Educators",
      "Academic Integrity & AI Ethics",
    ],
    price: "8000 EGP",
    color: "text-imc-red",
    bgColor: "bg-imc-red/8",
    cta: "Register Now",
    href: REGISTRATION_URL,
    external: true,
    image: "/ai_for_education_course.webp",
    imageAlt: "AI for Education – Smart Learning & Teaching course poster",
  },
  {
    icon: BarChart3,
    name: "AI for Business",
    subtitle: "From Zero to Business Ready",
    status: "Enrolling Now",
    statusColor:
      "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
    description:
      "Learn how to use AI to automate workflows, boost productivity, and grow your business.",
    topics: [
      "AI Strategy & Business Models",
      "Workflow Automation & AI Agents",
      "Data Analysis & Decision Making",
      "AI for Marketing & Sales",
      "Prompt Engineering for Teams",
      "Client & Project Management",
    ],
    price: "10000 EGP",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/8",
    cta: "Register Now",
    href: REGISTRATION_URL,
    external: true,
    image: "/ai_for_business_course.webp",
    imageAlt: "AI for Business – From Zero to Business Ready course poster",
  },
];

// Additional program presented in its own section (no course image).
const businessReadinessCourse = {
  icon: Briefcase,
  name: "Business Readiness Track",
  subtitle: "Corporate Preparation",
  status: "Available",
  statusColor: "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20",
  description:
    "Structured learning path covering workplace fundamentals, professional communication, and corporate culture navigation.",
  topics: [
    "Professional communication",
    "Workplace etiquette & culture",
    "Email & report writing",
    "Meeting facilitation",
    "Stakeholder management basics",
  ],
  color: "text-imc-red",
  cta: "Get Notified",
  href: "/contact",
  external: false,
};

const learningApproach = [
  {
    icon: BookOpen,
    title: "Structured Curriculum",
    description:
      "Every course follows a carefully sequenced path — building foundational knowledge before advancing to complex applications and real-world scenarios.",
  },
  {
    icon: Lightbulb,
    title: "Applied Learning",
    description:
      "Case-based exercises, role-play simulations, and practical assignments ensure learners can apply concepts immediately in their professional context.",
  },
  {
    icon: BarChart3,
    title: "Measurable Outcomes",
    description:
      "Progress tracking, skills assessments, and completion benchmarks provide visibility into individual and team development — no guessing.",
  },
  {
    icon: MessageCircle,
    title: "Expert-Led Instruction",
    description:
      "Courses are designed and delivered by practitioners with real corporate experience — not purely academic instructors.",
  },
];

function CourseCard({
  course,
  index,
}: {
  course: (typeof courses)[number];
  index: number;
}) {
  return (
    <div
      className={`reveal delay-${Math.min((index + 1) * 100, 400)} group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-dark-800/50 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.12] hover-lift`}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-dark-900/60">
        <img
          src={course.image}
          alt={course.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-800/70 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${course.statusColor}`}
          >
            {course.status}
          </span>
          {course.price && (
            <span className="inline-flex items-center rounded-full bg-imc-gold/10 px-2.5 py-0.5 text-xs font-semibold text-imc-gold ring-1 ring-imc-gold/20">
              {course.price}
            </span>
          )}
        </div>
        <h3 className="mt-4 text-2xl font-bold text-white">{course.name}</h3>
        <p className={`mt-1 text-sm font-medium ${course.color}`}>
          {course.subtitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {course.description}
        </p>
        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {course.topics.map((topic) => (
            <li
              key={topic}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${course.color.replace("text-", "bg-")}`}
              />
              {topic}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <a
            href={course.href}
            target={course.external ? "_blank" : undefined}
            rel={course.external ? "noopener noreferrer" : undefined}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-imc-red px-6 text-sm font-semibold text-white transition-all hover:bg-imc-red-dark glow-red"
          >
            {course.cta}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function AcademyContent() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <main ref={sectionRef}>
      {/* Hero */}
      <section
        aria-label="IMC Academy overview"
        className="relative overflow-hidden bg-dark-950/60 bg-grid py-20 sm:py-28"
      >
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.04)_0%,_transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="reveal inline-flex items-center gap-2 rounded-full border border-imc-red/20 bg-imc-red/5 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-imc-red animate-pulse-subtle" />
              <span className="text-xs font-semibold text-imc-red tracking-wide">
                IMC Academy
              </span>
            </div>
            <h1 className="reveal delay-100 mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Corporate &amp; Business Training for{" "}
              <span className="text-gradient-red">every career stage</span>
            </h1>
            <p className="reveal delay-200 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Our primary program:{" "}
              <strong className="text-foreground">
                AI for Freelance – From Zero to Freelance Ready
              </strong>{" "}
              — plus AI for You, AI for Education, AI for Business, and the
              Business Readiness Track.
            </p>
            <div className="reveal delay-300 mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#courses"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-imc-red px-6 text-sm font-semibold text-white transition-all hover:bg-imc-red-dark glow-red"
              >
                <GraduationCap className="h-4 w-4" />
                Browse Courses
              </a>
              <a
                href="#learning-approach"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/[0.1] px-6 text-sm font-medium text-foreground transition-all hover:bg-white/[0.06]"
              >
                Our Approach
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-dark-950/40 to-transparent" />
      </section>

      {/* Courses */}
      <section
        id="courses"
        aria-label="Course catalog"
        className="scroll-mt-20 bg-dark-900/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-red">
              Corporate & Business Training
            </p>
            <h2 className="reveal delay-100 mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built by practitioners,{" "}
              <span className="text-gradient-red">not academics</span>
            </h2>
            <p className="reveal delay-200 mt-4 text-base leading-relaxed text-muted-foreground">
              Every course is designed around real-world scenarios and
              measurable outcomes.
            </p>
          </div>
          {/* Featured Course */}
          <div className="mt-16">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-red mb-4">
              Featured Program
            </p>
            <div className="reveal group relative overflow-hidden rounded-xl border border-imc-red/20 bg-dark-800/60 backdrop-blur-sm">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                <div className="relative lg:col-span-2 aspect-square self-start overflow-hidden bg-dark-900/60">
                  <div className="absolute inset-2 sm:inset-3">
                    <img
                      src={featuredCourse.image}
                      alt={featuredCourse.imageAlt}
                      width={1600}
                      height={1600}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02] group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-800/40 lg:bg-gradient-to-l" />
                </div>
                <div className="lg:col-span-3 p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${featuredCourse.statusColor}`}
                    >
                      {featuredCourse.status}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-imc-gold/10 px-2.5 py-0.5 text-xs font-semibold text-imc-gold ring-1 ring-imc-gold/20">
                      {featuredCourse.price}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                    {featuredCourse.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-imc-red">
                    {featuredCourse.subtitle}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <span>
                      Instructor:{" "}
                      <strong className="text-foreground">
                        {featuredCourse.instructor}
                      </strong>
                    </span>
                    <span className="text-muted-foreground/50">·</span>
                    <span>{featuredCourse.instructorPosition}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {featuredCourse.description}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {featuredCourse.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${featuredCourse.color.replace("text-", "bg-")}`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <a
                      href={featuredCourse.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-imc-red px-8 text-sm font-semibold text-white transition-all hover:bg-imc-red-dark glow-red"
                    >
                      {featuredCourse.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All Courses */}
          <div className="mt-12">
            <h3 className="reveal text-lg font-bold text-white mb-6">
              Explore All Courses
            </h3>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {courses.map((course, i) => (
                <CourseCard key={course.name} course={course} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Course */}
      <section
        id="additional-courses"
        aria-label="Additional course"
        className="scroll-mt-20 bg-dark-900/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-red">
              Additional Course
            </p>
            <h2 className="reveal delay-100 mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A focused path to{" "}
              <span className="text-gradient-red">workplace readiness</span>
            </h2>
            <p className="reveal delay-200 mt-4 text-base leading-relaxed text-muted-foreground">
              The Business Readiness Track is a corporate preparation course for
              professionals who want to communicate, collaborate, and navigate
              the workplace with confidence.
            </p>
          </div>

          <div className="reveal delay-100 mx-auto mt-12 max-w-4xl">
            <div className="group relative rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-red/20 hover-lift sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${businessReadinessCourse.statusColor}`}
                >
                  {businessReadinessCourse.status}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-imc-red/8 ring-1 ring-white/[0.06]">
                  <Briefcase className="h-6 w-6 text-imc-red" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {businessReadinessCourse.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${businessReadinessCourse.color}`}
                  >
                    {businessReadinessCourse.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {businessReadinessCourse.description}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {businessReadinessCourse.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-imc-red" />
                    {topic}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href={businessReadinessCourse.href}
                  target={
                    businessReadinessCourse.external ? "_blank" : undefined
                  }
                  rel={
                    businessReadinessCourse.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-imc-red px-6 text-sm font-semibold text-white transition-all hover:bg-imc-red-dark glow-red"
                >
                  {businessReadinessCourse.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Roadmap */}
      <section
        id="roadmap"
        aria-label="Course roadmap"
        className="scroll-mt-20 bg-dark-950/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-red">
              Course Roadmap
            </p>
            <h2 className="reveal delay-100 mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Your path to{" "}
              <span className="text-gradient-red">career readiness</span>
            </h2>
            <p className="reveal delay-200 mt-4 text-base leading-relaxed text-muted-foreground">
              Every program follows a focused sequence of modules — from
              foundational skills to real-world application. Below you will find
              the module path for each course, so you can see exactly what you
              will learn before you register.
            </p>
          </div>

          <div className="mt-16 space-y-16">
            {courseRoadmaps.map((course) => {
              const Icon = course.icon;
              return (
                <div key={course.name}>
                  <div className="flex flex-wrap items-center gap-4">
                    <div
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${course.bgColor} ring-1 ring-white/[0.06]`}
                    >
                      <Icon className={`h-5 w-5 ${course.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {course.name}
                      </h3>
                      <p className={`text-sm font-medium ${course.color}`}>
                        {course.subtitle}
                      </p>
                    </div>
                    {course.price && (
                      <span className="inline-flex items-center rounded-full bg-imc-gold/10 px-2.5 py-0.5 text-xs font-semibold text-imc-gold ring-1 ring-imc-gold/20">
                        {course.price}
                      </span>
                    )}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {course.modules.map((mod, i) => {
                      const ModuleIcon = mod.icon;
                      return (
                        <div
                          key={mod.title}
                          className={`reveal delay-${Math.min((i + 1) * 100, 500)} group relative rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-red/20 hover-lift`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] ring-1 ring-white/[0.06]">
                              <ModuleIcon
                                className={`h-5 w-5 ${course.color}`}
                              />
                            </div>
                            <span className="text-xs font-bold text-imc-red/40">
                              Module {i + 1}
                            </span>
                          </div>
                          <h4 className="mt-4 text-base font-bold text-white">
                            {mod.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {mod.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Register CTA */}
          <div className="mt-16 text-center">
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-imc-red px-8 text-sm font-semibold text-white transition-all hover:bg-imc-red-dark glow-red"
            >
              Register for any course
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Learning Approach */}
      <section
        id="learning-approach"
        className="scroll-mt-20 bg-dark-950/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-red">
              Our Approach
            </p>
            <h2 className="reveal delay-100 mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              How we deliver{" "}
              <span className="text-gradient-red">corporate training</span>
            </h2>
            <p className="reveal delay-200 mt-4 text-base leading-relaxed text-muted-foreground">
              Every IMC Academy course follows a proven methodology designed to
              maximize knowledge retention and workplace application.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {learningApproach.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`reveal delay-${(i + 2) * 100} group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.12] hover-lift sm:p-8`}
                >
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-imc-red/8 ring-1 ring-white/[0.06]">
                      <Icon className="h-6 w-6 text-imc-red" />
                    </div>
                    <span className="text-xs font-bold text-imc-red/40">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Business Units */}
      <section
        aria-label="Other business units"
        className="bg-dark-900/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-red">
              The IMC Ecosystem
            </p>
            <h2 className="reveal delay-100 mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Explore our{" "}
              <span className="text-gradient-red">other business units</span>
            </h2>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="reveal-left group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-imc-gold/20 hover-lift sm:p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-imc-gold/8 ring-1 ring-white/[0.06]">
                <img
                  src="/rx-challenger/rx_325x325.png"
                  alt="Rx Challenger logo"
                  className="h-6 w-6 object-contain"
                  width={24}
                  height={24}
                />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                Digital Solutions & Technology
              </h3>
              <p className="mt-1 text-sm font-medium text-imc-gold">
                Gamified EdTech & Mobile Applications
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We build gamified EdTech platforms, mobile applications, and
                digital learning systems. Our flagship product Rx Challenger
                helps pharmacy professionals master prescription reading.
              </p>
              <div className="mt-6">
                <a
                  href="/digital-solutions"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-imc-gold transition-all duration-200 hover:gap-2.5"
                >
                  Explore Digital Solutions
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="reveal-right group rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/20 hover-lift sm:p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-imc-teal/8 ring-1 ring-white/[0.06]">
                <Link
                  href="https://www.octri-egypt.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src="/octri_logo.webp"
                    alt="OCTRI logo"
                    className="h-6 w-6 object-contain"
                    width={24}
                    height={24}
                  />
                </Link>
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                Athletic Performance — OCTRI
              </h3>
              <p className="mt-1 text-sm font-medium text-emerald-400">
                Mental Toughness & Physical Endurance
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A specialized sports academy focused on building resilience,
                discipline, and elite performance through triathlon preparation
                and mental toughness training.
              </p>
              <div className="mt-6">
                <a
                  href="https://www.octri-egypt.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition-all duration-200 hover:gap-2.5"
                >
                  Visit OCTRI
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-dark-950/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.2em] text-imc-red">
              FAQ
            </p>
            <h2 className="reveal delay-100 mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mx-auto mt-16 max-w-3xl space-y-4">
            {[
              {
                q: "What is IMC Academy?",
                a: "IMC Academy is our Corporate & Business Training hub — home to our flagship program AI for Freelance – From Zero to Freelance Ready, plus AI for You, AI for Education, AI for Business, and the Business Readiness Track for corporate preparation.",
              },
              {
                q: "What courses are available?",
                a: "We offer AI for Freelance – From Zero to Freelance Ready (8000 EGP), AI for You (12000 EGP), AI for Education (8000 EGP), AI for Business (10000 EGP), and the Business Readiness Track. All are delivered online through our platform.",
              },
              {
                q: "How are IMC Academy courses delivered?",
                a: "All courses are delivered online through our platform. Self-paced learning tracks are accessible on any device. Corporate training programs can be delivered as facilitated virtual workshops or blended learning experiences.",
              },
              {
                q: "How much does the AI for Freelance course cost?",
                a: "The AI for Freelance – From Zero to Freelance Ready program is 8000 EGP, covering the full training from fundamentals to freelance readiness.",
              },
              {
                q: "How much do the other courses cost?",
                a: "AI for You is 12000 EGP, AI for Education is 8000 EGP, and AI for Business is 10000 EGP. Each program includes its full curriculum and practical exercises.",
              },
              {
                q: "Who are these courses for?",
                a: "The courses are designed for students, graduates, career changers, freelancers, educators, and professionals interested in leveraging AI for business, teaching, or everyday productivity.",
              },
              {
                q: "How do I register for a course?",
                a: "Click Register Now on any course card to open the enrollment form. For general inquiries or the Business Readiness Track, reach out via the Contact Us page or email training.advisor@imc-hub.com.",
              },
              {
                q: "How do I get support?",
                a: "For general inquiries, reach out via the Contact Us page or email training.advisor@imc-hub.com.",
              },
            ].map((item, i) => (
              <div
                key={item.q}
                className={`reveal delay-${Math.min((i + 1) * 100, 500)} rounded-xl border border-white/[0.06] bg-dark-800/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.1]`}
              >
                <h3 className="text-base font-bold text-white">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        aria-label="Get started"
        className="bg-dark-900/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="reveal-scale mx-auto max-w-2xl rounded-2xl border border-white/[0.08] bg-gradient-to-br from-dark-800/80 to-dark-900/90 p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[150px] bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.1)_0%,_transparent_70%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-imc-red/30 to-transparent" />
            <div className="relative">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to start learning?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Explore our Corporate &amp; Business Training courses or get
                notified when new tracks launch.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="/assessment"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-imc-red px-6 text-sm font-semibold text-white transition-all hover:bg-imc-red-dark glow-red"
                >
                  <GraduationCap className="h-4 w-4" />
                  Start Free Assessment
                </a>
                <a
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-white/[0.1] px-6 text-sm font-medium text-foreground transition-all hover:bg-white/[0.06]"
                >
                  Get Notified About New Courses
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
