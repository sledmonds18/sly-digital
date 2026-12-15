
    import type { Metadata } from "next";
    import Link from "next/link";
    import Navbar from "../components/Navbar";
    import Footer from "../components/Footer";

    export const metadata: Metadata = {
    title: "About Sylvester Edmonds",
    description:
        "Learn more about Sylvester Edmonds, an IT Technical Support Officer, Frontend Developer and Digital Designer from Ghana. Explore his education, professional experience, skills and projects.",
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        title: "About Sylvester Edmonds | Sly Digital",
        description:
        "Discover my background in IT technical support, frontend development, UI design and graphic design.",
        url: "https://sly-digital.vercel.app/about",
        siteName: "Sly Digital",
        locale: "en_GH",
        type: "profile",
    },
    };

    export default function AboutPage() {
    return (
        <>
        <main className="min-h-screen bg-black text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="px-6 pb-16 pt-40 animate-fade-in">
            <div className="mx-auto max-w-6xl">
                <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                About Me
                </p>

                <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
                Hello, I&apos;m Sylvester Edmonds.
                <span className="text-blue-500">
                    {" "}Technology meets creativity.
                </span>
                </h1>

                <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
                I&apos;m an IT Technical Support Officer, Frontend Developer
                and Digital Designer passionate about technology,
                creativity and building useful digital experiences.
                I enjoy combining technical problem-solving with
                creative thinking to develop solutions that make a difference.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                <a
                    href="#background"
                    className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
                >
                    Discover My Story
                </a>

                <Link
                    href="/#contact"
                    className="rounded-full border border-gray-700 px-6 py-3 font-semibold text-white transition hover:bg-gray-900"
                >
                    Get In Touch
                </Link>
                </div>
            </div>
            </section>

            {/* Background Section */}
            <section
            id="background"
            className="scroll-mt-24 px-6 py-20 animate-fade-up"
            >
            <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
                <div>
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                    My Background
                </p>

                <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                    Curious about technology. Driven by creativity.
                </h2>
                </div>

                <div className="space-y-6 text-lg leading-8 text-gray-400">
                <p>
                    My name is Sylvester Edmonds. I have a Diploma in
                    Information and Communication Technology from the
                    University of Professional Studies, Accra (UPSA).
                    My academic background has provided me with a foundation
                    in database management, information security and
                    IT systems.
                </p>

                <p>
                    I&apos;m interested in different areas of technology,
                    particularly IT technical support, frontend development
                    and digital design. I enjoy understanding how things work,
                    solving technical problems and creating digital experiences
                    that are both functional and visually appealing.
                </p>

                <p>
                    Through my personal brand, Sly Digital, I bring these
                    interests together by working on websites, user interfaces
                    and creative visual projects.
                </p>

                <p>
                    I believe in continuous learning, exploring new technologies
                    and improving my skills through practical projects and
                    real-world experiences.
                </p>
                </div>
            </div>
            </section>

            {/* Education Section */}
            <section className="px-6 py-20 animate-fade-up">
            <div className="mx-auto max-w-6xl">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                Education
                </p>

                <h2 className="text-4xl font-bold md:text-5xl">
                My Academic Background.
                </h2>

                <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-blue-500/30 md:p-10">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-500">
                    Diploma
                </p>

                <h3 className="mt-4 text-2xl font-bold md:text-3xl">
                    Information and Communication Technology
                </h3>

                <p className="mt-4 text-lg text-gray-300">
                    University of Professional Studies, Accra (UPSA)
                </p>

                <p className="mt-5 max-w-3xl leading-7 text-gray-400">
                    My studies provided me with foundational knowledge
                    in information technology, database management,
                    information security and computer systems.
                </p>
                </div>
            </div>
            </section>

            {/* Experience Section */}
            <section className="px-6 py-20 animate-fade-up">
            <div className="mx-auto max-w-6xl">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                Professional Experience
                </p>

                <h2 className="text-4xl font-bold md:text-5xl">
                Learning through real-world experience.
                </h2>

                <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-blue-500/30 md:p-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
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

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                    <h4 className="font-semibold text-white">
                        Technical Support
                    </h4>
                    <p className="mt-3 leading-7 text-gray-400">
                        Troubleshooting technical issues, assisting users
                        and helping resolve problems with digital systems
                        and devices.
                    </p>
                    </div>

                    <div>
                    <h4 className="font-semibold text-white">
                        Customer Assistance
                    </h4>
                    <p className="mt-3 leading-7 text-gray-400">
                        Supporting customers with technical and
                        system-related concerns while helping resolve
                        reported issues.
                    </p>
                    </div>

                    <div>
                    <h4 className="font-semibold text-white">
                        System Support
                    </h4>
                    <p className="mt-3 leading-7 text-gray-400">
                        Assisting with system maintenance, updates
                        and ongoing support processes.
                    </p>
                    </div>

                    <div>
                    <h4 className="font-semibold text-white">
                        Problem Solving
                    </h4>
                    <p className="mt-3 leading-7 text-gray-400">
                        Investigating technical problems, identifying
                        possible causes and working towards practical
                        solutions.
                    </p>
                    </div>
                </div>
                </div>
            </div>
            </section>

            {/* Skills Section */}
            <section className="px-6 py-20 animate-fade-up">
            <div className="mx-auto max-w-6xl">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                Skills & Interests
                </p>

                <h2 className="text-4xl font-bold md:text-5xl">
                Areas I work and grow in.
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                My interests span technical problem-solving,
                software development and creative digital design.
                </p>

                <div className="mt-12 grid gap-6 md:grid-cols-2">
                {[
                    {
                    number: "01",
                    icon: "💻",
                    title: "Frontend Development",
                    description:
                        "Building responsive and user-friendly websites with HTML, CSS, JavaScript, React and Next.js.",
                    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
                    },
                    {
                    number: "02",
                    icon: "🎨",
                    title: "UI & Graphic Design",
                    description:
                        "Creating intuitive interfaces, promotional graphics, flyers and engaging visual experiences.",
                    skills: ["UI Design", "Visual Design", "Graphic Design", "Responsive Design"],
                    },
                    {
                    number: "03",
                    icon: "🛠️",
                    title: "IT Technical Support",
                    description:
                        "Providing technical assistance, troubleshooting and practical problem-solving support.",
                    skills: ["Troubleshooting", "User Support", "System Maintenance", "Problem Solving"],
                    },
                    {
                    number: "04",
                    icon: "🚀",
                    title: "Continuous Learning",
                    description:
                        "Exploring emerging technologies and expanding my technical knowledge through practical learning.",
                    skills: ["Cybersecurity", "Technology", "Digital Innovation"],
                    },
                ].map((item) => (
                    <div
                    key={item.number}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
                    >
                    <div className="flex items-start justify-between">
                        <span className="text-3xl">{item.icon}</span>
                        <span className="text-sm font-medium text-gray-600">
                        {item.number}
                        </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold">
                        {item.title}
                    </h3>

                    <p className="mt-4 leading-7 text-gray-400">
                        {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        {item.skills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300"
                        >
                            {skill}
                        </span>
                        ))}
                    </div>
                    </div>
                ))}
                </div>
            </div>
            </section>

            {/* Projects Section */}
            <section className="px-6 py-20 animate-fade-up">
            <div className="mx-auto max-w-6xl">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                Selected Projects
                </p>

                <h2 className="text-4xl font-bold md:text-5xl">
                Turning ideas into digital experiences.
                </h2>

                <div className="mt-12 grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-blue-500/40">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-500">
                    Digital Brand
                    </p>

                    <h3 className="mt-4 text-3xl font-bold">
                    Sly Digital
                    </h3>

                    <p className="mt-5 leading-7 text-gray-400">
                    My creative digital brand and portfolio,
                    bringing together frontend development,
                    UI design and graphic design.
                    </p>

                    <a
                    href="https://sly-digital.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-block font-semibold text-blue-400 transition hover:text-blue-300"
                    >
                    Visit Sly Digital →
                    </a>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:border-blue-500/40">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-500">
                    Web Development
                    </p>

                    <h3 className="mt-4 text-3xl font-bold">
                    The Sports Digest
                    </h3>

                    <p className="mt-5 leading-7 text-gray-400">
                    A sports-focused digital platform bringing
                    sports news, live match information and
                    engaging sports content together.
                    </p>

                    <a
                    href="https://sports-digest.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-block font-semibold text-blue-400 transition hover:text-blue-300"
                    >
                    Explore The Sports Digest →
                    </a>
                </div>
                </div>
            </div>
            </section>

            {/* Social Profiles */}
            <section className="px-6 py-20 animate-fade-up">
            <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12">
                <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-500">
                Connect With Me
                </p>

                <h2 className="text-4xl font-bold md:text-5xl">
                Let&apos;s connect and create.
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                I&apos;m always interested in connecting with people,
                exploring ideas and discovering opportunities to
                learn, collaborate and create.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                <a
                    href="https://www.linkedin.com/in/slyedmonds"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-gray-700 px-6 py-3 font-semibold transition hover:bg-gray-900"
                >
                    LinkedIn Profile
                </a>

                <a
                    href="https://github.com/sledmonds18"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-gray-700 px-6 py-3 font-semibold transition hover:bg-gray-900"
                >
                    GitHub Profile
                </a>

                <a
                    href="mailto:sylvesteredmonds18@gmail.com"
                    className="rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
                >
                    Email Me
                </a>
                </div>
            </div>
            </section>

            {/* Back Home */}
            <section className="px-6 pb-24">
            <div className="mx-auto max-w-6xl">
                <Link
                href="/"
                className="inline-flex items-center gap-2 text-gray-400 transition hover:text-blue-400"
                >
                ← Back to Homepage
                </Link>
            </div>
            </section>
        </main>

        <Footer />
        </>
    );
    }
