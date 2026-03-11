import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactCards = [
  { title: "Phone", value: "7666037741 / 8355861380" },
  { title: "Email", value: "kothariacademics@gmail.com" },
  { title: "Availability", value: "Admissions & Academic Enquiries" },
];

const reasons = [
  "Free Consultation",
  "Course Information",
  "Admission Guidance",
  "Visit Our Center",
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[var(--section)]">
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-[var(--heading)]">
              Contact Us
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-xl text-[var(--muted)]">
              Get in touch with us and start your journey towards academic
              excellence.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm"
              >
                <h2 className="text-2xl font-semibold text-[var(--primary)]">
                  {card.title}
                </h2>
                <p className="mt-4 text-lg text-[var(--muted)]">{card.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--section)] p-10 shadow-sm">
              <h2 className="text-3xl font-bold text-[var(--heading)]">
                Send Us a Message
              </h2>

              <form className="mt-8 space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--primary)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--primary)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--primary)]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[var(--heading)]">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Write your message"
                    className="w-full rounded-2xl border border-[var(--border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--primary)]"
                  />
                </div>

                <button
                  type="button"
                  className="rounded-2xl bg-[var(--primary)] px-8 py-4 text-lg font-semibold text-white shadow-md transition hover:opacity-95"
                >
                  Submit
                </button>
              </form>
            </div>

            <div>
              <div className="rounded-3xl border border-[var(--border)] bg-[var(--section)] p-10 shadow-sm">
                <h2 className="text-3xl font-bold text-[var(--heading)]">
                  Why Reach Out?
                </h2>

                <div className="mt-8 grid gap-4">
                  {reasons.map((reason) => (
                    <div
                      key={reason}
                      className="rounded-2xl border border-[var(--border)] bg-white px-6 py-5 text-lg font-medium text-[var(--heading)]"
                    >
                      {reason}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-3xl bg-[var(--primary)] p-10 text-white shadow-lg">
                <h2 className="text-3xl font-bold">Ready to Start Your Journey?</h2>
                <p className="mt-4 text-lg text-white/90">
                  Connect with Kothari Academy today and take the first step
                  towards focused, high-quality learning.
                </p>
                <a
                  href="tel:+917666037741"
                  className="mt-6 inline-block rounded-2xl bg-white px-8 py-4 text-lg font-semibold text-[var(--primary)]"
                >
                  Enroll Today
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}