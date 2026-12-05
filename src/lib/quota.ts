import { FREE_SCANS, type PlanId } from "./plans";

const SCANS_KEY = "skinscope-scans";
const PLAN_KEY = "skinscope-plan";

/**
 * Quota de scans photo, compté dans le navigateur.
 * ⚠ Sans comptes utilisateurs, ce compteur reste contournable (vider le navigateur) :
 * il faudra le déplacer côté serveur avec les comptes et le paiement Stripe.
 */
function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Formule active. Ne passe à « premium » / « pro » qu'après un paiement confirmé (Stripe, à brancher). */
export function activePlan(): PlanId {
  const p = read(PLAN_KEY);
  return p === "premium" || p === "pro" ? p : "gratuit";
}

export function scansUsed(): number {
  return Number(read(SCANS_KEY) ?? 0) || 0;
}

/** Scans gratuits restants (Infinity pour les abonnées). */
export function scansLeft(): number {
  return activePlan() === "gratuit" ? Math.max(0, FREE_SCANS - scansUsed()) : Infinity;
}

/** Remet le compteur à zéro (tests de la propriétaire : /analyser?reinitialiser-scans). */
export function resetScans(): void {
  try {
    localStorage.removeItem(SCANS_KEY);
  } catch {}
}

export function recordScan(): void {
  if (activePlan() !== "gratuit") return;
  try {
    localStorage.setItem(SCANS_KEY, String(scansUsed() + 1));
  } catch {}
}

export function isPremium(): boolean {
  return activePlan() !== "gratuit";
}

/**
 * Aperçu pour la propriétaire, en attendant Stripe : ?apercu=premium débloque la version abonnée
 * dans ce navigateur, ?apercu=gratuit revient à la version gratuite.
 */
export function applyPreviewFromUrl(): void {
  try {
    const v = new URLSearchParams(window.location.search).get("apercu");
    if (v === "premium") localStorage.setItem(PLAN_KEY, "premium");
    if (v === "gratuit") localStorage.removeItem(PLAN_KEY);
  } catch {}
}
