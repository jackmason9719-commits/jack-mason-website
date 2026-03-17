import { ChevronRight, Dumbbell, Activity, BarChart3, ShieldCheck, MapPin, Phone, Mail, GraduationCap } from "lucide-react";

export default function PersonalTrainerWebsite() {
  const services = [
    {
      title: "1:1 Personal Training",
      desc: "Evidence-based coaching focused on strength, conditioning, body composition, and long-term progress.",
      icon: Dumbbell,
    },
    {
      title: "Youth Athlete Development",
      desc: "Structured programmes that improve physical literacy, movement quality, confidence, and athletic foundations.",
      icon: Activity,
    },
    {
      title: "Online Coaching",
      desc: "Remote training plans, performance tracking, and accountability built around your goals and schedule.",
      icon: BarChart3,
    },
  ];

  const results = [
    { label: "Years Experience", value: "10+" },
    { label: "Athletes Supported", value: "100+" },
    { label: "Programmes Delivered", value: "300+" },
    { label: "Coaching Environments", value: "Schools • Elite • International" },
  ];

  const expertise = [
    "Athlete Testing & Monitoring",
    "Strength & Conditioning",
    "Performance Data Analysis",
    "Youth Coaching & Development",
    "Programme Design & Delivery",
    "Safeguarding & Compliance",
  ];

  const experience = [
    "Activity Instructor – Active Me 360 (2025–Present)",
    "Sports Science Support – University of Winchester (2025)",
    "Sports Coach – Zuko Sports (2020–2023)",
    "Sports Coach – Ezee Sports & Rugby Tots (2016–2018)",
    "Camp Counsellor – Camp Awosting, Connecticut, USA",
  ];

  const testimonials = [
    {
      name: "Client",
      text: "Jack brings real professionalism and structure to every session. The coaching felt clear, focused, and effective.",
    },
    {
      name: "Athlete",
      text: "Training with Jack improved both my confidence and my performance. Every session had a clear purpose.",
    },
    {
      name: "Parent",
      text: "Fantastic with young athletes — supportive, knowledgeable, and excellent at building confidence and discipline.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.16),transparent_30%),radial-gradient(circle_at_top_right,rgba(34,197,94,0.12),transparent_25%),linear-gradient(to_bottom,rgba(15,23,42,1),rgba(2,6,23,1))]" />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-200 backdrop-blur">
              <GraduationCap className="mr-2 h-4 w-4" />
              BSc (Hons) Sports & Exercise Science • Expected 2026
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Jack Mason
            </h1>

            <p className="mt-4 text-xl font-medium text-sky-300">
              Personal Trainer & Performance Coach
            </p>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I help clients build strength, improve performance, and develop confidence through structured, evidence-based coaching. With over 10 years of experience across school, community, and high-performance environments, I bring a professional, athlete-centred approach to every programme.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center rounded-2xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:bg-sky-300"
              >
                Book a Consultation
                <ChevronRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#services"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                View Services
              </a>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-300">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Professional Focus</p>
                  <h2 className="text-xl font-semibold text-white">Coaching with Structure, Data & Accountability</h2>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                {expertise.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {results.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20 backdrop-blur"
            >
              <div className="text-2xl font-bold text-white">{item.value}</div>
              <div className="mt-2 text-sm text-slate-400">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-300">Services</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Coaching designed for real progress
          </h2>
          <p className="mt-4 text-slate-300">
            Every service is tailored around your goals, experience level, and training needs — with a focus on sustainable results and long-term development.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/20 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.07]"
              >
                <div className="inline-flex rounded-2xl bg-sky-400/10 p-3 text-sky-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 lg:px-8 lg:py-12">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/20 backdrop-blur">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-emerald-300">About</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">A professional approach to coaching</h2>
            <p className="mt-5 leading-8 text-slate-300">
              My background combines applied sport science, coaching delivery, and athlete development across a variety of settings. I’ve supported physical activity programmes for children, delivered school and community sport, and contributed to testing and monitoring within elite performance environments.
            </p>
            <p className="mt-4 leading-8 text-slate-300">
              That experience shapes how I coach today: with clarity, professionalism, and a focus on helping every client improve with purpose.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/20 backdrop-blur">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-emerald-300">Experience</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Coaching across multiple environments</h2>
            <div className="mt-6 space-y-3">
              {experience.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3 text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-300">Testimonials</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Professional, supportive, results-driven
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-lg shadow-black/20 backdrop-blur"
            >
              <p className="leading-7 text-slate-300">“{testimonial.text}”</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-5xl px-6 pb-20 pt-8 lg:px-8 lg:pb-28">
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-sky-400/10 to-emerald-400/10 p-8 shadow-2xl shadow-black/30 backdrop-blur sm:p-10">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-300">Contact</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to start training with purpose?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
              Get in touch to discuss your goals, ask about coaching options, or book an initial consultation.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-center">
              <MapPin className="mx-auto h-5 w-5 text-sky-300" />
              <p className="mt-3 text-sm text-slate-400">Location</p>
              <p className="mt-1 font-medium text-white">Southsea, Portsmouth</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-center">
              <Phone className="mx-auto h-5 w-5 text-sky-300" />
              <p className="mt-3 text-sm text-slate-400">Phone</p>
              <p className="mt-1 font-medium text-white">07745 570611</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-center">
              <Mail className="mx-auto h-5 w-5 text-sky-300" />
              <p className="mt-3 text-sm text-slate-400">Email</p>
              <p className="mt-1 break-all font-medium text-white">Jackmason9719@googlemail.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
