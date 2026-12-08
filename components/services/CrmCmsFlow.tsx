"use client";

import { useState } from "react";
import { Bell, Database, FileText, Globe, Mail, RefreshCw, Sparkles, UserRound } from "lucide-react";

type Node = { id: string; label: string; I: typeof Globe };

const nodes: Node[] = [
  { id: "web", label: "Website", I: Globe },
  { id: "ai", label: "AI step", I: Sparkles },
  { id: "crm", label: "CRM", I: Database },
  { id: "cms", label: "CMS", I: FileText },
  { id: "team", label: "Your team", I: UserRound },
  { id: "email", label: "Email", I: Mail },
];

const examples: { title: string; desc: string; path: string[] }[] = [
  {
    title: "Website enquiries into your CRM",
    desc: "A visitor fills in your contact form. The enquiry is summarised, a contact and deal are created in the CRM, and the right person is notified.",
    path: ["web", "ai", "crm", "team"],
  },
  {
    title: "Customer details kept in sync",
    desc: "When a customer's details change in one system, the update flows to the others, so nobody works from out-of-date information.",
    path: ["crm", "cms", "email"],
  },
  {
    title: "Automatic lead follow-up",
    desc: "New leads receive a timely, personalised follow-up email, and reminders are created for your team if there's no reply.",
    path: ["crm", "ai", "email", "team"],
  },
  {
    title: "Content and customer data together",
    desc: "Products, events or listings managed in your CMS stay connected to the customers interested in them in your CRM.",
    path: ["cms", "crm", "team"],
  },
  {
    title: "Actions triggered by website activity",
    desc: "A download, booking or form submission on your website triggers the next step automatically: tagging, tasks or tailored emails.",
    path: ["web", "crm", "email"],
  },
];

/** Interactive CRM + CMS integration diagram: pick an example to see how information flows. */
export function CrmCmsFlow() {
  const [i, setI] = useState(0);
  const ex = examples[i];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div role="tablist" aria-label="Integration examples" className="lg:col-span-5">
        {examples.map((e, k) => (
          <button
            key={e.title}
            role="tab"
            type="button"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`block w-full border-b border-white/15 py-5 text-left transition-colors duration-300 first:border-t ${
              k === i ? "text-white" : "text-white/50 hover:text-white/80"
            }`}
          >
            <span className="font-serif text-[1.6rem] leading-tight">{e.title}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="lg:col-span-6 lg:col-start-7">
        <div className="rounded-lg border border-white/15 bg-white/[0.04] p-6 md:p-10">
          <ol className="flex flex-wrap items-center gap-3" aria-label="Workflow steps">
            {ex.path.map((id, k) => {
              const n = nodes.find((x) => x.id === id)!;
              return (
                <li key={`${i}-${id}`} className="flex items-center gap-3 animate-fade-up" style={{ animationDelay: `${k * 120}ms` }}>
                  <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-burgundy">
                    <n.I className="h-4 w-4" aria-hidden="true" />
                    {n.label}
                  </span>
                  {k < ex.path.length - 1 && <RefreshCw className="h-3.5 w-3.5 rotate-90 text-gold" aria-hidden="true" />}
                </li>
              );
            })}
          </ol>
          <p key={i} className="mt-8 text-lede text-white/80 animate-fade-up">
            {ex.desc}
          </p>
          <p className="mt-8 flex items-center gap-2 text-sm text-white/55">
            <Bell className="h-4 w-4" aria-hidden="true" /> People stay in control: automations notify, people decide.
          </p>
        </div>
      </div>
    </div>
  );
}
