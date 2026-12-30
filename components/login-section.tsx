import Image from "next/image";
import Link from "next/link";

export default function LoginSection() {
  return (
    <section className="bg-[#000c2a] py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">
          <div className="flex flex-col items-center justify-center bg-[#f2f7fd] p-7 text-center sm:p-10">
            <div className="relative mb-5 h-56 w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-sm sm:h-64">
              <Image src="/images/homepage/skills_4.png" alt="Professional completing an assessment at a workstation" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain p-3" />
            </div>
            <h2 className="mb-3 text-2xl font-bold text-[#00418d] sm:text-3xl">Discover verified skills</h2>
            <p className="mb-5 max-w-md text-sm leading-relaxed text-slate-600">Create an account to schedule assessments and access clear, trusted reports.</p>
            <Link href="/services" className="inline-flex rounded-full bg-[#f6c648] px-6 py-2.5 font-semibold text-[#173d69] transition hover:bg-yellow-300">Create an account</Link>
          </div>

          <div className="flex items-center bg-[#00418d] p-7 sm:p-10">
            <div className="w-full">
              <h2 className="mb-2 text-2xl font-bold text-white">Sign in to SkillKwiz</h2>
              <p className="mb-6 text-sm text-blue-100">Access your assessment account.</p>
              <form action="/services" className="space-y-4">
                <label className="sr-only" htmlFor="home-email">Email</label>
                <input id="home-email" type="email" placeholder="Email" autoComplete="email" className="w-full rounded-md bg-gray-100 p-3 text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]" />
                <label className="sr-only" htmlFor="home-password">Password</label>
                <input id="home-password" type="password" placeholder="Password" autoComplete="current-password" className="w-full rounded-md bg-gray-100 p-3 text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]" />
                <label className="flex items-center gap-2 text-sm text-white"><input type="checkbox" className="h-4 w-4 accent-[#f6c648]" />Remember me</label>
                <button type="submit" className="w-full rounded-md bg-[#f73e5d] p-3 font-semibold text-white transition hover:bg-[#d92e4b]">Sign In</button>
              </form>
              <p className="mt-5 text-center text-sm text-blue-100">New to SkillKwiz? <Link href="/services" className="font-semibold text-white underline underline-offset-2">Sign Up</Link></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
