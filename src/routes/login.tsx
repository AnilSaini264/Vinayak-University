import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, Mail, Shield, GraduationCap, User, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Vinayak University" },
      { name: "description", content: "Secure login for students, faculty and administrators of Vinayak University." },
      { property: "og:title", content: "Login — Vinayak University" },
      { property: "og:url", content: "/login" },
    ],
    links: [{ rel: "canonical", href: "/login" }],
  }),
  component: Login,
});

function Login() {
  return (
    <section className="min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 bg-muted/30">
      <div className="hidden lg:flex bg-hero text-primary-foreground p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.78 0.14 85), transparent 50%)" }} />
        <div className="relative">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-gold"><GraduationCap className="h-5 w-5 text-primary" /></div>
            <div className="font-serif text-xl font-bold">Vinayak University</div>
          </Link>
        </div>
        <div className="relative">
          <h2 className="text-4xl font-bold leading-tight">Welcome back.<br /><span className="gradient-text-gold">Continue your journey.</span></h2>
          <p className="mt-4 text-primary-foreground/80 max-w-md">Sign in to access your dashboard, courses, assignments, exam forms and more.</p>
          <div className="mt-8 flex items-center gap-3 text-sm text-primary-foreground/70">
            <ShieldCheck className="h-5 w-5 text-gold" /> 256-bit SSL · MFA Protected · GDPR compliant
          </div>
        </div>
        <div className="relative text-xs text-primary-foreground/60">© {new Date().getFullYear()} Vinayak University</div>
      </div>

      <div className="grid place-items-center p-6 sm:p-12">
        <Card className="w-full max-w-md shadow-elegant">
          <CardContent className="p-6 sm:p-8">
            <div className="text-center mb-6 lg:hidden">
              <Link to="/" className="inline-flex items-center gap-2">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-gold"><GraduationCap className="h-5 w-5 text-primary" /></div>
                <div className="font-serif text-lg font-bold text-primary">Vinayak University</div>
              </Link>
            </div>
            <h1 className="font-serif font-bold text-2xl text-center">Sign in to your account</h1>
            <p className="text-sm text-center text-muted-foreground mt-1">Choose your role to continue</p>

            <Tabs defaultValue="student" className="mt-6">
              <TabsList className="w-full">
                <TabsTrigger value="student" className="flex-1"><User className="h-4 w-4 mr-1.5" /> Student</TabsTrigger>
                <TabsTrigger value="faculty" className="flex-1"><GraduationCap className="h-4 w-4 mr-1.5" /> Faculty</TabsTrigger>
                <TabsTrigger value="admin" className="flex-1"><Shield className="h-4 w-4 mr-1.5" /> Admin</TabsTrigger>
              </TabsList>
              {(["student","faculty","admin"] as const).map((role) => (
                <TabsContent key={role} value={role}>
                  <LoginForm role={role} />
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function LoginForm({ role }: { role: string }) {
  const [show, setShow] = useState(false);
  return (
    <form className="grid gap-4 mt-6" onSubmit={(e) => { e.preventDefault(); toast.success(`Welcome back!`); }}>
      <div>
        <Label htmlFor={`${role}-id`}>{role === "student" ? "Roll Number" : role === "faculty" ? "Faculty ID" : "Admin ID"}</Label>
        <div className="relative mt-1.5">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id={`${role}-id`} required placeholder={role === "student" ? "VU-22-CSE-018" : "FAC-1024"} className="pl-9" />
        </div>
      </div>
      <div>
        <Label htmlFor={`${role}-pw`}>Password</Label>
        <div className="relative mt-1.5">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id={`${role}-pw`} type={show ? "text" : "password"} required placeholder="••••••••" className="pl-9" />
          <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-primary">{show ? "Hide" : "Show"}</button>
        </div>
      </div>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2"><Checkbox id={`${role}-r`} /><span className="text-muted-foreground">Remember me</span></label>
        <a href="#" className="text-primary hover:text-gold font-medium">Forgot password?</a>
      </div>
      <Button type="submit" size="lg" className="bg-gold text-primary hover:opacity-90 shadow-gold">Sign In</Button>
      <div className="text-xs text-center text-muted-foreground">Protected by reCAPTCHA · MFA enabled</div>
    </form>
  );
}
