"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { nav } from "@/data/site";
import { departments } from "@/data/departments";
import { shopOpen } from "@/data/ebooks";
import { Logo } from "./logo";
import { useCart } from "./cart";

const menuDepartments = departments.filter((d) => d.id !== "free-courses");

export function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A native dialog gives the mobile menu its focus trap, Escape key and inert page behind it.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (mobileOpen && !d.open) d.showModal();
    if (!mobileOpen && d.open) d.close();
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => setMobileOpen(false), [path]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1100px)");
    const close = () => wide.matches && setMobileOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const isActive = (href: string, menu?: boolean) =>
    href === "/" ? path === "/" : path.startsWith(href) || Boolean(menu && menuDepartments.some((d) => path === `/${d.id}`));

  return (
    <header
      className={`on-dark sticky top-0 z-50 border-b bg-navy text-ivory transition-[border-color] duration-300 ${scrolled ? "border-ivory/20" : "border-transparent"}`}
    >
      <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? "h-[4.25rem]" : "h-[5.25rem]"}`}>
        <Logo />

        <nav aria-label="Main" className="hidden min-[1100px]:block">
          <ul className="flex items-center gap-7 text-[0.9688rem]">
            {nav.map((item) =>
              item.menu ? (
                <DepartmentsMenu key={item.href} active={isActive(item.href, true)} path={path} />
              ) : (
                <li key={item.href}>
                  <Link href={item.href} aria-current={path === item.href ? "page" : undefined} className="nav-item flex min-h-11 items-center">
                    <Indicator active={isActive(item.href)}>{item.label}</Indicator>
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {shopOpen && (
            <Link href="/cart" className="relative grid size-11 place-items-center" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
              <ShoppingBag size={21} strokeWidth={1.5} aria-hidden />
              {count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-5 place-items-center bg-gold text-xs font-semibold text-navy" aria-hidden>{count}</span>
              )}
            </Link>
          )}
          <Link href="/courses" className="btn btn-primary hidden !min-h-11 !px-5 !py-2 !text-[0.9688rem] sm:inline-flex">Explore Courses</Link>
          <button
            type="button"
            className="grid size-11 place-items-center min-[1100px]:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={25} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => setMobileOpen(false)}
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-navy text-ivory backdrop:bg-navy"
      >
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-[5.25rem] flex-none items-center justify-between">
            <Logo />
            <button type="button" className="-mr-1.5 grid size-11 place-items-center" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
              <X size={25} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex-1 pb-8 pt-4" onClick={(e) => (e.target as HTMLElement).closest("a") && setMobileOpen(false)}>
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-b border-ivory/15">
                  <Link href={item.href} aria-current={path === item.href ? "page" : undefined} className={`flex min-h-[3.75rem] items-center font-display text-[1.625rem] font-semibold tracking-[-0.025em] ${isActive(item.href) ? "text-gold" : ""}`}>
                    {item.label}
                  </Link>
                  {item.menu && (
                    <ul className="mb-4 border-l border-gold/60 pl-5">
                      {menuDepartments.map((d) => (
                        <li key={d.id}>
                          <Link href={`/${d.id}`} aria-current={path === `/${d.id}` ? "page" : undefined} className="flex min-h-11 items-center text-[1.0625rem] text-ivory/85">{d.name}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/courses" className="btn btn-primary mt-8 w-full">Explore Courses <ArrowRight size={18} strokeWidth={1.75} aria-hidden /></Link>
          </nav>
        </div>
      </dialog>
    </header>
  );
}

function Indicator({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span className="relative py-1">
      {children}
      <span aria-hidden className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ease-out [.nav-item:hover_&]:scale-x-100 ${active ? "scale-x-100" : "scale-x-0"}`} />
    </span>
  );
}

function DepartmentsMenu({ active, path }: { active: boolean; path: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const hover = useCallback((next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), next ? 60 : 180);
  }, []);

  const close = () => { clearTimeout(timer.current); setOpen(false); };

  useEffect(() => { clearTimeout(timer.current); setOpen(false); }, [path]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  return (
    <li
      ref={root}
      className="relative"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) { setOpen(false); button.current?.focus(); }
      }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="departments-menu"
        onClick={(e) => {
          clearTimeout(timer.current);
          // A mouse has already opened the menu by hovering, so a click must not close it again.
          setOpen((o) => (e.detail > 0 && window.matchMedia("(hover: hover)").matches ? true : !o));
        }}
        className="nav-item flex min-h-11 items-center gap-1.5"
      >
        <Indicator active={active}>Departments</Indicator>
        <ChevronDown size={16} strokeWidth={1.75} aria-hidden className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id="departments-menu"
        className={`absolute left-1/2 top-full w-[27rem] -translate-x-1/2 pt-3 transition-[opacity,translate,visibility] duration-300 ease-out ${open ? "visible opacity-100" : "invisible translate-y-2 opacity-0"}`}
      >
        <div className="border-t-2 border-gold bg-ivory p-3 text-navy shadow-[0_30px_60px_-20px_rgb(24_40_59/0.6)] [--focus:var(--color-teal)]">
          <ul>
            {menuDepartments.map((d) => (
              <li key={d.id}>
                <Link href={`/${d.id}`} aria-current={path === `/${d.id}` ? "page" : undefined} onClick={close} className="group block px-4 py-3.5 transition-colors hover:bg-navy/6">
                  <span className="t-item underline-draw">{d.name}</span>
                  <span className="t-small mt-1 block text-navy/75">{d.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/departments" onClick={close} className="link t-small mt-1 border-t border-navy/15 px-4 pb-2 pt-4 !flex">
            <span>See all departments</span><ArrowRight size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
      </div>
    </li>
  );
}
