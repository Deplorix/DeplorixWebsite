import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Building2, CheckCircle2, Handshake, Layers, Rocket } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import { openInquiry } from "@/lib/inquiry";

const tieUpMetrics = [
  { value: "10+", label: "Active startup tie-ups" },
  { value: "6+", label: "Industry sectors" },
  { value: "Direct", label: "Project & hiring pathways" },
];

const collaborationPillars = [
  {
    number: "01",
    icon: Rocket,
    title: "MVP & Product Co-Building",
    description:
      "Partnering with early-stage founders across our 10+ startup network to design, build, and launch production web, mobile, and AI products.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Live Startup Sprint Exposure",
    description:
      "Interns and product squads contribute to real startup briefs—gaining hands-on experience with shipping cycles, code reviews, and client feedback.",
  },
  {
    number: "03",
    icon: Briefcase,
    title: "Hiring & Referral Pathways",
    description:
      "Top performers from our 3-month internship cohorts receive fast-tracked interview referrals and placement opportunities with partner startups.",
  },
  {
    number: "04",
    icon: Building2,
    title: "Dedicated Scaling Support",
    description:
      "From cloud architecture and analytics dashboards to ongoing maintenance, we act as a reliable engineering partner as startups grow.",
  },
];

const partnerSectors = [
  "FinTech",
  "SaaS & Cloud",
  "AI & Machine Learning",
  "HealthTech",
  "EdTech",
  "D2C & Logistics",
  "Embedded & IoT",
];

const StartupTieUpsSection = () => {
  const handleStartupPartnerInquiry = () => {
    openInquiry("tech", {
      service: "Startup Partnership & Tie-Up",
      message:
        "Hi DeploriX team, we represent a startup and would like to explore a product build or talent tie-up.",
    });
  };

  return (
    <section id="startup-partners" className="section-padding relative overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute left-[-10rem] top-24 h-80 w-80 rounded-full"
        style={{ background: "radial-gradient(circle, hsl(var(--brand) / 0.1) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="site-container relative">
        <div className="grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
          <AnimatedSection>
            <span className="pill-label">
              <Handshake size={13} /> Startup ecosystem &amp; tie-ups
            </span>
            <h2 className="section-heading mt-6">
              Backed by <span className="text-gradient">10+ Startup</span> Tie-Ups.
            </h2>
            <p className="section-copy mt-6 max-w-xl">
              We collaborate with 10+ fast-moving startups across Bangalore and beyond—helping founders ship real software while opening live project sprints and hiring referrals for our interns.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {tieUpMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-border/70 bg-card p-4 shadow-[var(--shadow-soft)]"
                >
                  <p className="font-display text-2xl font-extrabold tracking-tight text-brand sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold leading-4 text-muted-foreground sm:text-xs">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
                Domains across our 10+ startup network
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {partnerSectors.map((sector) => (
                  <span
                    key={sector}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground/85 shadow-2xs"
                  >
                    <CheckCircle2 size={12} className="text-brand" />
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button variant="brand" className="h-12 px-7" onClick={handleStartupPartnerInquiry}>
                Partner as a startup <ArrowRight size={16} />
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full px-6">
                <Link to="/internship/apply">Join an internship cohort</Link>
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {collaborationPillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="card-soft group flex h-full flex-col justify-between p-6 hover-lift"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-accent-foreground transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                        <pillar.icon size={20} />
                      </span>
                      <span className="font-display text-xs font-extrabold text-brand/55">
                        {pillar.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default StartupTieUpsSection;
