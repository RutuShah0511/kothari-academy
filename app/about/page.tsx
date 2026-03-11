import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stats = [
  { number: "500+", label: "Students Taught" },
  { number: "95%+", label: "Success Rate" },
  { number: "3", label: "Boards Covered" },
  { number: "6", label: "Years of Excellence" },
];

const values = [
  {
    title: "Excellence",
    description:
      "We strive to deliver quality education through discipline, consistency, and high academic standards.",
  },
  {
    title: "Dedication",
    description:
      "Every student receives sincere guidance, personal attention, and support throughout their learning journey.",
  },
  {
    title: "Inclusivity",
    description:
      "We believe each child is unique and deserves a learning environment that encourages confidence and growth.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[var(--section)]">
        <section className="mx-auto max-w-7xl px-6 py-20 text-center">
          <h1 className="text-5xl font-bold text-[var(--heading)]">About Us</h1>
          <p className="mx-auto mt-5 max-w-3xl text-xl text-[var(--muted)]">
            Building futures through quality education since 2018.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm"
              >
                <h2 className="text-4xl font-bold text-[var(--primary)]">
                  {stat.number}
                </h2>
                <p className="mt-3 text-lg text-[var(--muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--section)] p-10">
              <h2 className="text-3xl font-bold text-[var(--heading)]">
                Our Story
              </h2>
              <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
                Founded in 2018, Kothari Academy began with the vision of
                offering focused, high-quality education in a nurturing academic
                environment. What started as a small tutoring initiative has now
                grown into a trusted learning center for students across ICSE,
                CBSE, and IGCSE boards.
              </p>
              <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
                With a strong speciality in Mathematics and Science, we are
                committed to helping students build clarity, confidence, and
                academic excellence through personal attention and structured
                guidance.
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--border)] bg-[var(--section)] p-10">
              <h2 className="text-3xl font-bold text-[var(--heading)]">
                Mission & Vision
              </h2>
              <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
                Our mission is to empower students through quality education,
                disciplined practice, and child-centric mentoring.
              </p>
              <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
                Our vision is to create confident learners who are prepared not
                only for school success but also for long-term academic growth
                and strong life skills.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[var(--section)] py-20">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <h2 className="text-4xl font-bold text-[var(--heading)]">
              Our Core Values
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm"
                >
                  <h3 className="text-2xl font-semibold text-[var(--primary)]">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                    {value.description}
                  </p>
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