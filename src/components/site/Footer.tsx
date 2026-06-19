import { Link } from "@tanstack/react-router";
import { Facebook, GraduationCap, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const quickLinks = [
  ["About Us", "/about"],
  ["Academics", "/academics"],
  ["Courses", "/courses"],
  ["Admissions", "/admissions"],
  ["Placements", "/placements"],
  ["Gallery", "/gallery"],
] as const;

const resources = [
  ["Student Portal", "/student-portal"],
  ["Results", "/results"],
  ["Login", "/login"],
  ["Notice Board", "/"],
  ["Academic Calendar", "/academics"],
  ["Download Prospectus", "/admissions"],
] as const;

export function Footer() {
  return (
    <footer className="mt-24 bg-navy text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-gold">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <div className="font-serif text-lg font-bold">Vinayak University</div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              A premier university committed to academic excellence, research, career outcomes, and civic leadership since 1998.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social profile" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-gold hover:text-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-gold">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <Link to={href} className="text-primary-foreground/70 transition hover:text-gold">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-gold">Resources</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {resources.map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-primary-foreground/70 transition hover:text-gold">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-gold">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span className="text-primary-foreground/75">Vinayak Campus, NH-58, Meerut, Uttar Pradesh 250110</span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span className="text-primary-foreground/75">+91 121 4567 890</span></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /><span className="text-primary-foreground/75">info@vinayakuniversity.edu.in</span></li>
            </ul>

            <form className="mt-5 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <Input type="email" placeholder="Newsletter email" className="border-white/20 bg-white/10 text-white placeholder:text-white/50" />
              <Button type="submit" className="bg-gold text-primary hover:opacity-90">Join</Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-primary-foreground/60 sm:flex-row">
          <div>Copyright {new Date().getFullYear()} Vinayak University. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="/sitemap.xml" className="hover:text-gold">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
