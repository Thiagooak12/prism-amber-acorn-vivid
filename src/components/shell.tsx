import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Menu, PenLine, Search, Timer, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { allLessons, materias, searchContent } from "@/data/catalog";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";

const principal = [
  { href: "/", label: "Início" },
  { href: "/plano", label: "Plano" },
  { href: "/questoes", label: "Questões" },
  { href: "/simulado", label: "Simulado" },
  { href: "/discursiva", label: "Discursiva" },
] as const;

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOn, setSearchOn] = useState(false);
  const read = useProgress((state) => state.read);
  const total = allLessons().length;
  const done = read.length;

  useEffect(() => {
    void useProgress.persist.rehydrate();
  }, []);

  useEffect(() => {
    setMenu(false);
    setSearchOn(false);
  }, [pathname]);

  const results = useMemo(() => (searchOn ? searchContent(query) : []), [query, searchOn]);

  const nav = (
    <nav className="flex flex-col gap-6">
      <div>
        <p className="px-3 text-xs font-semibold tracking-widest text-muted uppercase">Caderno</p>
        <ul className="mt-2">
          {principal.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className={cn(
                  "block px-3 py-2 text-base",
                  isCurrent(pathname, item.href) ? "bg-primary-soft font-semibold text-primary" : "text-ink",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="px-3 text-xs font-semibold tracking-widest text-muted uppercase">Básicos</p>
        <ul className="mt-2">
          {materias
            .filter((item) => item.group === "basico")
            .map((item) => (
              <li key={item.id}>
                <Link
                  to="/materia/$id"
                  params={{ id: item.id }}
                  className={cn(
                    "block px-3 py-2",
                    pathname.includes(`/materia/${item.id}`) || pathname.includes(`/aula/${item.id}`)
                      ? "bg-primary-soft font-semibold text-primary"
                      : "text-ink",
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
        </ul>
      </div>
      <div>
        <p className="px-3 text-xs font-semibold tracking-widest text-muted uppercase">Específicos</p>
        <ul className="mt-2">
          {materias
            .filter((item) => item.group === "especifico")
            .map((item) => (
              <li key={item.id}>
                <Link
                  to="/materia/$id"
                  params={{ id: item.id }}
                  className={cn(
                    "block px-3 py-2",
                    pathname.includes(`/materia/${item.id}`) || pathname.includes(`/aula/${item.id}`)
                      ? "bg-primary-soft font-semibold text-primary"
                      : "text-ink",
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="grid size-11 place-items-center border border-line bg-card lg:hidden"
            onClick={() => setMenu(true)}
            aria-label="Abrir índice"
          >
            <Menu className="size-5" />
          </button>
          <Link to="/" className="min-w-0 leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-tight">Apostila 202</span>
            <span className="block truncate text-xs text-muted">Técnico em Informática · CRF-MG</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              className="grid size-11 place-items-center border border-line bg-card"
              onClick={() => setSearchOn(true)}
              aria-label="Buscar na apostila"
            >
              <Search className="size-5" />
            </button>
            <p className="hidden text-right sm:block">
              <span className="block text-xs tracking-wide text-muted uppercase">Lidas</span>
              <span className="font-semibold tabular-nums text-primary">
                {done}/{total}
              </span>
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl lg:grid-cols-[16rem_1fr]">
        <aside className="sticky top-[4.25rem] hidden h-[calc(100vh-4.25rem)] overflow-y-auto border-r border-line py-6 pr-3 lg:block">
          {nav}
        </aside>
        <main className="min-w-0 px-4 py-6 pb-24 sm:px-6 lg:pb-10">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-card lg:hidden">
        <Link to="/" className={cn("flex flex-col items-center gap-1 py-2 text-xs", pathname === "/" && "text-primary")}>
          <BookOpen className="size-5" />
          Início
        </Link>
        <button type="button" className="flex flex-col items-center gap-1 py-2 text-xs" onClick={() => setMenu(true)}>
          <Menu className="size-5" />
          Índice
        </button>
        <Link
          to="/questoes"
          search={{ materia: "todas", q: "" }}
          className={cn("flex flex-col items-center gap-1 py-2 text-xs", pathname.startsWith("/questoes") && "text-primary")}
        >
          <PenLine className="size-5" />
          Questões
        </Link>
        <Link
          to="/simulado"
          className={cn("flex flex-col items-center gap-1 py-2 text-xs", pathname.startsWith("/simulado") && "text-primary")}
        >
          <Timer className="size-5" />
          Simulado
        </Link>
      </nav>

      {menu ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Fechar índice" onClick={() => setMenu(false)} />
          <div className="absolute inset-y-0 left-0 w-[min(20rem,88vw)] overflow-y-auto bg-paper p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-serif text-xl font-semibold">Índice</p>
              <button type="button" className="grid size-11 place-items-center" onClick={() => setMenu(false)} aria-label="Fechar">
                <X className="size-5" />
              </button>
            </div>
            {nav}
          </div>
        </div>
      ) : null}

      {searchOn ? (
        <div className="fixed inset-0 z-50">
          <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Fechar busca" onClick={() => setSearchOn(false)} />
          <div className="relative mx-auto mt-16 w-[min(40rem,calc(100%-2rem))] border border-line bg-card p-4">
            <label className="text-xs font-semibold tracking-wide text-muted uppercase" htmlFor="busca">
              Buscar aula ou questão
            </label>
            <input
              id="busca"
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="crase, VLAN, backup, CFF 724…"
              className="mt-2 w-full border border-line bg-paper px-3 py-3 text-ink outline-none focus:border-primary"
            />
            <ul className="mt-3 max-h-[50vh] overflow-y-auto">
              {query.trim().length >= 2 && results.length === 0 ? (
                <li className="px-1 py-3 text-muted">Nada com esse termo.</li>
              ) : null}
              {results.map((item) => (
                <li key={item.kind === "aula" ? `${item.materiaId}-${item.aulaId}` : item.id}>
                  {item.kind === "aula" ? (
                    <Link
                      to="/aula/$materiaId/$aulaId"
                      params={{ materiaId: item.materiaId, aulaId: item.aulaId }}
                      className="block border-t border-line px-1 py-3"
                    >
                      <span className="text-xs font-semibold tracking-wide text-primary uppercase">{item.kicker}</span>
                      <span className="block text-pretty">{item.title}</span>
                    </Link>
                  ) : (
                    <Link
                      to="/questoes"
                      search={{ materia: "todas", q: item.id }}
                      className="block border-t border-line px-1 py-3"
                    >
                      <span className="text-xs font-semibold tracking-wide text-primary uppercase">{item.kicker}</span>
                      <span className="block text-pretty">{item.title}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
