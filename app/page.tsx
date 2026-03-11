import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  {
    title: "Mathematics & Science Speciality",
    description:
      "Strong conceptual understanding, logical thinking, and result-oriented preparation in core subjects.",
  },
  {
    title: "Limited Batch Size",
    description:
      "Small batches of 12–15 students ensure better attention, stronger interaction, and focused learning.",
  },
  {
    title: "Child-Centric Teaching",
    description:
      "Our teaching style is customized according to each student’s learning pace, strengths, and academic needs.",
  },
  {
    title: "Regular Test Series",
    description:
      "Child-specific and school-centric test series like none other, designed to match school standards and improve performance consistently.",
  },
  {
    title: "Weekly Targeted Examinations",
    description:
      "Structured weekly assessments help identify gaps early and build confidence step by step.",
  },
  {
    title: "Regular Counseling",
    description:
      "Consistent guidance with both students and parents to ensure holistic progress and transparency.",
  },
];

const boards = ["ICSE", "CBSE", "IGCSE"];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero-section relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 py-24 text-center md:py-32">
            <div className="mx-auto mb-8 inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white shadow-sm backdrop-blur">
              6 Years of Educational Excellence
            </div>

            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold leading-tight text-white md:text-7xl">
              Welcome to
              <span className="block text-[var(--hero-light)]">Kothari Academy</span>
            </h1>

            <p className="mx-auto mt-8 max-w-4xl text-xl leading-relaxed text-white/90 md:text-2xl">
              Empowering students with quality education in ICSE, CBSE & IGCSE
              boards with special focus on Mathematics and Science.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/about"
                className="rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-[var(--primary)] shadow-md transition hover:scale-[1.02]"
              >
                Learn More About Us
              </Link>
              <Link
                href="/contact"
                className="rounded-2xl border border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition hover:bg-white hover:text-[var(--primary)]"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[var(--section)] py-20">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <h2 className="text-4xl font-bold text-[var(--heading)]">
              Why Choose Kothari Academy?
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-[var(--muted)]">
              We provide comprehensive education with a focus on excellence,
              individual attention, and consistent academic growth.
            </p>

            <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-[var(--border)] bg-white p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="text-2xl font-semibold text-[var(--heading)]">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="text-4xl font-bold text-[var(--heading)]">
              Boards We Specialize In
            </h2>
            <p className="mt-4 text-lg text-[var(--muted)]">
              Dedicated academic support aligned with major school curricula.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              {boards.map((board) => (
                <div
                  key={board}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--section)] px-10 py-5 text-xl font-semibold text-[var(--primary)] shadow-sm"
                >
                  {board}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}