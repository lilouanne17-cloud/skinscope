"use client";

import { ArrowLeft, ArrowRight, Check, LockOpen, X, type LucideIcon } from "lucide-react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { INGREDIENTS } from "@/data/ingredients";
import { PRODUCTS } from "@/data/products";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { PLANS, type PlanId } from "@/lib/plans";
import { eur, monthlyCost } from "@/lib/pricing";
import { buildRoutine, ESSENTIAL_STEPS } from "@/lib/routine";
import type { Concern, Profile, SkinType } from "@/lib/types";
import { useProfile } from "./ProfileProvider";
import { LockedLine, LockedPick } from "./Locked";
import { useAccount } from "./AccountProvider";
import { ProductThumb } from "./ui";
import { PlanPicker } from "./PlanPicker";
import { Welcome } from "./Welcome";
import { HoldToSign } from "./HoldToSign";
import { OwnedPicker, OwnedReview } from "./OwnedProducts";
import { CONCERN_INFO, SKIN_INFO } from "./choices";
import { haptic } from "@/lib/haptic";

type Life = "stress" | "sommeil" | "alimentation" | "hormones" | "soleil" | "ville" | "sport" | "tabac" | "climat";

interface Answers {
  lifestyle: Life[];
  knows?: "oui" | "non";
  skin?: SkinType;
  /** Petit test quand on ne connaît pas son type de peau */
  t_soir?: "partout" | "zoneT" | "tiraille" | "rien";
  t_lavage?: "tiraille" | "confort" | "brille";
  t_pores?: "partout" | "nez" | "peu";
  t_reac?: "souvent" | "parfois" | "rarement";
  concerns: Concern[];
  age?: string;
  products?: "peu" | "moyen" | "beaucoup";
  budget?: number;
  special: ("grossesse" | "parfum")[];
  /** Produits du catalogue déjà utilisés (slugs) */
  owned: string[];
}

interface Option<T> {
  value: T;
  label: string;
  hint?: string;
  icon?: LucideIcon;
}

interface Step {
  id: string;
  title: string;
  subtitle?: string;
  multi?: boolean;
  max?: number;
  options: Option<string>[];
  show?: (a: Answers) => boolean;
}

const STEPS: Step[] = [
  {
    id: "concerns",
    title: "Que voulez-vous traiter en priorité ?",
    subtitle: "Jusqu'à 3 choix.",
    multi: true,
    max: 3,
    options: (Object.keys(CONCERNS) as Concern[]).map((c) => ({ value: c, label: CONCERNS[c], icon: CONCERN_INFO[c].icon })),
  },
  {
    id: "knows",
    title: "Connaissez-vous votre type de peau ?",
    options: [
      { value: "oui", label: "Oui, je le connais" },
      { value: "non", label: "Non, ou je ne suis pas sûre", hint: "Quatre questions rapides pour le trouver" },
    ],
  },
  {
    id: "skin",
    title: "Quel est votre type de peau ?",
    show: (a) => a.knows === "oui",
    options: (Object.keys(SKIN_TYPES) as SkinType[]).map((t) => ({ value: t, label: SKIN_TYPES[t], icon: SKIN_INFO[t].icon, hint: SKIN_INFO[t].hint })),
  },
  {
    id: "t_soir",
    title: "En fin de journée, sans rien appliquer, votre peau…",
    show: (a) => a.knows === "non",
    options: [
      { value: "partout", label: "Brille sur tout le visage" },
      { value: "zoneT", label: "Brille sur le front, le nez et le menton" },
      { value: "tiraille", label: "Tiraille ou pèle par endroits" },
      { value: "rien", label: "Rien de particulier, elle est confortable" },
    ],
  },
  {
    id: "t_lavage",
    title: "Juste après la toilette, sans crème, votre peau…",
    show: (a) => a.knows === "non",
    options: [
      { value: "tiraille", label: "Tiraille, j'ai besoin d'une crème tout de suite" },
      { value: "confort", label: "Reste confortable" },
      { value: "brille", label: "Recommence vite à briller" },
    ],
  },
  {
    id: "t_pores",
    title: "Vos pores, dans le miroir…",
    show: (a) => a.knows === "non",
    options: [
      { value: "partout", label: "Se voient sur tout le visage" },
      { value: "nez", label: "Se voient surtout sur le nez, le front et le menton" },
      { value: "peu", label: "Se voient à peine" },
    ],
  },
  {
    id: "t_reac",
    title: "Votre peau rougit, chauffe ou picote…",
    subtitle: "Avec un nouveau produit, le froid, l'eau calcaire…",
    show: (a) => a.knows === "non",
    options: [
      { value: "souvent", label: "Souvent" },
      { value: "parfois", label: "Parfois" },
      { value: "rarement", label: "Rarement ou jamais" },
    ],
  },
  {
    id: "age",
    title: "Quel âge avez-vous ?",
    subtitle: "Les besoins de la peau évoluent avec le temps.",
    options: [
      { value: "-25", label: "Moins de 25 ans" },
      { value: "25-34", label: "25 – 34 ans" },
      { value: "35-44", label: "35 – 44 ans" },
      { value: "45+", label: "45 ans et plus" },
    ],
  },
  {
    id: "lifestyle",
    title: "Ces derniers temps, qu'est-ce qui pourrait jouer sur votre peau ?",
    subtitle: "Plusieurs choix possibles. Ces réponses restent sur votre appareil.",
    multi: true,
    options: [
      { value: "stress", label: "Une période de stress" },
      { value: "sommeil", label: "Je manque de sommeil" },
      { value: "alimentation", label: "Mon alimentation est déséquilibrée" },
      { value: "hormones", label: "Un changement hormonal", hint: "Cycle, contraception, grossesse, ménopause" },
      { value: "soleil", label: "Je suis souvent au soleil" },
      { value: "ville", label: "Je vis en ville", hint: "Pollution, air sec des bureaux" },
      { value: "sport", label: "Je fais beaucoup de sport" },
      { value: "tabac", label: "Je fume" },
      { value: "climat", label: "Changement de climat ou de saison" },
    ],
  },
  {
    id: "products",
    title: "Combien de produits utilisez-vous en ce moment ?",
    options: [
      { value: "peu", label: "0 à 2", hint: "Je débute" },
      { value: "moyen", label: "3 à 5", hint: "J'ai une petite routine" },
      { value: "beaucoup", label: "6 ou plus", hint: "Ma salle de bain déborde" },
    ],
  },
  {
    id: "owned",
    title: "Quels produits utilisez-vous déjà ?",
    subtitle: "On vous dira lesquels garder. S'ils vous conviennent, on les intègre à votre routine.",
    options: [],
  },
  {
    id: "budget",
    title: "Combien voulez-vous dépenser par mois en soins visage ?",
    subtitle: "On construira votre routine sans jamais dépasser ce montant.",
    options: [
      { value: "12", label: "Moins de 15 €" },
      { value: "25", label: "15 – 30 €" },
      { value: "45", label: "30 – 60 €" },
      { value: "80", label: "Plus de 60 €" },
    ],
  },
  {
    id: "special",
    title: "Une situation particulière ?",
    multi: true,
    options: [
      { value: "grossesse", label: "Enceinte ou allaitante", hint: "On exclut les actifs déconseillés" },
      { value: "parfum", label: "Je réagis au parfum", hint: "On exclut parfums et allergènes" },
    ],
  },
];

// Conseils simples selon le mode de vie et l'âge (jamais un avis médical)
const LIFE_TIPS: Record<Life, { title: string; text: string }> = {
  stress: { title: "Stress", text: "Le stress peut accentuer imperfections et rougeurs. Gardez une routine courte et douce plutôt que d'ajouter des actifs." },
  sommeil: { title: "Sommeil", text: "Le manque de sommeil se voit sur le teint et le contour des yeux. Misez sur l'hydratation le soir et, si possible, des heures de coucher régulières." },
  alimentation: { title: "Alimentation", text: "La peau suit souvent l'assiette. Buvez régulièrement et pensez fruits, légumes et bonnes graisses (poissons gras, noix, huile d'olive)." },
  hormones: { title: "Hormones", text: "Cycle, contraception, grossesse ou ménopause font varier le sébum et la sensibilité. Ajustez par petites touches selon les périodes, sans tout changer d'un coup." },
  soleil: { title: "Soleil", text: "Une protection SPF 30 minimum chaque matin, à renouveler toutes les deux heures dehors. C'est le geste le plus efficace contre les taches et les rides." },
  ville: { title: "Ville", text: "Pollution et air sec des bureaux fragilisent la barrière de la peau. Un nettoyage doux le soir et un hydratant aux céramides aident." },
  sport: { title: "Sport", text: "Rincez la peau après l'effort et évitez les crèmes riches juste avant : la transpiration sous une texture épaisse favorise les boutons." },
  tabac: { title: "Tabac", text: "Le tabac ternit le teint. Un antioxydant le matin, comme la vitamine C, et un SPF limitent les dégâts." },
  climat: { title: "Climat", text: "Adaptez la texture de votre hydratant : plus riche au froid ou en altitude, plus légère quand il fait chaud et humide." },
};
const AGE_TIPS: Record<string, string> = {
  "-25": "Avant 25 ans, une routine simple suffit : nettoyant doux, hydratant et protection solaire.",
  "25-34": "Entre 25 et 34 ans, c'est le bon moment pour ajouter un antioxydant le matin, et si besoin un rétinoïde doux le soir (hors grossesse).",
  "35-44": "Après 35 ans, le rétinol le soir et la vitamine C le matin sont parmi les actifs les mieux étudiés (rétinol à éviter pendant la grossesse).",
  "45+": "Après 45 ans, la peau a besoin de plus de confort : céramides, acide hyaluronique, et toujours un SPF le matin.",
};

const LOADING = ["Analyse de votre type de peau…", `Comparaison de ${PRODUCTS.length} produits…`, "Optimisation de votre budget…", "Préparation de vos recommandations…"];

/** Type de peau déduit du petit test (4 questions). */
function deduceSkin(a: Answers): SkinType {
  if (a.t_reac === "souvent") return "sensible";
  let gras = 0, zone = 0, sec = 0;
  if (a.t_soir === "partout") gras += 2;
  if (a.t_soir === "zoneT") zone += 2;
  if (a.t_soir === "tiraille") sec += 2;
  if (a.t_lavage === "brille") gras += 1;
  if (a.t_lavage === "tiraille") sec += 1;
  if (a.t_pores === "partout") gras += 1;
  if (a.t_pores === "nez") zone += 1;
  if (gras >= 2 && gras > zone && gras >= sec) return "grasse";
  if (zone >= 2 && zone >= sec) return "mixte";
  if (sec >= 2) return "seche";
  if (gras >= 2) return "grasse";
  return "normale";
}

function a_skin(a: Answers): SkinType {
  return a.knows === "oui" && a.skin ? a.skin : deduceSkin(a);
}

/** « a, b et c » */
function listFr(xs: string[]): string {
  return xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} et ${xs[xs.length - 1]}`;
}

function recommend(a: Answers): PlanId {
  return a.budget === 0 ? "gratuit" : "premium";
}

export function Quiz() {
  const router = useRouter();
  const { setProfile, isSet } = useProfile();
  const [answers, setAnswers] = useState<Answers>({ concerns: [], special: [], lifestyle: [], owned: [] });
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<"intro" | "quiz" | "engage" | "loading" | "result">("intro");
  const [loadStep, setLoadStep] = useState(0);

  const steps = STEPS.filter((s) => !s.show || s.show(answers));
  const step = steps[idx];
  const progress = phase === "quiz" ? (idx / steps.length) * 100 : 100;

  const value = (id: string): string | string[] | undefined => {
    const v = (answers as unknown as Record<string, unknown>)[id];
    return typeof v === "number" ? String(v) : (v as string | string[] | undefined);
  };

  const next = () => {
    if (idx + 1 < steps.length) setIdx(idx + 1);
    else setPhase("engage");
  };

  const choose = (opt: string) => {
    if (step.multi) {
      const cur = (value(step.id) as string[]) ?? [];
      const nextVal = cur.includes(opt) ? cur.filter((x) => x !== opt) : step.max && cur.length >= step.max ? cur : [...cur, opt];
      setAnswers({ ...answers, [step.id]: nextVal });
      return;
    }
    const v = step.id === "budget" ? Number(opt) : opt;
    const updated = { ...answers, [step.id]: v } as Answers;
    if (step.id === "knows") {
      if (opt === "oui") delete updated.t_soir, delete updated.t_lavage, delete updated.t_pores, delete updated.t_reac;
      else delete updated.skin;
    }
    setAnswers(updated);
    // L'étape « test de peau » peut apparaître : on recalcule la liste avant d'avancer.
    const newSteps = STEPS.filter((s) => !s.show || s.show(updated));
    setTimeout(() => (idx + 1 < newSteps.length ? setIdx(idx + 1) : setPhase("engage")), 180);
  };

  // L'en-tête se pose en blanc sur le fond noir (accueil, questions, résultat)
  useEffect(() => {
    document.documentElement.dataset.hero = "dark";
  }, []);
  useEffect(() => () => void delete document.documentElement.dataset.hero, []);

  // Légère vibration à chaque bouton ou lien touché sur l'accueil et dans le questionnaire
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("button, a, [role=button]");
      if (el && !(el as HTMLButtonElement).disabled && !el.closest("[data-hold]")) haptic();
    };
    document.addEventListener("click", on, true);
    return () => document.removeEventListener("click", on, true);
  }, []);

  useEffect(() => {
    if (phase !== "loading") return;
    setLoadStep(0);
    const t = setInterval(() => setLoadStep((s) => s + 1), 750);
    const done = setTimeout(() => setPhase("result"), 750 * LOADING.length + 200);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, [phase]);

  if (phase === "intro") {
    return (
      <Welcome
        onStart={() => {
          setPhase("quiz");
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  if (phase === "engage") {
    const skin = a_skin(answers);
    const concerns = answers.concerns.map((c) => CONCERNS[c].toLowerCase());
    const concernText = concerns.length ? `${concerns.length > 1 ? "Mes priorités" : "Ma priorité"} : ${listFr(concerns)}.` : "Je veux garder une peau en bonne santé.";
    return (
      <Stage>
        <div className="mx-auto flex min-h-[72dvh] max-w-xl flex-col">
          <button onClick={() => setPhase("quiz")} className="-ml-2 flex items-center gap-1 self-start px-2 py-3 text-sm text-white/60 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />Retour
          </button>
          <p className="fade-up mt-6 text-[0.8rem] font-medium uppercase tracking-[0.18em] text-blush-200">Mon engagement</p>
          <h1 className="fade-up mt-3 font-serif text-[2.1rem] leading-[1.08] tracking-tight [animation-delay:.05s] sm:text-5xl">
            Je m&apos;engage à donner à ma peau <em className="text-blush-200">les produits dont elle a vraiment besoin.</em>
          </h1>
          <div className="fade-up mt-6 space-y-3 text-lg leading-relaxed text-white/75 [animation-delay:.12s]">
            <p>
              {answers.knows === "oui" ? `Je prends soin de ma peau ${SKIN_TYPES[skin].toLowerCase()}.` : "J'apprends à connaître ma peau."} {concernText}
            </p>
            <p>Je laisse à ma routine le temps d&apos;agir : quatre semaines au moins.</p>
          </div>
          <div className="fade-up mt-12 [animation-delay:.2s]">
            <HoldToSign onDone={() => setPhase("loading")} />
          </div>
        </div>
      </Stage>
    );
  }

  if (phase === "loading") {
    return (
      <Stage>
        <div className="mx-auto flex min-h-[70dvh] max-w-md flex-col items-center justify-center text-center">
          <div className="relative mb-10 h-28 w-28">
            <span className="pulse-ring absolute inset-0 rounded-full ring-1 ring-blush-200/40" />
            <span className="pulse-ring absolute inset-0 rounded-full ring-1 ring-blush-200/40 [animation-delay:.8s]" />
            <span className="absolute inset-5 animate-spin rounded-full border-2 border-white/10 border-t-blush-200 [animation-duration:1.4s]" />
          </div>
          <p className="text-[0.8rem] font-medium uppercase tracking-[0.18em] text-blush-200">Analyse en cours</p>
          <ul className="mt-5 space-y-3">
            {LOADING.map((l, i) => (
              <li key={l} className={`flex items-center justify-center gap-2 transition duration-500 ${i < loadStep ? "text-white/60" : i === loadStep ? "font-serif text-xl text-white" : "text-white/25"}`}>
                {i < loadStep && <Check className="h-4 w-4 text-blush-200" />}
                {l}
              </li>
            ))}
          </ul>
        </div>
      </Stage>
    );
  }

  if (phase === "result") {
    return (
      <Result
        answers={answers}
        onRestart={() => {
          setAnswers({ concerns: [], special: [], lifestyle: [], owned: [] });
          setIdx(0);
          setPhase("quiz");
        }}
        onChoose={(plan, cycle, profile) => {
          setProfile(profile);
          router.push(`/abonnement?plan=${plan}&cycle=${cycle}`);
        }}
      />
    );
  }

  const selected = value(step.id);
  return (
    <Stage>
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between text-sm text-white/60">
          <button onClick={() => setIdx(Math.max(0, idx - 1))} className={`-ml-2 flex items-center gap-1 px-2 py-3 transition hover:text-white ${idx === 0 ? "invisible" : ""}`}>
            <ArrowLeft className="h-4 w-4" />Retour
          </button>
          <span className="tabular-nums">{idx + 1} / {steps.length}</span>
        </div>
        {/* Progression : un trait par question */}
        <div className="mt-1 flex gap-1.5" aria-hidden>
          {steps.map((s, i) => (
            <span key={s.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/12">
              <span className="block h-full rounded-full bg-blush-200 transition-[width] duration-500 ease-out" style={{ width: i < idx ? "100%" : i === idx ? "35%" : "0%" }} />
            </span>
          ))}
        </div>

        <div key={step.id} className="mt-10 sm:mt-14">
          <p className="fade-up text-[0.8rem] font-medium uppercase tracking-[0.18em] text-blush-200">
            {idx === 0 ? "Diagnostic gratuit · 2 minutes" : `Question ${idx + 1}`}
          </p>
          <h1 className="fade-up mt-3 font-serif text-[2.1rem] leading-[1.08] tracking-tight [animation-delay:.05s] sm:text-5xl">{step.title}</h1>
          {step.subtitle && <p className="fade-up mt-3 text-white/60 [animation-delay:.1s]">{step.subtitle}</p>}

          {step.id === "owned" && (
            <OwnedPicker value={answers.owned} onChange={(owned) => setAnswers({ ...answers, owned })} onNext={next} />
          )}

          <div className="mt-8 space-y-2.5 [perspective:900px]">
            {step.options.map((o, i) => {
              const on = Array.isArray(selected) ? selected.includes(o.value) : selected === o.value;
              return (
                <button
                  key={o.value}
                  onClick={() => choose(o.value)}
                  className={`card-in group flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-left ring-1 transition duration-300 active:scale-[.98] ${
                    on ? "bg-white text-noir ring-white" : "bg-white/[0.045] text-white ring-white/10 hover:bg-white/[0.08] hover:ring-white/30"
                  }`}
                  style={{ animationDelay: `${0.12 + i * 0.06}s` }}
                >
                  {o.icon && (
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${on ? "bg-blush-100 text-blush-700" : "bg-white/10 text-blush-200"}`}>
                      <o.icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                  )}
                  <span className="flex-1">
                    <span className="block font-medium">{o.label}</span>
                    {o.hint && <span className={`block text-sm ${on ? "text-stone-500" : "text-white/50"}`}>{o.hint}</span>}
                  </span>
                  {step.multi ? (
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ring-1 ${on ? "bg-noir text-white ring-noir" : "ring-white/30"}`}>
                      {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                  ) : (
                    <ArrowRight className={`h-4 w-4 shrink-0 transition ${on ? "text-noir" : "text-white/0 group-hover:translate-x-0.5 group-hover:text-white/60"}`} />
                  )}
                </button>
              );
            })}
          </div>

          {step.multi && (
            <button onClick={next} className="btn mt-6 w-full bg-white py-4! text-base! text-noir hover:bg-blush-100">
              {(selected as string[] | undefined)?.length ? "Continuer" : step.id === "special" ? "Aucune, continuer" : step.id === "lifestyle" ? "Rien de particulier" : "Passer"}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-4 gap-y-1 text-center text-sm text-white/45">
          {isSet && <Link href="/produits" className="py-2 hover:text-white">Accéder directement à mon espace</Link>}
          <Link href="/produits" className="inline-block py-2 hover:text-white">Voir les produits sans le questionnaire</Link>
        </div>
      </div>
    </Stage>
  );
}

/** Fond noir plein écran, comme le haut de l'accueil. */
function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="bleed grain relative isolate -mb-8 -mt-8 min-h-[100dvh] overflow-hidden bg-noir px-4 pb-16 pt-24 text-white sm:pt-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_50%_100%,rgba(239,210,229,.16)_0%,rgba(58,37,51,0)_70%)]" />
      {children}
    </div>
  );
}

function Result({
  answers: a,
  onRestart,
  onChoose,
}: {
  answers: Answers;
  onRestart: () => void;
  onChoose: (plan: PlanId, cycle: "mensuel" | "annuel", profile: Profile) => void;
}) {
  const skin: SkinType = a_skin(a);
  const budget = a.budget ?? 25;
  const profile: Profile = { skinType: skin, concerns: a.concerns, pregnant: a.special.includes("grossesse"), noFragrance: a.special.includes("parfum"), maxPrice: null };
  const recommended = recommend(a);
  // Gratuit : un aperçu (le type de peau, un ingrédient, un conseil). Le détail est réservé à Premium.
  const premium = useAccount().plan !== "gratuit";

  const routine = useMemo(() => {
    const r = buildRoutine(profile, ESSENTIAL_STEPS, budget, "mensuel", a.owned);
    return r.ok ? r : buildRoutine(profile, ESSENTIAL_STEPS, 999, "mensuel", a.owned);
  }, [skin, budget, a.concerns.join(), a.special.join(), a.owned.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  const lookFor = useMemo(() => {
    const wanted = a.concerns.length ? a.concerns : (["deshydratation", "eclat"] as Concern[]);
    return INGREDIENTS.filter(
      (i) =>
        i.active &&
        i.rating === "excellent" &&
        i.benefits.some((b) => wanted.includes(b)) &&
        !i.avoidFor.includes(skin) &&
        !(profile.pregnant && i.pregnancy !== "ok"),
    )
      .sort((x, y) => y.benefits.filter((b) => wanted.includes(b)).length - x.benefits.filter((b) => wanted.includes(b)).length)
      .slice(0, 4);
  }, [skin, a.concerns.join(), profile.pregnant]); // eslint-disable-line react-hooks/exhaustive-deps

  const avoid = useMemo(() => {
    const list = INGREDIENTS.filter(
      (i) =>
        i.avoidFor.includes(skin) ||
        (skin === "grasse" || skin === "mixte" ? i.comedogenic >= 4 : false) ||
        (profile.pregnant && i.pregnancy === "eviter") ||
        (a.special.includes("parfum") && i.flags.includes("parfum")),
    );
    return [...new Map(list.map((i) => [i.name.split(" (")[0], i])).values()].slice(0, 5);
  }, [skin, profile.pregnant, a.special.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  const concernText = a.concerns.length ? a.concerns.map((c) => CONCERNS[c].toLowerCase()).join(", ") : "une peau en bonne santé";

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="bleed grain relative isolate -mt-8 overflow-hidden bg-noir px-4 pb-14 pt-24 text-center text-white sm:pb-20 sm:pt-32">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_100%,rgba(239,210,229,.18)_0%,rgba(58,37,51,0)_70%)]" />
        <p className="fade-up text-[0.8rem] font-medium uppercase tracking-[0.18em] text-blush-200">Votre diagnostic est prêt</p>
        <h1 className="fade-up mx-auto mt-4 max-w-3xl font-serif text-[2.3rem] leading-[1.06] tracking-tight [animation-delay:.08s] sm:text-6xl">
          Peau {SKIN_TYPES[skin].toLowerCase()}, <em className="text-blush-200">objectif {concernText}</em>
        </h1>
        {a.knows === "non" && <p className="fade-up mt-4 text-white/60 [animation-delay:.16s]">D&apos;après vos réponses, votre peau semble plutôt {SKIN_TYPES[skin].toLowerCase()}.</p>}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <div className="label">Les ingrédients à rechercher</div>
          <ul className="space-y-2">
            {(premium ? lookFor : lookFor.slice(0, 1)).map((i) => (
              <li key={i.slug}>
                <span className="flex items-center gap-1.5 font-medium text-emerald-800"><Check className="h-4 w-4" />{i.name}</span>
                <span className="block text-xs text-stone-500">{i.benefits.filter((b) => a.concerns.includes(b)).map((b) => CONCERNS[b]).join(", ") || i.functions.join(", ")}</span>
              </li>
            ))}
          </ul>
          {!premium && lookFor.slice(1).map((i) => <LockedLine key={i.slug} />)}
        </div>
        <div className="card p-5">
          <div className="label">Les ingrédients à éviter pour vous</div>
          {!premium && avoid.length > 0 ? (
            <>
              <p className="text-sm text-stone-600">{avoid.length === 1 ? "Un ingrédient" : `${avoid.length} ingrédients`} à éviter repérés pour votre peau.</p>
              {avoid.map((i) => <LockedLine key={i.slug} wide />)}
            </>
          ) : avoid.length ? (
            <ul className="space-y-2">
              {avoid.map((i) => (
                <li key={i.slug}>
                  <span className="flex items-center gap-1.5 font-medium text-rose-700"><X className="h-4 w-4" />{i.name}</span>
                  <span className="block text-xs text-stone-500">{i.description.split(".")[0]}.</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone-600">Rien de particulier à exclure pour votre profil.</p>
          )}
        </div>
      </div>

      {(a.lifestyle.length > 0 || a.age) && (
        <div className="card p-5">
          <div className="label">Ce qui joue aussi sur votre peau</div>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {a.age && AGE_TIPS[a.age] && (
              <li className="rounded-2xl bg-stone-50 p-4">
                <div className="font-medium">Votre âge</div>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{AGE_TIPS[a.age]}</p>
              </li>
            )}
            {(premium ? a.lifestyle : a.age && AGE_TIPS[a.age] ? [] : a.lifestyle.slice(0, 1)).map((l) => (
              <li key={l} className="rounded-2xl bg-stone-50 p-4">
                <div className="font-medium">{LIFE_TIPS[l].title}</div>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{LIFE_TIPS[l].text}</p>
              </li>
            ))}
          </ul>
          {!premium && a.lifestyle.length > (a.age && AGE_TIPS[a.age] ? 0 : 1) && (
            <div className="mt-3 rounded-2xl border border-dashed border-stone-300 bg-stone-50/80 p-4">
              <div className="text-sm text-stone-600">
                {a.lifestyle.length - (a.age && AGE_TIPS[a.age] ? 0 : 1)} conseil{a.lifestyle.length - (a.age && AGE_TIPS[a.age] ? 0 : 1) > 1 ? "s" : ""} de plus selon votre mode de vie
              </div>
              <LockedLine wide />
            </div>
          )}
          <p className="mt-3 text-xs text-stone-500">Des repères généraux, qui ne remplacent pas l&apos;avis d&apos;un médecin ou d&apos;un dermatologue.</p>
        </div>
      )}

      {a.owned.length > 0 && <OwnedReview owned={a.owned} profile={profile} locked={!premium} inRoutine={routine.ok ? routine.picks.map((x) => x.product.slug) : []} />}

      {routine.ok && (
        <div className="card p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="label">Votre routine essentielle</div>
            <div className="text-sm">
              <strong>{eur(routine.totalMonthly)}</strong> <span className="text-stone-500">/ mois · budget {eur(budget)}</span>
            </div>
          </div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {routine.picks.map((p, i) =>
              premium ? (
                <div key={p.step.id} className="flex items-center gap-3 rounded-2xl bg-stone-50 p-3">
                  <ProductThumb category={p.product.category} brand={p.product.brand} image={p.product.image} className="h-12 w-12 shrink-0 text-xl" />
                  <div>
                    <div className="text-xs text-stone-500">
                      {p.step.label}
                      {a.owned.includes(p.product.slug) && <span className="ml-1.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[0.7rem] font-medium text-emerald-800">Déjà chez vous</span>}
                    </div>
                    <div className="text-sm font-medium">{p.product.name}</div>
                    <div className="text-xs text-stone-500">{eur(monthlyCost(p.product))}/mois</div>
                  </div>
                </div>
              ) : (
                <LockedPick key={p.step.id} step={p.step.label} compact />
              ),
            )}
          </div>
          {!premium && (
            <p className="mt-3 text-sm text-stone-600">
              <LockOpen className="mr-1 inline h-4 w-4 align-[-2px] text-blush-600" />
              {routine.picks.length} produits choisis pour vous, dans votre budget. Débloquez-les avec Premium, avec leurs alternatives et les alertes d&apos;ingrédients.
            </p>
          )}
        </div>
      )}

      <PlanPicker recommended={recommended} onChoose={(plan, cycle) => onChoose(plan, cycle, profile)} />

      <div className="text-center">
        <button onClick={onRestart} className="text-sm text-stone-500 hover:underline">Refaire le questionnaire</button>
      </div>
    </div>
  );
}
