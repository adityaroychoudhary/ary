"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ThemeToggle } from "../providers/ThemeToggle";

const links = [
  { href: "/", label: "Main" },
  { href: "/projects", label: "Projects" },
  { href: "/personal", label: "Personal" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex w-full items-center justify-between">
      <div className="flex gap-1">
        {links.map(({ href, label }, index) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Fragment key={href}>
              <Link
                href={href}
                className={`transition-colors hover:text-(--sd) ${
                  isActive ? "underline underline-offset-[1.5px]" : ""
                }`}
              >
                {label}
              </Link>
              {index < links.length - 1 && <span aria-hidden="true">{"/"}</span>}
            </Fragment>
          );
        })}
      </div>
      <ThemeToggle />
    </nav>
  );
}
