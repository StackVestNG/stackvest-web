"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ROLES, type Role } from "@/content/careers/roles";
import { applyHref } from "./apply-href";

const ALL = "All";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";

function RoleCard({ role }: { readonly role: Role }) {
  const { slug, title, type, location, description } = role;

  return (
    <Link
      href={`/careers/${slug}`}
      className={`group flex h-full flex-col rounded-3xl bg-[#f5f5f5] p-6 transition-colors hover:bg-brand-mist md:p-10 ${FOCUS_RING}`}
    >
      <span className="flex items-start justify-between gap-6">
        <span>
          <span className="block text-2xl font-semibold tracking-tight md:text-3xl">
            {title}
          </span>
          <span className="mt-2 block text-lg text-brand-dark/70">{type}</span>
        </span>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-footer text-white transition-colors group-hover:bg-brand group-hover:text-brand-dark md:size-14">
          <ArrowUpRight aria-hidden="true" className="size-5" />
          <span className="sr-only">See the full role</span>
        </span>
      </span>
      <span className="mt-6 block border-t border-brand-dark/10 pt-6 text-pretty text-lg text-brand-dark/75">
        {description}
      </span>
      <span className="mt-auto flex items-center gap-2 pt-6 font-medium">
        <MapPin aria-hidden="true" className="size-5" />
        {location}
      </span>
    </Link>
  );
}

/** Team filters and the list of open roles. */
export function OpenRoles() {
  const [selected, setSelected] = useState(ALL);

  const teams = [ALL, ...new Set(ROLES.map((role) => role.team))];
  const shown =
    selected === ALL ? ROLES : ROLES.filter((role) => role.team === selected);

  return (
    <section
      id="open-roles"
      aria-labelledby="open-roles-heading"
      data-background="light"
      className="bg-white pb-28 md:pb-40"
    >
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <h2
          id="open-roles-heading"
          className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-6xl"
        >
          Our open roles
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-brand-dark/75">
          Don’t see the right role? We’d still love to hear from you.
        </p>
        <a
          href={applyHref("Open application")}
          className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-footer px-6 py-3.5 font-medium text-white transition-colors hover:bg-brand hover:text-brand-dark ${FOCUS_RING}`}
        >
          <Mail aria-hidden="true" className="size-4" />
          Send us your CV
        </a>

        <div
          role="group"
          aria-label="Filter roles by team"
          className="-mx-6 mt-14 flex gap-8 overflow-x-auto border-b border-brand-dark/10 px-6 sm:mx-auto sm:w-fit sm:px-0 md:mt-20"
        >
          {teams.map((team) => (
            <button
              key={team}
              type="button"
              aria-pressed={selected === team}
              onClick={() => setSelected(team)}
              className={`-mb-px shrink-0 cursor-pointer border-b-2 border-transparent px-1 pb-4 text-lg font-medium text-brand-dark/60 transition-colors hover:text-brand-dark aria-pressed:border-brand-dark aria-pressed:text-brand-dark ${FOCUS_RING}`}
            >
              {team}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">
          Showing {shown.length} {shown.length === 1 ? "role" : "roles"}
        </p>

        <ul className="mt-12 grid gap-6 text-left md:grid-cols-2">
          {shown.map((role) => (
            <li key={role.slug}>
              <RoleCard role={role} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
