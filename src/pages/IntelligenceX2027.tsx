import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import intelligenceXBg from "@/assets/IntelligenceX2027/intelligenceX2027_bg_prop.jpeg";
import ralfBorndoerferPhoto from "@/assets/IntelligenceX2027/Ralf-Borndoerfer.jpg";
import thorstenKochPhoto from "@/assets/IntelligenceX2027/Thorsten.png";
import berlin1Photo from "@/assets/IntelligenceX2027/berlin1.jpeg";
import berlin2Photo from "@/assets/IntelligenceX2027/berlin2.jpg";
import berlin3Photo from "@/assets/IntelligenceX2027/berlin3.jpg";
import { Link } from "react-router-dom";
import { IntelligenceX2027Program } from "@/components/events/IntelligenceX2027Program";
import { intelligenceX2027CommitteeChairs } from "@/data/intelligenceX2027Committees";
import { intelligenceX2027KeynoteSpeakers } from "@/data/intelligenceX2027Speakers";
import { intelligenceX2027CommitteeInstitutions } from "@/data/intelligenceX2027Institutions";

const sectionLinks = [
  { id: "event-information", label: "Dates & Venue" },
  { id: "overview", label: "Overview" },
  { id: "berlin-hub", label: "Berlin: A Hub for Science and Innovation" },
  { id: "registration", label: "Registration" },
  { id: "invited-session", label: "Invited sessions" },
  { id: "contributed-talks", label: "Contributed talks" },
  { id: "keynote-speakers", label: "Keynote Speakers" },
  { id: "programme", label: "Programme" },
  { id: "showcase", label: "Showcase" },
  { id: "panel-discussions", label: "Panel discussions" },
  { id: "committees", label: "Committee" },
  { id: "scientific-committee", label: "Scientific Committee" },
] as const;

type SectionId = (typeof sectionLinks)[number]["id"];
const ACCESS_PASSWORD = "IntX2027S@AI";
const ACCESS_SESSION_KEY = "intelligencex-2027-preview-unlocked";

const quickLinks: { id: SectionId; label: string }[] = [
  { id: "registration", label: "Registration" },
  { id: "keynote-speakers", label: "Keynote Speakers" },
 // { id: "call-for-papers", label: "Call for Papers" },
];

export default function IntelligenceX2027() {
  const [password, setPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(
    () => sessionStorage.getItem(ACCESS_SESSION_KEY) === "1",
  );
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password !== ACCESS_PASSWORD) {
      setError("That password is not correct.");
      return;
    }

    sessionStorage.setItem(ACCESS_SESSION_KEY, "1");
    setIsUnlocked(true);
  };

  if (!isUnlocked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md space-y-5 rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#ee7c01]">
              Private preview
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-gray-900">IntelligenceX 2027</h1>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Enter the password to view this draft page.
            </p>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="space-y-2">
            <label htmlFor="intelligencex-2027-password" className="text-sm font-medium text-gray-800">
              Password
            </label>
            <input
              id="intelligencex-2027-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-[#003d7b] focus:ring-2 focus:ring-[#003d7b]/20 disabled:bg-gray-100"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-[#003d7b] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#002a57] disabled:cursor-not-allowed disabled:opacity-50"
          >
            View
          </button>
        </form>
      </main>
    );
  }

  return <IntelligenceX2027Content />;
}

function IntelligenceX2027Content() {
  const [activeSection, setActiveSection] = useState<SectionId>("event-information");

  useEffect(() => {
    const sections = sectionLinks
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const updateActiveSection = () => {
      const currentSection =
        [...sections]
          .reverse()
          .find((section) => section.getBoundingClientRect().top <= 128) ?? sections[0];

      if (currentSection) setActiveSection(currentSection.id as SectionId);
    };

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, sectionId: SectionId) => {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${sectionId}`);
    setActiveSection(sectionId);
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gray-900 py-16 md:py-20">
        <img
          src={intelligenceXBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[#003d7b]/80" />
        <div className="relative container mx-auto px-6 max-w-5xl">
          <p className="text-sm font-semibold text-[#ffcf8c] mb-2 uppercase tracking-wide">
            SoAI Event · 2027
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            IntelligenceX 2027: The Global Quantum×AI Frontier
          </h1>
          <p className="text-white/90 max-w-3xl text-lg leading-relaxed">
            A three-day conference bringing together research and practice across quantum
            computing, artificial intelligence, data science, and statistics.
          </p>
            {/*<Link
            to="/events/intelligencex-2027/register"
            className="mt-7 inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white bg-white px-6 py-2.5 text-base font-semibold text-[#003d7b] shadow-sm transition hover:bg-[#f0f6ff]"
          >
            Registration information
          </Link> */}
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white py-5">
        <div className="container mx-auto max-w-7xl px-6">
          
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="marquee flex items-center gap-14" style={{ animationDuration: "80s" }}>
              {[...intelligenceX2027CommitteeInstitutions, ...intelligenceX2027CommitteeInstitutions].map(
                ({ name, logo }, index) => (
                  <img
                    key={`${name}-${index}`}
                    src={logo}
                    alt={name}
                    title={name}
                    className="h-10 w-auto max-w-[200px] shrink-0 object-contain"
                    loading="lazy"
                  />
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-6 py-12 md:py-16">
        <details className="group sticky top-16 z-30 mb-8 rounded-xl border border-gray-200 bg-white/95 shadow-sm backdrop-blur lg:hidden">
          <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-[#003d7b]">
            On this page
            <span className="ml-2 font-normal text-gray-500">
              {sectionLinks.find(({ id }) => id === activeSection)?.label}
            </span>
          </summary>
          <div className="border-t border-gray-100 p-3">
            <nav aria-label="Page sections" className="grid gap-1">
              {sectionLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(event) => scrollToSection(event, id)}
                  aria-current={activeSection === id ? "location" : undefined}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                    activeSection === id
                      ? "bg-[#003d7b]/10 font-semibold text-[#003d7b]"
                      : "text-gray-600 hover:bg-gray-50 hover:text-[#003d7b]"
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </details>

        <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-10">
          <aside className="sticky top-20 hidden max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-sm lg:block">
            <p className="border-b border-gray-100 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
              On this page
            </p>
            <nav aria-label="Page sections" className="p-3">
              {sectionLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(event) => scrollToSection(event, id)}
                  aria-current={activeSection === id ? "location" : undefined}
                  className={`block border-l-2 px-3 py-2.5 text-sm transition-colors ${
                    activeSection === id
                      ? "border-[#ee7c01] bg-[#003d7b]/5 font-semibold text-[#003d7b]"
                      : "border-transparent text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-[#003d7b]"
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="border-t border-gray-100 p-3">
              <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                Quick links
              </p>
              {quickLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(event) => scrollToSection(event, id)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-[#003d7b]/10 hover:text-[#003d7b]"
                >
                  {label}
                </a>
              ))}
            </div>
          </aside>

          <main className="min-w-0 space-y-10">
            
            <section
              id="event-information"
              className="scroll-mt-24 space-y-4 rounded-xl border-l-4 border-[#ee7c01] bg-gray-50 p-6"
            >
              <h2 className="text-2xl font-semibold text-gray-900">Event Information</h2>
              <dl className="grid gap-5 text-gray-700 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Conference Dates</dt>
                  <dd className="mt-1 font-semibold text-gray-900">
                    29 September – 1 October 2027 · Germany
                  </dd>
                </div>
            
                <div className="sm:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">Proposed venue</dt>
                  <dd className="mt-1">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Takustra%C3%9Fe+7%2C+14195+Berlin%2C+Germany"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#003d7b] underline decoration-[#003d7b]/40 underline-offset-2 hover:decoration-[#003d7b]"
                    >
                      Zuse Institute Berlin (ZIB), Takustraße 7, 14195 Berlin, Germany
                    </a>
                    <span className="ml-2 inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
                      Tentative — confirmation pending
                    </span>
                  </dd>
                </div>
              </dl>
            </section>


            


            <section id="overview" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Overview</h2>
              <p className="leading-relaxed text-gray-700">
                IntelligenceX 2027 marks the second edition of the Global Quantum × AI Frontier conference. Building on the success of its inaugural edition in Singapore, the conference continues its international journey in Berlin, Germany, bringing together researchers, practitioners, and industry participants to exchange ideas and explore advances in intelligent systems and the intersection of quantum computing, artificial intelligence, data science, and statistics.
              </p>
              <p className="leading-relaxed text-gray-700">
                Organised by the Society of Algorithmic Intelligence (SoAI), IntelligenceX 2027 aims to foster international collaboration and interdisciplinary exchange across academia, research, and industry.
              </p>
              <p className="leading-relaxed text-gray-700">
                <strong>
                  Hosted in Berlin, a recognised centre for scientific research and technological
                  innovation,
                </strong>{" "}
                the conference provides an opportunity to connect with Europe's dynamic research
                and innovation ecosystem, particularly in artificial intelligence, quantum
                technologies, and advanced computing.
              </p>
               <p className="text-sm font-medium text-gray-600">
                  Programme details, speakers, and submission information will be announced shortly.
                </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                {[
                  {
                    title: "Quantum Computing",
                    detail: "Methods, algorithms, and emerging applications",
                  },
                  {
                    title: "Artificial Intelligence",
                    detail: "Intelligent systems, learning, and decision-making",
                  },
                  {
                    title: "Data Science & Statistics",
                    detail: "Foundations and applications across disciplines",
                  },
                ].map((theme) => (
                  <article key={theme.title} className="rounded-xl bg-[#f0f6ff] p-5">
                    <h3 className="font-semibold text-[#003d7b]">{theme.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{theme.detail}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="berlin-hub" className="scroll-mt-24 space-y-5">
              <h2 className="text-2xl font-semibold text-gray-900">
                Berlin: A Hub for Science and Innovation
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Berlin is home to a vibrant scientific and technological landscape, where
                  academic excellence, entrepreneurial spirit, and creative thinking come together.
                  From established research institutions and universities to emerging technology
                  ventures, the city offers a distinctive environment for exploring new ideas and
                  challenging conventional boundaries.
                </p>
                <p>
                  With its rich history, international outlook, and dynamic cultural scene, Berlin
                  provides an inspiring backdrop for IntelligenceX 2027 and the global community
                  gathering to explore the future of Quantum × AI.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {[berlin1Photo, berlin2Photo, berlin3Photo].map((photo, index) => (
                  <div
                    key={photo}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                  >
                    <img
                      src={photo}
                      alt={`Berlin view ${index + 1}`}
                      className="h-52 w-full object-cover sm:h-44 md:h-52"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </section>

            <section
              id="registration"
              className="scroll-mt-24 flex flex-col items-start gap-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-gray-300 bg-gray-100 px-6 py-2.5 text-base font-semibold text-gray-500">
                  Registration not yet open
                </span>
                <Link
                  to="/events/intelligencex-2027/register"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#003d7b] bg-white px-6 py-2.5 text-base font-semibold text-[#003d7b] shadow-sm transition hover:bg-[#f0f6ff]"
                >
                  Registration information
                </Link>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Takustra%C3%9Fe+7%2C+14195+Berlin%2C+Germany"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#003d7b] px-6 py-2.5 text-base font-semibold text-white shadow-md transition hover:bg-[#002a57] hover:shadow-lg"
                >
                  Tentative venue · ZIB
                </a>
              </div>
            </section>

            {/* Call for Invited Session */}
            <section id="invited-session" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Call for Invited Session</h2>
              <div className="rounded-xl border border-[#003d7b]/20 bg-[#f0f6ff] px-6 py-5 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#003d7b]">
                    IntelligenceX 2027 – The Global Quantum × AI Frontier
                  </h3>
                  <p className="text-sm font-medium text-gray-700">29 September–1 October 2027 | Germany</p>
                </div>

                <p className="text-gray-800 leading-relaxed text-sm md:text-base">
                  The Organising Committee of IntelligenceX 2027 invites researchers, academics, and industry leaders to organise Invited Sessions as part of the main conference.
                </p>
                <p className="text-gray-800 leading-relaxed text-sm md:text-base">
                  IntelligenceX 2027 is the flagship global conference of the Society of Algorithmic Intelligence (SoAI), bringing together researchers, practitioners, and industry leaders to exchange ideas, share research advances, and explore emerging developments across quantum computing, artificial intelligence, data science, optimization, statistics, and hybrid Quantum×AI systems.
                </p>
                <p className="text-gray-800 leading-relaxed text-sm md:text-base">
                  Invited Sessions provide an opportunity to bring together experts around
                  specific research directions, emerging methodologies, practical applications,
                  and interdisciplinary developments.
                </p>
                <p className="text-gray-800 leading-relaxed text-sm md:text-base">
                  Further details, including session themes, organisational guidelines,
                  participation requirements, and important dates, will be announced shortly.
                </p>

                
                <p className="text-sm font-medium text-gray-600">
                  Stay tuned for the Call for Invited Sessions.
                </p>
              </div>
            </section>

            <section id="contributed-talks" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Call for Contributed Talks</h2>
              <div className="rounded-xl border border-[#003d7b]/15 bg-white p-6 shadow-sm">
                <p className="font-semibold text-gray-900">Share your work with the community</p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">
                  Researchers and practitioners will be invited to submit contributions.
                  Presentation formats, topic areas, and submission deadlines are in preparation.
                </p>
                <span className="mt-4 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                  Submission information coming soon
                </span>
              </div>
            </section>

            <section id="keynote-speakers" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Keynote Speakers</h2>
              {intelligenceX2027KeynoteSpeakers.length === 0 ? (
                <div className="rounded-xl border border-[#003d7b]/20 bg-[#f0f6ff] px-6 py-5">
                  <p className="text-sm leading-relaxed text-gray-700">
                    Leading voices in quantum computing, artificial intelligence, and related fields
                    will share insights shaping the Quantum × AI frontier.
                  </p>
                  <span className="mt-4 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                  Invited keynote speakers will be announced shortly.
                </span>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {intelligenceX2027KeynoteSpeakers.map((speaker) => (
                    <article key={speaker.name} className="rounded-xl border border-gray-200 p-5">
                      <h3 className="font-semibold text-gray-900">{speaker.name}</h3>
                      {speaker.role && <p className="mt-1 text-sm text-gray-700">{speaker.role}</p>}
                      {speaker.affiliation && (
                        <p className="mt-1 text-sm text-gray-600">{speaker.affiliation}</p>
                      )}
                      {speaker.talkTitle && (
                        <p className="mt-2 text-sm font-medium text-[#003d7b]">
                          {speaker.talkTitle}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>

            

            {/* <section id="travel-support" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Travel support</h2>
              <p className="rounded-xl border border-gray-200 bg-white p-6 text-sm leading-relaxed text-gray-600">
                Eligibility, application dates, and support details will be shared if a travel
                support programme is confirmed.
              </p>
            </section>  */}



            <section id="programme" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Programme</h2>
              <IntelligenceX2027Program />
            </section>


          
            <section id="showcase" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Industry &amp; Research Showcase</h2>
              <div className="rounded-xl border border-[#003d7b]/20 bg-[#f0f6ff] px-6 py-5 space-y-3">
                <p className="text-sm leading-relaxed text-gray-700">
                  Discover the work of leading researchers, innovators, and industry experts
                  working at the forefront of Quantum × AI. The Industry &amp; Research Showcase
                  brings together experts from academia and industry to present their latest
                  research, demonstrate innovative technologies, and share projects addressing
                  emerging challenges and opportunities.
                </p>
                <p className="text-sm leading-relaxed text-gray-700">
                  Through presentations, demonstrations, and direct engagement with the
                  presenters, participants will gain insights into ongoing research, practical
                  developments, and real-world applications shaping the future of quantum
                  computing and artificial intelligence.
                </p>
              </div>
            </section>

            <section id="panel-discussions" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Panel Discussions</h2>
              <div className="rounded-xl border border-[#003d7b]/20 bg-[#f0f6ff] px-6 py-5">
                <p className="text-sm leading-relaxed text-gray-700">
                  Engage with leading international experts from academia and industry as they
                  discuss the most pressing questions and emerging opportunities at the
                  intersection of Quantum × AI. Covering transformative applications,
                  technological breakthroughs, and the future of research and innovation, the
                  panel discussions will encourage thought-provoking debate and cross-disciplinary
                  perspectives on the technologies shaping tomorrow.
                </p>
              </div>
            </section>

            
            

            <section id="committees" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900">Committee</h2>
              <div className="grid gap-5 md:grid-cols-2">
                <article className="rounded-xl border border-[#003d7b]/20 bg-gradient-to-br from-[#003d7b] to-[#002a57] p-5 md:p-6">
                  <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                    <img
                      src={ralfBorndoerferPhoto}
                      alt={intelligenceX2027CommitteeChairs.conferenceOrganizing}
                      className="h-44 w-36 shrink-0 rounded-lg object-cover shadow-lg md:h-48 md:w-40"
                      loading="lazy"
                    />
                    <div className="space-y-2 text-center sm:text-left">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#ffcf8c]">
                        Conference Organizing Committee Chair
                      </p>
                      <p className="text-2xl font-semibold leading-tight text-white">
                        {intelligenceX2027CommitteeChairs.conferenceOrganizing}
                      </p>
                      <p className="text-base text-white/90">
                        Freie Universität Berlin &amp; Zuse Institute Berlin
                      </p>
                    </div>
                  </div>
                </article>

                <article className="rounded-xl border border-[#003d7b]/20 bg-gradient-to-br from-[#003d7b] to-[#002a57] p-5 md:p-6">
                  <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
                    <img
                      src={thorstenKochPhoto}
                      alt={intelligenceX2027CommitteeChairs.program}
                      className="h-44 w-36 shrink-0 rounded-lg object-cover shadow-lg md:h-48 md:w-40"
                      loading="lazy"
                    />
                    <div className="space-y-2 text-center sm:text-left">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#ffcf8c]">
                        Program Committee Chair
                      </p>
                      <p className="text-2xl font-semibold leading-tight text-white">
                        {intelligenceX2027CommitteeChairs.program}
                      </p>
                      <p className="text-base text-white/90">
                        Zuse Institute Berlin &amp; TU Berlin
                      </p>
                    </div>
                  </div>
                </article>
              </div>

            </section>

            {/* Scientific Organizing Committee */}
            <section id="scientific-committee" className="scroll-mt-24 space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900">
                Scientific Organizing Committee
              </h2>
              {/* Member list – last name A–Z */}
              <ul className="list-disc pl-6 space-y-2 text-gray-800 leading-relaxed text-sm md:text-base">
                <li>Bastian Bergmann (ETH Zürich, Switzerland)</li>
                <li>Ralf Borndörfer (Freie Universität Berlin &amp; Zuse Institute Berlin, Germany)</li>
                <li>Agostino Capponi (Columbia University, USA)</li>
                <li>Chun-houh Chen (Academia Sinica, Taiwan)</li>
                <li>Ray-Bing Chen (National Tsing Hua University, Taiwan)</li>
                <li>Ying Chen (National University of Singapore, Singapore)</li>
                <li>Patrick Chia (National University Health System, Singapore)</li>
                <li>Philippe Codognet (CNRS / Sorbonne University / University of Tokyo, France)</li>
                <li>Katsuki Fujisawa (Institute of Science Tokyo, Japan)</li>
                <li>Paolo Giudici (University of Pavia, Italy)</li>
                <li>Xin Guo (University of California, Berkeley, USA)</li>
                <li>Nikolaus Hautsch (University of Vienna, Austria)</li>
                <li>Tomoyuki Higuchi (Chuo University, Japan)</li>
                <li>Satoshi Ito (The Institute of Statistical Mathematics, Japan)</li>
                <li>Thorsten Koch (Zuse Institute Berlin &amp; TU Berlin, Germany)</li>
                <li>Stefan Lessmann (Humboldt-Universität zu Berlin, Germany)</li>
                <li>Sven Leyffer (Argonne National Laboratory, USA)</li>
                <li>Rujira Ouncharoen (Chiang Mai University, Thailand)</li>
                <li>Huyên Pham (École Polytechnique, France)</li>
                <li>Paulo Canas Rodrigues (Federal University of Bahia, Brazil)</li>
                <li>Xun Shen (Tokyo University of Agriculture and Technology, Japan)</li>
                <li>Nikola Pascher (Zurich University of Applied Sciences (ZHAW), Switzerland)</li>
                <li>Yuji Shinano (Zuse Institute Berlin, Germany)</li>
                <li>Josef Teichmann (ETH Zürich, Switzerland)</li>
                <li>Simon Trimborn (University of Amsterdam, Netherlands)</li>
                <li>Qiwei Yao (London School of Economics and Political Science, UK)</li>
              </ul>

              {/* Institution logos — full colour horizontal wrap */}
              <div className="flex flex-wrap items-start gap-x-7 gap-y-5 pt-2">
                {intelligenceX2027CommitteeInstitutions.map(({ name, logo }) => (
                  <span
                    key={name}
                    title={name}
                    className="flex h-[90px] items-center justify-center opacity-80 transition-opacity hover:opacity-100"
                  >
                    <img
                      src={logo}
                      alt={name}
                      className="h-auto max-h-20 w-auto max-w-[220px] object-contain"
                      loading="lazy"
                    />
                  </span>
                ))}
              </div>
            </section>

              {/*<section id="local-organizing-committee" className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900">Local organizing committee</h2>
              <div className="rounded-xl border border-gray-200 bg-white p-6">
                <p className="font-semibold text-gray-900">
                  Local committee membership is being coordinated.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Additional names will be added as they are confirmed.
                </p>
              </div>
            </section>*/}

          

            <div className="border-t border-gray-200 pt-6">
              <Link to="/events" className="text-sm font-medium text-[#003d7b] hover:underline">
                ← Back to Events
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
