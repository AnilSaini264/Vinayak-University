import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/site/Section";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Vinayak University" },
      { name: "description", content: "Get in touch with Vinayak University. Address, phone, email and department-wise contacts." },
      { property: "og:title", content: "Contact — Vinayak University" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="Reach Out" title="We'd love to hear from you" subtitle="Questions about admissions, programs or campus visits? Our team is happy to help." />

      <Section>
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: MapPin, title: "Visit Us", text: "Vinayak Campus, NH-58\nMeerut, Uttar Pradesh 250110" },
            { icon: Phone, title: "Call Us", text: "+91 121 4567 890\n+91 121 4567 891" },
            { icon: Mail, title: "Email Us", text: "info@vinayakuniversity.edu.in\nadmissions@vinayakuniversity.edu.in" },
          ].map((c, i) => (
            <Card key={i} className="text-center hover:shadow-elegant transition border-t-4 border-t-gold">
              <CardContent className="p-6">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground mb-3"><c.icon className="h-6 w-6" /></div>
                <h3 className="font-serif font-bold">{c.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 whitespace-pre-line">{c.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="shadow-elegant">
            <CardContent className="p-6 sm:p-8">
              <h3 className="font-serif font-bold text-xl mb-5">Send us a message</h3>
              <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); toast.success("Message sent! We'll respond within 24 hours."); }}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label>Name</Label><Input required className="mt-1.5" /></div>
                  <div><Label>Email</Label><Input type="email" required className="mt-1.5" /></div>
                </div>
                <div><Label>Subject</Label><Input required className="mt-1.5" /></div>
                <div><Label>Message</Label><Textarea rows={5} required className="mt-1.5" /></div>
                <Button type="submit" size="lg" className="bg-gold text-primary hover:opacity-90 shadow-gold">Send Message</Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="overflow-hidden pt-0">
              <iframe
                title="Vinayak Campus Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.756!2d77.6970!3d28.9845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0!2zMjjCsDU5JzA0LjIiTiA3N8KwNDEnNDkuMiJF!5e0!3m2!1sen!2sin!4v1700000000000"
                className="w-full h-72 border-0"
                allowFullScreen
                loading="lazy"
              />
              <CardContent className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-gold" /><span>Mon–Sat: 9:00 AM – 5:30 PM</span></div>
                <div className="flex gap-2">
                  {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-muted hover:bg-gold hover:text-primary transition"><Icon className="h-4 w-4" /></a>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-serif font-bold text-lg mb-4">Department Contacts</h3>
                <div className="divide-y divide-border text-sm">
                  {[
                    ["Admissions Office","admissions@vinayakuniversity.edu.in","+91 121 4567 802"],
                    ["Examination Cell","exams@vinayakuniversity.edu.in","+91 121 4567 803"],
                    ["Placement Cell","placements@vinayakuniversity.edu.in","+91 121 4567 804"],
                    ["International Office","international@vinayakuniversity.edu.in","+91 121 4567 805"],
                  ].map(([d,e,p]) => (
                    <div key={d} className="py-3 grid sm:grid-cols-2 gap-1">
                      <div className="font-semibold">{d}</div>
                      <div className="text-muted-foreground text-xs">{e}<br/>{p}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
