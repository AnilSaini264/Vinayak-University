import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Section } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { X } from "lucide-react";
import campus from "@/assets/hero-campus.jpg";
import lab from "@/assets/lab.jpg";
import library from "@/assets/library.jpg";
import convocation from "@/assets/convocation.jpg";
import sports from "@/assets/sports.jpg";
import hostel from "@/assets/hostel.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Vinayak University" },
      { name: "description", content: "Photos and videos from campus, events, convocations and sports at Vinayak University." },
      { property: "og:title", content: "Gallery — Vinayak University" },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

const items = [
  { src: campus, cat: "Campus", title: "Main Building" },
  { src: lab, cat: "Academic", title: "Engineering Lab" },
  { src: library, cat: "Campus", title: "Central Library" },
  { src: convocation, cat: "Convocation", title: "Class of 2024" },
  { src: sports, cat: "Sports", title: "Sports Complex" },
  { src: hostel, cat: "Campus", title: "Hostel Block A" },
  { src: campus, cat: "Events", title: "Foundation Day" },
  { src: convocation, cat: "Convocation", title: "Degree Ceremony" },
  { src: lab, cat: "Academic", title: "Robotics Lab" },
];

const cats = ["All", "Campus", "Academic", "Sports", "Convocation", "Events"];

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = filter === "All" ? items : items.filter((i) => i.cat === filter);

  return (
    <>
      <PageHero eyebrow="Moments" title="Life at Vinayak, in pictures" subtitle="Glimpses of our campus, classrooms, festivals and celebrations." />

      <Section>
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {cats.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-full text-sm font-medium border transition ${filter === c ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-gold"}`}>{c}</button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((it, i) => (
            <button key={i} onClick={() => setOpen(it.src)} className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-soft hover:shadow-elegant transition">
              <img src={it.src} alt={it.title} className="h-full w-full object-cover group-hover:scale-110 transition duration-700" loading="lazy" width={1280} height={800} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/0 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-left text-primary-foreground translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition">
                <div className="text-xs uppercase tracking-wider text-gold">{it.cat}</div>
                <div className="font-serif font-bold">{it.title}</div>
              </div>
            </button>
          ))}
        </div>
      </Section>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur p-4 grid place-items-center animate-fade-in-up" onClick={() => setOpen(null)}>
          <button className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => setOpen(null)}><X className="h-5 w-5" /></button>
          <img src={open} alt="" className="max-h-[90vh] max-w-full rounded-xl shadow-elegant" />
        </div>
      )}
    </>
  );
}
