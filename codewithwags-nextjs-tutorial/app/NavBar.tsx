"use client";

import classNames from "classnames";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavBar = () => {
  const currPath = usePathname();

  const links = [
    { label: "Dashboard", href: "/" },
    { label: "Gear", href: "/gear" },
  ];

  return (
    <nav className="flex space-x-6 border-b px-5 h-14 items-center">
      <Link href={"/"}>Logo</Link>
      <ul className="flex space-x-6 grow">
        {links.map((link) => {
          return (
            <Link
              key={link.href}
              href={link.href}
              className={classNames({
                "text-black": link.href === currPath,
                "text-zinc-500": link.href !== currPath,
                "hover:text-cyan-400 transition-colors": true,
              })}
            >
              {link.label}
            </Link>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavBar;
