export type Faith = "hindu" | "muslim" | "christian" | "parsi";
export type Gender = "male" | "female";

export type CalcState = {
  faith: Faith;
  gender: Gender;
  spouse: boolean;
  sons: number;
  daughters: number;
  mother: boolean;
};

export type ShareRow = {
  name: string;
  pct: number;
  danger?: boolean;
};

export type CalcResult = {
  law: string;
  rows: ShareRow[];
  note: string;
};

export function fmtPct(x: number): string {
  return `${(Math.round(x * 1000) / 10).toFixed(1).replace(/\.0$/, "")}%`;
}

export function computeSuccession(s: CalcState): CalcResult {
  const kids = s.sons + s.daughters;
  let note = "";

  if (s.faith === "hindu") {
    const law = "Hindu Succession Act, 1956, Class I heirs";
    const units: { name: string; u: number }[] = [];
    if (s.spouse) {
      units.push({
        name: s.gender === "male" ? "Your wife" : "Your husband",
        u: 1,
      });
    }
    for (let i = 0; i < s.sons; i++) units.push({ name: `Son ${i + 1}`, u: 1 });
    for (let j = 0; j < s.daughters; j++) {
      units.push({ name: `Daughter ${j + 1}`, u: 1 });
    }
    if (s.mother && s.gender === "male") {
      units.push({ name: "Your mother", u: 1 });
    }
    if (s.mother && s.gender === "female") {
      note =
        "For a Hindu woman dying without a Will, her husband and children inherit first. Her own mother does not, unless there are no children or husband. That surprises most people.";
    }
    if (!units.length) {
      return {
        law,
        rows: [
          {
            name: "Distant relatives you may never have met",
            pct: 1,
            danger: true,
          },
        ],
        note: "With no spouse, children or mother, the estate passes to Class II heirs and then to agnates, relatives you have likely never chosen.",
      };
    }
    const tot = units.reduce((a, b) => a + b.u, 0);
    return {
      law,
      rows: units.map((u) => ({ name: u.name, pct: u.u / tot })),
      note,
    };
  }

  if (s.faith === "muslim") {
    const law = "Muslim personal law (Sunni / Hanafi), simplified";
    const rows: ShareRow[] = [];
    let used = 0;
    if (s.spouse) {
      const sp =
        s.gender === "male" ? (kids ? 0.125 : 0.25) : kids ? 0.25 : 0.5;
      rows.push({
        name: s.gender === "male" ? "Your wife" : "Your husband",
        pct: sp,
      });
      used += sp;
    }
    if (s.mother) {
      const m = kids > 0 ? 1 / 6 : 1 / 3;
      rows.push({ name: "Your mother", pct: m });
      used += m;
    }
    const rest = Math.max(0, 1 - used);
    if (s.sons > 0) {
      const parts = s.sons * 2 + s.daughters;
      for (let a = 0; a < s.sons; a++) {
        rows.push({ name: `Son ${a + 1}`, pct: (rest * 2) / parts });
      }
      for (let b = 0; b < s.daughters; b++) {
        rows.push({ name: `Daughter ${b + 1}`, pct: (rest * 1) / parts });
      }
    } else if (s.daughters > 0) {
      let dShare = s.daughters === 1 ? 0.5 : 2 / 3;
      dShare = Math.min(dShare, rest);
      for (let c = 0; c < s.daughters; c++) {
        rows.push({ name: `Daughter ${c + 1}`, pct: dShare / s.daughters });
      }
      const leftover = rest - dShare;
      if (leftover > 0.001) {
        rows.push({
          name: "Brothers, uncles and other male relatives",
          pct: leftover,
          danger: true,
        });
        note =
          "Because you have no son, part of your estate goes to residuary male relatives, your brothers or your father's brothers, even if you have never wanted that.";
      }
    } else if (rest > 0.001) {
      rows.push({
        name: "Other relatives (residuaries)",
        pct: rest,
        danger: true,
      });
    }
    if (!rows.length) {
      rows.push({ name: "Distant relatives", pct: 1, danger: true });
    }
    return {
      law,
      rows,
      note:
        note ||
        "Shares under Muslim law are fixed by the Quranic sharers rule. A Muslim can normally will away only one-third of the estate without the consent of the heirs, which makes getting the other two-thirds right even more important.",
    };
  }

  if (s.faith === "christian") {
    const law = "Indian Succession Act, 1925, sections 33 and 37";
    const r: ShareRow[] = [];
    if (s.spouse && kids > 0) {
      r.push({
        name: s.gender === "male" ? "Your wife" : "Your husband",
        pct: 1 / 3,
      });
      for (let d = 0; d < s.sons; d++) {
        r.push({ name: `Son ${d + 1}`, pct: 2 / 3 / kids });
      }
      for (let e = 0; e < s.daughters; e++) {
        r.push({ name: `Daughter ${e + 1}`, pct: 2 / 3 / kids });
      }
      note =
        "Under the Indian Succession Act the surviving spouse takes one-third and the children share the remaining two-thirds equally, regardless of who actually needs it.";
    } else if (s.spouse && kids === 0) {
      r.push({
        name: s.gender === "male" ? "Your wife" : "Your husband",
        pct: 0.5,
      });
      r.push({
        name: "Your parents, siblings and their children",
        pct: 0.5,
        danger: true,
      });
      note =
        "With no children, half your estate leaves your spouse and goes to your kindred.";
    } else if (kids > 0) {
      for (let f = 0; f < s.sons; f++) {
        r.push({ name: `Son ${f + 1}`, pct: 1 / kids });
      }
      for (let g = 0; g < s.daughters; g++) {
        r.push({ name: `Daughter ${g + 1}`, pct: 1 / kids });
      }
    } else {
      r.push({
        name: "Your parents, siblings and remoter kindred",
        pct: 1,
        danger: true,
      });
    }
    return { law, rows: r, note };
  }

  const law =
    "Indian Succession Act, 1925, sections 51 to 54 (Parsi intestates)";
  const u2: { name: string; u: number }[] = [];
  if (s.spouse) {
    u2.push({
      name: s.gender === "male" ? "Your wife" : "Your husband",
      u: 1,
    });
  }
  for (let h = 0; h < s.sons; h++) u2.push({ name: `Son ${h + 1}`, u: 1 });
  for (let k = 0; k < s.daughters; k++) {
    u2.push({ name: `Daughter ${k + 1}`, u: 1 });
  }
  if (s.mother) u2.push({ name: "Your mother", u: 0.5 });
  if (!u2.length) {
    return {
      law,
      rows: [{ name: "Remoter relatives", pct: 1, danger: true }],
      note: "",
    };
  }
  const t2 = u2.reduce((a, b) => a + b.u, 0);
  return {
    law,
    rows: u2.map((x) => ({ name: x.name, pct: x.u / t2 })),
    note: "Under Parsi law the widow or widower and each child take equal shares, and a surviving parent takes half a child's share.",
  };
}
