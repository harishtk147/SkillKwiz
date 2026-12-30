import Link from "next/link";
import Image from "next/image";

const benefits = [
  {
    title: "Skill Library",
    description: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    image: "/images/homepage/books.gif",
    alt: "Books representing the skill assessment library",
  },
  {
    title: "Secure Testing",
    description: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    image: "/images/homepage/guard.gif",
    alt: "Shield representing secure assessments",
  },
  {
    title: "Flexible Pricing",
    description: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    image: "/images/homepage/dollar.gif",
    alt: "Currency symbol representing flexible pricing",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative isolate overflow-hidden py-16 text-white md:py-20">
      <Image src="/images/homepage/why_choose_banner_2.png" alt="" fill sizes="100vw" className="-z-20 object-cover" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[#06366b]/75" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="text-center text-3xl font-bold">Why Choose Skill<span className="text-[#f6c648]">Kwiz</span>?</h2>
        <p className="mx-auto mb-10 mt-3 max-w-3xl text-center text-sm leading-relaxed sm:text-base">
          Discover our unique value propositions designed to enhance your recruitment strategy.<br className="hidden sm:block" /> Experience the difference SkillKwiz can make in your organization.
        </p>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-5">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="group flex h-full flex-col items-center rounded-2xl bg-white px-6 py-7 text-center text-slate-700 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#d9ebff]">
                <Image src={benefit.image} alt={benefit.alt} width={64} height={64} className="h-16 w-16 object-contain" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#00418d]">{benefit.title}</h3>
              <p className="text-sm leading-relaxed">{benefit.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h3 className="mb-3 text-2xl font-bold">Join the Talent Revolution</h3>
          <p className="mx-auto mb-6 max-w-2xl text-sm">Take the first step towards transforming your hiring process. Make selections in line with our tried and tested platform.</p>
          <Link href="/services" className="inline-flex rounded-md bg-[#f7d03e] px-8 py-3 font-medium text-[#173d69] transition hover:bg-yellow-300">Get Started</Link>
        </div>
      </div>
    </section>
  );
}
