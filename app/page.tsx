import Image from "next/image";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-black text-white">
      <Navbar />

      
      {/* Hero Section */}
      <section className="flex min-h-screen items-center px-6 pt-24 animate-fade-in">
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gray-400 animate-fade-up">
            Welcome to Sly Digital
          </p>

                    <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl animate-fade-up">
            Sylvester Edmonds —
            <span className="text-blue-500">
              {" "}Building Digital Experiences.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400 animate-fade-up">
            I&apos;m an IT Technical Support Officer, Frontend Developer
            and Digital Designer passionate about technology,
            creativity and building useful digital experiences.
            Through Sly Digital, I create responsive websites,
            intuitive user interfaces and creative digital solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 animate-fade-up">
            <a
              href="#work"
              className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-gray-700 px-6 py-3 font-semibold text-white transition hover:bg-gray-900"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Skills Strip */}
          <div className="mt-14 border-t border-white/10 pt-8">
            <p className="mb-5 text-sm uppercase tracking-[0.25em] text-gray-500">
              Skills & Technologies
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium text-gray-400">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Next.js</span>
              <span>Tailwind CSS</span>
              <span>UI Design</span>
              <span>Graphic Design</span>
              <span>IT Support</span>
            </div>
          </div>
        </div>
      </section>


      
      {/* About Section */}
      <section id="about" className="px-6 py-24 animate-fade-up">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
              About Me
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Technology meets creativity.
            </h2>
          </div>

          <div>
                <p className="text-lg leading-8 text-gray-400">
        My name is Sylvester Edmonds, a technology enthusiast
        with a Diploma in Information and Communication
        Technology from the University of Professional Studies,
        Accra (UPSA). My academic background has given me a
        foundation in database management, information security
        and IT systems.
      </p>

      <p className="mt-6 text-lg leading-8 text-gray-400">
        I work across IT technical support, frontend development,
        UI design and graphic design. Through Sly Digital, I
        bring technology and creativity together to build
        functional websites, intuitive user interfaces and
        engaging visual experiences.
      </p>

      <p className="mt-6 text-lg leading-8 text-gray-400">
        I enjoy solving technical problems, exploring new
        technologies and continuously developing my skills
        to create meaningful digital experiences.
      </p>
        </div>

        </div>
      </section>


      
      {/* Experience Section */}
  <section id="experience" className="px-6 py-24 animate-fade-up">
    <div className="mx-auto max-w-6xl">
      <div className="max-w-2xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
          Experience
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Where technology meets real-world problem solving.
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-400">
          My professional experience combines technical support,
          troubleshooting, customer assistance and digital technology.
        </p>
      </div>
<div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10 transition duration-300 hover:border-blue-500/30">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-500">
              IT & Technical Support
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              IT Technical Support Officer
            </h3>

            <p className="mt-2 text-lg text-gray-400">
              Sametro Company Limited
            </p>
          </div>

          <span className="w-fit rounded-full border border-white/10 px-4 py-2 text-sm text-gray-400">
            2026 — Present
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="font-semibold text-white">
              Technical Support
            </h4>

            <p className="mt-3 leading-7 text-gray-400">
              Troubleshooting technical issues, assisting users and helping
              resolve problems with digital systems and devices.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">
              Customer Assistance
            </h4>

            <p className="mt-3 leading-7 text-gray-400">
              Supporting customers with technical and financing-related
              concerns while documenting issues and solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">
              System Support
            </h4>

            <p className="mt-3 leading-7 text-gray-400">
              Assisting with system maintenance, updates and the ongoing
              improvement of customer support processes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white">
              Problem Solving
            </h4>

            <p className="mt-3 leading-7 text-gray-400">
              Investigating technical problems, identifying possible causes
              and working toward practical solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

            {/* Services Section */}

<section id="services" className="px-6 py-24 animate-fade-up">
  <div className="mx-auto max-w-6xl">


<div className="max-w-2xl">
  <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
    What I Do
  </p>

  <h2 className="text-4xl font-bold md:text-5xl">
    Services built around technology and creativity.
  </h2>

  <p className="mt-6 text-lg leading-8 text-gray-400">
    I combine technical knowledge and creative skills to build,
    design and support digital experiences.
  </p>
</div>

{/* Service Cards */}
<div className="mt-12 grid gap-6 md:grid-cols-2">

  {/* Frontend Development */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">💻</div>
      <span className="text-sm font-medium text-gray-600">01</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      Frontend Development
    </h3>

    <p className="mt-4 leading-7 text-gray-400">
      Building responsive and user-friendly websites using modern
      frontend technologies such as HTML, CSS, JavaScript, React and
      Next.js.
    </p>
  </div>

  {/* UI Design */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">🎨</div>
      <span className="text-sm font-medium text-gray-600">02</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      UI Design
    </h3>

    <p className="mt-4 leading-7 text-gray-400">
      Creating clean, modern and intuitive interfaces that make
      digital products easy and enjoyable to use.
    </p>
  </div>

  {/* Graphic Design */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">✏️</div>
      <span className="text-sm font-medium text-gray-600">03</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      Graphic Design
    </h3>

    <p className="mt-4 leading-7 text-gray-400">
      Designing professional flyers, promotional graphics and
      visual content for businesses, events and brands.
    </p>
  </div>

  {/* IT Support */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">🛠️</div>
      <span className="text-sm font-medium text-gray-600">04</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      IT Technical Support
    </h3>

    <p className="mt-4 leading-7 text-gray-400">
      Providing technical assistance, troubleshooting and
      problem-solving support to help users and systems work
      effectively.
    </p>
  </div>

</div>


  </div>
</section>

            {/* Skills Section */}

<section id="skills" className="px-6 py-24 animate-fade-up">
  <div className="mx-auto max-w-6xl">


{/* Section Heading */}
<div className="max-w-2xl">
  <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
    Skills
  </p>

  <h2 className="text-4xl font-bold md:text-5xl">
    What I work with.
  </h2>

  <p className="mt-6 text-lg leading-8 text-gray-400">
    A combination of technical, creative and problem-solving skills
    that I use to build and support digital experiences.
  </p>
</div>

{/* Skills Grid */}
<div className="mt-12 grid gap-6 md:grid-cols-2">

  {/* Frontend Development */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">💻</div>
      <span className="text-sm font-medium text-gray-600">01</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      Frontend Development
    </h3>

    <div className="mt-6 flex flex-wrap gap-3">
      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        HTML
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        CSS
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        JavaScript
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        React
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Next.js
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Tailwind CSS
      </span>
    </div>
  </div>

  {/* UI & Graphic Design */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">🎨</div>
      <span className="text-sm font-medium text-gray-600">02</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      UI & Graphic Design
    </h3>

    <div className="mt-6 flex flex-wrap gap-3">
      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        UI Design
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Responsive Design
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Graphic Design
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Visual Design
      </span>
    </div>
  </div>

  {/* IT Support */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">🛠️</div>
      <span className="text-sm font-medium text-gray-600">03</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      IT Technical Support
    </h3>

    <div className="mt-6 flex flex-wrap gap-3">
      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Technical Troubleshooting
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        User Support
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        System Maintenance
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Problem Solving
      </span>
    </div>
  </div>

  {/* Currently Learning */}
  <div className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.07]">
    <div className="flex items-start justify-between">
      <div className="text-3xl">🚀</div>
      <span className="text-sm font-medium text-gray-600">04</span>
    </div>

    <h3 className="mt-6 text-2xl font-semibold">
      Currently Learning
    </h3>

    <div className="mt-6 flex flex-wrap gap-3">

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Cybersecurity
      </span>
    </div>
  </div>

</div>


  </div>
</section>


           {/* Projects Section */}

<section id="work" className="px-6 py-24 animate-fade-up">
  <div className="mx-auto max-w-6xl">


{/* Section Heading */}
<div className="max-w-2xl">
  <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
    Selected Work
  </p>

  <h2 className="text-4xl font-bold md:text-5xl">
    Projects I&apos;ve worked on.
  </h2>

  <p className="mt-6 text-lg leading-8 text-gray-400">
    A selection of projects that showcase my interests in
    frontend development, design and digital experiences.
  </p>
</div>

{/* The Sports Digest */}
<div className="group mt-12 overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition duration-300 hover:border-blue-500/30">

  {/* Project Preview */}
  <div className="flex min-h-[320px] items-center justify-center bg-gradient-to-br from-blue-950 via-black to-gray-900 p-8">
    <div className="text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
        Featured Project
      </p>

      <h3 className="mt-4 text-4xl font-bold md:text-5xl">
        The Sports Digest
      </h3>

      <p className="mt-4 text-gray-400">
        Where Sport Meets Story
      </p>
    </div>
  </div>

  {/* Project Information */}
  <div className="p-8 md:p-10">

    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-blue-500">
          Web Development
        </p>

        <h3 className="mt-3 text-3xl font-bold">
          A modern sports news experience
        </h3>
      </div>

      <span className="hidden text-sm font-medium text-gray-600 md:block">
        01
      </span>
    </div>

    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
      The Sports Digest is a sports-focused web platform designed
      to bring news, live match information and engaging sports
      content together in one digital experience.
    </p>

    {/* Technologies */}
    <div className="mt-8 flex flex-wrap gap-3">
      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Next.js
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        React
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        JavaScript
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Tailwind CSS
      </span>
    </div>

    {/* Project Links */}
    <div className="mt-8 flex flex-wrap gap-4 animate-fade-up">
      <a
        href="https://sports-digest.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
      >
        View Live Project →
      </a>

      <a
        href="https://github.com/sledmonds18"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-gray-700 px-6 py-3 font-semibold text-white transition hover:bg-gray-900"
      >
        View GitHub →
      </a>
    </div>

  </div>

</div>
    

{/* Graphic Design */}
<div className="group mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition duration-300 hover:border-purple-500/30">

{/* Graphic Design Gallery */}
<div className="grid gap-4 bg-gray-950 p-4 sm:grid-cols-2 md:gap-6 md:p-6">
  {[
    {
      src: "/images/sametro-design.jpg",
      alt: "Promotional graphic design for Sametro",
      title: "Sametro Promotion",
    },
    {
      src: "/images/christening-invitation.png",
      alt: "Gold and cream christening invitation design",
      title: "Christening Invitation",
    },
    {
      src: "/images/anis-collection.png",
      alt: "Gold jewelry promotional flyer for Ani's Collection",
      title: "Ani’s Collection",
    },
    {
      src: "/images/web-services-promo.jpg",
      alt: "Promotional graphic advertising web and technology services",
      title: "Web Services Promotion",
    },
  ].map((design) => (
    <figure
      key={design.src}
      className="overflow-hidden rounded-2xl border border-white/10 bg-black"
    >
      <div className="flex aspect-[2/3] items-center justify-center bg-gray-950 p-2 sm:p-3">
        <Image
          src={design.src}
          alt={design.alt}
          width={1024}
          height={1536}
          className="h-full w-full object-contain transition duration-500 hover:scale-[1.02]"
        />
      </div>
      <figcaption className="px-4 py-3 text-sm font-medium text-gray-300">
        {design.title}
      </figcaption>
    </figure>
  ))}
</div>

  {/* Project Information */}
  <div className="p-8 md:p-10">

    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-purple-400">
          Graphic Design
        </p>

        <h3 className="mt-3 text-3xl font-bold">
          Creative designs that communicate.
        </h3>
      </div>

      <span className="hidden text-sm font-medium text-gray-600 md:block">
        02
      </span>
    </div>

    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
      A collection of promotional flyers, business graphics and
      event designs created to help brands communicate their message
      visually.
    </p>

    {/* Design Categories */}
    <div className="mt-8 flex flex-wrap gap-3">
      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Flyer Design
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Branding
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Promotional Design
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Visual Design
      </span>
    </div>

  </div>
</div>



{/* UI Design */}
<div className="group mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition duration-300 hover:border-cyan-500/30">

  {/* UI Concept Gallery */}
  <div className="grid gap-4 bg-gray-950 p-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6 md:p-6">
    <figure className="ui-design-card overflow-hidden rounded-2xl border border-white/10 bg-black transition duration-300 hover:border-cyan-500/30">
      <div className="aspect-[2/3] bg-[#f4f6fb] p-3 text-slate-900 sm:p-4">
        <div className="ui-design-preview flex h-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <aside className="flex w-[72px] shrink-0 flex-col items-center gap-5 bg-slate-950 py-5 text-[10px] text-slate-400">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-500 text-sm font-bold text-white">N</span>
            <span className="text-indigo-300">Overview</span>
            <span>Projects</span>
            <span>Reports</span>
            <span>Settings</span>
          </aside>
          <div className="min-w-0 flex-1 p-3 sm:p-4">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>MONDAY, JUNE 16</span><span className="grid h-7 w-7 place-items-center rounded-full bg-indigo-50 font-semibold text-indigo-600">JD</span>
            </div>
            <h4 className="mt-4 text-lg font-bold tracking-tight sm:text-xl">Good morning, Jordan</h4>
            <p className="mt-1 text-[10px] text-slate-500">Here&apos;s what&apos;s happening with your workspace.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-indigo-50 p-2"><p className="text-[9px] text-slate-500">Total revenue</p><p className="mt-1 text-sm font-bold">$24,560</p><p className="text-[9px] text-emerald-600">↗ 12.8%</p></div>
              <div className="rounded-lg bg-sky-50 p-2"><p className="text-[9px] text-slate-500">Active users</p><p className="mt-1 text-sm font-bold">8,549</p><p className="text-[9px] text-emerald-600">↗ 8.2%</p></div>
            </div>
            <div className="mt-3 rounded-lg border border-slate-100 p-2.5">
              <div className="flex items-center justify-between"><p className="text-[10px] font-semibold">Revenue overview</p><span className="text-[9px] text-slate-400">Last 7 days⌄</span></div>
              <div className="mt-4 flex h-20 items-end gap-1.5 border-b border-slate-100 px-1">
                {[35, 55, 43, 72, 50, 84, 64, 95, 68, 78, 58, 88].map((height, index) => <span key={index} className="flex-1 rounded-t-sm bg-indigo-400" style={{ height: `${height}%` }} />)}
              </div>
              <div className="mt-1 flex justify-between text-[8px] text-slate-400"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div>
            </div>
            <div className="mt-3 rounded-lg border border-slate-100 p-2.5">
              <div className="flex justify-between text-[10px] font-semibold"><span>Recent activity</span><span className="text-indigo-600">View all</span></div>
              <div className="mt-2 flex items-center justify-between text-[9px]"><span className="text-slate-600">Website redesign</span><span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">On track</span></div>
              <div className="mt-2 flex items-center justify-between text-[9px]"><span className="text-slate-600">Mobile app launch</span><span className="rounded-full bg-amber-50 px-2 py-1 text-amber-700">In review</span></div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="px-4 py-3 text-sm font-medium text-gray-300">Dashboard Concept</figcaption>
    </figure>

    <figure className="ui-design-card overflow-hidden rounded-2xl border border-white/10 bg-black transition duration-300 hover:border-cyan-500/30">
      <div className="flex aspect-[2/3] items-center justify-center bg-[#e9edf5] p-3 sm:p-4">
        <div className="ui-design-preview h-full w-[82%] overflow-hidden rounded-[2rem] border-[5px] border-slate-900 bg-white shadow-2xl">
          <div className="flex h-full flex-col bg-white px-3 pb-3 pt-4 text-slate-900">
            <div className="flex justify-between text-[9px] font-semibold"><span>9:41</span><span>●●●  WiFi  ▰</span></div>
            <div className="mt-4 flex items-center justify-between"><div><p className="text-[9px] text-slate-500">DELIVERING TO</p><p className="text-xs font-bold">Home, Accra⌄</p></div><span className="grid h-8 w-8 place-items-center rounded-full bg-orange-50 text-sm">🛍️</span></div>
            <h4 className="mt-5 text-xl font-bold leading-tight">Good food,<br />good mood.</h4>
            <div className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-[9px] text-slate-500">⌕  Search meals or restaurants</div>
            <div className="mt-3 rounded-xl bg-gradient-to-r from-orange-500 to-rose-400 p-3 text-white"><p className="text-[8px] font-semibold uppercase tracking-wider">LUNCH SPECIAL</p><p className="mt-1 text-sm font-bold">20% off your first order</p><p className="mt-1 text-[8px]">Fresh picks, delivered fast.</p></div>
            <div className="mt-4 flex justify-between text-[8px] font-medium"><span>Categories</span><span className="text-orange-600">See all</span></div>
            <div className="mt-2 grid grid-cols-4 gap-1 text-center text-[8px]"><div><span className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-amber-50 text-base">🍔</span><span>Burgers</span></div><div><span className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-rose-50 text-base">🍕</span><span>Pizza</span></div><div><span className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-green-50 text-base">🥗</span><span>Healthy</span></div><div><span className="mx-auto grid h-8 w-8 place-items-center rounded-full bg-yellow-50 text-base">🍰</span><span>Dessert</span></div></div>
            <div className="mt-4 flex justify-between text-[8px] font-medium"><span>Popular near you</span><span className="text-orange-600">See all</span></div>
            <div className="mt-2 flex items-center gap-2 rounded-lg border border-slate-100 p-2"><span className="grid h-12 w-12 place-items-center rounded-lg bg-orange-100 text-2xl">🍜</span><span className="min-w-0 flex-1"><span className="block truncate text-[9px] font-bold">Noodle House</span><span className="mt-1 block text-[8px] text-slate-500">Asian • 20–30 min</span><span className="mt-1 block text-[8px] text-amber-600">★ 4.8</span></span><span className="text-[9px] font-bold">GH₵ 120</span></div>
            <div className="mt-auto flex justify-around border-t border-slate-100 pt-2 text-[8px] text-slate-500"><span className="text-orange-600">⌂<br />Home</span><span>♡<br />Saved</span><span>▤<br />Orders</span><span>◉<br />Profile</span></div>
          </div>
        </div>
      </div>
      <figcaption className="px-4 py-3 text-sm font-medium text-gray-300">Food Ordering Concept</figcaption>
    </figure>

    <figure className="ui-design-card overflow-hidden rounded-2xl border border-white/10 bg-black transition duration-300 hover:border-cyan-500/30 sm:col-span-2 lg:col-span-1">
      <div className="flex aspect-[2/3] items-center justify-center bg-[#f1eefb] p-3 sm:p-4">
        <div className="ui-design-preview h-full w-[82%] overflow-hidden rounded-[2rem] border-[5px] border-slate-900 bg-white shadow-2xl">
          <div className="flex h-full flex-col bg-white px-3 pb-3 pt-4 text-slate-900">
            <div className="flex justify-between text-[9px] font-semibold"><span>9:41</span><span>●●●  WiFi  ▰</span></div>
            <div className="mt-4 flex items-center justify-between"><span className="grid h-8 w-8 place-items-center rounded-full bg-violet-50 text-violet-700">←</span><span className="text-[9px] font-semibold text-slate-500">YOUR NEXT EXPERIENCE</span><span className="text-violet-600">♡</span></div>
            <div className="mt-4 flex h-32 flex-col justify-between rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 p-3 text-white"><span className="w-fit rounded-full bg-white/20 px-2 py-1 text-[8px]">FEATURED EVENT</span><span><span className="block text-lg font-bold leading-tight">Create<br />something new.</span><span className="mt-1 block text-[8px] text-white/80">Ideas, people, and inspiration.</span></span></div>
            <div className="mt-4"><p className="text-[9px] font-semibold text-slate-500">SATURDAY • 10:00 AM</p><h4 className="mt-1 text-lg font-bold leading-tight">Creative Meetup<br />& Design Workshop</h4><p className="mt-2 text-[9px] leading-relaxed text-slate-500">Meet local creatives, share ideas, and build something together.</p></div>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 p-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-violet-100 text-sm">📍</span><span><span className="block text-[9px] font-semibold">The Studio, Osu</span><span className="text-[8px] text-slate-500">Accra, Ghana</span></span></div>
            <div className="mt-3 flex items-center justify-between"><span><span className="block text-[8px] text-slate-500">STARTING FROM</span><span className="text-base font-bold">GH₵ 50</span></span><button type="button" className="rounded-full bg-violet-600 px-3 py-2 text-[9px] font-semibold text-white">Get tickets</button></div>
            <div className="mt-auto flex justify-around border-t border-slate-100 pt-2 text-[8px] text-slate-500"><span className="text-violet-600">⌂<br />Explore</span><span>⌕<br />Search</span><span>♡<br />Saved</span><span>◉<br />Profile</span></div>
          </div>
        </div>
      </div>
      <figcaption className="px-4 py-3 text-sm font-medium text-gray-300">Event Discovery Concept</figcaption>
    </figure>
  </div>

  {/* Project Information */}
  <div className="p-8 md:p-10">

    <div className="flex items-start justify-between gap-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-400">
          UI Design
        </p>

        <h3 className="mt-3 text-3xl font-bold">
          Interfaces designed for people.
        </h3>
      </div>

      <span className="hidden text-sm font-medium text-gray-600 md:block">
        03
      </span>
    </div>

    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
      Exploring clean and intuitive user interfaces that balance
      visual design, usability and functionality across different
      screen sizes.
    </p>

    {/* Design Skills */}
    <div className="mt-8 flex flex-wrap gap-3">
      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        UI Design
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        User Experience
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Responsive Design
      </span>

      <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
        Prototyping
      </span>
    </div>

  </div>
</div>


  </div>
</section>


              {/* Contact Section */} 
              
        <section id="contact" className="scroll-mt-24 px-6 py-24 animate-fade-up">
          <div className="mx-auto max-w-6xl">

    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 transition duration-300 hover:border-blue-500/30">

              <div className="max-w-3xl">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                  Get In Touch
                </p>

                <h2 className="text-4xl font-bold md:text-6xl">
                  Let&apos;s build something great together.
                </h2>

                <p className="mt-6 text-lg leading-8 text-gray-400">
                  Whether you need a website, a user interface, graphic
                  design or technical support, I&apos;d love to hear about
                  your project and see how I can help.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">

                            <a
              href="tel:+233532551180"
              className="rounded-full border border-gray-700 px-6 py-3 font-semibold text-white transition hover:bg-gray-900"
            >
              Call Me →
            </a>

                <a
                  href="mailto:sylvesteredmonds18@gmail.com"
                  className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
                >
                  Email Me →
                </a>

                <a
                  href="https://wa.me/233532551180"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
                >
                  Chat on WhatsApp
                </a>

                <a
                  href="https://www.linkedin.com/in/slyedmonds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-blue-400/40 px-6 py-3 font-semibold text-white transition hover:bg-blue-500/10"
                >
                  LinkedIn Profile
                </a>

                <a
                  href="#work"
                  className="rounded-full border border-gray-700 px-6 py-3 font-semibold text-white transition hover:bg-gray-900"
                >
                  View My Work
                </a>

              </div>

            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </>
    );
  }

