// Lokal pilot: bedöm dokumenterade observationer, inte marknaden.
const record = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const field = (value, label) => {
  if (typeof value !== "string" || !value.trim() || /[\u0000-\u001f\u007f]/u.test(value.trim())) {
    throw new Error(label + ": ange en textrad");
  }
  return value.trim();
};

function sourceUrl(value, label) {
  let url;
  try { url = new URL(field(value, label)); }
  catch { throw new Error(label + ": inte en giltig URL"); }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw new Error(label + ": använd en HTTP(S)-länk utan inloggningsuppgifter");
  }
  const link = url.href; // Preserve fragment/anchor for the reviewer.
  url.hash = "";
  for (const key of [...url.searchParams.keys()]) {
    if (/^(utm_.+|fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  return { link, key: url.href };
}

export function evaluate(input) {
  if (!record(input) || input.version !== 1 || typeof input.synthetic !== "boolean" ||
      !Array.isArray(input.hypotheses) || input.hypotheses.length > 3) {
    throw new Error("Ange version 1, synthetic (true/false) och 0–3 hypoteser");
  }
  const scope = field(input.scope, "scope");
  const ids = new Set();
  const hypotheses = input.hypotheses.map((item, index) => {
    const row = "hypotheses[" + index + "]";
    if (!record(item) || !Array.isArray(item.evidence)) throw new Error(row + ": evidence måste vara en lista");
    const id = field(item.id, row + ".id");
    if (ids.has(id)) throw new Error("Dubblett av hypotes-ID: " + id);
    ids.add(id);
    const claim = field(item.claim, row + ".claim");
    const buyer = field(item.buyer, row + ".buyer");
    const workflow = field(item.workflow, row + ".workflow");
    const nextProof = field(item.nextProof, row + ".nextProof");
    const gap = field(item.gap, row + ".gap");
    const links = new Map();
    const evidence = item.evidence.map((entry, cursor) => {
      const key = row + ".evidence[" + cursor + "]";
      if (!record(entry) || !["supports", "challenges", "context"].includes(entry.role)) {
        throw new Error(key + ": role måste vara supports, challenges eller context");
      }
      const url = sourceUrl(entry.url, key + ".url");
      const observation = field(entry.observation, key + ".observation");
      const locator = field(entry.locator, key + ".locator");
      const root = entry.root === null ? null : field(entry.root, key + ".root").toLowerCase();
      const rootBasis = root === null ? null : field(entry.rootBasis, key + ".rootBasis");
      if (root !== null) {
        const previous = links.get(url.key);
        if (previous !== undefined && previous !== root) {
          throw new Error(key + ": samma källänk kan inte räknas som två kända ursprung");
        }
        links.set(url.key, root);
      }
      return { role: entry.role, observation, locator, root, rootBasis, url: url.link };
    });
    const supportingRoots = new Set(evidence.filter(e => e.role === "supports" && e.root !== null).map(e => e.root));
    // A counterexample changes the next question, not the truth of the hypothesis.
    const action = evidence.some(e => e.role === "challenges") ? "TEST_COUNTEREVIDENCE" :
      supportingRoots.size >= 2 ? "INTERVIEW" : "FIND_EVIDENCE";
    return { id, claim, buyer, workflow, nextProof, gap, action, supportingRoots: supportingRoots.size, evidence };
  });
  return { scope, synthetic: input.synthetic, hypotheses };
}

const labels = {
  TEST_COUNTEREVIDENCE: "Pröva motbeviset först",
  INTERVIEW: "Gå vidare till ett valideringssamtal",
  FIND_EVIDENCE: "Samla bättre belägg",
  supports: "Stöd", challenges: "Motbelägg", context: "Bakgrund"
};

export function render(report) {
  const lines = ["SÄNDEMAN · PILOT", "Arbetsflöde: " + report.scope];
  if (report.synthetic) lines.push("SYNTETISKT EXEMPEL · inte marknadsbelägg");
  lines.push("Förslag på nästa steg, inte verifiering av källor eller efterfrågan.");
  if (!report.hypotheses.length) lines.push("", "Inga hypoteser att följa upp.");
  for (const h of report.hypotheses) {
    lines.push("", h.id + " · " + h.claim, "Nästa steg: " + labels[h.action],
      "Köpare (hypotes): " + h.buyer, "Arbetsflöde: " + h.workflow,
      "Angivna stödursprung: " + h.supportingRoots, "Kvar att belägga: " + h.gap,
      "Nästa fråga: " + h.nextProof);
    for (const e of h.evidence) {
      lines.push("  " + labels[e.role] + ": " + e.observation, "    " + e.url + " · " + e.locator,
        "    Ursprung: " + (e.root === null ? "okänt (räknas inte)" : e.root + " · " + e.rootBasis));
    }
  }
  return lines.join("\n") + "\n";
}
