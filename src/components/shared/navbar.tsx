"use client";

import { ThemeSwitcher } from "@/components/ui/kibo-ui/theme-switcher";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/consts";
import Link from "next/link";
import { PrivacyModal } from "@/components/shared/privacy-modal";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="flex justify-between py-3 mx-1 rounded-3xl border border-border my-1">
      <ul className="flex gap-6 ml-3 font-sans font-medium tracking-tighter">
        {NAV_LINKS.map((link) => (
          <li
            key={link.href}
            className={pathname === link.href ? "text-primary underline" : ""}
          >
            {link.href === "/privacy" ? (
              <PrivacyModal>
                <button className="hover:text-primary transition-colors">
                  {link.label}
                </button>
              </PrivacyModal>
            ) : (
              <Link href={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
      <div className="w-20 mr-3">
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
