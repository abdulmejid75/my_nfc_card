import Image from "next/image";
import {
  ArrowUpRight, BriefcaseBusiness, Globe2, Instagram, Linkedin,
  MapPin, MessageCircle, Phone, Send, UserRoundPlus
} from "lucide-react";
import { profile } from "@/lib/profile";
import CopyLinkButton from "@/components/copy-link-button";

const socialIcons: Record<string, typeof Linkedin> = {
  LinkedIn: Linkedin, Instagram, X: Globe2
};

export default function Home() {
  const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(`Hello ${profile.name}, I found your profile.`)}`;
  const telegramUrl = `https://t.me/${profile.telegramUsername}`;
  const bannerStyle = profile.bannerImage
    ? { backgroundImage: `url(${profile.bannerImage})` }
    : undefined;

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-14">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="mb-5 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-stone-400">PERSONAL PROFILE</p>
        </div>

        <section className="overflow-hidden rounded-[30px] border border-stone-200/90 bg-white shadow-[0_24px_80px_rgba(28,25,23,0.10)]">
          <div
            className={`relative h-44 overflow-visible bg-cover bg-center ${profile.bannerImage ? "" : "bg-[linear-gradient(125deg,#d6d3d1_0%,#a8a29e_48%,#78716c_100%)]"}`}
            style={bannerStyle}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/[0.02] to-black/10" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-white/40" />
            <div className="absolute -bottom-[58px] left-1/2 z-10 h-32 w-32 -translate-x-1/2 overflow-hidden rounded-full border-[6px] border-white bg-stone-100 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
              <Image src={profile.photo} alt={`${profile.name} profile photo`} fill priority sizes="128px" className="object-cover" />
            </div>
          </div>

          <div className="px-6 pb-7 pt-[4.9rem] sm:px-9 sm:pb-9">
            <header className="text-center">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-400">{profile.company}</p>
              <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.045em] text-stone-900">{profile.name}</h1>
              <p className="mt-2 text-sm font-medium text-stone-500">{profile.role}</p>
              <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-stone-600">{profile.tagline}</p>
            </header>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-stone-500">
              <span className="inline-flex items-center gap-1.5"><BriefcaseBusiness size={13} />{profile.company}</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={13} />{profile.location}</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-stone-900 px-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 focus-visible:ring-offset-2">
                <MessageCircle size={16} />WhatsApp
              </a>
              <a href="/contact.vcf" download className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-stone-200 bg-white px-3 text-sm font-semibold text-stone-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2">
                <UserRoundPlus size={16} />Save contact
              </a>
            </div>

            <div className="my-8 h-px bg-stone-100" />
            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400">Contact</h2>
              <div className="space-y-2.5">
                <a href={`tel:${profile.phoneHref}`} className="group flex min-h-[58px] items-center justify-between rounded-2xl border border-stone-200/80 bg-stone-50/70 px-4 transition hover:border-stone-300 hover:bg-stone-50">
                  <span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-stone-500 shadow-sm ring-1 ring-stone-200/70"><Phone size={16} /></span><span className="text-sm font-medium text-stone-700">{profile.phoneDisplay}</span></span>
                  <ArrowUpRight size={16} className="text-stone-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-stone-800" />
                </a>
                <a href={telegramUrl} target="_blank" rel="noreferrer" className="group flex min-h-[58px] items-center justify-between rounded-2xl border border-stone-200/80 bg-stone-50/70 px-4 transition hover:border-stone-300 hover:bg-stone-50">
                  <span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-stone-500 shadow-sm ring-1 ring-stone-200/70"><Send size={16} /></span><span className="text-sm font-medium text-stone-700">@{profile.telegramUsername}</span></span>
                  <ArrowUpRight size={16} className="text-stone-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-stone-800" />
                </a>
                <a href={profile.instagramUrl} target="_blank" rel="noreferrer" className="group flex min-h-[58px] items-center justify-between rounded-2xl border border-stone-200/80 bg-stone-50/70 px-4 transition hover:border-stone-300 hover:bg-stone-50">
                  <span className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-stone-500 shadow-sm ring-1 ring-stone-200/70"><Instagram size={16} /></span><span className="text-sm font-medium text-stone-700">@{profile.instagramUsername}</span></span>
                  <ArrowUpRight size={16} className="text-stone-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-stone-800" />
                </a>
              </div>
            </section>

            {profile.socials.length > 0 && <>
              <div className="my-8 h-px bg-stone-100" />
              <section aria-labelledby="social-heading">
                <h2 id="social-heading" className="text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400">Social profiles</h2>
                <div className="mt-3 divide-y divide-stone-100">
                  {profile.socials.map((social) => {
                    const Icon = socialIcons[social.label] ?? Globe2;
                    return <a key={social.label} href={social.url} target="_blank" rel="noreferrer" className="group flex min-h-12 items-center justify-between py-2 text-sm transition hover:text-stone-950">
                      <span className="flex items-center gap-3"><Icon size={17} className="text-stone-400" /><span className="font-medium text-stone-700">{social.label}</span><span className="text-xs text-stone-400">{social.handle}</span></span>
                      <ArrowUpRight size={15} className="text-stone-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-stone-800" />
                    </a>;
                  })}
                </div>
              </section>
            </>}

            <div className="mt-7"><CopyLinkButton /></div>
          </div>
        </section>

        <p className="mt-5 text-center text-[11px] text-stone-400">Scan · Connect · Save</p>
      </div>
    </main>
  );
}
