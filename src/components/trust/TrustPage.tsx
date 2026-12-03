import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  KeyRound,
  Lock,
  ScrollText,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import {
  AGREEMENT_SENTENCE,
  DATA_HANDLED,
  DOCUMENT_REQUEST_HREF,
  FAQ,
  PRINCIPLES,
  PRIVACY_EMAIL,
  PROCESSING_SENTENCE,
  PROVIDER_TRAINING_SENTENCE,
  RETENTION,
  SUBPROCESSOR_PARAGRAPH,
  SUBPROCESSORS,
} from "./content";

const JUMP = [
  { href: "#security", label: "Security" },
  { href: "#privacy", label: "Student data" },
  { href: "#ai", label: "Responsible AI" },
  { href: "#reliability", label: "Uptime" },
  { href: "#subprocessors", label: "Subprocessors" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function TrustPage() {
  return (
    <>
      <TrustHero />
      <SecuritySection />
      <PrivacySection />
      <AiSection />
      <ReliabilitySection />
      <SubprocessorsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

function TrustHero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section
      id="trust-overview"
      aria-labelledby="trust-overview-title"
      data-tone="light"
      className="overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20"
      style={{
        backgroundImage:
          "radial-gradient(42rem 28rem at 90% 0%, color-mix(in oklab, var(--lavender) 16%, transparent), transparent 70%), radial-gradient(32rem 24rem at 0% 90%, color-mix(in oklab, var(--mint) 18%, transparent), transparent 68%)",
      }}
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.p
          {...fade(0)}
          className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-soft"
        >
          <ShieldCheck className="size-3.5 text-lavender" aria-hidden />
          For heads of school, IT directors, and families
        </motion.p>
        <motion.h1
          {...fade(0.06)}
          id="trust-overview-title"
          className="text-display mt-6 max-w-4xl text-4xl sm:text-6xl md:text-7xl"
        >
          Student security
          <br />
          <span className="text-gradient">and privacy.</span>
        </motion.h1>
        <motion.p
          {...fade(0.12)}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
        >
          How the Averra platform protects student information, keeps every school in control of its
          data, and keeps AI labeled, supervised, and limited.
        </motion.p>
        <motion.p
          {...fade(0.16)}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground"
        >
          These are commitments and practices Averra builds to. The platform is designed to support
          a school&apos;s own obligations. This page is not a certification, an attestation, or
          legal advice. Each school should have its own counsel review.
        </motion.p>
        <motion.p
          {...fade(0.18)}
          className="mt-5 max-w-2xl border-l-2 border-lavender pl-4 text-sm leading-relaxed text-foreground"
        >
          {AGREEMENT_SENTENCE} {PROCESSING_SENTENCE}
        </motion.p>
        <motion.div
          {...fade(0.22)}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <Button variant="hero" size="xl" asChild>
            <a href="/book">
              Book a demo
              <ArrowRight aria-hidden />
            </a>
          </Button>
          <Button
            variant="subtle"
            size="xl"
            className="h-auto whitespace-normal px-5 py-3 text-center"
            asChild
          >
            <a href={DOCUMENT_REQUEST_HREF}>Request our security and privacy document</a>
          </Button>
        </motion.div>
        <motion.p {...fade(0.26)} className="mt-5 text-sm text-muted-foreground">
          Privacy and security:{" "}
          <a
            href={`mailto:${PRIVACY_EMAIL}`}
            className="font-medium text-lavender underline-offset-4 hover:underline"
          >
            {PRIVACY_EMAIL}
          </a>
        </motion.p>
        <motion.nav {...fade(0.3)} aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {JUMP.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex whitespace-nowrap rounded-full border border-hairline bg-card/80 px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(index % 3) * 0.05}
              className="rounded-2xl border border-border bg-card/80 px-5 py-4 backdrop-blur"
            >
              <p className="font-semibold tracking-tight">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SecuritySection() {
  return (
    <Chapter
      id="security"
      eyebrow="Security"
      title="Access, encryption, and a record of every change."
      lede="Layered safeguards for identity, access, storage, and operations. Records are tagged to one school and separated at the data layer."
    >
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <InfoCard icon={KeyRound} title="Access control">
          <p>
            Every request is checked on the server against the person&apos;s role. Staff, service
            accounts, and keys get the least access they need.
          </p>
          <p>
            Sign-in is SSO-ready (OIDC and SAML). The school&apos;s identity provider is chosen
            during implementation. Multi-factor authentication is required for staff and
            administrators. Passwords are at least 12 characters, checked against known breaches,
            and securely hashed. Login attempts are throttled, and sessions time out.
          </p>
        </InfoCard>
        <InfoCard icon={Lock} title="Encryption">
          <p>
            Data is encrypted in transit with TLS 1.2 or newer and HSTS, and encrypted at rest for
            databases, files, and backups. Keys live in a managed key service and are rotated.
          </p>
        </InfoCard>
        <InfoCard icon={ScrollText} title="Audit logging">
          <p>
            An append-only record covers sign-ins, data access, exports, and role or policy changes.
            No one in the app, including administrators, can edit or delete it. Audit logs are kept
            for 3 years by default.
          </p>
        </InfoCard>
        <InfoCard icon={Building2} title="School-owned data">
          <p>
            Student data belongs to the school. Averra processes it only to run the services the
            school has chosen, and follows the school&apos;s instructions. At the end of service,
            data is returned or deleted on the school&apos;s instructions.
          </p>
        </InfoCard>
        <InfoCard icon={Users} title="Role permissions" className="lg:col-span-2">
          <p>
            Students see their own schedule, work, and grades. Teachers see their own classes.
            Families see what the school enables for linked students. Counselors receive wellbeing
            flags the school routes to them. Administrators manage people, roles, announcements, and
            AI policy.
          </p>
          <p>
            Family access is configured by the school. Signing in as another user is off by default.
            When a school enables it, the session needs a reason, is time-limited, shows a banner,
            notifies a school administrator, and is logged. People removed from the roster lose
            access.
          </p>
        </InfoCard>
      </div>
    </Chapter>
  );
}

function PrivacySection() {
  return (
    <Chapter
      id="privacy"
      eyebrow="Student data privacy"
      title="The school decides what is kept, and for how long."
      lede="Averra collects only what a feature the school has turned on actually needs. Optional fields stay optional."
    >
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          [
            "Owned by the school",
            "The school controls the records. Averra acts on its instructions.",
          ],
          ["Never sold", "Student data is never sold, rented, or traded, for any reason."],
          [
            "Never used for ads",
            "No advertising, ad targeting, or ad profiles, and no third-party ad or tracking scripts in the product.",
          ],
          [
            "Minimum data",
            "Every stored field maps to a feature the school has chosen. Nothing is collected “just in case.”",
          ],
          [
            "Retention and deletion set by each school",
            "The schedule below is a starting point. Each school finalizes it during implementation.",
          ],
          [
            "Private by default",
            "Sharing features start off. Students are treated as minors by default: no public profiles, and no contact from outside the school.",
          ],
        ].map(([title, body]) => (
          <Reveal
            key={title}
            className="rounded-2xl border border-border bg-card/80 p-6 backdrop-blur"
          >
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-8 rounded-3xl border border-border bg-card/80 p-6 shadow-float backdrop-blur sm:p-8">
        <h3 className="text-lg font-semibold tracking-tight">Starting retention defaults</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Each school sets its own schedule. These are the starting defaults, finalized during
          implementation. Scheduled jobs delete or anonymize data on time, and every run is logged.
        </p>
        <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {RETENTION.map((item) => (
            <div key={item.label} className="bg-card px-4 py-4">
              <dt className="text-sm font-semibold">{item.label}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="rounded-3xl border border-border bg-card/80 p-6 backdrop-blur sm:p-8">
          <h3 className="text-lg font-semibold tracking-tight">What the platform may handle</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Only for features the school turns on. {PROCESSING_SENTENCE}
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
            {DATA_HANDLED.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-lavender" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="rounded-3xl border border-border bg-card/80 p-6 backdrop-blur sm:p-8">
          <h3 className="text-lg font-semibold tracking-tight">What stays off</h3>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <li>Public student profiles, or discovery by anyone outside the school.</li>
            <li>
              Real student data in development or test systems. Those use simulated data only.
            </li>
            <li>Names, messages, or AI prompts written in plain form into application logs.</li>
            <li>Accounts for children under 13, until a consent record exists.</li>
            <li>Features that need school or parent consent, until that consent is recorded.</li>
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-foreground">
            Families who want to see, correct, export, or delete a child&apos;s information should
            contact their school. The school controls the records.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Integrations are scoped during implementation.
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}

function AiSection() {
  return (
    <Chapter
      id="ai"
      eyebrow="Responsible AI"
      title="Labeled, approved by a teacher, and limited by the school."
      lede="AI on Averra is a study helper and a drafting assistant for staff. It is not an unsupervised decision-maker. These safeguards apply wherever the school turns AI on."
    >
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <InfoCard icon={Sparkles} title="Labeled as AI">
          <p>
            Every AI feature is clearly marked, with a notice the first time someone uses it.
            AI-drafted content is marked as such.
          </p>
        </InfoCard>
        <InfoCard icon={UserCheck} title="Teacher approval">
          <p>
            AI-drafted feedback or notes are not sent until a person approves them. There is no path
            that sends a draft without that approval.
          </p>
        </InfoCard>
        <InfoCard icon={ShieldCheck} title="Provider models">
          <p>{PROVIDER_TRAINING_SENTENCE}</p>
          <p>
            Names, contact details, and IDs are removed or pseudonymized before a request reaches
            the model provider when they are not needed. The AI provider is OpenAI. Data-retention
            options are part of the settings configured during implementation, to the extent the
            applicable agreement and settings make them available.
          </p>
        </InfoCard>
        <InfoCard icon={SlidersHorizontal} title="School-set limits">
          <p>
            Each school sets AI allowances by role, grade, or class during implementation. When a
            limit is reached, the school&apos;s own message appears. Administrators can turn AI off
            for the school, a grade, a class, or one person. Teacher approval and usage limits stay
            in place: a school sets the limits, and does not remove them.
          </p>
        </InfoCard>
      </div>
      <Reveal className="mt-4 rounded-2xl border border-border bg-card/80 p-6 backdrop-blur sm:p-8">
        <h3 className="font-semibold tracking-tight">Wherever the school turns AI on</h3>
        <ul className="mt-4 grid gap-3 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2">
          <li>
            Answers about school life and coursework use staff-approved sources and show citations.
          </li>
          <li>
            Inputs and outputs are filtered for age-appropriateness. Schools can block more topics.
          </li>
          <li>
            Signs of distress go to staff the school designates, with a calm reply. The AI does not
            diagnose.
          </li>
          <li>Teachers choose a mode per assignment: off, hints, examples, or quiz.</li>
          <li>
            Conversations and the sources used are kept for 180 days by default, and only staff the
            school designates can review them. Each review is logged.
          </li>
          <li>
            Accuracy, safety, bias, and prompt-injection checks run before a model or prompt change.
          </li>
        </ul>
      </Reveal>
    </Chapter>
  );
}

function ReliabilitySection() {
  return (
    <Chapter
      id="reliability"
      eyebrow="Uptime and reliability"
      title="Availability follows the agreement. Monitoring watches for errors."
      lede="Availability and support terms are set out in each school's signed agreement. Monitoring is in place via error monitoring."
    >
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <Reveal className="rounded-2xl border border-border bg-card/80 p-6 backdrop-blur lg:col-span-2">
          <h3 className="font-semibold tracking-tight">Backups and recovery targets</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Encrypted automatic backups are kept 35 days by default. Restores are tested before a
            school goes live and every quarter. Default recovery targets in these commitments are to
            lose at most 24 hours of data and to recover within 8 hours. Those targets are finalized
            with each school. {AGREEMENT_SENTENCE}
          </p>
        </Reveal>
        <Reveal className="rounded-2xl border border-border bg-card/80 p-6 backdrop-blur">
          <h3 className="font-semibold tracking-tight">If something goes wrong</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            If an incident affects a school&apos;s data, Averra notifies the school&apos;s
            designated contacts promptly, without undue delay. Timelines are set by the agreement
            and applicable law.
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}

function SubprocessorsSection() {
  return (
    <Chapter
      id="subprocessors"
      eyebrow="Subprocessors"
      title="Who helps run the platform."
      lede="The service providers Averra uses today, and what each one does. How information is processed for each school is determined during implementation."
    >
      <ul
        className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/80"
        aria-label="Subprocessors"
      >
        {SUBPROCESSORS.map((row) => (
          <li
            key={row.provider}
            className="grid gap-1 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_8rem_minmax(0,1.4fr)] sm:items-baseline sm:gap-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender">
              {row.category}
            </p>
            <p className="font-semibold tracking-tight">{row.provider}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{row.purpose}</p>
          </li>
        ))}
      </ul>
      <Reveal className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>{SUBPROCESSOR_PARAGRAPH}</p>
        <p>
          For AI services, {PROVIDER_TRAINING_SENTENCE} That configuration includes data-retention
          options to the extent available under the applicable agreement and settings.
        </p>
        <p>
          Questions about subprocessors:{" "}
          <a
            href={`mailto:${PRIVACY_EMAIL}`}
            className="font-medium text-lavender underline-offset-4 hover:underline"
          >
            {PRIVACY_EMAIL}
          </a>
        </p>
      </Reveal>
    </Chapter>
  );
}

function FaqSection() {
  return (
    <Chapter id="faq" eyebrow="For IT directors" title="Short answers before a security review.">
      <Reveal className="mt-8 max-w-3xl">
        <Accordion type="single" collapsible>
          {FAQ.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-border">
              <AccordionTrigger className="text-left text-base hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Chapter>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-tone="dark"
      className="overflow-hidden bg-navy py-24 text-on-dark sm:py-32"
      style={{
        backgroundImage:
          "radial-gradient(60% 55% at 20% 30%, color-mix(in oklab, var(--lavender) 32%, transparent), transparent 70%), radial-gradient(50% 50% at 85% 80%, color-mix(in oklab, var(--mint) 22%, transparent), transparent 70%)",
      }}
    >
      <Reveal className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="mb-4 text-sm font-medium text-mint">Contact</p>
        <h2 id="contact-title" className="text-display text-4xl sm:text-5xl">
          Ask before you hand over student data.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-on-dark/70">
          Privacy questions, security reports, and incidents go to{" "}
          <a
            href={`mailto:${PRIVACY_EMAIL}`}
            className="font-medium text-mint underline-offset-4 hover:underline"
          >
            {PRIVACY_EMAIL}
          </a>
          . Schools and authorized users can use the same address to ask about subprocessor changes.
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-on-dark/70">
          Families: contact your school first. It controls your child&apos;s records.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button variant="onDark" size="xl" asChild>
            <a href="/book">
              Book a demo
              <ArrowRight aria-hidden />
            </a>
          </Button>
          <Button
            variant="outline"
            size="xl"
            className="h-auto whitespace-normal border-on-dark/25 bg-transparent px-5 py-3 text-center text-on-dark hover:bg-on-dark/10 hover:text-on-dark"
            asChild
          >
            <a href={DOCUMENT_REQUEST_HREF}>Request our security and privacy document</a>
          </Button>
        </div>
        <p className="mx-auto mt-8 max-w-xl text-xs leading-relaxed text-on-dark/60">
          The platform is designed to support a school&apos;s own obligations. This page is not
          legal advice, and it is not a certification or attestation. Each school should have its
          own counsel review. {AGREEMENT_SENTENCE}
        </p>
      </Reveal>
    </section>
  );
}

function Chapter({
  id,
  eyebrow,
  title,
  lede,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-tone="light"
      className="border-t border-hairline py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal className="max-w-3xl">
          <p className="mb-3 text-sm font-medium text-lavender">{eyebrow}</p>
          <h2 id={`${id}-title`} className="text-display text-3xl sm:text-4xl md:text-5xl">
            {title}
          </h2>
          {lede ? (
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{lede}</p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
  className,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn("rounded-2xl border border-border bg-card/80 p-6 backdrop-blur", className)}
    >
      <div className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-lavender">
        <Icon className="size-5" aria-hidden />
      </div>
      <h3 className="mt-5 font-semibold tracking-tight">{title}</h3>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </Reveal>
  );
}
