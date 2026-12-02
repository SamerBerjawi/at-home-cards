import { r as l, f7 as Ka, c5 as ms, f8 as Ya, f9 as Xa, fa as qa, fb as gs, fc as Ua, fd as Ga, cd as Un, ce as be, fe as Za, cf as yn, bm as it, bn as $t, j as a, ff as Gn, fg as Ja, bg as Qa, fh as fn, fi as xs, fj as bs, fk as ei, bf as vs, fl as ys, fm as ti, fn as ni, fo as ri, fp as Ds, fq as yr, fr as Qt, fs as en, ft as dt, fu as mt, fv as gt, bp as Ot, eM as si, fw as tn, fx as oi, fy as ai, fz as ii, fA as li, bl as ui, c7 as Zn, fB as ci, fC as di, fD as fi, ca as hi, cj as ws, ck as pi, cg as Cs, fE as mi, fF as $s, fG as gi, fH as xi, fI as bi, ed as vi, cp as yi, ch as Di, fJ as wi, fK as Ci, cm as Jn, fL as $i, g as Ge, dO as Ss, m as Dt, R as In, a as Z, ev as Si, dx as he, l as Ee, ct as Ln, c2 as Fn, H as Es, fM as Ei, eo as js, c as Ke, dA as Ht, cs as ji, aY as Qn, dz as nn, cI as ki, dB as Bi, fN as Pi, e as Nt, d as er, fO as Mi, fP as Ni, fQ as Ri, fR as zi, fS as Ai, fT as Oi, s as tr, fU as Ti, e7 as _i, fV as Ii, e2 as Li, eK as ks, fW as nr, fX as Yt, fY as Dr, en as Fi, aT as Bs, fZ as Ps, w as wr, a3 as Cr, cr as $r, aX as Wi, aC as Hi, bu as Vi, aW as Ki, F as Yi, ew as Xi, aF as qi, dN as Wn, U as Ui, ep as Gi, bz as Zi, f_ as Ji, f$ as Qi, g0 as el, g1 as tl, g2 as nl, g3 as rl, g4 as sl, g5 as ol, g6 as al, g7 as il, g8 as ll, g9 as ul, ga as cl, gb as dl, gc as fl, gd as hl, ge as pl, gf as ml, gg as gl, gh as Ms, gi as xl } from "./cards-BD6wm4iy.js";
import { j as bl, T as Hn, I as vt, L as qe, O as pn, D as vl, s as wt, k as Pt, l as kt, m as jn, n as Ns, h as Rs, o as zs, q as yl, t as Dl, v as rr, M as As, g as wl, S as rn, w as Sr, f as Cl, x as $l, u as Os, y as Sl, z as Ts, A as Vt, B as Er, E as El, F as _s, G as jl, H as kl, J as Is, K as kn, N as Bl, Q as Pl, R as Ls, U as Fs, W as mn, X as Ml, Y as Nl, V as Rl, Z as zl, _ as Al, r as Ol, e as Tl, d as sn, p as jr, $ as kr, a0 as _l, c as Il, b as Ll, a1 as Fl, a2 as Wl, a3 as Ws, a4 as Hl, a5 as Vl, a6 as Kl, a7 as Yl, a as Xl, a8 as ql, P as Ul, a9 as Gl } from "./useProEditChrome-CMrM85DA.js";
import { L as Zl } from "./Layers01Icon-CpQf5s7M.js";
import { C as Jl } from "./Camera01Icon-D-wyZPmE.js";
import { S as ft } from "./index-BbiMpDZx.js";
import { E as Hs } from "./EyeIcon-yIexdAeB.js";
import { u as Ql } from "./useTileActions-CvVkgv6q.js";
import { C as eu } from "./chosenTiles-BmLSS9cV.js";
import { A as tu, M as nu, t as ru } from "./react-KRCSouam.js";
import { a as Br } from "./index-CbuRjPiw.js";
import { S as su } from "./index-B_baeJlI.js";
import { R as ou } from "./Robot01Icon-CoJRM1B3.js";
import { M as au } from "./MusicNote01Icon-CLAJ8qEi.js";
import iu from "./EnergyFlowCard-CwXbLbYF.js";
import lu from "./EnergyNowCard-DDghzgRp.js";
import uu from "./EnergyTodayCard-DNC0LKiU.js";
import { EnergyDataBridge as cu } from "./EnergyDataBridge-BKr9VbAu.js";
function du(e, t) {
  const n = l.useRef(!0), r = l.useRef(null);
  let s = Ka(e);
  l.useEffect(() => (n.current = !0, () => {
    n.current = !1;
  }), []), l.useEffect(() => {
    let i = r.current;
    n.current ? n.current = !1 : (!i || t.some((o, c) => !Object.is(o, i[c]))) && s(), r.current = t;
  }, t);
}
const fu = ms({
  slots: {
    base: "tag-group",
    list: "tag-group__list"
  }
}), hu = ms({
  defaultVariants: {
    size: "md",
    variant: "default"
  },
  slots: {
    base: "tag",
    removeButton: "tag__remove-button"
  },
  variants: {
    size: {
      lg: {
        base: "tag--lg"
      },
      md: {
        base: "tag--md"
      },
      sm: {
        base: "tag--sm"
      }
    },
    variant: {
      default: {
        base: "tag--default"
      },
      surface: {
        base: "tag--surface"
      }
    }
  }
});
class Pr {
  constructor(t) {
    this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.iterable = t;
    let n = (o) => {
      if (this.keyMap.set(o.key, o), o.childNodes && o.type === "section") for (let c of o.childNodes) n(c);
    };
    for (let o of t) n(o);
    let r = null, s = 0, i = 0;
    for (let [o, c] of this.keyMap)
      r ? (r.nextKey = o, c.prevKey = r.key) : (this.firstKey = o, c.prevKey = void 0), c.type === "item" && (c.index = s++), (c.type === "section" || c.type === "item") && i++, r = c, r.nextKey = void 0;
    this._size = i, this.lastKey = (r == null ? void 0 : r.key) ?? null;
  }
  *[Symbol.iterator]() {
    yield* this.iterable;
  }
  get size() {
    return this._size;
  }
  getKeys() {
    return this.keyMap.keys();
  }
  getKeyBefore(t) {
    let n = this.keyMap.get(t);
    return n ? n.prevKey ?? null : null;
  }
  getKeyAfter(t) {
    let n = this.keyMap.get(t);
    return n ? n.nextKey ?? null : null;
  }
  getFirstKey() {
    return this.firstKey;
  }
  getLastKey() {
    return this.lastKey;
  }
  getItem(t) {
    return this.keyMap.get(t) ?? null;
  }
  at(t) {
    const n = [
      ...this.getKeys()
    ];
    return this.getItem(n[t]);
  }
  getChildren(t) {
    let n = this.keyMap.get(t);
    return (n == null ? void 0 : n.childNodes) || [];
  }
}
function pu(e) {
  let { filter: t, layoutDelegate: n } = e, r = Ya(e), s = l.useMemo(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [
    e.disabledKeys
  ]), i = l.useCallback((x) => t ? new Pr(t(x)) : new Pr(x), [
    t
  ]), o = l.useMemo(() => ({
    suppressTextValueWarning: e.suppressTextValueWarning
  }), [
    e.suppressTextValueWarning
  ]), c = Xa(e, i, o), u = l.useMemo(() => new qa(c, r, {
    layoutDelegate: n
  }), [
    c,
    r,
    n
  ]);
  return Vs(c, u), {
    collection: c,
    disabledKeys: s,
    selectionManager: u
  };
}
function mu(e, t) {
  let n = l.useMemo(() => t ? e.collection.filter(t) : e.collection, [
    e.collection,
    t
  ]), r = e.selectionManager.withCollection(n);
  return Vs(n, r), {
    collection: n,
    selectionManager: r,
    disabledKeys: e.disabledKeys
  };
}
function Vs(e, t) {
  const n = l.useRef(null);
  l.useEffect(() => {
    if (t.focusedKey != null && !e.getItem(t.focusedKey) && n.current) {
      let r = n.current.getKeyAfter(t.focusedKey), s = null;
      for (; r != null; ) {
        let i = e.getItem(r);
        if (i && i.type === "item" && !t.isDisabled(r)) {
          s = r;
          break;
        }
        r = n.current.getKeyAfter(r);
      }
      if (s == null)
        for (r = n.current.getKeyBefore(t.focusedKey); r != null; ) {
          let i = e.getItem(r);
          if (i && i.type === "item" && !t.isDisabled(r)) {
            s = r;
            break;
          }
          r = n.current.getKeyBefore(r);
        }
      t.setFocusedKey(s);
    }
    n.current = e;
  }, [
    e,
    t
  ]);
}
const Rt = /* @__PURE__ */ l.createContext(null);
gs(Ua, function(t, n, r) {
  let s = l.useContext(Rt), { isLoading: i, onLoadMore: o, scrollOffset: c, ...u } = t, x = l.useRef(null), m = l.useMemo(() => ({
    onLoadMore: o,
    collection: s == null ? void 0 : s.collection,
    sentinelRef: x,
    scrollOffset: c
  }), [
    o,
    c,
    s == null ? void 0 : s.collection
  ]);
  Ga(m, x);
  let p = Un({
    ...u,
    id: void 0,
    children: r.rendered,
    defaultClassName: "react-aria-ListBoxLoadingIndicator",
    values: void 0
  }), b = {
    // For Android talkback
    tabIndex: -1
  };
  return /* @__PURE__ */ be.createElement(be.Fragment, null, /* @__PURE__ */ be.createElement("div", {
    style: {
      position: "relative",
      width: 0,
      height: 0
    },
    inert: Za(!0)
  }, /* @__PURE__ */ be.createElement("div", {
    "data-testid": "loadMoreSentinel",
    ref: x,
    style: {
      position: "absolute",
      height: 1,
      width: 1
    }
  })), i && p.children && /* @__PURE__ */ be.createElement(be.Fragment, null, /* @__PURE__ */ be.createElement(yn.div, {
    ...it($t(t, {
      global: !0
    }), b),
    ...p,
    // aria-selected isn't needed here since this option is not selectable.
    role: "option",
    ref: n
  }, p.children)));
});
const gu = /* @__PURE__ */ l.createContext(!1), xu = ({
  children: e
}) => /* @__PURE__ */ a.jsx(gu, {
  value: !0,
  children: e
}), sr = /* @__PURE__ */ new WeakMap();
function Mr(e, t) {
  let { id: n } = sr.get(e) ?? {};
  if (!n) throw new Error("Unknown list");
  return `${n}-${bu(t)}`;
}
function bu(e) {
  return typeof e == "string" ? e.replace(/\s*/g, "") : "" + e;
}
var Ks = {};
Ks = {
  deselectedItem: (e) => `${e.item} غير المحدد`,
  longPressToSelect: "اضغط مطولًا للدخول إلى وضع التحديد.",
  select: "تحديد",
  selectedAll: "جميع العناصر المحددة.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "لم يتم تحديد عناصر",
    one: () => `${t.number(e.count)} عنصر محدد`,
    other: () => `${t.number(e.count)} عنصر محدد`
  })}.`,
  selectedItem: (e) => `${e.item} المحدد`
};
var Ys = {};
Ys = {
  deselectedItem: (e) => `${e.item} не е избран.`,
  longPressToSelect: "Натиснете и задръжте за да влезете в избирателен режим.",
  select: "Изберете",
  selectedAll: "Всички елементи са избрани.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Няма избрани елементи",
    one: () => `${t.number(e.count)} избран елемент`,
    other: () => `${t.number(e.count)} избрани елементи`
  })}.`,
  selectedItem: (e) => `${e.item} избран.`
};
var Xs = {};
Xs = {
  deselectedItem: (e) => `Položka ${e.item} není vybrána.`,
  longPressToSelect: "Dlouhým stisknutím přejdete do režimu výběru.",
  select: "Vybrat",
  selectedAll: "Vybrány všechny položky.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nevybrány žádné položky",
    one: () => `Vybrána ${t.number(e.count)} položka`,
    other: () => `Vybráno ${t.number(e.count)} položek`
  })}.`,
  selectedItem: (e) => `Vybrána položka ${e.item}.`
};
var qs = {};
qs = {
  deselectedItem: (e) => `${e.item} ikke valgt.`,
  longPressToSelect: "Lav et langt tryk for at aktivere valgtilstand.",
  select: "Vælg",
  selectedAll: "Alle elementer valgt.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Ingen elementer valgt",
    one: () => `${t.number(e.count)} element valgt`,
    other: () => `${t.number(e.count)} elementer valgt`
  })}.`,
  selectedItem: (e) => `${e.item} valgt.`
};
var Us = {};
Us = {
  deselectedItem: (e) => `${e.item} nicht ausgewählt.`,
  longPressToSelect: "Gedrückt halten, um Auswahlmodus zu öffnen.",
  select: "Auswählen",
  selectedAll: "Alle Elemente ausgewählt.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Keine Elemente ausgewählt",
    one: () => `${t.number(e.count)} Element ausgewählt`,
    other: () => `${t.number(e.count)} Elemente ausgewählt`
  })}.`,
  selectedItem: (e) => `${e.item} ausgewählt.`
};
var Gs = {};
Gs = {
  deselectedItem: (e) => `Δεν επιλέχθηκε το στοιχείο ${e.item}.`,
  longPressToSelect: "Πατήστε παρατεταμένα για να μπείτε σε λειτουργία επιλογής.",
  select: "Επιλογή",
  selectedAll: "Επιλέχθηκαν όλα τα στοιχεία.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Δεν επιλέχθηκαν στοιχεία",
    one: () => `Επιλέχθηκε ${t.number(e.count)} στοιχείο`,
    other: () => `Επιλέχθηκαν ${t.number(e.count)} στοιχεία`
  })}.`,
  selectedItem: (e) => `Επιλέχθηκε το στοιχείο ${e.item}.`
};
var Zs = {};
Zs = {
  deselectedItem: (e) => `${e.item} not selected.`,
  select: "Select",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "No items selected",
    one: () => `${t.number(e.count)} item selected`,
    other: () => `${t.number(e.count)} items selected`
  })}.`,
  selectedAll: "All items selected.",
  selectedItem: (e) => `${e.item} selected.`,
  longPressToSelect: "Long press to enter selection mode."
};
var Js = {};
Js = {
  deselectedItem: (e) => `${e.item} no seleccionado.`,
  longPressToSelect: "Mantenga pulsado para abrir el modo de selección.",
  select: "Seleccionar",
  selectedAll: "Todos los elementos seleccionados.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Ningún elemento seleccionado",
    one: () => `${t.number(e.count)} elemento seleccionado`,
    other: () => `${t.number(e.count)} elementos seleccionados`
  })}.`,
  selectedItem: (e) => `${e.item} seleccionado.`
};
var Qs = {};
Qs = {
  deselectedItem: (e) => `${e.item} pole valitud.`,
  longPressToSelect: "Valikurežiimi sisenemiseks vajutage pikalt.",
  select: "Vali",
  selectedAll: "Kõik üksused valitud.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Üksusi pole valitud",
    one: () => `${t.number(e.count)} üksus valitud`,
    other: () => `${t.number(e.count)} üksust valitud`
  })}.`,
  selectedItem: (e) => `${e.item} valitud.`
};
var eo = {};
eo = {
  deselectedItem: (e) => `Kohdetta ${e.item} ei valittu.`,
  longPressToSelect: "Siirry valintatilaan painamalla pitkään.",
  select: "Valitse",
  selectedAll: "Kaikki kohteet valittu.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Ei yhtään kohdetta valittu",
    one: () => `${t.number(e.count)} kohde valittu`,
    other: () => `${t.number(e.count)} kohdetta valittu`
  })}.`,
  selectedItem: (e) => `${e.item} valittu.`
};
var to = {};
to = {
  deselectedItem: (e) => `${e.item} non sélectionné.`,
  longPressToSelect: "Appuyez de manière prolongée pour passer en mode de sélection.",
  select: "Sélectionner",
  selectedAll: "Tous les éléments sélectionnés.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Aucun élément sélectionné",
    one: () => `${t.number(e.count)} élément sélectionné`,
    other: () => `${t.number(e.count)} éléments sélectionnés`
  })}.`,
  selectedItem: (e) => `${e.item} sélectionné.`
};
var no = {};
no = {
  deselectedItem: (e) => `${e.item} לא נבחר.`,
  longPressToSelect: "הקשה ארוכה לכניסה למצב בחירה.",
  select: "בחר",
  selectedAll: "כל הפריטים נבחרו.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "לא נבחרו פריטים",
    one: () => `פריט ${t.number(e.count)} נבחר`,
    other: () => `${t.number(e.count)} פריטים נבחרו`
  })}.`,
  selectedItem: (e) => `${e.item} נבחר.`
};
var ro = {};
ro = {
  deselectedItem: (e) => `Stavka ${e.item} nije odabrana.`,
  longPressToSelect: "Dugo pritisnite za ulazak u način odabira.",
  select: "Odaberite",
  selectedAll: "Odabrane su sve stavke.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nije odabrana nijedna stavka",
    one: () => `Odabrana je ${t.number(e.count)} stavka`,
    other: () => `Odabrano je ${t.number(e.count)} stavki`
  })}.`,
  selectedItem: (e) => `Stavka ${e.item} je odabrana.`
};
var so = {};
so = {
  deselectedItem: (e) => `${e.item} nincs kijelölve.`,
  longPressToSelect: "Nyomja hosszan a kijelöléshez.",
  select: "Kijelölés",
  selectedAll: "Az összes elem kijelölve.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Egy elem sincs kijelölve",
    one: () => `${t.number(e.count)} elem kijelölve`,
    other: () => `${t.number(e.count)} elem kijelölve`
  })}.`,
  selectedItem: (e) => `${e.item} kijelölve.`
};
var oo = {};
oo = {
  deselectedItem: (e) => `${e.item} non selezionato.`,
  longPressToSelect: "Premi a lungo per passare alla modalità di selezione.",
  select: "Seleziona",
  selectedAll: "Tutti gli elementi selezionati.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nessun elemento selezionato",
    one: () => `${t.number(e.count)} elemento selezionato`,
    other: () => `${t.number(e.count)} elementi selezionati`
  })}.`,
  selectedItem: (e) => `${e.item} selezionato.`
};
var ao = {};
ao = {
  deselectedItem: (e) => `${e.item} が選択されていません。`,
  longPressToSelect: "長押しして選択モードを開きます。",
  select: "選択",
  selectedAll: "すべての項目を選択しました。",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "項目が選択されていません",
    one: () => `${t.number(e.count)} 項目を選択しました`,
    other: () => `${t.number(e.count)} 項目を選択しました`
  })}。`,
  selectedItem: (e) => `${e.item} を選択しました。`
};
var io = {};
io = {
  deselectedItem: (e) => `${e.item}이(가) 선택되지 않았습니다.`,
  longPressToSelect: "선택 모드로 들어가려면 길게 누르십시오.",
  select: "선택",
  selectedAll: "모든 항목이 선택되었습니다.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "선택된 항목이 없습니다",
    one: () => `${t.number(e.count)}개 항목이 선택되었습니다`,
    other: () => `${t.number(e.count)}개 항목이 선택되었습니다`
  })}.`,
  selectedItem: (e) => `${e.item}이(가) 선택되었습니다.`
};
var lo = {};
lo = {
  deselectedItem: (e) => `${e.item} nepasirinkta.`,
  longPressToSelect: "Norėdami įjungti pasirinkimo režimą, paspauskite ir palaikykite.",
  select: "Pasirinkti",
  selectedAll: "Pasirinkti visi elementai.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nepasirinktas nė vienas elementas",
    one: () => `Pasirinktas ${t.number(e.count)} elementas`,
    other: () => `Pasirinkta elementų: ${t.number(e.count)}`
  })}.`,
  selectedItem: (e) => `Pasirinkta: ${e.item}.`
};
var uo = {};
uo = {
  deselectedItem: (e) => `Vienums ${e.item} nav atlasīts.`,
  longPressToSelect: "Ilgi turiet nospiestu. lai ieslēgtu atlases režīmu.",
  select: "Atlasīt",
  selectedAll: "Atlasīti visi vienumi.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nav atlasīts neviens vienums",
    one: () => `Atlasīto vienumu skaits: ${t.number(e.count)}`,
    other: () => `Atlasīto vienumu skaits: ${t.number(e.count)}`
  })}.`,
  selectedItem: (e) => `Atlasīts vienums ${e.item}.`
};
var co = {};
co = {
  deselectedItem: (e) => `${e.item} er ikke valgt.`,
  longPressToSelect: "Bruk et langt trykk for å gå inn i valgmodus.",
  select: "Velg",
  selectedAll: "Alle elementer er valgt.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Ingen elementer er valgt",
    one: () => `${t.number(e.count)} element er valgt`,
    other: () => `${t.number(e.count)} elementer er valgt`
  })}.`,
  selectedItem: (e) => `${e.item} er valgt.`
};
var fo = {};
fo = {
  deselectedItem: (e) => `${e.item} niet geselecteerd.`,
  longPressToSelect: "Druk lang om de selectiemodus te openen.",
  select: "Selecteren",
  selectedAll: "Alle items geselecteerd.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Geen items geselecteerd",
    one: () => `${t.number(e.count)} item geselecteerd`,
    other: () => `${t.number(e.count)} items geselecteerd`
  })}.`,
  selectedItem: (e) => `${e.item} geselecteerd.`
};
var ho = {};
ho = {
  deselectedItem: (e) => `Nie zaznaczono ${e.item}.`,
  longPressToSelect: "Naciśnij i przytrzymaj, aby wejść do trybu wyboru.",
  select: "Zaznacz",
  selectedAll: "Wszystkie zaznaczone elementy.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nie zaznaczono żadnych elementów",
    one: () => `${t.number(e.count)} zaznaczony element`,
    other: () => `${t.number(e.count)} zaznaczonych elementów`
  })}.`,
  selectedItem: (e) => `Zaznaczono ${e.item}.`
};
var po = {};
po = {
  deselectedItem: (e) => `${e.item} não selecionado.`,
  longPressToSelect: "Mantenha pressionado para entrar no modo de seleção.",
  select: "Selecionar",
  selectedAll: "Todos os itens selecionados.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nenhum item selecionado",
    one: () => `${t.number(e.count)} item selecionado`,
    other: () => `${t.number(e.count)} itens selecionados`
  })}.`,
  selectedItem: (e) => `${e.item} selecionado.`
};
var mo = {};
mo = {
  deselectedItem: (e) => `${e.item} não selecionado.`,
  longPressToSelect: "Prima continuamente para entrar no modo de seleção.",
  select: "Selecionar",
  selectedAll: "Todos os itens selecionados.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nenhum item selecionado",
    one: () => `${t.number(e.count)} item selecionado`,
    other: () => `${t.number(e.count)} itens selecionados`
  })}.`,
  selectedItem: (e) => `${e.item} selecionado.`
};
var go = {};
go = {
  deselectedItem: (e) => `${e.item} neselectat.`,
  longPressToSelect: "Apăsați lung pentru a intra în modul de selectare.",
  select: "Selectare",
  selectedAll: "Toate elementele selectate.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Niciun element selectat",
    one: () => `${t.number(e.count)} element selectat`,
    other: () => `${t.number(e.count)} elemente selectate`
  })}.`,
  selectedItem: (e) => `${e.item} selectat.`
};
var xo = {};
xo = {
  deselectedItem: (e) => `${e.item} не выбрано.`,
  longPressToSelect: "Нажмите и удерживайте для входа в режим выбора.",
  select: "Выбрать",
  selectedAll: "Выбраны все элементы.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Нет выбранных элементов",
    one: () => `${t.number(e.count)} элемент выбран`,
    other: () => `${t.number(e.count)} элементов выбрано`
  })}.`,
  selectedItem: (e) => `${e.item} выбрано.`
};
var bo = {};
bo = {
  deselectedItem: (e) => `Nevybraté položky: ${e.item}.`,
  longPressToSelect: "Dlhším stlačením prejdite do režimu výberu.",
  select: "Vybrať",
  selectedAll: "Všetky vybraté položky.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Žiadne vybraté položky",
    one: () => `${t.number(e.count)} vybratá položka`,
    other: () => `Počet vybratých položiek:${t.number(e.count)}`
  })}.`,
  selectedItem: (e) => `Vybraté položky: ${e.item}.`
};
var vo = {};
vo = {
  deselectedItem: (e) => `Element ${e.item} ni izbran.`,
  longPressToSelect: "Za izbirni način pritisnite in dlje časa držite.",
  select: "Izberite",
  selectedAll: "Vsi elementi so izbrani.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Noben element ni izbran",
    one: () => `${t.number(e.count)} element je izbran`,
    other: () => `${t.number(e.count)} elementov je izbranih`
  })}.`,
  selectedItem: (e) => `Element ${e.item} je izbran.`
};
var yo = {};
yo = {
  deselectedItem: (e) => `${e.item} nije izabrano.`,
  longPressToSelect: "Dugo pritisnite za ulazak u režim biranja.",
  select: "Izaberite",
  selectedAll: "Izabrane su sve stavke.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Nije izabrana nijedna stavka",
    one: () => `Izabrana je ${t.number(e.count)} stavka`,
    other: () => `Izabrano je ${t.number(e.count)} stavki`
  })}.`,
  selectedItem: (e) => `${e.item} je izabrano.`
};
var Do = {};
Do = {
  deselectedItem: (e) => `${e.item} ej markerat.`,
  longPressToSelect: "Tryck länge när du vill öppna väljarläge.",
  select: "Markera",
  selectedAll: "Alla markerade objekt.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Inga markerade objekt",
    one: () => `${t.number(e.count)} markerat objekt`,
    other: () => `${t.number(e.count)} markerade objekt`
  })}.`,
  selectedItem: (e) => `${e.item} markerat.`
};
var wo = {};
wo = {
  deselectedItem: (e) => `${e.item} seçilmedi.`,
  longPressToSelect: "Seçim moduna girmek için uzun basın.",
  select: "Seç",
  selectedAll: "Tüm ögeler seçildi.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Hiçbir öge seçilmedi",
    one: () => `${t.number(e.count)} öge seçildi`,
    other: () => `${t.number(e.count)} öge seçildi`
  })}.`,
  selectedItem: (e) => `${e.item} seçildi.`
};
var Co = {};
Co = {
  deselectedItem: (e) => `${e.item} не вибрано.`,
  longPressToSelect: "Виконайте довге натиснення, щоб перейти в режим вибору.",
  select: "Вибрати",
  selectedAll: "Усі елементи вибрано.",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "Жодних елементів не вибрано",
    one: () => `${t.number(e.count)} елемент вибрано`,
    other: () => `Вибрано елементів: ${t.number(e.count)}`
  })}.`,
  selectedItem: (e) => `${e.item} вибрано.`
};
var $o = {};
$o = {
  deselectedItem: (e) => `未选择 ${e.item}。`,
  longPressToSelect: "长按以进入选择模式。",
  select: "选择",
  selectedAll: "已选择所有项目。",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "未选择项目",
    one: () => `已选择 ${t.number(e.count)} 个项目`,
    other: () => `已选择 ${t.number(e.count)} 个项目`
  })}。`,
  selectedItem: (e) => `已选择 ${e.item}。`
};
var So = {};
So = {
  deselectedItem: (e) => `未選取「${e.item}」。`,
  longPressToSelect: "長按以進入選擇模式。",
  select: "選取",
  selectedAll: "已選取所有項目。",
  selectedCount: (e, t) => `${t.plural(e.count, {
    "=0": "未選取任何項目",
    one: () => `已選取 ${t.number(e.count)} 個項目`,
    other: () => `已選取 ${t.number(e.count)} 個項目`
  })}。`,
  selectedItem: (e) => `已選取「${e.item}」。`
};
var or = {};
or = {
  "ar-AE": Ks,
  "bg-BG": Ys,
  "cs-CZ": Xs,
  "da-DK": qs,
  "de-DE": Us,
  "el-GR": Gs,
  "en-US": Zs,
  "es-ES": Js,
  "et-EE": Qs,
  "fi-FI": eo,
  "fr-FR": to,
  "he-IL": no,
  "hr-HR": ro,
  "hu-HU": so,
  "it-IT": oo,
  "ja-JP": ao,
  "ko-KR": io,
  "lt-LT": lo,
  "lv-LV": uo,
  "nb-NO": co,
  "nl-NL": fo,
  "pl-PL": ho,
  "pt-BR": po,
  "pt-PT": mo,
  "ro-RO": go,
  "ru-RU": xo,
  "sk-SK": bo,
  "sl-SI": vo,
  "sr-SP": yo,
  "sv-SE": Do,
  "tr-TR": wo,
  "uk-UA": Co,
  "zh-CN": $o,
  "zh-TW": So
};
function vu(e) {
  return e && e.__esModule ? e.default : e;
}
function yu(e, t) {
  let { getRowText: n = (c) => {
    var u, x, m;
    return ((x = (u = t.collection).getTextValue) == null ? void 0 : x.call(u, c)) ?? ((m = t.collection.getItem(c)) == null ? void 0 : m.textValue);
  } } = e, r = Gn(vu(or), "@react-aria/grid"), s = t.selectionManager.rawSelection, i = l.useRef(s), o = l.useCallback(() => {
    var p;
    if (!t.selectionManager.isFocused || s === i.current) {
      i.current = s;
      return;
    }
    let c = Nr(s, i.current), u = Nr(i.current, s), x = t.selectionManager.selectionBehavior === "replace", m = [];
    if (t.selectionManager.selectedKeys.size === 1 && x) {
      let b = t.selectionManager.selectedKeys.keys().next().value;
      if (b != null && t.collection.getItem(b)) {
        let C = n(b);
        C && m.push(r.format("selectedItem", {
          item: C
        }));
      }
    } else if (c.size === 1 && u.size === 0) {
      let b = c.keys().next().value;
      if (b != null) {
        let C = n(b);
        C && m.push(r.format("selectedItem", {
          item: C
        }));
      }
    } else if (u.size === 1 && c.size === 0) {
      let b = u.keys().next().value;
      if (b != null && t.collection.getItem(b)) {
        let C = n(b);
        C && m.push(r.format("deselectedItem", {
          item: C
        }));
      }
    }
    t.selectionManager.selectionMode === "multiple" && (m.length === 0 || s === "all" || s.size > 1 || i.current === "all" || ((p = i.current) == null ? void 0 : p.size) > 1) && m.push(s === "all" ? r.format("selectedAll") : r.format("selectedCount", {
      count: s.size
    })), m.length > 0 && Ja(m.join(" ")), i.current = s;
  }, [
    s,
    t.selectionManager.selectedKeys,
    t.selectionManager.isFocused,
    t.selectionManager.selectionBehavior,
    t.selectionManager.selectionMode,
    t.collection,
    n,
    r
  ]);
  du(() => {
    if (t.selectionManager.isFocused) o();
    else {
      let c = requestAnimationFrame(o);
      return () => cancelAnimationFrame(c);
    }
  }, [
    s,
    t.selectionManager.isFocused
  ]);
}
function Nr(e, t) {
  let n = /* @__PURE__ */ new Set();
  if (e === "all" || t === "all") return n;
  for (let r of e.keys()) t.has(r) || n.add(r);
  return n;
}
function Du(e, t) {
  let n = t == null ? void 0 : t.isDisabled, [r, s] = l.useState(!1);
  return Qa(() => {
    if (e != null && e.current && !n) {
      let i = () => {
        if (e.current) {
          let c = fn(e.current, {
            tabbable: !0
          });
          s(!!c.nextNode());
        }
      };
      i();
      let o = new MutationObserver(i);
      return o.observe(e.current, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeFilter: [
          "tabIndex",
          "disabled"
        ]
      }), () => {
        o.disconnect();
      };
    }
  }), n ? !1 : r;
}
function wu(e) {
  return e && e.__esModule ? e.default : e;
}
function Cu(e) {
  let t = Gn(wu(or), "@react-aria/grid"), n = xs(), r = (n === "pointer" || n === "virtual" || n == null) && typeof window < "u" && "ontouchstart" in window, s = l.useMemo(() => {
    let o = e.selectionManager.selectionMode, c = e.selectionManager.selectionBehavior, u;
    return r && (u = t.format("longPressToSelect")), c === "replace" && o !== "none" && e.hasItemActions ? u : void 0;
  }, [
    e.selectionManager.selectionMode,
    e.selectionManager.selectionBehavior,
    e.hasItemActions,
    t,
    r
  ]);
  return bs(s);
}
function $u(e, t, n) {
  let { isVirtualized: r, keyboardDelegate: s, layoutDelegate: i, onAction: o, disallowTypeAhead: c, linkBehavior: u = "action", keyboardNavigationBehavior: x = "arrow", escapeKeyBehavior: m = "clearSelection", shouldSelectOnPressUp: p } = e;
  !e["aria-label"] && !e["aria-labelledby"] && console.warn("An aria-label or aria-labelledby prop is required for accessibility.");
  let { listProps: b } = ei({
    selectionManager: t.selectionManager,
    collection: t.collection,
    disabledKeys: t.disabledKeys,
    ref: n,
    keyboardDelegate: s,
    layoutDelegate: i,
    isVirtualized: r,
    selectOnFocus: t.selectionManager.selectionBehavior === "replace",
    shouldFocusWrap: e.shouldFocusWrap,
    linkBehavior: u,
    disallowTypeAhead: c,
    autoFocus: e.autoFocus,
    escapeKeyBehavior: m,
    UNSTABLE_focusOnEntry: e.UNSTABLE_focusOnEntry
  }), C = vs(e.id);
  sr.set(t, {
    id: C,
    onAction: o,
    linkBehavior: u,
    keyboardNavigationBehavior: x,
    shouldSelectOnPressUp: p
  });
  let v = Cu({
    selectionManager: t.selectionManager,
    hasItemActions: !!o
  }), f = Du(n, {
    isDisabled: t.collection.size !== 0
  }), d = $t(e, {
    labelable: !0
  }), g = it(
    d,
    {
      role: "grid",
      id: C,
      "aria-multiselectable": t.selectionManager.selectionMode === "multiple" ? "true" : void 0
    },
    // If collection is empty, make sure the grid is tabbable unless there is a child tabbable element.
    t.collection.size === 0 ? {
      tabIndex: f ? -1 : 0
    } : b,
    v
  );
  return r && (g["aria-rowcount"] = t.collection.size, g["aria-colcount"] = 1), yu({}, t), {
    gridProps: g
  };
}
const Rr = {
  expand: {
    ltr: "ArrowRight",
    rtl: "ArrowLeft"
  },
  collapse: {
    ltr: "ArrowLeft",
    rtl: "ArrowRight"
  }
};
function Su(e, t, n) {
  var j, S, L, te;
  let { node: r, isVirtualized: s, focusMode: i = "row", allowsArrowNavigation: o } = e, { direction: c } = ys(), { onAction: u, linkBehavior: x, keyboardNavigationBehavior: m, shouldSelectOnPressUp: p } = sr.get(t), b = ti(), C = l.useRef(null), v = () => {
    if (n.current !== null) {
      if (i === "child") {
        if (yr(n.current) && n.current !== Qt(en(n.current))) return;
        let I = fn(n.current, {
          tabbable: !0
        }).firstChild();
        if (I) {
          dt(I), mt(I, {
            containingElement: gt(I)
          });
          return;
        }
      }
      (C.current != null && r.key !== C.current || !yr(n.current)) && dt(n.current);
    }
  }, f = {}, d = e.hasChildItems, g = t.selectionManager.isLink(r.key);
  if (r != null && "expandedKeys" in t) {
    let k = (S = (j = t.collection).getChildren) == null ? void 0 : S.call(j, r.key);
    d = d || [
      ...k ?? []
    ].length > 1, u == null && !g && t.selectionManager.selectionMode === "none" && d && (u = () => t.toggleKey(r.key));
    let I = d ? t.expandedKeys.has(r.key) : void 0, K = 1, ne = r.index;
    if (r.level >= 0 && (r == null ? void 0 : r.parentKey) != null) {
      let U = t.collection.getItem(r.parentKey);
      if (U) {
        let Y = Eu(U, t.collection);
        K = [
          ...Y
        ].filter((_) => _.type === "item").length, ne > 0 && Y[0].type !== "item" && (ne -= 1);
      }
    } else K = [
      ...t.collection
    ].filter((U) => U.level === 0 && U.type === "item").length;
    f = {
      "aria-expanded": I,
      "aria-level": r.level + 1,
      "aria-posinset": ne + 1,
      "aria-setsize": K
    };
  }
  let { itemProps: w, ...D } = ni({
    selectionManager: t.selectionManager,
    key: r.key,
    ref: n,
    isVirtualized: s,
    shouldSelectOnPressUp: e.shouldSelectOnPressUp || p,
    onAction: u || (L = r.props) != null && L.onAction ? ri((te = r.props) == null ? void 0 : te.onAction, u ? () => u(r.key) : void 0) : void 0,
    focus: v,
    linkBehavior: x
  }), B = (k) => {
    var ne;
    let I = Qt(en(n.current));
    if (!tn(k.currentTarget, Ot(k)) || !n.current || !I) return;
    let K = fn(n.current);
    if (K.currentNode = I, !zr(k, t, r, d, c, I, n.current, o))
      switch (k.key) {
        case "ArrowLeft":
          if (m === "arrow") {
            let U = c === "rtl" ? K.nextNode() : K.previousNode();
            if (U)
              k.preventDefault(), k.stopPropagation(), dt(U), mt(U, {
                containingElement: gt(n.current)
              });
            else if (k.preventDefault(), k.stopPropagation(), c === "rtl")
              dt(n.current), mt(n.current, {
                containingElement: gt(n.current)
              });
            else {
              K.currentNode = n.current;
              let Y = Ar(K);
              Y && (dt(Y), mt(Y, {
                containingElement: gt(n.current)
              }));
            }
          }
          break;
        case "ArrowRight":
          if (m === "arrow") {
            let U = c === "rtl" ? K.previousNode() : K.nextNode();
            if (U)
              k.preventDefault(), k.stopPropagation(), dt(U), mt(U, {
                containingElement: gt(n.current)
              });
            else if (k.preventDefault(), k.stopPropagation(), c === "ltr")
              dt(n.current), mt(n.current, {
                containingElement: gt(n.current)
              });
            else {
              K.currentNode = n.current;
              let Y = Ar(K);
              Y && (dt(Y), mt(Y, {
                containingElement: gt(n.current)
              }));
            }
          }
          break;
        case "ArrowUp":
        case "ArrowDown":
          !k.altKey && tn(n.current, Ot(k)) && (k.stopPropagation(), k.preventDefault(), (ne = n.current.parentElement) == null || ne.dispatchEvent(new KeyboardEvent(k.nativeEvent.type, k.nativeEvent)));
          break;
      }
  }, P = (k) => {
    if (C.current = r.key, Ot(k) !== n.current) {
      si() || t.selectionManager.setFocusedKey(r.key);
      return;
    }
    i === "child" && k.relatedTarget && tn(n.current, k.relatedTarget) || requestAnimationFrame(() => {
      i === "child" && Qt(en(n.current)) === n.current && v();
    });
  }, T = (k) => {
    let I = Qt(en(n.current));
    if (!(!tn(k.currentTarget, Ot(k)) || !n.current || !I)) {
      if (m === "tab") {
        if (Ot(k) !== n.current && k.key !== "Tab") {
          k.stopPropagation();
          return;
        }
        if (zr(k, t, r, d, c, I, n.current, o)) return;
      }
      switch (k.key) {
        case "Tab":
          if (m === "tab") {
            let K = fn(n.current, {
              tabbable: !0
            });
            K.currentNode = I, (k.shiftKey ? K.previousNode() : K.nextNode()) && k.stopPropagation();
          }
      }
    }
  }, $ = Ds(r.props), O = D.hasAction ? $ : {}, V = it(w, O, {
    role: "row",
    onKeyDownCapture: m === "arrow" || o ? B : void 0,
    onFocus: P,
    // 'aria-label': [(node.textValue || undefined), rowAnnouncement].filter(Boolean).join(', '),
    "aria-label": r["aria-label"] || r.textValue || void 0,
    "aria-selected": t.selectionManager.canSelectItem(r.key) ? t.selectionManager.isSelected(r.key) : void 0,
    "aria-disabled": t.selectionManager.isDisabled(r.key) || void 0,
    "aria-labelledby": b && (r["aria-label"] || r.textValue) ? `${Mr(t, r.key)} ${b}` : void 0,
    id: Mr(t, r.key)
  });
  i === "child" && o && m === "tab" && (V.tabIndex = -1);
  let J = V.onKeyDown;
  if (V.onKeyDown = (k) => {
    T(k), k.isPropagationStopped() || J == null || J(k);
  }, s) {
    let { collection: k } = t, I = [
      ...k
    ];
    V["aria-rowindex"] = I.find((K) => K.type === "section") ? [
      ...k.getKeys()
    ].filter((K) => {
      var ne;
      return ((ne = k.getItem(K)) == null ? void 0 : ne.type) !== "section";
    }).findIndex((K) => K === r.key) + 1 : r.index + 1;
  }
  let M = {
    role: "gridcell",
    "aria-colindex": 1
  };
  return {
    rowProps: {
      ...it(V, f)
    },
    gridCellProps: M,
    descriptionProps: {
      id: b
    },
    ...D
  };
}
function zr(e, t, n, r, s, i, o, c) {
  var u;
  if (!("expandedKeys" in t) || !c && i !== o) return !1;
  if (e.key === Rr.expand[s] && t.selectionManager.focusedKey === n.key && r && !t.expandedKeys.has(n.key))
    return t.toggleKey(n.key), e.stopPropagation(), !0;
  if (e.key === Rr.collapse[s] && t.selectionManager.focusedKey === n.key) {
    if (r && t.expandedKeys.has(n.key))
      return t.toggleKey(n.key), e.stopPropagation(), !0;
    if (!t.expandedKeys.has(n.key) && n.parentKey && ((u = t.collection.getItem(n.parentKey)) == null ? void 0 : u.type) === "item")
      return t.selectionManager.setFocusedKey(n.parentKey), e.stopPropagation(), !0;
  }
  return !1;
}
function Ar(e) {
  let t = null, n = null;
  do
    n = e.lastChild(), n && (t = n);
  while (n);
  return t;
}
function Eu(e, t) {
  var o;
  let n = (o = t.getChildren) == null ? void 0 : o.call(t, e.key), r = n ? Array.from(n) : [], s = r.length > 0 ? r[0] : null, i = [];
  for (; s; )
    i.push(s), s = s.nextKey != null ? t.getItem(s.nextKey) : null;
  return i;
}
const Eo = /* @__PURE__ */ new WeakMap();
function ju(e, t, n) {
  let { direction: r } = ys(), s = e.keyboardDelegate || new oi({
    collection: t.collection,
    ref: n,
    orientation: "horizontal",
    direction: r,
    disabledKeys: t.disabledKeys,
    disabledBehavior: t.selectionManager.disabledBehavior
  }), { labelProps: i, fieldProps: o, descriptionProps: c, errorMessageProps: u } = ai({
    ...e,
    labelElementType: "span"
  }), { gridProps: x } = $u({
    ...e,
    ...o,
    keyboardDelegate: s,
    shouldFocusWrap: !0,
    linkBehavior: "override",
    keyboardNavigationBehavior: "tab"
  }, t, n), [m, p] = l.useState(!1), { focusWithinProps: b } = ii({
    onFocusWithinChange: p
  }), C = $t(e), v = l.useRef(t.collection.size);
  return l.useEffect(() => {
    n.current && v.current > 0 && t.collection.size === 0 && m && n.current.focus(), v.current = t.collection.size;
  }, [
    t.collection.size,
    m,
    n
  ]), Eo.set(t, {
    onRemove: e.onRemove
  }), {
    gridProps: it(x, C, {
      role: t.collection.size ? "grid" : "group",
      "aria-atomic": !1,
      "aria-relevant": "additions",
      "aria-live": m ? "polite" : "off",
      ...b,
      ...o
    }),
    labelProps: i,
    descriptionProps: c,
    errorMessageProps: u
  };
}
var jo = {};
jo = {
  removeButtonLabel: "إزالة",
  removeDescription: "اضغط على مفتاح DELETE لإزالة علامة."
};
var ko = {};
ko = {
  removeButtonLabel: "Премахване",
  removeDescription: "Натиснете Delete, за да премахнете маркера."
};
var Bo = {};
Bo = {
  removeButtonLabel: "Odebrat",
  removeDescription: "Stisknutím klávesy Delete odeberete značku."
};
var Po = {};
Po = {
  removeButtonLabel: "Fjern",
  removeDescription: "Tryk på Slet for at fjerne tag."
};
var Mo = {};
Mo = {
  removeButtonLabel: "Entfernen",
  removeDescription: "Auf „Löschen“ drücken, um das Tag zu entfernen."
};
var No = {};
No = {
  removeButtonLabel: "Κατάργηση",
  removeDescription: "Πατήστε Διαγραφή για να καταργήσετε την ετικέτα."
};
var Ro = {};
Ro = {
  removeDescription: "Press Delete to remove tag.",
  removeButtonLabel: "Remove"
};
var zo = {};
zo = {
  removeButtonLabel: "Quitar",
  removeDescription: "Pulse Eliminar para quitar la etiqueta."
};
var Ao = {};
Ao = {
  removeButtonLabel: "Eemalda",
  removeDescription: "Sildi eemaldamiseks vajutage kustutusklahvi Delete."
};
var Oo = {};
Oo = {
  removeButtonLabel: "Poista",
  removeDescription: "Poista tunniste painamalla Poista-painiketta."
};
var To = {};
To = {
  removeButtonLabel: "Supprimer",
  removeDescription: "Appuyez sur Supprimer pour supprimer l’étiquette."
};
var _o = {};
_o = {
  removeButtonLabel: "הסר",
  removeDescription: "לחץ על מחק כדי להסיר תג."
};
var Io = {};
Io = {
  removeButtonLabel: "Ukloni",
  removeDescription: "Pritisnite Delete za uklanjanje oznake."
};
var Lo = {};
Lo = {
  removeButtonLabel: "Eltávolítás",
  removeDescription: "Nyomja meg a Delete billentyűt a címke eltávolításához."
};
var Fo = {};
Fo = {
  removeButtonLabel: "Rimuovi",
  removeDescription: "Premi Elimina per rimuovere il tag."
};
var Wo = {};
Wo = {
  removeButtonLabel: "削除",
  removeDescription: "タグを削除するには、Delete キーを押します。"
};
var Ho = {};
Ho = {
  removeButtonLabel: "제거",
  removeDescription: "태그를 제거하려면 Delete 키를 누르십시오."
};
var Vo = {};
Vo = {
  removeButtonLabel: "Pašalinti",
  removeDescription: "Norėdami pašalinti žymą, paspauskite „Delete“ klavišą."
};
var Ko = {};
Ko = {
  removeButtonLabel: "Noņemt",
  removeDescription: "Nospiediet Delete [Dzēst], lai noņemtu tagu."
};
var Yo = {};
Yo = {
  removeButtonLabel: "Fjern",
  removeDescription: "Trykk på Slett for å fjerne taggen."
};
var Xo = {};
Xo = {
  removeButtonLabel: "Verwijderen",
  removeDescription: "Druk op Verwijderen om de tag te verwijderen."
};
var qo = {};
qo = {
  removeButtonLabel: "Usuń",
  removeDescription: "Naciśnij Usuń, aby usunąć znacznik."
};
var Uo = {};
Uo = {
  removeButtonLabel: "Remover",
  removeDescription: "Pressione Delete para remover a tag."
};
var Go = {};
Go = {
  removeButtonLabel: "Eliminar",
  removeDescription: "Prima Delete para eliminar a tag."
};
var Zo = {};
Zo = {
  removeButtonLabel: "Îndepărtaţi",
  removeDescription: "Apăsați pe Delete (Ștergere) pentru a elimina eticheta."
};
var Jo = {};
Jo = {
  removeButtonLabel: "Удалить",
  removeDescription: "Нажмите DELETE, чтобы удалить тег."
};
var Qo = {};
Qo = {
  removeButtonLabel: "Odstrániť",
  removeDescription: "Ak chcete odstrániť značku, stlačte kláves Delete."
};
var ea = {};
ea = {
  removeButtonLabel: "Odstrani",
  removeDescription: "Pritisnite Delete, da odstranite oznako."
};
var ta = {};
ta = {
  removeButtonLabel: "Ukloni",
  removeDescription: "Pritisnite Obriši da biste uklonili oznaku."
};
var na = {};
na = {
  removeButtonLabel: "Ta bort",
  removeDescription: "Tryck på Radera för att ta bort taggen."
};
var ra = {};
ra = {
  removeButtonLabel: "Kaldır",
  removeDescription: "Etiketi kaldırmak için Sil tuşuna basın."
};
var sa = {};
sa = {
  removeButtonLabel: "Вилучити",
  removeDescription: "Натисніть Delete, щоб вилучити тег."
};
var oa = {};
oa = {
  removeButtonLabel: "删除",
  removeDescription: "按下“删除”以删除标记。"
};
var aa = {};
aa = {
  removeButtonLabel: "移除",
  removeDescription: "按 Delete 鍵以移除標記。"
};
var ia = {};
ia = {
  "ar-AE": jo,
  "bg-BG": ko,
  "cs-CZ": Bo,
  "da-DK": Po,
  "de-DE": Mo,
  "el-GR": No,
  "en-US": Ro,
  "es-ES": zo,
  "et-EE": Ao,
  "fi-FI": Oo,
  "fr-FR": To,
  "he-IL": _o,
  "hr-HR": Io,
  "hu-HU": Lo,
  "it-IT": Fo,
  "ja-JP": Wo,
  "ko-KR": Ho,
  "lt-LT": Vo,
  "lv-LV": Ko,
  "nb-NO": Yo,
  "nl-NL": Xo,
  "pl-PL": qo,
  "pt-BR": Uo,
  "pt-PT": Go,
  "ro-RO": Zo,
  "ru-RU": Jo,
  "sk-SK": Qo,
  "sl-SI": ea,
  "sr-SP": ta,
  "sv-SE": na,
  "tr-TR": ra,
  "uk-UA": sa,
  "zh-CN": oa,
  "zh-TW": aa
};
function ku(e) {
  return e && e.__esModule ? e.default : e;
}
function Bu(e, t, n) {
  let { item: r } = e, s = Gn(ku(ia), "@react-aria/tag"), i = vs(), { onRemove: o } = Eo.get(t) || {}, { rowProps: c, gridCellProps: u, ...x } = Su({
    node: r
  }, t, n), { descriptionProps: m, ...p } = x, b = t.disabledKeys.has(r.key) || r.props.isDisabled, { keyboardProps: C } = li({
    isDisabled: b,
    shortcuts: {
      Delete: () => {
        t.selectionManager.isSelected(r.key) ? o == null || o(new Set(t.selectionManager.selectedKeys)) : o == null || o(/* @__PURE__ */ new Set([
          r.key
        ]));
      },
      Backspace: () => {
        t.selectionManager.isSelected(r.key) ? o == null || o(new Set(t.selectionManager.selectedKeys)) : o == null || o(/* @__PURE__ */ new Set([
          r.key
        ]));
      }
    },
    allowRepeats: !0
  }), v = xs();
  v === "virtual" && typeof window < "u" && "ontouchstart" in window && (v = "pointer");
  let f = o && (v === "keyboard" || v === "virtual") ? s.format("removeDescription") : "", d = bs(f), g = r.key === t.selectionManager.focusedKey, w = t.selectionManager.focusedKey != null, D = -1;
  !b && (g || !w) && (D = 0);
  let B = $t(r.props), P = Ds(r.props), { focusableProps: T } = ui({
    ...r.props,
    isDisabled: b
  }, n);
  return {
    removeButtonProps: {
      "aria-label": s.format("removeButtonLabel"),
      "aria-labelledby": `${i} ${c.id}`,
      isDisabled: b,
      id: i,
      onPress: () => o ? o(/* @__PURE__ */ new Set([
        r.key
      ])) : null
    },
    rowProps: it(T, c, B, P, {
      tabIndex: D,
      ...o ? C : {},
      "aria-describedby": d["aria-describedby"]
    }),
    gridCellProps: it(u, {
      "aria-errormessage": e["aria-errormessage"],
      "aria-label": e["aria-label"]
    }),
    ...p,
    allowsRemoving: !!o
  };
}
const Pu = /* @__PURE__ */ l.createContext(null), la = /* @__PURE__ */ l.createContext(null), Mu = /* @__PURE__ */ l.forwardRef(function(t, n) {
  return [t, n] = Zn(t, n, Pu), /* @__PURE__ */ be.createElement(Rt.Provider, {
    value: null
  }, /* @__PURE__ */ be.createElement(ci, {
    content: t.children
  }, (r) => /* @__PURE__ */ be.createElement(Nu, {
    props: t,
    forwardedRef: n,
    collection: r
  })));
});
function Nu({ props: e, forwardedRef: t, collection: n }) {
  let r = l.useRef(null), { id: s, ...i } = e;
  [i, r] = Zn(i, r, bi);
  let { filter: o, shouldUseVirtualFocus: c, ...u } = i, [x, m] = vi(!e["aria-label"] && !e["aria-labelledby"]), p = pu({
    ...u,
    children: void 0,
    collection: n
  }), b = mu(p, o), C = $t(i, {
    global: !0
  }), v = Object.fromEntries(Object.entries(C).map(([D, B]) => [
    D,
    D === "id" ? B : void 0
  ])), { gridProps: f, labelProps: d, descriptionProps: g, errorMessageProps: w } = ju({
    ...u,
    ...v,
    label: m
  }, b, r);
  return /* @__PURE__ */ be.createElement(yn.div, {
    render: e.render,
    ...C,
    id: s,
    ref: t,
    slot: e.slot || void 0,
    className: e.className ?? "react-aria-TagGroup",
    style: e.style
  }, /* @__PURE__ */ be.createElement(Cs, {
    values: [
      [
        yi,
        {
          ...d,
          elementType: "span",
          ref: x
        }
      ],
      [
        la,
        {
          ...f,
          ref: r
        }
      ],
      [
        Rt,
        b
      ],
      [
        Di,
        {
          slots: {
            description: g,
            errorMessage: w
          }
        }
      ]
    ]
  }, e.children));
}
const Ru = /* @__PURE__ */ l.forwardRef(function(t, n) {
  return l.useContext(Rt) ? /* @__PURE__ */ be.createElement(zu, {
    props: t,
    forwardedRef: n
  }) : /* @__PURE__ */ be.createElement(di, t);
});
function zu({ props: e, forwardedRef: t }) {
  let n = l.useContext(Rt), { CollectionRoot: r } = l.useContext($s), [s, i] = Zn({}, t, la), { focusProps: o, isFocused: c, isFocusVisible: u } = ws(), x = {
    isEmpty: n.collection.size === 0,
    isFocused: c,
    isFocusVisible: u,
    state: n
  }, m = Un({
    ...e,
    children: void 0,
    defaultClassName: "react-aria-TagList",
    values: x
  }), p = wi(n.selectionManager.focusedKey), b = $t(e, {
    global: !0
  });
  return /* @__PURE__ */ be.createElement(yn.div, {
    ...it(b, m, s, o),
    ref: i,
    "data-empty": n.collection.size === 0 || void 0,
    "data-focused": c || void 0,
    "data-focus-visible": u || void 0
  }, /* @__PURE__ */ be.createElement(Ci, null, n.collection.size === 0 && e.renderEmptyState ? e.renderEmptyState(x) : /* @__PURE__ */ be.createElement(r, {
    collection: n.collection,
    persistedKeys: p
  })));
}
const Au = /* @__PURE__ */ gs(fi, (e, t, n) => {
  let r = l.useContext(Rt), s = hi(t), { focusProps: i, isFocusVisible: o } = ws({
    within: !1
  }), { rowProps: c, gridCellProps: u, removeButtonProps: x, ...m } = Bu({
    item: n
  }, r, s), { hoverProps: p, isHovered: b } = pi({
    isDisabled: !m.allowsSelection && !m.hasAction,
    onHoverStart: n.props.onHoverStart,
    onHoverChange: n.props.onHoverChange,
    onHoverEnd: n.props.onHoverEnd
  }), C = Un({
    ...e,
    id: void 0,
    children: n.rendered,
    defaultClassName: "react-aria-Tag",
    values: {
      ...m,
      isFocusVisible: o,
      isHovered: b,
      selectionMode: r.selectionManager.selectionMode,
      selectionBehavior: r.selectionManager.selectionBehavior
    }
  });
  l.useEffect(() => {
    n.textValue;
  }, [
    n.textValue
  ]);
  let v = $t(e, {
    global: !0
  });
  return delete v.id, delete v.onClick, /* @__PURE__ */ be.createElement(yn.div, {
    ref: s,
    ...it(v, C, c, i, p),
    "data-selected": m.isSelected || void 0,
    "data-disabled": m.isDisabled || void 0,
    "data-hovered": b || void 0,
    "data-focused": m.isFocused || void 0,
    "data-focus-visible": o || void 0,
    "data-pressed": m.isPressed || void 0,
    "data-allows-removing": m.allowsRemoving || void 0,
    "data-selection-mode": r.selectionManager.selectionMode === "none" ? void 0 : r.selectionManager.selectionMode
  }, /* @__PURE__ */ be.createElement("div", {
    ...u,
    style: {
      display: "contents"
    }
  }, /* @__PURE__ */ be.createElement(Cs, {
    values: [
      [
        mi,
        {
          slots: {
            remove: x
          }
        }
      ],
      [
        $s,
        gi
      ],
      [
        xi,
        {
          isSelected: m.isSelected
        }
      ]
    ]
  }, C.children)));
}), Ou = (e, t) => {
  var i;
  const n = [], r = (i = l.Children.map(e, (o) => /* @__PURE__ */ l.isValidElement(o) && o.type === t ? (n.push(o), null) : o)) == null ? void 0 : i.filter(Boolean), s = n.length > 0 ? n : void 0;
  return [r, s];
}, ar = /* @__PURE__ */ l.createContext({}), Vn = ({
  children: e,
  className: t,
  size: n,
  variant: r,
  ...s
}) => {
  const i = l.useMemo(() => fu(), []), o = l.useMemo(() => ({
    slots: i,
    size: n,
    variant: r
  }), [i, n, r]);
  return /* @__PURE__ */ a.jsx(xu, {
    children: /* @__PURE__ */ a.jsx(ar, {
      value: o,
      children: /* @__PURE__ */ a.jsx(Mu, {
        className: i.base({
          className: t
        }),
        "data-slot": "tag-group",
        ...s,
        children: e
      })
    })
  });
};
Vn.displayName = "HeroUI.TagGroup";
const ua = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: r
  } = l.use(ar);
  return /* @__PURE__ */ a.jsx(Ru, {
    className: Jn(t, r == null ? void 0 : r.list()),
    "data-slot": "tag-group-list",
    ...n,
    children: e
  });
};
ua.displayName = "HeroUI.TagGroup.List";
const Or = Object.assign(Vn, {
  Root: Vn,
  List: ua
}), ca = /* @__PURE__ */ l.createContext({}), Kn = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    size: r,
    variant: s
  } = l.use(ar), i = l.useMemo(() => hu({
    size: r,
    variant: s
  }), [r, s]), o = l.useMemo(() => {
    if (typeof e == "string")
      return e;
    if (typeof e == "object")
      return l.Children.toArray(e).filter((m) => typeof m == "string").at(0);
  }, [e]), [c, u] = l.useMemo(() => typeof e == "function" ? [e, void 0] : Ou(e, gn), [e]), x = l.useMemo(() => ({
    slots: i
  }), [i]);
  return /* @__PURE__ */ a.jsx(Au, {
    className: Jn(t, i.base()),
    "data-slot": "tag",
    textValue: o,
    ...n,
    children: (m) => /* @__PURE__ */ a.jsx(ca, {
      value: x,
      children: typeof e == "function" ? e(m) : /* @__PURE__ */ a.jsxs(a.Fragment, {
        children: [c, !!m.allowsRemoving && (u && u.length > 0 ? u : /* @__PURE__ */ a.jsx(gn, {}))]
      })
    })
  });
};
Kn.displayName = "HeroUI.Tag";
const gn = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: r
  } = l.use(ca);
  return /* @__PURE__ */ a.jsx($i, {
    "aria-label": "Remove tag",
    className: Jn(t, r == null ? void 0 : r.removeButton()),
    "data-slot": "tag-remove-button",
    slot: "remove",
    ...n,
    children: e
  });
};
gn.displayName = "HeroUI.Tag.RemoveButton";
const Tu = Object.assign(Kn, {
  Root: Kn,
  RemoveButton: gn
}), _u = [
  ["path", { d: "M17.25 3V10.5M21 6.75L13.5 6.75", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], da = [
  ["path", { d: "M2.99982 12.0002H10.9998", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.9998 5.00015L20.9998 5.00015", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M11.9998 19.0002L20.9998 19.0002", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M2.99982 5.00015H9.99982M9.99982 5.00015V3.00015M9.99982 5.00015V7.00015", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M2.99982 19.0002H7.99982M7.99982 19.0002V17.0002M7.99982 19.0002V21.0002", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M14.9998 12.0002L20.9998 12.0002M14.9998 12.0002V10.0002M14.9998 12.0002V14.0002", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
];
function Iu(e) {
  const t = tu(() => ru(e)), { isStatic: n } = l.useContext(nu);
  if (n) {
    const [, r] = l.useState(e);
    l.useEffect(() => t.on("change", r), []);
  }
  return t;
}
const Lu = /* @__PURE__ */ new Set(["light", "switch", "input_boolean", "climate", "fan", "cover", "lock", "media_player", "vacuum", "sensor", "binary_sensor"]);
function Fu({
  isOpen: e,
  onOpenChange: t,
  widgets: n,
  hidden: r,
  sections: s = [],
  pinnedIds: i = [],
  onAdd: o,
  onPinCard: c
}) {
  var J;
  const [u, x] = l.useState("widgets"), [m, p] = l.useState(""), [b, C] = l.useState(""), v = Ge((M) => M.resolvedEntities), f = Ge((M) => M.resolvedAreas), d = l.useMemo(() => {
    var j;
    if (b && s.some((S) => S.id === b)) return b;
    const M = s.find((S) => S.id.startsWith("custom:"));
    return (M == null ? void 0 : M.id) ?? ((j = s[0]) == null ? void 0 : j.id) ?? "rooms";
  }, [b, s]), g = l.useMemo(() => new Set(i), [i]), w = m.trim().toLowerCase(), D = l.useMemo(
    () => bl.map((M) => ({
      section: M,
      items: n.filter((j) => j.section === M)
    })).filter((M) => M.items.length > 0),
    [n]
  ), B = l.useMemo(() => {
    const M = Object.values(v).filter((S) => !S.hidden && Lu.has(S.domain));
    return (w ? M.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(w)) : M).sort((S, L) => S.name.localeCompare(L.name)).slice(0, 60);
  }, [v, w]), P = l.useMemo(() => {
    const M = Object.values(v).filter((S) => !S.hidden && (S.domain === "scene" || S.domain === "script" || S.domain === "button"));
    return (w ? M.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(w)) : M).sort((S, L) => S.name.localeCompare(L.name)).slice(0, 60);
  }, [v, w]), T = l.useMemo(() => {
    const M = Object.values(v).filter((S) => !S.hidden && S.domain === "camera");
    return (w ? M.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(w)) : M).sort((S, L) => S.name.localeCompare(L.name));
  }, [v, w]), $ = l.useMemo(() => (w ? f.filter((j) => `${j.name} ${j.area_id}`.toLowerCase().includes(w)) : f).slice(0, 60), [f, w]), O = ((J = s.find((M) => M.id === d)) == null ? void 0 : J.title) ?? "Overview", V = (M, j, S, L) => {
    const te = g.has(M);
    return /* @__PURE__ */ a.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
      /* @__PURE__ */ a.jsx("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ a.jsx(Z, { icon: L, size: 16 }) }),
      /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
        /* @__PURE__ */ a.jsx("span", { className: "truncate text-sm font-medium", children: j }),
        /* @__PURE__ */ a.jsx("span", { className: "truncate text-[11px] text-muted", children: S })
      ] }),
      te ? /* @__PURE__ */ a.jsxs("span", { className: "inline-flex shrink-0 items-center gap-1 text-xs text-muted", children: [
        /* @__PURE__ */ a.jsx(Z, { icon: Fn, size: 14, className: "text-success" }),
        "Pinned"
      ] }) : /* @__PURE__ */ a.jsxs(
        Ee,
        {
          size: "sm",
          variant: "tertiary",
          className: "pro-touch-44 shrink-0",
          isDisabled: !c,
          "aria-label": `Pin ${j}`,
          onPress: () => c == null ? void 0 : c(M, d),
          children: [
            /* @__PURE__ */ a.jsx(Z, { icon: Dt, size: 14 }),
            "Pin"
          ]
        }
      )
    ] }, M);
  };
  return /* @__PURE__ */ a.jsx(Ss, { isOpen: e, onOpenChange: t, title: "Add to Overview", subtitle: `${r.length} hidden widgets · ${i.length} pinned cards`, icon: Dt, page: "overview", size: "lg", children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsx(
      In,
      {
        label: "Category",
        value: u,
        onChange: x,
        options: [
          { id: "widgets", label: "Widgets" },
          { id: "entities", label: "Entities" },
          { id: "rooms", label: "Rooms" },
          { id: "scenes", label: "Scenes & Scripts" },
          { id: "cameras", label: "Cameras" }
        ]
      }
    ),
    u !== "widgets" ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ a.jsx(Hn, { "aria-label": "Search items", value: m, onChange: p, className: "min-w-[180px] flex-1", children: /* @__PURE__ */ a.jsxs(vt, { fullWidth: !0, variant: "secondary", children: [
        /* @__PURE__ */ a.jsx(vt.Prefix, { children: /* @__PURE__ */ a.jsx(Z, { icon: Si, size: 15, className: "text-muted" }) }),
        /* @__PURE__ */ a.jsx(vt.Input, { placeholder: "Filter by name or entity ID…" })
      ] }) }),
      s.length > 0 ? /* @__PURE__ */ a.jsxs(he, { children: [
        /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "secondary", className: "h-10 gap-1.5 text-xs", children: [
          /* @__PURE__ */ a.jsxs("span", { children: [
            "Section: ",
            O
          ] }),
          /* @__PURE__ */ a.jsx(Z, { icon: Ln, size: 13 })
        ] }),
        /* @__PURE__ */ a.jsx(he.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-48 overflow-y-auto", children: /* @__PURE__ */ a.jsx(he.Menu, { "aria-label": "Target section", onAction: (M) => C(String(M)), children: s.map((M) => /* @__PURE__ */ a.jsx(he.Item, { id: M.id, textValue: M.title, children: /* @__PURE__ */ a.jsx(qe, { children: M.title }) }, M.id)) }) })
      ] }) : null
    ] }) : null,
    u === "widgets" ? D.map(({ section: M, items: j }) => /* @__PURE__ */ a.jsxs("section", { "aria-label": pn[M], className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ a.jsx("h3", { className: "px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: pn[M] }),
      /* @__PURE__ */ a.jsx("ul", { className: "flex flex-col gap-1.5", children: j.map((S) => {
        const L = r.includes(S.id);
        return /* @__PURE__ */ a.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
          /* @__PURE__ */ a.jsx("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ a.jsx(Z, { icon: S.icon, size: 16 }) }),
          /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-medium", children: S.title }),
          L ? /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "tertiary", className: "pro-touch-44", "aria-label": `Add ${S.title}`, onPress: () => o(S), children: [
            /* @__PURE__ */ a.jsx(Z, { icon: Dt, size: 14 }),
            "Add"
          ] }) : /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted", children: [
            /* @__PURE__ */ a.jsx(Z, { icon: Fn, size: 14, className: "text-success" }),
            "On the page"
          ] })
        ] }, S.id);
      }) })
    ] }, M)) : u === "entities" ? /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      B.map((M) => V(`entity:${M.entity_id}`, M.name || M.entity_id, M.entity_id, Zl)),
      B.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching entities." }) : null
    ] }) : u === "rooms" ? /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      $.map((M) => {
        var j;
        return V(`room:${M.area_id}`, M.name, `${((j = M.entities) == null ? void 0 : j.length) ?? 0} entities`, Es);
      }),
      $.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching rooms." }) : null
    ] }) : u === "scenes" ? /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      P.map(
        (M) => V(`${M.domain === "script" ? "script" : "scene"}:${M.entity_id}`, M.name || M.entity_id, M.entity_id, Ei)
      ),
      P.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching scenes or scripts." }) : null
    ] }) : /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      T.map((M) => V(`camera:${M.entity_id}`, M.name || M.entity_id, M.entity_id, Jl)),
      T.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching cameras." }) : null
    ] })
  ] }) });
}
function Wu({ isEditing: e, isDirty: t, hiddenCount: n, onBegin: r, onAddWidgets: s, onReset: i, onCancel: o, onSave: c }) {
  return e ? /* @__PURE__ */ a.jsxs("div", { role: "toolbar", "aria-label": "Customize Overview", className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "tertiary", onPress: s, children: [
      /* @__PURE__ */ a.jsx(Z, { icon: Dt, size: 16 }),
      "Add widgets",
      n > 0 ? ` (${n})` : ""
    ] }),
    /* @__PURE__ */ a.jsx(Ee, { size: "sm", variant: "ghost", onPress: i, children: "Reset" }),
    /* @__PURE__ */ a.jsx(Ee, { size: "sm", variant: "ghost", onPress: o, children: "Cancel" }),
    /* @__PURE__ */ a.jsx(Ee, { size: "sm", variant: "primary", onPress: c, isDisabled: !t, children: "Save" })
  ] }) : /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "tertiary", onPress: r, children: [
    /* @__PURE__ */ a.jsx(Z, { icon: vl, size: 16 }),
    "Customize"
  ] });
}
const Hu = [
  { id: "all_and_tab", label: "All + Tab" },
  { id: "tab_only", label: "Tab only" },
  { id: "hidden", label: "Hidden" }
];
function Vu({
  isOpen: e,
  onOpenChange: t,
  layout: n,
  device: r,
  widgets: s,
  renameTargetId: i,
  onClearRenameTarget: o,
  onUpdateLayout: c
}) {
  var B, P, T;
  const [u, x] = l.useState(""), [m, p] = l.useState(""), b = rr[r];
  l.useEffect(() => {
    i && p(wt(n, i));
  }, [i, n]);
  const C = () => {
    const $ = u.trim();
    $ && (c((O) => Dl(O, $).layout), x(""));
  }, v = () => {
    if (!i) return;
    const $ = m.trim();
    $ && c((O) => yl(O, i, $)), o == null || o();
  }, f = n.sectionOrder.filter(
    ($) => Pt(n, $) !== "hidden" && ((n.items[$] ?? []).some((O) => !n.hidden.includes(O.i)) || kt(n, $))
  ), d = [
    { id: "all", label: "All" },
    ...f.map(($) => ({ id: $, label: wt(n, $) }))
  ], g = ((B = n.header) == null ? void 0 : B.showAttentionPills) ?? !0, w = ((P = n.header) == null ? void 0 : P.showTabs) ?? !0, D = (T = n.header) != null && T.defaultTab && d.some(($) => {
    var O;
    return $.id === ((O = n.header) == null ? void 0 : O.defaultTab);
  }) ? n.header.defaultTab : "all";
  return /* @__PURE__ */ a.jsx(
    Ss,
    {
      isOpen: e,
      onOpenChange: ($) => {
        $ || o == null || o(), t($);
      },
      title: "Sections & header",
      subtitle: "Applies to draft — tap Save to keep",
      icon: da,
      page: "overview",
      size: "lg",
      children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-5", children: [
        i && kt(n, i) ? /* @__PURE__ */ a.jsxs("section", { "aria-label": "Rename section", className: "flex flex-col gap-2 rounded-2xl bg-default/40 p-3", children: [
          /* @__PURE__ */ a.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Rename custom section" }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ a.jsx(Hn, { "aria-label": "Section name", value: m, onChange: p, className: "min-w-0 flex-1", children: /* @__PURE__ */ a.jsx(vt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ a.jsx(
              vt.Input,
              {
                placeholder: "Section name",
                onKeyDown: ($) => {
                  $.key === "Enter" && v();
                }
              }
            ) }) }),
            /* @__PURE__ */ a.jsx(Ee, { size: "sm", variant: "primary", onPress: v, className: "h-10 px-3 text-xs", children: "Rename" })
          ] })
        ] }) : null,
        /* @__PURE__ */ a.jsxs("section", { "aria-label": "Create custom section", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ a.jsx("h3", { className: "text-xs font-semibold text-muted", children: "New custom section" }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ a.jsx(Hn, { "aria-label": "New section title", value: u, onChange: x, className: "min-w-0 flex-1", children: /* @__PURE__ */ a.jsx(vt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ a.jsx(
              vt.Input,
              {
                placeholder: "e.g. Quick Controls, Downstairs, Morning…",
                onKeyDown: ($) => {
                  $.key === "Enter" && C();
                }
              }
            ) }) }),
            /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "secondary", onPress: C, isDisabled: !u.trim(), className: "h-10 gap-1 px-3 text-xs", children: [
              /* @__PURE__ */ a.jsx(Z, { icon: Dt, size: 14 }),
              "Add"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a.jsxs("section", { "aria-label": "Header & horizontal tabs", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ a.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Header & tabs" }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex min-h-10 items-center justify-between gap-2", children: [
            /* @__PURE__ */ a.jsx("span", { className: "text-sm", children: "Show Attention Pills" }),
            /* @__PURE__ */ a.jsx(
              ft,
              {
                size: "sm",
                isSelected: g,
                onChange: () => c(($) => jn($, { showAttentionPills: !g })),
                "aria-label": "Show Attention Pills",
                children: /* @__PURE__ */ a.jsx(ft.Content, { children: /* @__PURE__ */ a.jsx(ft.Control, { children: /* @__PURE__ */ a.jsx(ft.Thumb, {}) }) })
              }
            )
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex min-h-10 items-center justify-between gap-2", children: [
            /* @__PURE__ */ a.jsx("span", { className: "text-sm", children: "Show horizontal section tabs" }),
            /* @__PURE__ */ a.jsx(
              ft,
              {
                size: "sm",
                isSelected: w,
                onChange: () => c(($) => jn($, { showTabs: !w })),
                "aria-label": "Show horizontal section tabs",
                children: /* @__PURE__ */ a.jsx(ft.Content, { children: /* @__PURE__ */ a.jsx(ft.Control, { children: /* @__PURE__ */ a.jsx(ft.Thumb, {}) }) })
              }
            )
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-1.5 pt-1", children: [
            /* @__PURE__ */ a.jsx("span", { className: "text-xs text-muted", children: "Default landing tab" }),
            /* @__PURE__ */ a.jsx(
              In,
              {
                label: "Default landing tab",
                value: D,
                onChange: ($) => c((O) => jn(O, { defaultTab: $ })),
                options: d
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a.jsxs("section", { "aria-label": "Section visibility", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ a.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Section visibility" }),
          n.sectionOrder.map(($) => {
            const O = kt(n, $), V = Pt(n, $);
            if ((n.items[$] ?? []).filter((j) => !n.hidden.includes(j.i)).length === 0 && !O) return null;
            const M = wt(n, $);
            return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-xl bg-default/40 px-3 py-2", children: [
              /* @__PURE__ */ a.jsxs("span", { className: "min-w-0 flex-1 truncate text-sm font-medium", children: [
                M,
                O ? /* @__PURE__ */ a.jsx("span", { className: "ml-1.5 text-xs font-normal text-muted", children: "(custom)" }) : null
              ] }),
              /* @__PURE__ */ a.jsx(
                In,
                {
                  label: `${M} visibility`,
                  value: V,
                  onChange: (j) => c((S) => Ns(S, $, j)),
                  options: Hu
                }
              ),
              O ? /* @__PURE__ */ a.jsx(
                Ee,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: "ghost",
                  "aria-label": `Delete ${M}`,
                  onPress: () => c((j) => zs(j, $, s, b)),
                  className: "size-8 min-w-0 text-danger",
                  children: /* @__PURE__ */ a.jsx(Z, { icon: Rs, size: 15 })
                }
              ) : null
            ] }, $);
          })
        ] })
      ] })
    }
  );
}
const Tr = () => new URLSearchParams(window.location.search).get("tab");
function Ku() {
  const [e, t] = l.useState(Tr);
  l.useEffect(() => {
    const r = () => t(Tr());
    return window.addEventListener("popstate", r), () => window.removeEventListener("popstate", r);
  }, []);
  const n = l.useCallback((r) => {
    const s = new URL(window.location.href);
    r === "all" ? s.searchParams.delete("tab") : s.searchParams.set("tab", r), window.history.replaceState(window.history.state, "", `${s.pathname}${s.search}${s.hash}`), t(r === "all" ? null : r);
  }, []);
  return [e, n];
}
const Xt = js((e) => ({
  byId: {},
  report: (t, n) => e((r) => {
    var i, o, c, u;
    const s = r.byId[t];
    return s && s.count === n.count && ((i = s.attention) == null ? void 0 : i.label) === ((o = n.attention) == null ? void 0 : o.label) && ((c = s.attention) == null ? void 0 : c.tone) === ((u = n.attention) == null ? void 0 : u.tone) ? r : { byId: { ...r.byId, [t]: n } };
  }),
  drop: (t) => e((n) => {
    if (!(t in n.byId)) return n;
    const r = { ...n.byId };
    return delete r[t], { byId: r };
  })
}));
function fa(e, t) {
  var x, m;
  const n = !!(e.count || e.attention), r = ((x = e.count) == null ? void 0 : x.call(e, t)) ?? 0, s = ((m = e.attention) == null ? void 0 : m.call(e, t)) ?? null, i = Xt((p) => p.report), o = Xt((p) => p.drop), c = s == null ? void 0 : s.label, u = s == null ? void 0 : s.tone;
  l.useEffect(() => {
    n && i(e.id, { count: r, attention: c && u ? { label: c, tone: u } : null });
  }, [n, i, e.id, r, c, u]), l.useEffect(() => n ? () => o(e.id) : void 0, [n, o, e.id]);
}
const Yu = (e, t) => e === "danger" || t === "danger" ? "danger" : e ?? t;
function Xu(e, t, n) {
  const r = e.map(({ section: s, items: i }) => {
    var x;
    let o = 0, c = null;
    for (const { i: m } of i) {
      const p = t[m];
      p && (o += Math.max(0, Math.round(p.count || 0)), c = Yu(c, ((x = p.attention) == null ? void 0 : x.tone) ?? null));
    }
    const u = (n == null ? void 0 : n[s]) ?? pn[s] ?? String(s);
    return { id: s, label: u, count: o, tone: c };
  });
  return [{ id: "all", label: "All", count: 0, tone: null }, ...r];
}
function qu(e, t) {
  var r;
  const n = [];
  for (const { section: s, items: i } of e)
    for (const { i: o } of i) {
      const c = (r = t[o]) == null ? void 0 : r.attention;
      c && n.push({ widgetId: o, section: s, label: c.label, tone: c.tone });
    }
  return n.map((s, i) => ({ p: s, idx: i })).sort((s, i) => +(i.p.tone === "danger") - +(s.p.tone === "danger") || s.idx - i.idx).map(({ p: s }) => s);
}
function Uu(e, t) {
  var n;
  return ((n = t.find((r) => r.section === e)) == null ? void 0 : n.section) ?? "all";
}
function Gu(e, t, n) {
  return t === "all" ? !n.includes(e) : e === t;
}
const Zu = {
  all_and_tab: null,
  tab_only: "Tab only",
  hidden: "Hidden"
};
function Ju({
  id: e,
  title: t,
  count: n,
  span: r,
  isEditing: s,
  isCollapsed: i,
  isFirst: o,
  isLast: c,
  visibility: u = "all_and_tab",
  isCustom: x = !1,
  hasVisibilityRules: m = !1,
  onToggleCollapsed: p,
  onMove: b,
  onSetVisibility: C,
  onEditVisibility: v,
  onRename: f,
  onDelete: d,
  onOpenTab: g,
  children: w
}) {
  const D = t ?? pn[e] ?? String(e), B = Zu[u], P = { gridColumn: `span ${r} / span ${r}` };
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": `${D} section`, className: "flex min-w-0 flex-col gap-2", style: P, children: [
    /* @__PURE__ */ a.jsxs("header", { className: "flex min-h-9 items-center gap-1", children: [
      /* @__PURE__ */ a.jsxs(
        Ee,
        {
          variant: "ghost",
          size: "sm",
          className: "gap-1.5 px-1.5 text-sm font-semibold",
          "aria-expanded": !i,
          "aria-label": `${D} section, ${n} ${n === 1 ? "widget" : "widgets"}. ${i ? "Expand" : "Collapse"}`,
          onPress: p,
          children: [
            /* @__PURE__ */ a.jsx(Z, { icon: Ln, size: 14, className: Ke("transition-transform motion-reduce:transition-none", i && "-rotate-90") }),
            D
          ]
        }
      ),
      s && B ? /* @__PURE__ */ a.jsx("span", { className: "rounded-full bg-default/60 px-2 py-0.5 text-[10px] font-medium text-muted", children: B }) : null,
      s && m ? /* @__PURE__ */ a.jsx("span", { className: "rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Conditional" }) : null,
      s ? /* @__PURE__ */ a.jsxs("span", { className: "ml-auto flex items-center gap-1", children: [
        C || v || x ? /* @__PURE__ */ a.jsxs(he, { children: [
          /* @__PURE__ */ a.jsx(Ee, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `${D} section options`, className: "size-8 min-w-0", children: /* @__PURE__ */ a.jsx(Z, { icon: As, size: 16 }) }),
          /* @__PURE__ */ a.jsx(he.Popover, { placement: "bottom end", children: /* @__PURE__ */ a.jsxs(
            he.Menu,
            {
              "aria-label": `${D} options`,
              onAction: (T) => {
                const $ = String(T);
                $ === "vis:all_and_tab" ? C == null || C("all_and_tab") : $ === "vis:tab_only" ? C == null || C("tab_only") : $ === "vis:hidden" ? C == null || C("hidden") : $ === "rules" ? v == null || v() : $ === "rename" ? f == null || f() : $ === "delete" && (d == null || d());
              },
              children: [
                v ? /* @__PURE__ */ a.jsx(he.Section, { children: /* @__PURE__ */ a.jsxs(he.Item, { id: "rules", textValue: "Visibility rules", children: [
                  /* @__PURE__ */ a.jsx(Z, { icon: Hs, size: 15, className: m ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
                  /* @__PURE__ */ a.jsx(qe, { children: "Visibility rules…" })
                ] }) }) : null,
                C ? /* @__PURE__ */ a.jsxs(he.Section, { children: [
                  /* @__PURE__ */ a.jsxs(he.Item, { id: "vis:all_and_tab", textValue: "Overview and Tab", children: [
                    /* @__PURE__ */ a.jsx(Z, { icon: Ht, size: 15, className: u === "all_and_tab" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ a.jsx(qe, { children: "Show on Overview & Tab" })
                  ] }),
                  /* @__PURE__ */ a.jsxs(he.Item, { id: "vis:tab_only", textValue: "Tab only", children: [
                    /* @__PURE__ */ a.jsx(Z, { icon: Ht, size: 15, className: u === "tab_only" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ a.jsx(qe, { children: "Tab only" })
                  ] }),
                  /* @__PURE__ */ a.jsxs(he.Item, { id: "vis:hidden", textValue: "Hidden", children: [
                    /* @__PURE__ */ a.jsx(Z, { icon: Ht, size: 15, className: u === "hidden" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ a.jsx(qe, { children: "Hide section" })
                  ] })
                ] }) : null,
                x ? /* @__PURE__ */ a.jsxs(he.Section, { children: [
                  f ? /* @__PURE__ */ a.jsxs(he.Item, { id: "rename", textValue: "Rename section", children: [
                    /* @__PURE__ */ a.jsx(Z, { icon: wl, size: 15, className: "shrink-0" }),
                    /* @__PURE__ */ a.jsx(qe, { children: "Rename section…" })
                  ] }) : null,
                  d ? /* @__PURE__ */ a.jsxs(he.Item, { id: "delete", textValue: "Delete section", children: [
                    /* @__PURE__ */ a.jsx(Z, { icon: Rs, size: 15, className: "shrink-0 text-danger" }),
                    /* @__PURE__ */ a.jsx(qe, { children: "Delete section" })
                  ] }) : null
                ] }) : null
              ]
            }
          ) })
        ] }) : null,
        /* @__PURE__ */ a.jsx(Ee, { isIconOnly: !0, size: "sm", variant: "ghost", className: "pro-touch-44", "aria-label": `Move ${D} section up`, isDisabled: o, onPress: () => b(-1), children: /* @__PURE__ */ a.jsx(Z, { icon: ji, size: 16 }) }),
        /* @__PURE__ */ a.jsx(Ee, { isIconOnly: !0, size: "sm", variant: "ghost", className: "pro-touch-44", "aria-label": `Move ${D} section down`, isDisabled: c, onPress: () => b(1), children: /* @__PURE__ */ a.jsx(Z, { icon: Ln, size: 16 }) })
      ] }) : g ? /* @__PURE__ */ a.jsx(Ee, { isIconOnly: !0, size: "sm", variant: "ghost", className: "ml-auto size-8 min-w-0 text-muted", "aria-label": `Show only ${D}`, onPress: g, children: /* @__PURE__ */ a.jsx(Z, { icon: Qn, size: 15 }) }) : null
    ] }),
    i ? null : w
  ] });
}
let on = null;
function Qu() {
  return on || typeof IntersectionObserver > "u" || (on = new IntersectionObserver(
    (e) => {
      for (const t of e)
        t.isIntersecting ? t.target.removeAttribute("data-offscreen") : t.target.setAttribute("data-offscreen", "");
    },
    // A little early, so an animation is already running when its card scrolls in.
    { rootMargin: "120px 0px" }
  )), on;
}
function ha() {
  const e = l.useRef(null);
  return l.useCallback((t) => {
    const n = Qu();
    e.current && n && n.unobserve(e.current), e.current = t, t && n && n.observe(t);
  }, []);
}
const ec = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M228,48V96a12,12,0,0,1-12,12H168a12,12,0,0,1,0-24h19l-7.8-7.8a75.55,75.55,0,0,0-53.32-22.26h-.43A75.49,75.49,0,0,0,72.39,75.57,12,12,0,1,1,55.61,58.41a99.38,99.38,0,0,1,69.87-28.47H126A99.42,99.42,0,0,1,196.2,59.23L204,67V48a12,12,0,0,1,24,0ZM183.61,180.43a75.49,75.49,0,0,1-53.09,21.63h-.43A75.55,75.55,0,0,1,76.77,179.8L69,172H88a12,12,0,0,0,0-24H40a12,12,0,0,0-12,12v48a12,12,0,0,0,24,0V189l7.8,7.8A99.42,99.42,0,0,0,130,226.06h.56a99.38,99.38,0,0,0,69.87-28.47,12,12,0,0,0-16.78-17.16Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z", opacity: "0.2" }), /* @__PURE__ */ l.createElement("path", { d: "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M222,48V96a6,6,0,0,1-6,6H168a6,6,0,0,1,0-12h33.52L183.47,72a81.51,81.51,0,0,0-57.53-24h-.46A81.5,81.5,0,0,0,68.19,71.28a6,6,0,1,1-8.38-8.58,93.38,93.38,0,0,1,65.67-26.76H126a93.45,93.45,0,0,1,66,27.53l18,18V48a6,6,0,0,1,12,0ZM187.81,184.72a81.5,81.5,0,0,1-57.29,23.34h-.46a81.51,81.51,0,0,1-57.53-24L54.48,166H88a6,6,0,0,0,0-12H40a6,6,0,0,0-6,6v48a6,6,0,0,0,12,0V174.48l18,18.05a93.45,93.45,0,0,0,66,27.53h.52a93.38,93.38,0,0,0,65.67-26.76,6,6,0,1,0-8.38-8.58Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M220,48V96a4,4,0,0,1-4,4H168a4,4,0,0,1,0-8h38.34L184.89,70.54A84,84,0,0,0,66.8,69.85a4,4,0,1,1-5.6-5.72,92,92,0,0,1,129.34.76L212,86.34V48a4,4,0,0,1,8,0ZM189.2,186.15a83.44,83.44,0,0,1-58.68,23.91h-.47a83.52,83.52,0,0,1-58.94-24.6L49.66,164H88a4,4,0,0,0,0-8H40a4,4,0,0,0-4,4v48a4,4,0,0,0,8,0V169.66l21.46,21.45A91.43,91.43,0,0,0,130,218.06h.51a91.45,91.45,0,0,0,64.28-26.19,4,4,0,1,0-5.6-5.72Z" }))
  ]
]), tc = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ l.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-8,56a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm8,104a12,12,0,1,1,12-12A12,12,0,0,1,128,184Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm-6-82V80a6,6,0,0,1,12,0v56a6,6,0,0,1-12,0Zm16,36a10,10,0,1,1-10-10A10,10,0,0,1,138,172Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement("path", { d: "M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220Zm-4-84V80a4,4,0,0,1,8,0v56a4,4,0,0,1-8,0Zm12,36a8,8,0,1,1-8-8A8,8,0,0,1,136,172Z" }))
  ]
]), nc = l.createContext({
  color: "currentColor",
  size: "1em",
  weight: "regular",
  mirrored: !1
}), ir = l.forwardRef(
  (e, t) => {
    const {
      alt: n,
      color: r,
      size: s,
      weight: i,
      mirrored: o,
      children: c,
      weights: u,
      ...x
    } = e, {
      color: m = "currentColor",
      size: p,
      weight: b = "regular",
      mirrored: C = !1,
      ...v
    } = l.useContext(nc);
    return /* @__PURE__ */ l.createElement(
      "svg",
      {
        ref: t,
        xmlns: "http://www.w3.org/2000/svg",
        width: s ?? p,
        height: s ?? p,
        fill: r ?? m,
        viewBox: "0 0 256 256",
        transform: o || C ? "scale(-1, 1)" : void 0,
        ...v,
        ...x
      },
      !!n && /* @__PURE__ */ l.createElement("title", null, n),
      c,
      u.get(i ?? b)
    );
  }
);
ir.displayName = "IconBase";
const pa = l.forwardRef((e, t) => /* @__PURE__ */ l.createElement(ir, { ref: t, ...e, weights: ec }));
pa.displayName = "ArrowsClockwiseIcon";
const _r = pa, ma = l.forwardRef((e, t) => /* @__PURE__ */ l.createElement(ir, { ref: t, ...e, weights: tc }));
ma.displayName = "WarningCircleIcon";
const Ir = ma;
class Dn extends l.Component {
  constructor() {
    super(...arguments), this.state = { error: null }, this.handleRetry = (t) => {
      t == null || t.stopPropagation(), this.setState({ error: null });
    };
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  componentDidCatch(t, n) {
    console.error(`[ErrorBoundary${this.props.label ? `: ${this.props.label}` : ""}]`, t, n.componentStack);
  }
  componentDidUpdate(t) {
    if (!this.state.error) return;
    const n = t.resetKeys || [], r = this.props.resetKeys || [];
    (n.length !== r.length || n.some((s, i) => !Object.is(s, r[i]))) && this.setState({ error: null });
  }
  render() {
    const { error: t } = this.state;
    if (!t) return this.props.children;
    const { variant: n = "card", label: r } = this.props;
    return n === "silent" ? null : n === "card" ? /* @__PURE__ */ a.jsxs(
      "div",
      {
        onClick: (s) => s.stopPropagation(),
        className: "relative w-full h-full min-h-[88px] rounded-3xl border border-rose-500/25 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md shadow-xs flex flex-col items-center justify-center gap-2 p-3 text-center",
        children: [
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs font-semibold", children: [
            /* @__PURE__ */ a.jsx(Ir, { size: 18, weight: "duotone", className: "text-rose-500 dark:text-rose-400 shrink-0" }),
            /* @__PURE__ */ a.jsx("span", { children: r ? `${r} couldn't load` : "This card couldn't load" })
          ] }),
          /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              onClick: this.handleRetry,
              className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 transition-colors cursor-pointer",
              children: [
                /* @__PURE__ */ a.jsx(_r, { size: 12, weight: "bold" }),
                "Retry"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ a.jsx("div", { className: "flex-1 flex items-center justify-center py-16", children: /* @__PURE__ */ a.jsxs("div", { className: "max-w-sm w-full p-6 rounded-3xl bg-white/70 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 shadow-sm backdrop-blur-xl text-center space-y-4", children: [
      /* @__PURE__ */ a.jsx("div", { className: "w-12 h-12 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 dark:text-rose-400", children: /* @__PURE__ */ a.jsx(Ir, { size: 28, weight: "duotone" }) }),
      /* @__PURE__ */ a.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ a.jsx("h2", { className: "text-base font-bold text-slate-900 dark:text-white", children: r ? `${r} hit an error` : "This page hit an error" }),
        /* @__PURE__ */ a.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400 leading-relaxed break-words", children: t.message || "An unexpected rendering error occurred." })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ a.jsxs(
          "button",
          {
            type: "button",
            onClick: this.handleRetry,
            className: "flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all active:scale-95 cursor-pointer",
            children: [
              /* @__PURE__ */ a.jsx(_r, { size: 14, weight: "bold" }),
              "Retry"
            ]
          }
        ),
        /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            onClick: () => window.location.reload(),
            className: "py-2 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 font-semibold text-xs transition-all active:scale-95 cursor-pointer",
            children: "Reload"
          }
        )
      ] })
    ] }) });
  }
}
function lr({
  title: e,
  size: t,
  sizes: n,
  designs: r,
  design: s,
  onSetDesign: i,
  canMoveEarlier: o,
  canMoveLater: c,
  onSetSize: u,
  onMove: x,
  onHide: m,
  sections: p,
  currentSection: b,
  onMoveToSection: C,
  hasVisibilityRules: v = !1,
  onEditVisibility: f,
  hideLabel: d = "Hide"
}) {
  const g = !!(r && r.length > 1 && i), w = (p ?? []).filter((D) => D.id !== b);
  return /* @__PURE__ */ a.jsxs(he, { children: [
    /* @__PURE__ */ a.jsx(Ee, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${e}: ${rn[t]}`, className: "pro-touch-44 shrink-0", children: /* @__PURE__ */ a.jsx(Z, { icon: As, size: 18 }) }),
    /* @__PURE__ */ a.jsx(he.Popover, { placement: "bottom end", className: "max-h-[65dvh] overflow-y-auto", children: /* @__PURE__ */ a.jsxs(
      he.Menu,
      {
        "aria-label": `Edit ${e}`,
        onAction: (D) => {
          const B = String(D);
          B.startsWith("size:") ? u(B.slice(5)) : B.startsWith("style:") ? i == null || i(B.slice(6)) : B.startsWith("move:") ? C == null || C(B.slice(5)) : B === "earlier" ? x(-1) : B === "later" ? x(1) : B === "visibility" ? f == null || f() : B === "hide" && m();
        },
        children: [
          n.length > 1 ? /* @__PURE__ */ a.jsxs(he.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Size" }),
            n.map((D) => /* @__PURE__ */ a.jsxs(he.Item, { id: `size:${D}`, textValue: D === t ? `${rn[D]}, current size` : rn[D], children: [
              /* @__PURE__ */ a.jsx(Z, { icon: Ht, size: 16, className: D === t ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ a.jsx(qe, { children: rn[D] }),
              /* @__PURE__ */ a.jsxs("span", { className: "ml-auto pl-4 text-xs text-muted", children: [
                Sr[D].w,
                "×",
                Sr[D].h
              ] })
            ] }, D))
          ] }) : null,
          g && r ? /* @__PURE__ */ a.jsxs(he.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Style" }),
            r.map((D) => /* @__PURE__ */ a.jsxs(he.Item, { id: `style:${D.id}`, textValue: D.id === s ? `${D.name}, current style` : D.name, children: [
              /* @__PURE__ */ a.jsx(Z, { icon: Ht, size: 16, className: D.id === s ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-col", children: [
                /* @__PURE__ */ a.jsx(qe, { children: D.name }),
                /* @__PURE__ */ a.jsx("span", { className: "text-xs text-muted", children: D.description })
              ] })
            ] }, D.id))
          ] }) : null,
          /* @__PURE__ */ a.jsxs(he.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Arrange" }),
            /* @__PURE__ */ a.jsxs(he.Item, { id: "earlier", textValue: "Move earlier", isDisabled: !o, children: [
              /* @__PURE__ */ a.jsx(Z, { icon: ki, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx(qe, { children: "Move earlier" })
            ] }),
            /* @__PURE__ */ a.jsxs(he.Item, { id: "later", textValue: "Move later", isDisabled: !c, children: [
              /* @__PURE__ */ a.jsx(Z, { icon: Qn, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx(qe, { children: "Move later" })
            ] }),
            f ? /* @__PURE__ */ a.jsxs(he.Item, { id: "visibility", textValue: "Visibility rules", children: [
              /* @__PURE__ */ a.jsx(Z, { icon: Hs, size: 16, className: v ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
              /* @__PURE__ */ a.jsx(qe, { children: v ? "Visibility rules (active)…" : "Visibility rules…" })
            ] }) : null,
            /* @__PURE__ */ a.jsxs(he.Item, { id: "hide", textValue: d, children: [
              /* @__PURE__ */ a.jsx(Z, { icon: Bi, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx(qe, { children: d })
            ] })
          ] }),
          C && w.length > 0 ? /* @__PURE__ */ a.jsxs(he.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Move to section" }),
            w.map((D) => /* @__PURE__ */ a.jsx(he.Item, { id: `move:${D.id}`, textValue: `Move to ${D.title}`, children: /* @__PURE__ */ a.jsx(qe, { children: D.title }) }, D.id))
          ] }) : null
        ]
      }
    ) })
  ] });
}
const rc = l.memo(function({ widget: t, section: n, sections: r, span: s, size: i, isEditing: o, canMoveEarlier: c, canMoveLater: u, design: x, hasVisibilityRules: m, actions: p }) {
  const b = t.id, C = l.useCallback(() => p.open(b), [p, b]), v = l.useCallback((P) => p.setSize(n, b, P, s), [p, n, b, s]), f = l.useCallback((P) => p.move(n, b, P, s), [p, n, b, s]), d = l.useCallback(() => p.hide(t, s), [p, t, s]), g = l.useCallback((P) => p.setDesign(b, P), [p, b]), w = l.useCallback((P) => p.moveToSection(b, n, P), [p, b, n]), D = p.editVisibility ? () => p.editVisibility(b, t.title) : void 0, B = ha();
  return /* @__PURE__ */ a.jsx("div", { ref: B, className: "h-full min-h-0", children: /* @__PURE__ */ a.jsx(Dn, { variant: "card", label: t.title, resetKeys: [i, o], children: /* @__PURE__ */ a.jsx(
    oc,
    {
      widget: t,
      size: i,
      isEditing: o,
      canMoveEarlier: c,
      canMoveLater: u,
      onOpen: C,
      onSetSize: v,
      onMove: f,
      onHide: d,
      sections: r,
      currentSection: n,
      onMoveToSection: w,
      hasVisibilityRules: m,
      onEditVisibility: D,
      design: x,
      onSetDesign: g
    }
  ) }) });
}), sc = "pro-drag-handle pro-touch-44 grid size-8 shrink-0 cursor-grab place-items-center rounded-lg active:cursor-grabbing";
function ur({ className: e }) {
  return /* @__PURE__ */ a.jsx(
    "span",
    {
      "aria-hidden": "true",
      title: "Drag to move",
      style: { touchAction: "none" },
      className: Ke(sc, e),
      children: /* @__PURE__ */ a.jsx(Z, { icon: Cl, size: 16 })
    }
  );
}
function oc(e) {
  const t = e.widget.useModel();
  fa(e.widget, t);
  const n = Pi(e.widget, e.design);
  return n ? /* @__PURE__ */ a.jsx(ac, { ...e, model: t, DesignBody: n.Body, designId: n.id }) : /* @__PURE__ */ a.jsx(ic, { ...e, model: t });
}
function ac({
  widget: e,
  size: t,
  isEditing: n,
  canMoveEarlier: r,
  canMoveLater: s,
  onOpen: i,
  onSetSize: o,
  onMove: c,
  onHide: u,
  sections: x,
  currentSection: m,
  onMoveToSection: p,
  hasVisibilityRules: b,
  onEditVisibility: C,
  onSetDesign: v,
  DesignBody: f,
  designId: d,
  model: g
}) {
  return /* @__PURE__ */ a.jsxs("div", { className: Ke("relative h-full min-h-0 rounded-[24px]", n && "ring-2 ring-[var(--accent)]/50"), children: [
    /* @__PURE__ */ a.jsx("div", { className: Ke("h-full", n && "opacity-80"), inert: n, children: /* @__PURE__ */ a.jsx(Dn, { variant: "card", label: e.title, resetKeys: [t, d], children: /* @__PURE__ */ a.jsx(f, { model: g, size: t, onOpenDetails: e.Sheet && !n ? i : void 0 }) }) }),
    n ? /* @__PURE__ */ a.jsxs("div", { className: "absolute inset-x-1.5 top-1.5 z-20 flex items-center gap-1 rounded-2xl bg-[var(--surface)]/90 p-0.5 text-foreground shadow-sm backdrop-blur-md", children: [
      /* @__PURE__ */ a.jsx(ur, { className: "text-muted hover:bg-default" }),
      /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: e.title }),
      b ? /* @__PURE__ */ a.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null,
      /* @__PURE__ */ a.jsx(
        lr,
        {
          title: e.title,
          size: t,
          sizes: e.sizes,
          designs: e.designs,
          design: d,
          canMoveEarlier: r,
          canMoveLater: s,
          onSetSize: o,
          onSetDesign: v,
          onMove: c,
          onHide: u,
          sections: x,
          currentSection: m,
          onMoveToSection: p,
          hasVisibilityRules: b,
          onEditVisibility: C
        }
      )
    ] }) : null
  ] });
}
function ic({ widget: e, model: t, size: n, isEditing: r, canMoveEarlier: s, canMoveLater: i, onOpen: o, onSetSize: c, onMove: u, onHide: x, sections: m, currentSection: p, onMoveToSection: b, hasVisibilityRules: C, onEditVisibility: v }) {
  var D;
  const f = e.Body, d = (D = e.subtitle) == null ? void 0 : D.call(e, t), g = !!e.Sheet && !r, w = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    r ? null : /* @__PURE__ */ a.jsx("span", { className: "grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ a.jsx(Z, { icon: e.icon, size: 16 }) }),
    /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-1 flex-col items-start text-left", children: [
      /* @__PURE__ */ a.jsx("span", { className: "w-full truncate text-sm font-semibold leading-tight", children: e.title }),
      d && n !== "s" ? /* @__PURE__ */ a.jsx("span", { className: "w-full truncate text-xs font-normal leading-tight text-muted", children: d }) : null
    ] })
  ] });
  return /* @__PURE__ */ a.jsxs("article", { "aria-label": e.title, className: Ke("pro-surface relative flex h-full min-h-0 flex-col gap-2 overflow-hidden p-3", r && "ring-1 ring-[var(--accent)]/40"), children: [
    /* @__PURE__ */ a.jsxs("header", { className: "relative z-[1] flex min-w-0 items-center gap-1", children: [
      r ? /* @__PURE__ */ a.jsx(ur, { className: "text-muted hover:bg-default" }) : null,
      r ? (
        // Edit mode: handle and menu share the top row; the title gets its own line below so it
        // stays readable on a Small card on a phone.
        /* @__PURE__ */ a.jsx("span", { className: "flex-1" })
      ) : g ? /* @__PURE__ */ a.jsxs(
        Ee,
        {
          variant: "ghost",
          size: "sm",
          className: "h-auto min-h-9 min-w-0 flex-1 justify-start gap-2 px-1.5 py-1",
          "aria-label": `Open ${e.title} details${d ? `, ${d}` : ""}`,
          onPress: o,
          children: [
            w,
            /* @__PURE__ */ a.jsx(Z, { icon: Qn, size: 14, className: "shrink-0 text-muted" })
          ]
        }
      ) : /* @__PURE__ */ a.jsx("div", { className: "flex min-h-9 min-w-0 flex-1 items-center gap-2 px-1.5", children: w }),
      r ? /* @__PURE__ */ a.jsx(
        lr,
        {
          title: e.title,
          size: n,
          sizes: e.sizes,
          canMoveEarlier: s,
          canMoveLater: i,
          onSetSize: c,
          onMove: u,
          onHide: x,
          sections: m,
          currentSection: p,
          onMoveToSection: b,
          hasVisibilityRules: C,
          onEditVisibility: v
        }
      ) : null
    ] }),
    r ? /* @__PURE__ */ a.jsxs("div", { className: "relative z-[1] -mt-1 flex items-center gap-1.5 px-1.5", children: [
      /* @__PURE__ */ a.jsx("p", { className: "min-w-0 flex-1 truncate text-sm font-semibold leading-tight", children: e.title }),
      C ? /* @__PURE__ */ a.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null
    ] }) : null,
    /* @__PURE__ */ a.jsx("div", { className: Ke("min-h-0 flex-1 px-1.5", r && "opacity-70"), inert: r, children: /* @__PURE__ */ a.jsx(Dn, { variant: "card", label: e.title, resetKeys: [n], children: f ? /* @__PURE__ */ a.jsx(f, { model: t, size: n }) : null }) })
  ] });
}
function lc(e) {
  const t = e.indexOf(":");
  return t > 0 ? { kind: e.slice(0, t), targetId: e.slice(t + 1) } : { kind: "entity", targetId: e };
}
function uc({
  areaId: e,
  size: t,
  isEditing: n
}) {
  var C;
  const { config: r } = Nt(), { effectiveFavorites: s, effectivePrefs: i } = er(), { device: o } = Os(), c = Ge((v) => v.resolvedAreas.find((f) => f.area_id === e) ?? null), u = Ge((v) => v.floors), x = l.useMemo(() => Mi(i, o), [i, o]), m = l.useMemo(() => Ni(x), [x]), p = l.useMemo(() => {
    var d, g, w;
    if (!c) return null;
    const v = c.floor_id ? ((d = u.find((D) => D.floor_id === c.floor_id)) == null ? void 0 : d.name) ?? null : null, f = (w = (g = r.rooms) == null ? void 0 : g.areaOverrides) == null ? void 0 : w[e];
    return Ri(c, v, s.includes(e), f);
  }, [c, u, (C = r.rooms) == null ? void 0 : C.areaOverrides, e, s]);
  if (!p)
    return /* @__PURE__ */ a.jsxs("div", { className: "pro-surface flex h-full items-center justify-center rounded-[24px] p-3 text-xs text-muted", children: [
      "Room unavailable (",
      e,
      ")"
    ] });
  const b = t === "s" ? "standard" : "expanded";
  return /* @__PURE__ */ a.jsx(
    zi,
    {
      r: p,
      size: b,
      prefs: x,
      actions: Oi(p, m),
      onOpen: n ? () => {
      } : Ai
    }
  );
}
function cc({
  entityId: e,
  size: t
}) {
  var v;
  const { config: n } = Nt(), r = Ge((f) => f.serverUrl), s = Ge((f) => f.resolvedEntities[e] ?? null), i = Ge(tr((f) => f.resolvedEntities)), [o, c] = l.useState({});
  l.useEffect(() => {
    c({});
  }, [e]);
  const u = l.useCallback((f, d) => {
    c((g) => ({ ...g, ...d }));
  }, []), x = Ge((f) => {
    const d = new Map(f.resolvedAreas.map((g) => [g.name.toLowerCase(), g.area_id]));
    return (g) => d.get(g.toLowerCase()) ?? null;
  }), m = Ql(u, { areaIdOf: x }), p = l.useMemo(() => {
    var g, w;
    if (!s) return null;
    const f = s.device_id ? Object.values(i).filter((D) => D.device_id === s.device_id && D.entity_id !== s.entity_id) : [], d = Ti(s, {
      room: "",
      now: Date.now(),
      siblings: f,
      forceInclude: !0,
      picture: (D) => _i(D, r) || null
    });
    return d ? Ii(d, (w = (g = n.entities) == null ? void 0 : g.customizations) == null ? void 0 : w[e]) : null;
  }, [s, i, r, (v = n.entities) == null ? void 0 : v.customizations, e]), b = l.useMemo(() => p ? { ...p, ...o } : null, [p, o]), C = l.useCallback(
    (f) => {
      b && m({ key: e, model: b }, f);
    },
    [b, m, e]
  );
  return b ? /* @__PURE__ */ a.jsx(eu, { e: b, size: t, act: C }) : /* @__PURE__ */ a.jsxs("div", { className: "pro-surface flex h-full items-center justify-center rounded-[24px] p-3 text-xs text-muted", children: [
    "Entity unavailable (",
    e,
    ")"
  ] });
}
const dc = l.memo(function({
  cardId: t,
  section: n,
  sections: r,
  size: s,
  isEditing: i,
  canMoveEarlier: o,
  canMoveLater: c,
  onSetSize: u,
  onMove: x,
  onMoveToSection: m,
  onRemove: p,
  hasVisibilityRules: b = !1,
  onEditVisibility: C,
  span: v
}) {
  const { kind: f, targetId: d } = lc(t), g = ha(), D = Ge(
    (P) => {
      var T, $;
      return f === "room" ? (T = P.resolvedAreas.find((O) => O.area_id === d)) == null ? void 0 : T.name : ($ = P.resolvedEntities[d]) == null ? void 0 : $.name;
    }
  ) || d, B = $l(t);
  return /* @__PURE__ */ a.jsxs("div", { ref: g, className: Ke("relative h-full min-h-0 rounded-[24px]", i && "ring-2 ring-[var(--accent)]/50"), children: [
    /* @__PURE__ */ a.jsx("div", { className: Ke("h-full", i && "opacity-80"), inert: i, children: f === "room" ? /* @__PURE__ */ a.jsx(uc, { areaId: d, size: s, isEditing: i }) : /* @__PURE__ */ a.jsx(cc, { entityId: d, size: s }) }),
    i ? /* @__PURE__ */ a.jsxs("div", { className: "absolute inset-x-1.5 top-1.5 z-20 flex items-center gap-1 rounded-2xl bg-[var(--surface)]/90 p-0.5 text-foreground shadow-sm backdrop-blur-md", children: [
      /* @__PURE__ */ a.jsx(ur, { className: "text-muted hover:bg-default" }),
      /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: D }),
      b ? /* @__PURE__ */ a.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null,
      /* @__PURE__ */ a.jsx(
        lr,
        {
          title: D,
          size: s,
          sizes: B,
          canMoveEarlier: o,
          canMoveLater: c,
          onSetSize: (P) => u(n, t, P, v),
          onMove: (P) => x(n, t, P, v),
          onHide: () => p(t, n),
          hideLabel: "Remove",
          sections: r,
          currentSection: n,
          onMoveToSection: (P) => m(t, n, P),
          hasVisibilityRules: b,
          onEditVisibility: C ? () => C(t, D) : void 0
        }
      )
    ] }) : null
  ] });
});
function Ct(e) {
  const { margin: t, containerPadding: n, containerWidth: r, cols: s } = e;
  return (r - t[0] * (s - 1) - n[0] * 2) / s;
}
function nt(e, t, n) {
  return Number.isFinite(e) ? Math.round(
    t * e + Math.max(0, e - 1) * n
  ) : e;
}
function an(e, t, n, r, s, i, o) {
  const { margin: c, containerPadding: u, rowHeight: x } = e, m = Ct(e);
  let p, b, C, v;
  if (o ? (p = Math.round(o.width), b = Math.round(o.height)) : (p = nt(r, m, c[0]), b = nt(s, x, c[1])), i ? (C = Math.round(i.top), v = Math.round(i.left)) : o ? (C = Math.round(o.top), v = Math.round(o.left)) : (C = Math.round((x + c[1]) * n + u[1]), v = Math.round((m + c[0]) * t + u[0])), !i && !o) {
    if (Number.isFinite(r)) {
      const d = Math.round(
        (m + c[0]) * (t + r) + u[0]
      ) - v - p;
      d !== c[0] && (p += d - c[0]);
    }
    if (Number.isFinite(s)) {
      const d = Math.round(
        (x + c[1]) * (n + s) + u[1]
      ) - C - b;
      d !== c[1] && (b += d - c[1]);
    }
  }
  return { top: C, left: v, width: p, height: b };
}
function fc(e, t, n, r, s) {
  const { margin: i, containerPadding: o, cols: c, rowHeight: u, maxRows: x } = e, m = Ct(e);
  let p = Math.round((n - o[0]) / (m + i[0])), b = Math.round((t - o[1]) / (u + i[1]));
  return p = xn(p, 0, c - r), b = xn(b, 0, x - s), { x: p, y: b };
}
function ln(e, t, n) {
  const { margin: r, containerPadding: s, rowHeight: i } = e, o = Ct(e), c = Math.round((n - s[0]) / (o + r[0])), u = Math.round((t - s[1]) / (i + r[1]));
  return { x: c, y: u };
}
function hc(e, t, n) {
  const { margin: r, rowHeight: s } = e, i = Ct(e), o = Math.max(
    1,
    Math.round((t + r[0]) / (i + r[0]))
  ), c = Math.max(
    1,
    Math.round((n + r[1]) / (s + r[1]))
  );
  return { w: o, h: c };
}
function xn(e, t, n) {
  return Math.max(Math.min(e, n), t);
}
function pc(e) {
  const {
    width: t,
    cols: n,
    rowHeight: r,
    margin: s = [10, 10],
    containerPadding: i
  } = e, o = i ?? s;
  return {
    cellWidth: (t - o[0] * 2 - s[0] * (n - 1)) / n,
    cellHeight: r,
    offsetX: o[0],
    offsetY: o[1],
    gapX: s[0],
    gapY: s[1],
    cols: n,
    containerWidth: t
  };
}
function cr(e, t) {
  return !(e.i === t.i || e.x + e.w <= t.x || e.x >= t.x + t.w || e.y + e.h <= t.y || e.y >= t.y + t.h);
}
function bn(e, t) {
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (r !== void 0 && cr(r, t))
      return r;
  }
}
function ga(e, t) {
  return e.filter((n) => cr(n, t));
}
function mc(e, t) {
  return t === "horizontal" ? gc(e) : t === "vertical" || t === "wrap" ? Yn(e) : [...e];
}
function Yn(e) {
  return [...e].sort((t, n) => t.y !== n.y ? t.y - n.y : t.x - n.x);
}
function gc(e) {
  return [...e].sort((t, n) => t.x !== n.x ? t.x - n.x : t.y - n.y);
}
function dr(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (r !== void 0) {
      const s = r.y + r.h;
      s > t && (t = s);
    }
  }
  return t;
}
function bt(e, t) {
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    if (r !== void 0 && r.i === t)
      return r;
  }
}
function fr(e) {
  return e.filter((t) => t.static === !0);
}
function Mt(e) {
  return {
    i: e.i,
    x: e.x,
    y: e.y,
    w: e.w,
    h: e.h,
    minW: e.minW,
    maxW: e.maxW,
    minH: e.minH,
    maxH: e.maxH,
    moved: !!e.moved,
    static: !!e.static,
    isDraggable: e.isDraggable,
    isResizable: e.isResizable,
    resizeHandles: e.resizeHandles,
    constraints: e.constraints,
    isBounded: e.isBounded
  };
}
function xa(e) {
  const t = new Array(e.length);
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    r !== void 0 && (t[n] = Mt(r));
  }
  return t;
}
function xc(e, t) {
  const n = new Array(e.length);
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    s !== void 0 && (t.i === s.i ? n[r] = t : n[r] = s);
  }
  return n;
}
function bc(e, t, n) {
  let r = bt(e, t);
  return r ? (r = n(Mt(r)), [xc(e, r), r]) : [[...e], null];
}
function vc(e, t) {
  const n = fr(e);
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    if (s !== void 0)
      if (s.x + s.w > t.cols && (s.x = t.cols - s.w), s.x < 0 && (s.x = 0, s.w = t.cols), !s.static)
        n.push(s);
      else
        for (; bn(n, s); )
          s.y++;
  }
  return e;
}
function yt(e, t, n, r, s, i, o, c, u) {
  if (t.static && t.isDraggable !== !0)
    return [...e];
  if (t.y === r && t.x === n)
    return [...e];
  const x = t.x, m = t.y;
  typeof n == "number" && (t.x = n), typeof r == "number" && (t.y = r), t.moved = !0;
  let p = mc(e, o);
  (o === "vertical" && typeof r == "number" ? m >= r : o === "horizontal" && typeof n == "number" ? x >= n : !1) && (p = p.reverse());
  const C = ga(p, t), v = C.length > 0;
  if (v && u)
    return xa(e);
  if (v && i)
    return t.x = x, t.y = m, t.moved = !1, e;
  let f = [...e];
  for (let d = 0; d < C.length; d++) {
    const g = C[d];
    g !== void 0 && (g.moved || (g.static ? f = Lr(
      f,
      g,
      t,
      s,
      o
    ) : f = Lr(
      f,
      t,
      g,
      s,
      o
    )));
  }
  return f;
}
function Lr(e, t, n, r, s, i) {
  const o = s === "horizontal", c = s === "vertical", u = t.static;
  if (r) {
    r = !1;
    const p = {
      x: o ? Math.max(t.x - n.w, 0) : n.x,
      y: c ? Math.max(t.y - n.h, 0) : n.y,
      w: n.w,
      h: n.h,
      i: "-1"
    }, b = bn(e, p), C = b !== void 0 && b.y + b.h > t.y, v = b !== void 0 && t.x + t.w > b.x;
    if (!b)
      return yt(
        e,
        n,
        o ? p.x : void 0,
        c ? p.y : void 0,
        r,
        u,
        s
      );
    if (C && c)
      return yt(
        e,
        n,
        void 0,
        n.y + 1,
        r,
        u,
        s
      );
    if (C && s === null)
      return t.y = n.y, n.y = n.y + n.h, [...e];
    if (v && o)
      return yt(
        e,
        t,
        n.x,
        void 0,
        r,
        u,
        s
      );
  }
  const x = o ? n.x + 1 : void 0, m = c ? n.y + 1 : void 0;
  return x === void 0 && m === void 0 ? [...e] : yt(
    e,
    n,
    x,
    m,
    r,
    u,
    s
  );
}
function jt(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
var ba = {
  name: "gridBounds",
  constrainPosition(e, t, n, { cols: r, maxRows: s }) {
    return {
      x: jt(t, 0, Math.max(0, r - e.w)),
      y: jt(n, 0, Math.max(0, s - e.h))
    };
  },
  constrainSize(e, t, n, r, { cols: s, maxRows: i }) {
    const o = r === "w" || r === "nw" || r === "sw" ? e.x + e.w : s - e.x, c = r === "n" || r === "nw" || r === "ne" ? e.y + e.h : i - e.y;
    return {
      w: jt(t, 1, Math.max(1, o)),
      h: jt(n, 1, Math.max(1, c))
    };
  }
}, va = {
  name: "minMaxSize",
  constrainSize(e, t, n) {
    return {
      w: jt(t, e.minW ?? 1, e.maxW ?? 1 / 0),
      h: jt(n, e.minH ?? 1, e.maxH ?? 1 / 0)
    };
  }
}, ya = [ba, va];
function un(e, t, n, r, s) {
  let i = { x: n, y: r };
  for (const o of e)
    o.constrainPosition && (i = o.constrainPosition(t, i.x, i.y, s));
  if (t.constraints)
    for (const o of t.constraints)
      o.constrainPosition && (i = o.constrainPosition(
        t,
        i.x,
        i.y,
        s
      ));
  return i;
}
function yc(e, t, n, r, s, i) {
  let o = { w: n, h: r };
  for (const c of e)
    c.constrainSize && (o = c.constrainSize(
      t,
      o.w,
      o.h,
      s,
      i
    ));
  if (t.constraints)
    for (const c of t.constraints)
      c.constrainSize && (o = c.constrainSize(
        t,
        o.w,
        o.h,
        s,
        i
      ));
  return o;
}
function Da({
  top: e,
  left: t,
  width: n,
  height: r
}) {
  const s = `translate(${t}px,${e}px)`;
  return {
    transform: s,
    WebkitTransform: s,
    MozTransform: s,
    msTransform: s,
    OTransform: s,
    width: `${n}px`,
    height: `${r}px`,
    position: "absolute"
  };
}
function Dc({
  top: e,
  left: t,
  width: n,
  height: r
}) {
  return {
    top: `${e}px`,
    left: `${t}px`,
    width: `${n}px`,
    height: `${r}px`,
    position: "absolute"
  };
}
function Fr(e) {
  return e * 100 + "%";
}
function wc(e, t, n, r) {
  return e + n > r ? t : n;
}
function wa(e, t, n) {
  return e < 0 ? t : n;
}
function Cc(e) {
  return Math.max(0, e);
}
function vn(e) {
  return Math.max(0, e);
}
var hr = (e, t, n) => {
  const { left: r, height: s, width: i } = t, o = e.top - (s - e.height);
  return {
    left: r,
    width: i,
    height: wa(o, e.height, s),
    top: vn(o)
  };
}, pr = (e, t, n) => {
  const { top: r, left: s, height: i, width: o } = t;
  return {
    top: r,
    height: i,
    width: wc(
      e.left,
      e.width,
      o,
      n
    ),
    left: Cc(s)
  };
}, mr = (e, t, n) => {
  const { top: r, height: s, width: i } = t, o = e.left + e.width - i;
  return o < 0 ? {
    height: s,
    width: e.left + e.width,
    top: vn(r),
    left: 0
  } : {
    height: s,
    width: i,
    top: vn(r),
    left: o
  };
}, gr = (e, t, n) => {
  const { top: r, left: s, height: i, width: o } = t;
  return {
    width: o,
    left: s,
    height: wa(r, e.height, i),
    top: vn(r)
  };
}, $c = (e, t, n) => hr(
  e,
  pr(e, t, n)
), Sc = (e, t, n) => hr(
  e,
  mr(e, t)
), Ec = (e, t, n) => gr(
  e,
  pr(e, t, n)
), jc = (e, t, n) => gr(
  e,
  mr(e, t)
), kc = {
  n: hr,
  ne: $c,
  e: pr,
  se: Ec,
  s: gr,
  sw: jc,
  w: mr,
  nw: Sc
};
function Bc(e, t, n, r) {
  const s = kc[e];
  return s ? s(t, { ...t, ...n }, r) : n;
}
var Pc = {
  type: "transform",
  scale: 1,
  calcStyle(e) {
    return Da(e);
  }
}, Mc = Pc, Nc = {
  cols: 12,
  rowHeight: 150,
  margin: [10, 10],
  containerPadding: null,
  maxRows: 1 / 0
}, Rc = {
  enabled: !0,
  bounded: !1,
  threshold: 3
}, zc = {
  enabled: !0,
  handles: ["se"]
}, Ac = {
  enabled: !1,
  defaultItem: { w: 1, h: 1 }
};
function Ca(e, t, n, r, s) {
  t[r] += 1;
  const o = e.findIndex((u) => u.i === t.i), c = s ?? fr(e).length > 0;
  for (let u = o + 1; u < e.length; u++) {
    const x = e[u];
    if (x !== void 0 && !x.static) {
      if (!c && x.y > t.y + t.h) break;
      cr(t, x) && Ca(
        e,
        x,
        n + t.h,
        r,
        c
      );
    }
  }
  t[r] = n;
}
function Oc(e, t, n, r) {
  for (t.x = Math.max(t.x, 0), t.y = Math.max(t.y, 0), t.y = Math.min(r, t.y); t.y > 0 && !bn(e, t); )
    t.y--;
  let s;
  for (; (s = bn(e, t)) !== void 0; )
    Ca(n, t, s.y + s.h, "y");
  return t.y = Math.max(t.y, 0), t;
}
var $a = {
  type: "vertical",
  allowOverlap: !1,
  compact(e, t) {
    const n = fr(e);
    let r = dr(n);
    const s = Yn(e), i = new Array(e.length);
    for (let o = 0; o < s.length; o++) {
      const c = s[o];
      if (c === void 0) continue;
      let u = Mt(c);
      u.static || (u = Oc(n, u, s, r), r = Math.max(r, u.y + u.h), n.push(u));
      const x = e.indexOf(c);
      i[x] = u, u.moved = !1;
    }
    return i;
  }
}, Tc = {
  ...$a,
  allowOverlap: !0,
  compact(e, t) {
    return xa(e);
  }
};
function _c(e, t = !1, n = !1) {
  let r;
  return t ? r = Tc : r = $a, n ? { ...r, preventCollision: n } : r;
}
function Sa(e) {
  return function(n, r, s, i, o, c, u) {
    return e(n, r, u);
  };
}
function wn(e) {
  return function(n, r, s, i) {
    if (!n || !r || typeof n != "object" || typeof r != "object")
      return e(n, r, s, i);
    var o = i.get(n), c = i.get(r);
    if (o && c)
      return o === r && c === n;
    i.set(n, r), i.set(r, n);
    var u = e(n, r, s, i);
    return i.delete(n), i.delete(r), u;
  };
}
function Ea(e, t) {
  var n = {};
  for (var r in e)
    n[r] = e[r];
  for (var r in t)
    n[r] = t[r];
  return n;
}
function Wr(e) {
  return e.constructor === Object || e.constructor == null;
}
function Hr(e) {
  return typeof e.then == "function";
}
function Cn(e, t) {
  return e === t || e !== e && t !== t;
}
var Ic = "[object Arguments]", Lc = "[object Boolean]", Fc = "[object Date]", Wc = "[object RegExp]", Hc = "[object Map]", Vc = "[object Number]", Kc = "[object Object]", Yc = "[object Set]", Xc = "[object String]", Vr = Object.prototype.toString;
function $n(e) {
  var t = e.areArraysEqual, n = e.areDatesEqual, r = e.areMapsEqual, s = e.areObjectsEqual, i = e.areRegExpsEqual, o = e.areSetsEqual, c = e.createIsNestedEqual, u = c(x);
  function x(m, p, b) {
    if (m === p)
      return !0;
    if (!m || !p || typeof m != "object" || typeof p != "object")
      return m !== m && p !== p;
    if (Wr(m) && Wr(p))
      return s(m, p, u, b);
    var C = Array.isArray(m), v = Array.isArray(p);
    if (C || v)
      return C === v && t(m, p, u, b);
    var f = Vr.call(m);
    return f !== Vr.call(p) ? !1 : f === Fc ? n(m, p, u, b) : f === Wc ? i(m, p, u, b) : f === Hc ? r(m, p, u, b) : f === Yc ? o(m, p, u, b) : f === Kc || f === Ic ? Hr(m) || Hr(p) ? !1 : s(m, p, u, b) : f === Lc || f === Vc || f === Xc ? Cn(m.valueOf(), p.valueOf()) : !1;
  }
  return x;
}
function ja(e, t, n, r) {
  var s = e.length;
  if (t.length !== s)
    return !1;
  for (; s-- > 0; )
    if (!n(e[s], t[s], s, s, e, t, r))
      return !1;
  return !0;
}
var qc = wn(ja);
function ka(e, t) {
  return Cn(e.valueOf(), t.valueOf());
}
function Ba(e, t, n, r) {
  var s = e.size === t.size;
  if (!s)
    return !1;
  if (!e.size)
    return !0;
  var i = {}, o = 0;
  return e.forEach(function(c, u) {
    if (s) {
      var x = !1, m = 0;
      t.forEach(function(p, b) {
        !x && !i[m] && (x = n(u, b, o, m, e, t, r) && n(c, p, u, b, e, t, r)) && (i[m] = !0), m++;
      }), o++, s = x;
    }
  }), s;
}
var Uc = wn(Ba), Gc = "_owner", Zc = Object.prototype.hasOwnProperty;
function Pa(e, t, n, r) {
  var s = Object.keys(e), i = s.length;
  if (Object.keys(t).length !== i)
    return !1;
  for (var o; i-- > 0; ) {
    if (o = s[i], o === Gc) {
      var c = !!e.$$typeof, u = !!t.$$typeof;
      if ((c || u) && c !== u)
        return !1;
    }
    if (!Zc.call(t, o) || !n(e[o], t[o], o, o, e, t, r))
      return !1;
  }
  return !0;
}
var Jc = wn(Pa);
function Ma(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function Na(e, t, n, r) {
  var s = e.size === t.size;
  if (!s)
    return !1;
  if (!e.size)
    return !0;
  var i = {};
  return e.forEach(function(o, c) {
    if (s) {
      var u = !1, x = 0;
      t.forEach(function(m, p) {
        !u && !i[x] && (u = n(o, m, c, p, e, t, r)) && (i[x] = !0), x++;
      }), s = u;
    }
  }), s;
}
var Qc = wn(Na), Ra = Object.freeze({
  areArraysEqual: ja,
  areDatesEqual: ka,
  areMapsEqual: Ba,
  areObjectsEqual: Pa,
  areRegExpsEqual: Ma,
  areSetsEqual: Na,
  createIsNestedEqual: Sa
}), za = Object.freeze({
  areArraysEqual: qc,
  areDatesEqual: ka,
  areMapsEqual: Uc,
  areObjectsEqual: Jc,
  areRegExpsEqual: Ma,
  areSetsEqual: Qc,
  createIsNestedEqual: Sa
}), ed = $n(Ra);
function Et(e, t) {
  return ed(e, t, void 0);
}
$n(Ea(Ra, { createIsNestedEqual: function() {
  return Cn;
} }));
$n(za);
$n(Ea(za, {
  createIsNestedEqual: function() {
    return Cn;
  }
}));
function td(e) {
  const t = typeof globalThis.getComputedStyle == "function" ? globalThis.getComputedStyle(e) : null;
  if (!t) return e.clientWidth;
  const n = (s) => {
    const i = Number.parseFloat(s);
    return Number.isFinite(i) ? i : 0;
  }, r = Number.parseFloat(t.width);
  return Number.isFinite(r) ? Math.max(0, r) : Math.max(
    0,
    e.clientWidth - n(t.paddingLeft) - n(t.paddingRight)
  );
}
function nd(e = {}) {
  const { measureBeforeMount: t = !1, initialWidth: n = 1280 } = e, [r, s] = l.useState(n), [i, o] = l.useState(!t), c = l.useRef(null), u = l.useRef(null), x = l.useCallback(() => {
    const m = c.current;
    if (m) {
      const p = Math.round(td(m));
      s((b) => b === p ? b : p), i || o(!0);
    }
  }, [i]);
  return l.useEffect(() => {
    const m = c.current;
    if (m) {
      if (x(), typeof ResizeObserver < "u") {
        let p = null;
        return u.current = new ResizeObserver((b) => {
          const C = b[0];
          if (C) {
            const v = Math.round(C.contentRect.width);
            p !== null && cancelAnimationFrame(p), p = requestAnimationFrame(() => {
              s((f) => f === v ? f : v), p = null;
            });
          }
        }), u.current.observe(m), () => {
          p !== null && cancelAnimationFrame(p), u.current && (u.current.disconnect(), u.current = null);
        };
      }
      return () => {
        u.current && (u.current.disconnect(), u.current = null);
      };
    }
  }, [x]), {
    width: r,
    mounted: i,
    containerRef: c,
    measureWidth: x
  };
}
var Bn = { exports: {} }, Pn, Kr;
function rd() {
  if (Kr) return Pn;
  Kr = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Pn = e, Pn;
}
var Mn, Yr;
function sd() {
  if (Yr) return Mn;
  Yr = 1;
  var e = /* @__PURE__ */ rd();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, Mn = function() {
    function r(o, c, u, x, m, p) {
      if (p !== e) {
        var b = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw b.name = "Invariant Violation", b;
      }
    }
    r.isRequired = r;
    function s() {
      return r;
    }
    var i = {
      array: r,
      bigint: r,
      bool: r,
      func: r,
      number: r,
      object: r,
      string: r,
      symbol: r,
      any: r,
      arrayOf: s,
      element: r,
      elementType: r,
      instanceOf: s,
      node: r,
      objectOf: s,
      oneOf: s,
      oneOfType: s,
      shape: s,
      exact: s,
      checkPropTypes: n,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, Mn;
}
var Xr;
function qt() {
  return Xr || (Xr = 1, Bn.exports = /* @__PURE__ */ sd()()), Bn.exports;
}
var od = /* @__PURE__ */ qt();
const G = /* @__PURE__ */ Li(od);
function Xn(e, t) {
  for (let n = 0, r = e.length; n < r; n++)
    if (t.apply(t, [e[n], n, e])) return e[n];
}
function qr(e) {
  return typeof e == "function" || Object.prototype.toString.call(e) === "[object Function]";
}
function Wt(e) {
  return typeof e == "number" && !isNaN(e);
}
function Ve(e) {
  return parseInt(e, 10);
}
function Bt(e, t, n) {
  if (e[t])
    return new Error(`Invalid prop ${t} passed to ${n} - do not set this, set it on the child.`);
}
var Nn = ["Moz", "Webkit", "O", "ms"];
function ad(e = "transform") {
  var t, n;
  if (typeof window > "u") return "";
  const r = (n = (t = window.document) == null ? void 0 : t.documentElement) == null ? void 0 : n.style;
  if (!r || e in r) return "";
  for (let s = 0; s < Nn.length; s++)
    if (Aa(e, Nn[s]) in r) return Nn[s];
  return "";
}
function Aa(e, t) {
  return t ? `${t}${id(e)}` : e;
}
function id(e) {
  let t = "", n = !0;
  for (let r = 0; r < e.length; r++)
    n ? (t += e[r].toUpperCase(), n = !1) : e[r] === "-" ? n = !0 : t += e[r];
  return t;
}
var ld = ad(), Rn = "";
function ud(e, t) {
  var n;
  Rn || (Rn = (n = Xn([
    "matches",
    "webkitMatchesSelector",
    "mozMatchesSelector",
    "msMatchesSelector",
    "oMatchesSelector"
  ], function(s) {
    return qr(e[s]);
  })) != null ? n : "");
  const r = e[Rn];
  return qr(r) ? !!r.call(e, t) : !1;
}
function Ur(e, t, n) {
  let r = e;
  do {
    if (ud(r, t)) return !0;
    if (r === n) return !1;
    r = r.parentNode;
  } while (r);
  return !1;
}
function zn(e, t, n, r) {
  if (!e) return;
  const s = { capture: !0, ...r }, i = n;
  e.addEventListener ? e.addEventListener(t, i, s) : e.attachEvent ? e.attachEvent("on" + t, i) : e["on" + t] = i;
}
function xt(e, t, n, r) {
  if (!e) return;
  const s = { capture: !0, ...r }, i = n;
  e.removeEventListener ? e.removeEventListener(t, i, s) : e.detachEvent ? e.detachEvent("on" + t, i) : e["on" + t] = null;
}
function cd(e) {
  let t = e.clientHeight;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t += Ve(n.borderTopWidth), t += Ve(n.borderBottomWidth), t;
}
function dd(e) {
  let t = e.clientWidth;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t += Ve(n.borderLeftWidth), t += Ve(n.borderRightWidth), t;
}
function fd(e) {
  let t = e.clientHeight;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t -= Ve(n.paddingTop), t -= Ve(n.paddingBottom), t;
}
function hd(e) {
  let t = e.clientWidth;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t -= Ve(n.paddingLeft), t -= Ve(n.paddingRight), t;
}
function pd(e, t, n) {
  const s = t === t.ownerDocument.body ? { left: 0, top: 0 } : t.getBoundingClientRect(), i = (e.clientX + t.scrollLeft - s.left) / n, o = (e.clientY + t.scrollTop - s.top) / n;
  return { x: i, y: o };
}
function md(e, t) {
  const n = Oa(e, t, "px");
  return { [Aa("transform", ld)]: n };
}
function gd(e, t) {
  return Oa(e, t, "");
}
function Oa({ x: e, y: t }, n, r) {
  let s = `translate(${e}${r},${t}${r})`;
  if (n) {
    const i = `${typeof n.x == "string" ? n.x : n.x + r}`, o = `${typeof n.y == "string" ? n.y : n.y + r}`;
    s = `translate(${i}, ${o})` + s;
  }
  return s;
}
function xd(e, t) {
  return e.targetTouches && Xn(e.targetTouches, (n) => t === n.identifier) || e.changedTouches && Xn(e.changedTouches, (n) => t === n.identifier);
}
function bd(e) {
  if (e.targetTouches && e.targetTouches[0]) return e.targetTouches[0].identifier;
  if (e.changedTouches && e.changedTouches[0]) return e.changedTouches[0].identifier;
}
function vd() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
function yd(e, t) {
  if (!e) return;
  let n = e.getElementById("react-draggable-style-el");
  if (!n) {
    n = e.createElement("style"), n.type = "text/css", n.id = "react-draggable-style-el";
    const r = t ?? vd();
    r && n.setAttribute("nonce", r), n.innerHTML = `.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`, n.innerHTML += `.react-draggable-transparent-selection *::selection {all: inherit;}
`, e.getElementsByTagName("head")[0].appendChild(n);
  }
  e.body && Dd(e.body, "react-draggable-transparent-selection");
}
function Gr(e) {
  window.requestAnimationFrame ? window.requestAnimationFrame(() => {
    Zr(e);
  }) : Zr(e);
}
function Zr(e) {
  if (e)
    try {
      e.body && wd(e.body, "react-draggable-transparent-selection");
      const t = e.selection;
      if (t)
        t.empty();
      else {
        const n = (e.defaultView || window).getSelection();
        n && n.type !== "Caret" && n.removeAllRanges();
      }
    } catch {
    }
}
function Dd(e, t) {
  e.classList ? e.classList.add(t) : e.className.match(new RegExp(`(?:^|\\s)${t}(?!\\S)`)) || (e.className += ` ${t}`);
}
function wd(e, t) {
  e.classList ? e.classList.remove(t) : e.className = e.className.replace(new RegExp(`(?:^|\\s)${t}(?!\\S)`, "g"), "");
}
function Cd(e, t, n) {
  if (!e.props.bounds) return [t, n];
  let { bounds: r } = e.props;
  r = typeof r == "string" ? r : Ed(r);
  const s = xr(e);
  if (typeof r == "string") {
    const { ownerDocument: i } = s, o = i.defaultView;
    if (!o)
      throw new Error("Cannot resolve the owner window of the draggable node.");
    let c;
    if (r === "parent" ? c = s.parentNode : c = s.getRootNode().querySelector(r), !(c instanceof o.HTMLElement))
      throw new Error('Bounds selector "' + r + '" could not find an element.');
    const u = c, x = o.getComputedStyle(s), m = o.getComputedStyle(u);
    r = {
      left: -s.offsetLeft + Ve(m.paddingLeft) + Ve(x.marginLeft),
      top: -s.offsetTop + Ve(m.paddingTop) + Ve(x.marginTop),
      right: hd(u) - dd(s) - s.offsetLeft + Ve(m.paddingRight) - Ve(x.marginRight),
      bottom: fd(u) - cd(s) - s.offsetTop + Ve(m.paddingBottom) - Ve(x.marginBottom)
    };
  }
  return Wt(r.right) && (t = Math.min(t, r.right)), Wt(r.bottom) && (n = Math.min(n, r.bottom)), Wt(r.left) && (t = Math.max(t, r.left)), Wt(r.top) && (n = Math.max(n, r.top)), [t, n];
}
function Jr(e, t, n) {
  const r = Math.round(t / e[0]) * e[0], s = Math.round(n / e[1]) * e[1];
  return [r, s];
}
function $d(e) {
  return e.props.axis === "both" || e.props.axis === "x";
}
function Sd(e) {
  return e.props.axis === "both" || e.props.axis === "y";
}
function An(e, t, n) {
  const r = typeof t == "number" ? xd(e, t) : null;
  if (typeof t == "number" && !r) return null;
  const s = xr(n), i = n.props.offsetParent || s.offsetParent || s.ownerDocument.body;
  return pd(r || e, i, n.props.scale);
}
function On(e, t, n) {
  const r = !Wt(e.lastX), s = xr(e);
  return r ? {
    node: s,
    deltaX: 0,
    deltaY: 0,
    lastX: t,
    lastY: n,
    x: t,
    y: n
  } : {
    node: s,
    deltaX: t - e.lastX,
    deltaY: n - e.lastY,
    lastX: e.lastX,
    lastY: e.lastY,
    x: t,
    y: n
  };
}
function Tn(e, t) {
  const n = e.props.scale;
  return {
    node: t.node,
    x: e.state.x + t.deltaX / n,
    y: e.state.y + t.deltaY / n,
    deltaX: t.deltaX / n,
    deltaY: t.deltaY / n,
    lastX: e.state.x,
    lastY: e.state.y
  };
}
function Ed(e) {
  return {
    left: e.left,
    top: e.top,
    right: e.right,
    bottom: e.bottom
  };
}
function xr(e) {
  const t = e.findDOMNode();
  if (!t)
    throw new Error("<DraggableCore>: Unmounted during event!");
  return t;
}
var jd = typeof process < "u" && process.env.DRAGGABLE_DEBUG ? console.log.bind(console) : function() {
}, rt = jd, et = {
  touch: {
    start: "touchstart",
    move: "touchmove",
    stop: "touchend"
  },
  mouse: {
    start: "mousedown",
    move: "mousemove",
    stop: "mouseup"
  }
}, ht = et.mouse, St = class extends l.Component {
  constructor() {
    super(...arguments), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = (e) => {
      if (this.props.onMouseDown(e), !this.props.allowAnyClick && (typeof e.button == "number" && e.button !== 0 || e.ctrlKey)) return !1;
      const t = this.findDOMNode();
      if (!t || !t.ownerDocument || !t.ownerDocument.body)
        throw new Error("<DraggableCore> not mounted on DragStart!");
      const { ownerDocument: n } = t;
      if (this.props.disabled || !(e.target instanceof n.defaultView.Node) || this.props.handle && !Ur(e.target, this.props.handle, t) || this.props.cancel && Ur(e.target, this.props.cancel, t))
        return;
      e.type === "touchstart" && !this.props.allowMobileScroll && e.preventDefault();
      const r = bd(e);
      this.touchIdentifier = r;
      const s = An(e, r, this);
      if (s == null) return;
      const { x: i, y: o } = s, c = On(this, i, o);
      rt("DraggableCore: handleDragStart: %j", c), rt("calling", this.props.onStart), !(this.props.onStart(e, c) === !1 || this.mounted === !1) && (this.props.enableUserSelectHack && yd(n, this.props.nonce), this.dragging = !0, this.lastX = i, this.lastY = o, zn(n, ht.move, this.handleDrag), zn(n, ht.stop, this.handleDragStop));
    }, this.handleDrag = (e) => {
      const t = An(e, this.touchIdentifier, this);
      if (t == null) return;
      let { x: n, y: r } = t;
      if (Array.isArray(this.props.grid)) {
        let o = n - this.lastX, c = r - this.lastY;
        if ([o, c] = Jr(this.props.grid, o, c), !o && !c) return;
        n = this.lastX + o, r = this.lastY + c;
      }
      const s = On(this, n, r);
      if (rt("DraggableCore: handleDrag: %j", s), this.props.onDrag(e, s) === !1 || this.mounted === !1) {
        try {
          this.handleDragStop(new MouseEvent("mouseup"));
        } catch {
          const o = document.createEvent("MouseEvents");
          o.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(o);
        }
        return;
      }
      this.lastX = n, this.lastY = r;
    }, this.handleDragStop = (e) => {
      if (!this.dragging) return;
      const t = An(e, this.touchIdentifier, this);
      if (t == null) return;
      let { x: n, y: r } = t;
      if (Array.isArray(this.props.grid)) {
        let c = n - this.lastX || 0, u = r - this.lastY || 0;
        [c, u] = Jr(this.props.grid, c, u), n = this.lastX + c, r = this.lastY + u;
      }
      const s = On(this, n, r);
      if (this.props.onStop(e, s) === !1 || this.mounted === !1) return !1;
      const o = this.findDOMNode();
      o && this.props.enableUserSelectHack && Gr(o.ownerDocument), rt("DraggableCore: handleDragStop: %j", s), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, o && (rt("DraggableCore: Removing handlers"), xt(o.ownerDocument, ht.move, this.handleDrag), xt(o.ownerDocument, ht.stop, this.handleDragStop));
    }, this.onMouseDown = (e) => (ht = et.mouse, this.handleDragStart(e)), this.onMouseUp = (e) => (ht = et.mouse, this.handleDragStop(e)), this.onTouchStart = (e) => (ht = et.touch, this.handleDragStart(e)), this.onTouchEnd = (e) => (ht = et.touch, this.handleDragStop(e));
  }
  componentDidMount() {
    this.mounted = !0;
    const e = this.findDOMNode();
    e && zn(e, et.touch.start, this.onTouchStart, { passive: !1 });
  }
  componentWillUnmount() {
    this.mounted = !1;
    const e = this.findDOMNode();
    if (e) {
      const { ownerDocument: t } = e;
      xt(t, et.mouse.move, this.handleDrag), xt(t, et.touch.move, this.handleDrag), xt(t, et.mouse.stop, this.handleDragStop), xt(t, et.touch.stop, this.handleDragStop), xt(e, et.touch.start, this.onTouchStart, { passive: !1 }), this.props.enableUserSelectHack && Gr(t);
    }
  }
  // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
  // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
  findDOMNode() {
    var e;
    if ((e = this.props) != null && e.nodeRef)
      return this.props.nodeRef.current;
    const t = ks;
    return typeof t.findDOMNode == "function" ? t.findDOMNode(this) : (rt(
      "react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef"
    ), null);
  }
  render() {
    return l.cloneElement(l.Children.only(this.props.children), {
      // Note: mouseMove handler is attached to document so it will still function
      // when the user drags quickly and leaves the bounds of the element.
      onMouseDown: this.onMouseDown,
      onMouseUp: this.onMouseUp,
      // onTouchStart is added on `componentDidMount` so they can be added with
      // {passive: false}, which allows it to cancel. See
      // https://developers.google.com/web/updates/2017/01/scrolling-intervention
      onTouchEnd: this.onTouchEnd
    });
  }
};
St.displayName = "DraggableCore";
St.propTypes = {
  /**
   * `allowAnyClick` allows dragging using any mouse button.
   * By default, we only accept the left button.
   *
   * Defaults to `false`.
   */
  allowAnyClick: G.bool,
  /**
   * `allowMobileScroll` turns off cancellation of the 'touchstart' event
   * on mobile devices. Only enable this if you are having trouble with click
   * events. Prefer using 'handle' / 'cancel' instead.
   *
   * Defaults to `false`.
   */
  allowMobileScroll: G.bool,
  children: G.node.isRequired,
  /**
   * `disabled`, if true, stops the <Draggable> from dragging. All handlers,
   * with the exception of `onMouseDown`, will not fire.
   */
  disabled: G.bool,
  /**
   * By default, we add 'user-select:none' attributes to the document body
   * to prevent ugly text selection during drag. If this is causing problems
   * for your app, set this to `false`.
   */
  enableUserSelectHack: G.bool,
  /**
   * `offsetParent`, if set, uses the passed DOM node to compute drag offsets
   * instead of using the parent node.
   */
  offsetParent: function(e, t) {
    if (e[t] && e[t].nodeType !== 1)
      throw new Error("Draggable's offsetParent must be a DOM Node.");
  },
  /**
   * `grid` specifies the x and y that dragging should snap to.
   */
  grid: G.arrayOf(G.number),
  /**
   * `handle` specifies a selector to be used as the handle that initiates drag.
   *
   * Example:
   *
   * ```jsx
   *   let App = React.createClass({
   *       render: function () {
   *         return (
   *            <Draggable handle=".handle">
   *              <div>
   *                  <div className="handle">Click me to drag</div>
   *                  <div>This is some other content</div>
   *              </div>
   *           </Draggable>
   *         );
   *       }
   *   });
   * ```
   */
  handle: G.string,
  /**
   * `cancel` specifies a selector to be used to prevent drag initialization.
   *
   * Example:
   *
   * ```jsx
   *   let App = React.createClass({
   *       render: function () {
   *           return(
   *               <Draggable cancel=".cancel">
   *                   <div>
   *                     <div className="cancel">You can't drag from here</div>
   *                     <div>Dragging here works fine</div>
   *                   </div>
   *               </Draggable>
   *           );
   *       }
   *   });
   * ```
   */
  cancel: G.string,
  /* If running in React Strict mode, ReactDOM.findDOMNode() is deprecated.
   * Unfortunately, in order for <Draggable> to work properly, we need raw access
   * to the underlying DOM node. If you want to avoid the warning, pass a `nodeRef`
   * as in this example:
   *
   * function MyComponent() {
   *   const nodeRef = React.useRef(null);
   *   return (
   *     <Draggable nodeRef={nodeRef}>
   *       <div ref={nodeRef}>Example Target</div>
   *     </Draggable>
   *   );
   * }
   *
   * This can be used for arbitrarily nested components, so long as the ref ends up
   * pointing to the actual child DOM node and not a custom component.
   */
  nodeRef: G.object,
  /**
   * `nonce` is applied to the dynamically-injected <style> element used by the
   * user-select hack, so it isn't blocked under a strict Content Security
   * Policy (`style-src` without `'unsafe-inline'`). If omitted, webpack's
   * `__webpack_nonce__` global is used when available.
   */
  nonce: G.string,
  /**
   * Called when dragging starts.
   * If this function returns the boolean false, dragging will be canceled.
   */
  onStart: G.func,
  /**
   * Called while dragging.
   * If this function returns the boolean false, dragging will be canceled.
   */
  onDrag: G.func,
  /**
   * Called when dragging stops.
   * If this function returns the boolean false, the drag will remain active.
   */
  onStop: G.func,
  /**
   * A workaround option which can be passed if onMouseDown needs to be accessed,
   * since it'll always be blocked (as there is internal use of onMouseDown)
   */
  onMouseDown: G.func,
  /**
   * `scale`, if set, applies scaling while dragging an element
   */
  scale: G.number,
  /**
   * These properties should be defined on the child, not here.
   */
  className: Bt,
  style: Bt,
  transform: Bt
};
St.defaultProps = {
  allowAnyClick: !1,
  // by default only accept left click
  allowMobileScroll: !1,
  disabled: !1,
  enableUserSelectHack: !0,
  onStart: function() {
  },
  onDrag: function() {
  },
  onStop: function() {
  },
  onMouseDown: function() {
  },
  scale: 1
};
var br = class extends l.Component {
  constructor(e) {
    super(e), this.onDragStart = (t, n) => {
      if (rt("Draggable: onDragStart: %j", n), this.props.onStart(t, Tn(this, n)) === !1) return !1;
      this.setState({ dragging: !0, dragged: !0 });
    }, this.onDrag = (t, n) => {
      if (!this.state.dragging) return !1;
      rt("Draggable: onDrag: %j", n);
      const r = Tn(this, n), s = {
        x: r.x,
        y: r.y,
        slackX: 0,
        slackY: 0
      };
      if (this.props.bounds) {
        const { x: o, y: c } = s;
        s.x += this.state.slackX, s.y += this.state.slackY;
        const [u, x] = Cd(this, s.x, s.y);
        s.x = u, s.y = x, s.slackX = this.state.slackX + (o - s.x), s.slackY = this.state.slackY + (c - s.y), r.x = s.x, r.y = s.y, r.deltaX = s.x - this.state.x, r.deltaY = s.y - this.state.y;
      }
      if (this.props.onDrag(t, r) === !1) return !1;
      this.setState(s);
    }, this.onDragStop = (t, n) => {
      if (!this.state.dragging || this.props.onStop(t, Tn(this, n)) === !1) return !1;
      rt("Draggable: onDragStop: %j", n);
      const s = {
        dragging: !1,
        slackX: 0,
        slackY: 0
      };
      if (!!this.props.position) {
        const { x: o, y: c } = this.props.position;
        s.x = o, s.y = c;
      }
      this.setState(s);
    }, this.state = {
      // Whether or not we are currently dragging.
      dragging: !1,
      // Whether or not we have been dragged before.
      dragged: !1,
      // Current transform x and y.
      x: e.position ? e.position.x : e.defaultPosition.x,
      y: e.position ? e.position.y : e.defaultPosition.y,
      prevPropsPosition: { ...e.position },
      // Used for compensating for out-of-bounds drags
      slackX: 0,
      slackY: 0,
      // Can only determine if SVG after mounting
      isElementSVG: !1
    }, e.position && !(e.onDrag || e.onStop) && console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.");
  }
  // React 16.3+
  // Arity (props, state)
  static getDerivedStateFromProps({ position: e }, { prevPropsPosition: t }) {
    return e && (!t || e.x !== t.x || e.y !== t.y) ? (rt("Draggable: getDerivedStateFromProps %j", { position: e, prevPropsPosition: t }), {
      x: e.x,
      y: e.y,
      prevPropsPosition: { ...e }
    }) : null;
  }
  componentDidMount() {
    typeof window.SVGElement < "u" && this.findDOMNode() instanceof window.SVGElement && this.setState({ isElementSVG: !0 });
  }
  componentWillUnmount() {
    this.state.dragging && this.setState({ dragging: !1 });
  }
  // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
  // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
  findDOMNode() {
    var e;
    if ((e = this.props) != null && e.nodeRef)
      return this.props.nodeRef.current;
    const t = ks;
    return typeof t.findDOMNode == "function" ? t.findDOMNode(this) : null;
  }
  render() {
    const {
      axis: e,
      bounds: t,
      children: n,
      defaultPosition: r,
      defaultClassName: s,
      defaultClassNameDragging: i,
      defaultClassNameDragged: o,
      position: c,
      positionOffset: u,
      scale: x,
      ...m
    } = this.props;
    let p = {}, b = null;
    const v = !!!c || this.state.dragging, f = c || r, d = {
      // Set left if horizontal drag is enabled
      x: $d(this) && v ? this.state.x : f.x,
      // Set top if vertical drag is enabled
      y: Sd(this) && v ? this.state.y : f.y
    };
    this.state.isElementSVG ? b = gd(d, u) : p = md(d, u);
    const g = l.Children.only(n), w = nr(g.props.className || "", s, {
      [i]: this.state.dragging,
      [o]: this.state.dragged
    });
    return /* @__PURE__ */ l.createElement(St, { ...m, onStart: this.onDragStart, onDrag: this.onDrag, onStop: this.onDragStop }, l.cloneElement(g, {
      className: w,
      style: { ...g.props.style, ...p },
      transform: b
    }));
  }
};
br.displayName = "Draggable";
br.propTypes = {
  // Accepts all props <DraggableCore> accepts.
  ...St.propTypes,
  /**
   * `axis` determines which axis the draggable can move.
   *
   *  Note that all callbacks will still return data as normal. This only
   *  controls flushing to the DOM.
   *
   * 'both' allows movement horizontally and vertically.
   * 'x' limits movement to horizontal axis.
   * 'y' limits movement to vertical axis.
   * 'none' limits all movement.
   *
   * Defaults to 'both'.
   */
  axis: G.oneOf(["both", "x", "y", "none"]),
  /**
   * `bounds` determines the range of movement available to the element.
   * Available values are:
   *
   * 'parent' restricts movement within the Draggable's parent node.
   *
   * Alternatively, pass an object with the following properties, all of which are optional:
   *
   * {left: LEFT_BOUND, right: RIGHT_BOUND, bottom: BOTTOM_BOUND, top: TOP_BOUND}
   *
   * All values are in px.
   *
   * Example:
   *
   * ```jsx
   *   let App = React.createClass({
   *       render: function () {
   *         return (
   *            <Draggable bounds={{right: 300, bottom: 300}}>
   *              <div>Content</div>
   *           </Draggable>
   *         );
   *       }
   *   });
   * ```
   */
  bounds: G.oneOfType([
    G.shape({
      left: G.number,
      right: G.number,
      top: G.number,
      bottom: G.number
    }),
    G.string,
    G.oneOf([!1])
  ]),
  defaultClassName: G.string,
  defaultClassNameDragging: G.string,
  defaultClassNameDragged: G.string,
  /**
   * `defaultPosition` specifies the x and y that the dragged item should start at
   *
   * Example:
   *
   * ```jsx
   *      let App = React.createClass({
   *          render: function () {
   *              return (
   *                  <Draggable defaultPosition={{x: 25, y: 25}}>
   *                      <div>I start with transformX: 25px and transformY: 25px;</div>
   *                  </Draggable>
   *              );
   *          }
   *      });
   * ```
   */
  defaultPosition: G.shape({
    x: G.number,
    y: G.number
  }),
  positionOffset: G.shape({
    x: G.oneOfType([G.number, G.string]),
    y: G.oneOfType([G.number, G.string])
  }),
  /**
   * `position`, if present, defines the current position of the element.
   *
   *  This is similar to how form elements in React work - if no `position` is supplied, the component
   *  is uncontrolled.
   *
   * Example:
   *
   * ```jsx
   *      let App = React.createClass({
   *          render: function () {
   *              return (
   *                  <Draggable position={{x: 25, y: 25}}>
   *                      <div>I start with transformX: 25px and transformY: 25px;</div>
   *                  </Draggable>
   *              );
   *          }
   *      });
   * ```
   */
  position: G.shape({
    x: G.number,
    y: G.number
  }),
  /**
   * These properties should be defined on the child, not here.
   */
  className: Bt,
  style: Bt,
  transform: Bt
};
br.defaultProps = {
  ...St.defaultProps,
  axis: "both",
  bounds: !1,
  defaultClassName: "react-draggable",
  defaultClassNameDragging: "react-draggable-dragging",
  defaultClassNameDragged: "react-draggable-dragged",
  defaultPosition: { x: 0, y: 0 },
  scale: 1
};
var Tt = { exports: {} }, _t = {}, It = { exports: {} }, cn = { exports: {} }, Qr;
function kd() {
  if (Qr) return cn.exports;
  Qr = 1;
  function e(n) {
    var r, s, i = "";
    if (typeof n == "string" || typeof n == "number") i += n;
    else if (typeof n == "object") if (Array.isArray(n)) {
      var o = n.length;
      for (r = 0; r < o; r++) n[r] && (s = e(n[r])) && (i && (i += " "), i += s);
    } else for (s in n) n[s] && (i && (i += " "), i += s);
    return i;
  }
  function t() {
    for (var n, r, s = 0, i = "", o = arguments.length; s < o; s++) (n = arguments[s]) && (r = e(n)) && (i && (i += " "), i += r);
    return i;
  }
  return cn.exports = t, cn.exports.clsx = t, cn.exports;
}
var _n, es;
function Bd() {
  if (es) return _n;
  es = 1;
  var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, s = Object.getPrototypeOf, i = Object.prototype.hasOwnProperty, o = (h, y) => {
    for (var E in y)
      t(h, E, { get: y[E], enumerable: !0 });
  }, c = (h, y, E, R) => {
    if (y && typeof y == "object" || typeof y == "function")
      for (let A of r(y))
        !i.call(h, A) && A !== E && t(h, A, { get: () => y[A], enumerable: !(R = n(y, A)) || R.enumerable });
    return h;
  }, u = (h, y, E) => (E = h != null ? e(s(h)) : {}, c(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    !h || !h.__esModule ? t(E, "default", { value: h, enumerable: !0 }) : E,
    h
  )), x = (h) => c(t({}, "__esModule", { value: !0 }), h), m = {};
  o(m, {
    DraggableCore: () => Xe,
    default: () => Ue
  }), _n = x(m);
  var p = u(Yt()), b = u(/* @__PURE__ */ qt()), C = u(Dr()), v = kd();
  function f(h, y) {
    for (let E = 0, R = h.length; E < R; E++)
      if (y.apply(y, [h[E], E, h])) return h[E];
  }
  function d(h) {
    return typeof h == "function" || Object.prototype.toString.call(h) === "[object Function]";
  }
  function g(h) {
    return typeof h == "number" && !isNaN(h);
  }
  function w(h) {
    return parseInt(h, 10);
  }
  function D(h, y, E) {
    if (h[y])
      return new Error(`Invalid prop ${y} passed to ${E} - do not set this, set it on the child.`);
  }
  var B = ["Moz", "Webkit", "O", "ms"];
  function P(h = "transform") {
    var y, E;
    if (typeof window > "u") return "";
    const R = (E = (y = window.document) == null ? void 0 : y.documentElement) == null ? void 0 : E.style;
    if (!R || h in R) return "";
    for (let A = 0; A < B.length; A++)
      if (T(h, B[A]) in R) return B[A];
    return "";
  }
  function T(h, y) {
    return y ? `${y}${$(h)}` : h;
  }
  function $(h) {
    let y = "", E = !0;
    for (let R = 0; R < h.length; R++)
      E ? (y += h[R].toUpperCase(), E = !1) : h[R] === "-" ? E = !0 : y += h[R];
    return y;
  }
  var O = P(), V = "";
  function J(h, y) {
    var E;
    V || (V = (E = f([
      "matches",
      "webkitMatchesSelector",
      "mozMatchesSelector",
      "msMatchesSelector",
      "oMatchesSelector"
    ], function(A) {
      return d(h[A]);
    })) != null ? E : "");
    const R = h[V];
    return d(R) ? !!R.call(h, y) : !1;
  }
  function M(h, y, E) {
    let R = h;
    do {
      if (J(R, y)) return !0;
      if (R === E) return !1;
      R = R.parentNode;
    } while (R);
    return !1;
  }
  function j(h, y, E, R) {
    if (!h) return;
    const A = { capture: !0, ...R }, me = E;
    h.addEventListener ? h.addEventListener(y, me, A) : h.attachEvent ? h.attachEvent("on" + y, me) : h["on" + y] = me;
  }
  function S(h, y, E, R) {
    if (!h) return;
    const A = { capture: !0, ...R }, me = E;
    h.removeEventListener ? h.removeEventListener(y, me, A) : h.detachEvent ? h.detachEvent("on" + y, me) : h["on" + y] = null;
  }
  function L(h) {
    let y = h.clientHeight;
    const E = h.ownerDocument.defaultView.getComputedStyle(h);
    return y += w(E.borderTopWidth), y += w(E.borderBottomWidth), y;
  }
  function te(h) {
    let y = h.clientWidth;
    const E = h.ownerDocument.defaultView.getComputedStyle(h);
    return y += w(E.borderLeftWidth), y += w(E.borderRightWidth), y;
  }
  function k(h) {
    let y = h.clientHeight;
    const E = h.ownerDocument.defaultView.getComputedStyle(h);
    return y -= w(E.paddingTop), y -= w(E.paddingBottom), y;
  }
  function I(h) {
    let y = h.clientWidth;
    const E = h.ownerDocument.defaultView.getComputedStyle(h);
    return y -= w(E.paddingLeft), y -= w(E.paddingRight), y;
  }
  function K(h, y, E) {
    const A = y === y.ownerDocument.body ? { left: 0, top: 0 } : y.getBoundingClientRect(), me = (h.clientX + y.scrollLeft - A.left) / E, ee = (h.clientY + y.scrollTop - A.top) / E;
    return { x: me, y: ee };
  }
  function ne(h, y) {
    const E = Y(h, y, "px");
    return { [T("transform", O)]: E };
  }
  function U(h, y) {
    return Y(h, y, "");
  }
  function Y({ x: h, y }, E, R) {
    let A = `translate(${h}${R},${y}${R})`;
    if (E) {
      const me = `${typeof E.x == "string" ? E.x : E.x + R}`, ee = `${typeof E.y == "string" ? E.y : E.y + R}`;
      A = `translate(${me}, ${ee})` + A;
    }
    return A;
  }
  function _(h, y) {
    return h.targetTouches && f(h.targetTouches, (E) => y === E.identifier) || h.changedTouches && f(h.changedTouches, (E) => y === E.identifier);
  }
  function ue(h) {
    if (h.targetTouches && h.targetTouches[0]) return h.targetTouches[0].identifier;
    if (h.changedTouches && h.changedTouches[0]) return h.changedTouches[0].identifier;
  }
  function ve() {
    return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
  }
  function De(h, y) {
    if (!h) return;
    let E = h.getElementById("react-draggable-style-el");
    if (!E) {
      E = h.createElement("style"), E.type = "text/css", E.id = "react-draggable-style-el";
      const R = y ?? ve();
      R && E.setAttribute("nonce", R), E.innerHTML = `.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`, E.innerHTML += `.react-draggable-transparent-selection *::selection {all: inherit;}
`, h.getElementsByTagName("head")[0].appendChild(E);
    }
    h.body && N(h.body, "react-draggable-transparent-selection");
  }
  function re(h) {
    window.requestAnimationFrame ? window.requestAnimationFrame(() => {
      pe(h);
    }) : pe(h);
  }
  function pe(h) {
    if (h)
      try {
        h.body && z(h.body, "react-draggable-transparent-selection");
        const y = h.selection;
        if (y)
          y.empty();
        else {
          const E = (h.defaultView || window).getSelection();
          E && E.type !== "Caret" && E.removeAllRanges();
        }
      } catch {
      }
  }
  function N(h, y) {
    h.classList ? h.classList.add(y) : h.className.match(new RegExp(`(?:^|\\s)${y}(?!\\S)`)) || (h.className += ` ${y}`);
  }
  function z(h, y) {
    h.classList ? h.classList.remove(y) : h.className = h.className.replace(new RegExp(`(?:^|\\s)${y}(?!\\S)`, "g"), "");
  }
  function F(h, y, E) {
    if (!h.props.bounds) return [y, E];
    let { bounds: R } = h.props;
    R = typeof R == "string" ? R : Ae(R);
    const A = Ye(h);
    if (typeof R == "string") {
      const { ownerDocument: me } = A, ee = me.defaultView;
      if (!ee)
        throw new Error("Cannot resolve the owner window of the draggable node.");
      let ge;
      if (R === "parent" ? ge = A.parentNode : ge = A.getRootNode().querySelector(R), !(ge instanceof ee.HTMLElement))
        throw new Error('Bounds selector "' + R + '" could not find an element.');
      const Oe = ge, Be = ee.getComputedStyle(A), tt = ee.getComputedStyle(Oe);
      R = {
        left: -A.offsetLeft + w(tt.paddingLeft) + w(Be.marginLeft),
        top: -A.offsetTop + w(tt.paddingTop) + w(Be.marginTop),
        right: I(Oe) - te(A) - A.offsetLeft + w(tt.paddingRight) - w(Be.marginRight),
        bottom: k(Oe) - L(A) - A.offsetTop + w(tt.paddingBottom) - w(Be.marginBottom)
      };
    }
    return g(R.right) && (y = Math.min(y, R.right)), g(R.bottom) && (E = Math.min(E, R.bottom)), g(R.left) && (y = Math.max(y, R.left)), g(R.top) && (E = Math.max(E, R.top)), [y, E];
  }
  function W(h, y, E) {
    const R = Math.round(y / h[0]) * h[0], A = Math.round(E / h[1]) * h[1];
    return [R, A];
  }
  function se(h) {
    return h.props.axis === "both" || h.props.axis === "x";
  }
  function oe(h) {
    return h.props.axis === "both" || h.props.axis === "y";
  }
  function ke(h, y, E) {
    const R = typeof y == "number" ? _(h, y) : null;
    if (typeof y == "number" && !R) return null;
    const A = Ye(E), me = E.props.offsetParent || A.offsetParent || A.ownerDocument.body;
    return K(R || h, me, E.props.scale);
  }
  function ye(h, y, E) {
    const R = !g(h.lastX), A = Ye(h);
    return R ? {
      node: A,
      deltaX: 0,
      deltaY: 0,
      lastX: y,
      lastY: E,
      x: y,
      y: E
    } : {
      node: A,
      deltaX: y - h.lastX,
      deltaY: E - h.lastY,
      lastX: h.lastX,
      lastY: h.lastY,
      x: y,
      y: E
    };
  }
  function Ne(h, y) {
    const E = h.props.scale;
    return {
      node: y.node,
      x: h.state.x + y.deltaX / E,
      y: h.state.y + y.deltaY / E,
      deltaX: y.deltaX / E,
      deltaY: y.deltaY / E,
      lastX: h.state.x,
      lastY: h.state.y
    };
  }
  function Ae(h) {
    return {
      left: h.left,
      top: h.top,
      right: h.right,
      bottom: h.bottom
    };
  }
  function Ye(h) {
    const y = h.findDOMNode();
    if (!y)
      throw new Error("<DraggableCore>: Unmounted during event!");
    return y;
  }
  var ie = u(Yt()), q = u(/* @__PURE__ */ qt()), _e = u(Dr()), Re = typeof process < "u" && process.env.DRAGGABLE_DEBUG ? console.log.bind(console) : function() {
  }, je = Re, Fe = {
    touch: {
      start: "touchstart",
      move: "touchmove",
      stop: "touchend"
    },
    mouse: {
      start: "mousedown",
      move: "mousemove",
      stop: "mouseup"
    }
  }, ze = Fe.mouse, Xe = class extends ie.Component {
    constructor() {
      super(...arguments), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = (h) => {
        if (this.props.onMouseDown(h), !this.props.allowAnyClick && (typeof h.button == "number" && h.button !== 0 || h.ctrlKey)) return !1;
        const y = this.findDOMNode();
        if (!y || !y.ownerDocument || !y.ownerDocument.body)
          throw new Error("<DraggableCore> not mounted on DragStart!");
        const { ownerDocument: E } = y;
        if (this.props.disabled || !(h.target instanceof E.defaultView.Node) || this.props.handle && !M(h.target, this.props.handle, y) || this.props.cancel && M(h.target, this.props.cancel, y))
          return;
        h.type === "touchstart" && !this.props.allowMobileScroll && h.preventDefault();
        const R = ue(h);
        this.touchIdentifier = R;
        const A = ke(h, R, this);
        if (A == null) return;
        const { x: me, y: ee } = A, ge = ye(this, me, ee);
        je("DraggableCore: handleDragStart: %j", ge), je("calling", this.props.onStart), !(this.props.onStart(h, ge) === !1 || this.mounted === !1) && (this.props.enableUserSelectHack && De(E, this.props.nonce), this.dragging = !0, this.lastX = me, this.lastY = ee, j(E, ze.move, this.handleDrag), j(E, ze.stop, this.handleDragStop));
      }, this.handleDrag = (h) => {
        const y = ke(h, this.touchIdentifier, this);
        if (y == null) return;
        let { x: E, y: R } = y;
        if (Array.isArray(this.props.grid)) {
          let ee = E - this.lastX, ge = R - this.lastY;
          if ([ee, ge] = W(this.props.grid, ee, ge), !ee && !ge) return;
          E = this.lastX + ee, R = this.lastY + ge;
        }
        const A = ye(this, E, R);
        if (je("DraggableCore: handleDrag: %j", A), this.props.onDrag(h, A) === !1 || this.mounted === !1) {
          try {
            this.handleDragStop(new MouseEvent("mouseup"));
          } catch {
            const ee = document.createEvent("MouseEvents");
            ee.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(ee);
          }
          return;
        }
        this.lastX = E, this.lastY = R;
      }, this.handleDragStop = (h) => {
        if (!this.dragging) return;
        const y = ke(h, this.touchIdentifier, this);
        if (y == null) return;
        let { x: E, y: R } = y;
        if (Array.isArray(this.props.grid)) {
          let ge = E - this.lastX || 0, Oe = R - this.lastY || 0;
          [ge, Oe] = W(this.props.grid, ge, Oe), E = this.lastX + ge, R = this.lastY + Oe;
        }
        const A = ye(this, E, R);
        if (this.props.onStop(h, A) === !1 || this.mounted === !1) return !1;
        const ee = this.findDOMNode();
        ee && this.props.enableUserSelectHack && re(ee.ownerDocument), je("DraggableCore: handleDragStop: %j", A), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, ee && (je("DraggableCore: Removing handlers"), S(ee.ownerDocument, ze.move, this.handleDrag), S(ee.ownerDocument, ze.stop, this.handleDragStop));
      }, this.onMouseDown = (h) => (ze = Fe.mouse, this.handleDragStart(h)), this.onMouseUp = (h) => (ze = Fe.mouse, this.handleDragStop(h)), this.onTouchStart = (h) => (ze = Fe.touch, this.handleDragStart(h)), this.onTouchEnd = (h) => (ze = Fe.touch, this.handleDragStop(h));
    }
    componentDidMount() {
      this.mounted = !0;
      const h = this.findDOMNode();
      h && j(h, Fe.touch.start, this.onTouchStart, { passive: !1 });
    }
    componentWillUnmount() {
      this.mounted = !1;
      const h = this.findDOMNode();
      if (h) {
        const { ownerDocument: y } = h;
        S(y, Fe.mouse.move, this.handleDrag), S(y, Fe.touch.move, this.handleDrag), S(y, Fe.mouse.stop, this.handleDragStop), S(y, Fe.touch.stop, this.handleDragStop), S(h, Fe.touch.start, this.onTouchStart, { passive: !1 }), this.props.enableUserSelectHack && re(y);
      }
    }
    // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
    // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
    findDOMNode() {
      var h;
      if ((h = this.props) != null && h.nodeRef)
        return this.props.nodeRef.current;
      const y = _e.default;
      return typeof y.findDOMNode == "function" ? y.findDOMNode(this) : (je(
        "react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef"
      ), null);
    }
    render() {
      return ie.cloneElement(ie.Children.only(this.props.children), {
        // Note: mouseMove handler is attached to document so it will still function
        // when the user drags quickly and leaves the bounds of the element.
        onMouseDown: this.onMouseDown,
        onMouseUp: this.onMouseUp,
        // onTouchStart is added on `componentDidMount` so they can be added with
        // {passive: false}, which allows it to cancel. See
        // https://developers.google.com/web/updates/2017/01/scrolling-intervention
        onTouchEnd: this.onTouchEnd
      });
    }
  };
  Xe.displayName = "DraggableCore", Xe.propTypes = {
    /**
     * `allowAnyClick` allows dragging using any mouse button.
     * By default, we only accept the left button.
     *
     * Defaults to `false`.
     */
    allowAnyClick: q.default.bool,
    /**
     * `allowMobileScroll` turns off cancellation of the 'touchstart' event
     * on mobile devices. Only enable this if you are having trouble with click
     * events. Prefer using 'handle' / 'cancel' instead.
     *
     * Defaults to `false`.
     */
    allowMobileScroll: q.default.bool,
    children: q.default.node.isRequired,
    /**
     * `disabled`, if true, stops the <Draggable> from dragging. All handlers,
     * with the exception of `onMouseDown`, will not fire.
     */
    disabled: q.default.bool,
    /**
     * By default, we add 'user-select:none' attributes to the document body
     * to prevent ugly text selection during drag. If this is causing problems
     * for your app, set this to `false`.
     */
    enableUserSelectHack: q.default.bool,
    /**
     * `offsetParent`, if set, uses the passed DOM node to compute drag offsets
     * instead of using the parent node.
     */
    offsetParent: function(h, y) {
      if (h[y] && h[y].nodeType !== 1)
        throw new Error("Draggable's offsetParent must be a DOM Node.");
    },
    /**
     * `grid` specifies the x and y that dragging should snap to.
     */
    grid: q.default.arrayOf(q.default.number),
    /**
     * `handle` specifies a selector to be used as the handle that initiates drag.
     *
     * Example:
     *
     * ```jsx
     *   let App = React.createClass({
     *       render: function () {
     *         return (
     *            <Draggable handle=".handle">
     *              <div>
     *                  <div className="handle">Click me to drag</div>
     *                  <div>This is some other content</div>
     *              </div>
     *           </Draggable>
     *         );
     *       }
     *   });
     * ```
     */
    handle: q.default.string,
    /**
     * `cancel` specifies a selector to be used to prevent drag initialization.
     *
     * Example:
     *
     * ```jsx
     *   let App = React.createClass({
     *       render: function () {
     *           return(
     *               <Draggable cancel=".cancel">
     *                   <div>
     *                     <div className="cancel">You can't drag from here</div>
     *                     <div>Dragging here works fine</div>
     *                   </div>
     *               </Draggable>
     *           );
     *       }
     *   });
     * ```
     */
    cancel: q.default.string,
    /* If running in React Strict mode, ReactDOM.findDOMNode() is deprecated.
     * Unfortunately, in order for <Draggable> to work properly, we need raw access
     * to the underlying DOM node. If you want to avoid the warning, pass a `nodeRef`
     * as in this example:
     *
     * function MyComponent() {
     *   const nodeRef = React.useRef(null);
     *   return (
     *     <Draggable nodeRef={nodeRef}>
     *       <div ref={nodeRef}>Example Target</div>
     *     </Draggable>
     *   );
     * }
     *
     * This can be used for arbitrarily nested components, so long as the ref ends up
     * pointing to the actual child DOM node and not a custom component.
     */
    nodeRef: q.default.object,
    /**
     * `nonce` is applied to the dynamically-injected <style> element used by the
     * user-select hack, so it isn't blocked under a strict Content Security
     * Policy (`style-src` without `'unsafe-inline'`). If omitted, webpack's
     * `__webpack_nonce__` global is used when available.
     */
    nonce: q.default.string,
    /**
     * Called when dragging starts.
     * If this function returns the boolean false, dragging will be canceled.
     */
    onStart: q.default.func,
    /**
     * Called while dragging.
     * If this function returns the boolean false, dragging will be canceled.
     */
    onDrag: q.default.func,
    /**
     * Called when dragging stops.
     * If this function returns the boolean false, the drag will remain active.
     */
    onStop: q.default.func,
    /**
     * A workaround option which can be passed if onMouseDown needs to be accessed,
     * since it'll always be blocked (as there is internal use of onMouseDown)
     */
    onMouseDown: q.default.func,
    /**
     * `scale`, if set, applies scaling while dragging an element
     */
    scale: q.default.number,
    /**
     * These properties should be defined on the child, not here.
     */
    className: D,
    style: D,
    transform: D
  }, Xe.defaultProps = {
    allowAnyClick: !1,
    // by default only accept left click
    allowMobileScroll: !1,
    disabled: !1,
    enableUserSelectHack: !0,
    onStart: function() {
    },
    onDrag: function() {
    },
    onStop: function() {
    },
    onMouseDown: function() {
    },
    scale: 1
  };
  var Ue = class extends p.Component {
    constructor(h) {
      super(h), this.onDragStart = (y, E) => {
        if (je("Draggable: onDragStart: %j", E), this.props.onStart(y, Ne(this, E)) === !1) return !1;
        this.setState({ dragging: !0, dragged: !0 });
      }, this.onDrag = (y, E) => {
        if (!this.state.dragging) return !1;
        je("Draggable: onDrag: %j", E);
        const R = Ne(this, E), A = {
          x: R.x,
          y: R.y,
          slackX: 0,
          slackY: 0
        };
        if (this.props.bounds) {
          const { x: ee, y: ge } = A;
          A.x += this.state.slackX, A.y += this.state.slackY;
          const [Oe, Be] = F(this, A.x, A.y);
          A.x = Oe, A.y = Be, A.slackX = this.state.slackX + (ee - A.x), A.slackY = this.state.slackY + (ge - A.y), R.x = A.x, R.y = A.y, R.deltaX = A.x - this.state.x, R.deltaY = A.y - this.state.y;
        }
        if (this.props.onDrag(y, R) === !1) return !1;
        this.setState(A);
      }, this.onDragStop = (y, E) => {
        if (!this.state.dragging || this.props.onStop(y, Ne(this, E)) === !1) return !1;
        je("Draggable: onDragStop: %j", E);
        const A = {
          dragging: !1,
          slackX: 0,
          slackY: 0
        };
        if (!!this.props.position) {
          const { x: ee, y: ge } = this.props.position;
          A.x = ee, A.y = ge;
        }
        this.setState(A);
      }, this.state = {
        // Whether or not we are currently dragging.
        dragging: !1,
        // Whether or not we have been dragged before.
        dragged: !1,
        // Current transform x and y.
        x: h.position ? h.position.x : h.defaultPosition.x,
        y: h.position ? h.position.y : h.defaultPosition.y,
        prevPropsPosition: { ...h.position },
        // Used for compensating for out-of-bounds drags
        slackX: 0,
        slackY: 0,
        // Can only determine if SVG after mounting
        isElementSVG: !1
      }, h.position && !(h.onDrag || h.onStop) && console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.");
    }
    // React 16.3+
    // Arity (props, state)
    static getDerivedStateFromProps({ position: h }, { prevPropsPosition: y }) {
      return h && (!y || h.x !== y.x || h.y !== y.y) ? (je("Draggable: getDerivedStateFromProps %j", { position: h, prevPropsPosition: y }), {
        x: h.x,
        y: h.y,
        prevPropsPosition: { ...h }
      }) : null;
    }
    componentDidMount() {
      typeof window.SVGElement < "u" && this.findDOMNode() instanceof window.SVGElement && this.setState({ isElementSVG: !0 });
    }
    componentWillUnmount() {
      this.state.dragging && this.setState({ dragging: !1 });
    }
    // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
    // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
    findDOMNode() {
      var h;
      if ((h = this.props) != null && h.nodeRef)
        return this.props.nodeRef.current;
      const y = C.default;
      return typeof y.findDOMNode == "function" ? y.findDOMNode(this) : null;
    }
    render() {
      const {
        axis: h,
        bounds: y,
        children: E,
        defaultPosition: R,
        defaultClassName: A,
        defaultClassNameDragging: me,
        defaultClassNameDragged: ee,
        position: ge,
        positionOffset: Oe,
        scale: Be,
        ...tt
      } = this.props;
      let lt = {}, Qe = null;
      const ae = !!!ge || this.state.dragging, le = ge || R, we = {
        // Set left if horizontal drag is enabled
        x: se(this) && ae ? this.state.x : le.x,
        // Set top if vertical drag is enabled
        y: oe(this) && ae ? this.state.y : le.y
      };
      this.state.isElementSVG ? Qe = U(we, Oe) : lt = ne(we, Oe);
      const de = p.Children.only(E), Pe = (0, v.clsx)(de.props.className || "", A, {
        [me]: this.state.dragging,
        [ee]: this.state.dragged
      });
      return /* @__PURE__ */ p.createElement(Xe, { ...tt, onStart: this.onDragStart, onDrag: this.onDrag, onStop: this.onDragStop }, p.cloneElement(de, {
        className: Pe,
        style: { ...de.props.style, ...lt },
        transform: Qe
      }));
    }
  };
  return Ue.displayName = "Draggable", Ue.propTypes = {
    // Accepts all props <DraggableCore> accepts.
    ...Xe.propTypes,
    /**
     * `axis` determines which axis the draggable can move.
     *
     *  Note that all callbacks will still return data as normal. This only
     *  controls flushing to the DOM.
     *
     * 'both' allows movement horizontally and vertically.
     * 'x' limits movement to horizontal axis.
     * 'y' limits movement to vertical axis.
     * 'none' limits all movement.
     *
     * Defaults to 'both'.
     */
    axis: b.default.oneOf(["both", "x", "y", "none"]),
    /**
     * `bounds` determines the range of movement available to the element.
     * Available values are:
     *
     * 'parent' restricts movement within the Draggable's parent node.
     *
     * Alternatively, pass an object with the following properties, all of which are optional:
     *
     * {left: LEFT_BOUND, right: RIGHT_BOUND, bottom: BOTTOM_BOUND, top: TOP_BOUND}
     *
     * All values are in px.
     *
     * Example:
     *
     * ```jsx
     *   let App = React.createClass({
     *       render: function () {
     *         return (
     *            <Draggable bounds={{right: 300, bottom: 300}}>
     *              <div>Content</div>
     *           </Draggable>
     *         );
     *       }
     *   });
     * ```
     */
    bounds: b.default.oneOfType([
      b.default.shape({
        left: b.default.number,
        right: b.default.number,
        top: b.default.number,
        bottom: b.default.number
      }),
      b.default.string,
      b.default.oneOf([!1])
    ]),
    defaultClassName: b.default.string,
    defaultClassNameDragging: b.default.string,
    defaultClassNameDragged: b.default.string,
    /**
     * `defaultPosition` specifies the x and y that the dragged item should start at
     *
     * Example:
     *
     * ```jsx
     *      let App = React.createClass({
     *          render: function () {
     *              return (
     *                  <Draggable defaultPosition={{x: 25, y: 25}}>
     *                      <div>I start with transformX: 25px and transformY: 25px;</div>
     *                  </Draggable>
     *              );
     *          }
     *      });
     * ```
     */
    defaultPosition: b.default.shape({
      x: b.default.number,
      y: b.default.number
    }),
    positionOffset: b.default.shape({
      x: b.default.oneOfType([b.default.number, b.default.string]),
      y: b.default.oneOfType([b.default.number, b.default.string])
    }),
    /**
     * `position`, if present, defines the current position of the element.
     *
     *  This is similar to how form elements in React work - if no `position` is supplied, the component
     *  is uncontrolled.
     *
     * Example:
     *
     * ```jsx
     *      let App = React.createClass({
     *          render: function () {
     *              return (
     *                  <Draggable position={{x: 25, y: 25}}>
     *                      <div>I start with transformX: 25px and transformY: 25px;</div>
     *                  </Draggable>
     *              );
     *          }
     *      });
     * ```
     */
    position: b.default.shape({
      x: b.default.number,
      y: b.default.number
    }),
    /**
     * These properties should be defined on the child, not here.
     */
    className: D,
    style: D,
    transform: D
  }, Ue.defaultProps = {
    ...Xe.defaultProps,
    axis: "both",
    bounds: !1,
    defaultClassName: "react-draggable",
    defaultClassNameDragging: "react-draggable-dragging",
    defaultClassNameDragged: "react-draggable-dragged",
    defaultPosition: { x: 0, y: 0 },
    scale: 1
  }, _n;
}
var ts;
function Ta() {
  if (ts) return It.exports;
  ts = 1;
  const e = Bd(), t = e.DraggableCore, n = e.default || e;
  return It.exports = n, It.exports.default = n, It.exports.DraggableCore = t, It.exports;
}
var dn = {}, ns;
function Pd() {
  if (ns) return dn;
  ns = 1, dn.__esModule = !0, dn.cloneElement = c;
  var e = t(Yt());
  function t(u) {
    return u && u.__esModule ? u : { default: u };
  }
  function n(u, x) {
    var m = Object.keys(u);
    if (Object.getOwnPropertySymbols) {
      var p = Object.getOwnPropertySymbols(u);
      x && (p = p.filter(function(b) {
        return Object.getOwnPropertyDescriptor(u, b).enumerable;
      })), m.push.apply(m, p);
    }
    return m;
  }
  function r(u) {
    for (var x = 1; x < arguments.length; x++) {
      var m = arguments[x] != null ? arguments[x] : {};
      x % 2 ? n(Object(m), !0).forEach(function(p) {
        s(u, p, m[p]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(m)) : n(Object(m)).forEach(function(p) {
        Object.defineProperty(u, p, Object.getOwnPropertyDescriptor(m, p));
      });
    }
    return u;
  }
  function s(u, x, m) {
    return (x = i(x)) in u ? Object.defineProperty(u, x, { value: m, enumerable: !0, configurable: !0, writable: !0 }) : u[x] = m, u;
  }
  function i(u) {
    var x = o(u, "string");
    return typeof x == "symbol" ? x : x + "";
  }
  function o(u, x) {
    if (typeof u != "object" || !u) return u;
    var m = u[Symbol.toPrimitive];
    if (m !== void 0) {
      var p = m.call(u, x);
      if (typeof p != "object") return p;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (x === "string" ? String : Number)(u);
  }
  function c(u, x) {
    return x.style && u.props.style && (x.style = r(r({}, u.props.style), x.style)), x.className && u.props.className && (x.className = u.props.className + " " + x.className), /* @__PURE__ */ e.default.cloneElement(u, x);
  }
  return dn;
}
var Lt = {}, rs;
function _a() {
  if (rs) return Lt;
  rs = 1, Lt.__esModule = !0, Lt.resizableProps = void 0;
  var e = t(/* @__PURE__ */ qt());
  Ta();
  function t(n) {
    return n && n.__esModule ? n : { default: n };
  }
  return Lt.resizableProps = {
    /*
    * Restricts resizing to a particular axis (default: 'both')
    * 'both' - allows resizing by width or height
    * 'x' - only allows the width to be changed
    * 'y' - only allows the height to be changed
    * 'none' - disables resizing altogether
    * */
    axis: e.default.oneOf(["both", "x", "y", "none"]),
    className: e.default.string,
    /*
    * Require that one and only one child be present.
    * */
    children: e.default.element.isRequired,
    /*
    * These will be passed wholesale to react-draggable's DraggableCore
    * */
    draggableOpts: e.default.shape({
      allowAnyClick: e.default.bool,
      cancel: e.default.string,
      children: e.default.node,
      disabled: e.default.bool,
      enableUserSelectHack: e.default.bool,
      // #251: Check for Element to support SSR environments where DOM globals don't exist
      offsetParent: typeof Element < "u" ? e.default.instanceOf(Element) : e.default.any,
      grid: e.default.arrayOf(e.default.number),
      handle: e.default.string,
      nodeRef: e.default.object,
      onStart: e.default.func,
      onDrag: e.default.func,
      onStop: e.default.func,
      onMouseDown: e.default.func,
      scale: e.default.number
    }),
    /*
    * Initial height
    * */
    height: function() {
      for (var n = arguments.length, r = new Array(n), s = 0; s < n; s++)
        r[s] = arguments[s];
      const i = r[0];
      return i.axis === "both" || i.axis === "y" ? e.default.number.isRequired(...r) : e.default.number(...r);
    },
    /*
    * Customize cursor resize handle
    * */
    handle: e.default.oneOfType([e.default.node, e.default.func]),
    /*
    * If you change this, be sure to update your css
    * */
    handleSize: e.default.arrayOf(e.default.number),
    lockAspectRatio: e.default.bool,
    /*
    * Max X & Y measure
    * */
    maxConstraints: e.default.arrayOf(e.default.number),
    /*
    * Min X & Y measure
    * */
    minConstraints: e.default.arrayOf(e.default.number),
    /*
    * Called on stop resize event
    * */
    onResizeStop: e.default.func,
    /*
    * Called on start resize event
    * */
    onResizeStart: e.default.func,
    /*
    * Called on resize event
    * */
    onResize: e.default.func,
    /*
    * Defines which resize handles should be rendered (default: 'se')
    * 's' - South handle (bottom-center)
    * 'w' - West handle (left-center)
    * 'e' - East handle (right-center)
    * 'n' - North handle (top-center)
    * 'sw' - Southwest handle (bottom-left)
    * 'nw' - Northwest handle (top-left)
    * 'se' - Southeast handle (bottom-right)
    * 'ne' - Northeast handle (top-center)
    * */
    resizeHandles: e.default.arrayOf(e.default.oneOf(["s", "w", "e", "n", "sw", "nw", "se", "ne"])),
    /*
    * If `transform: scale(n)` is set on the parent, this should be set to `n`.
    * */
    transformScale: e.default.number,
    /*
     * Initial width
     */
    width: function() {
      for (var n = arguments.length, r = new Array(n), s = 0; s < n; s++)
        r[s] = arguments[s];
      const i = r[0];
      return i.axis === "both" || i.axis === "x" ? e.default.number.isRequired(...r) : e.default.number(...r);
    }
  }, Lt;
}
var ss;
function Ia() {
  if (ss) return _t;
  ss = 1, _t.__esModule = !0, _t.default = void 0;
  var e = i(Yt()), t = Ta(), n = Pd(), r = _a();
  const s = ["children", "className", "draggableOpts", "width", "height", "handle", "handleSize", "lockAspectRatio", "axis", "minConstraints", "maxConstraints", "onResize", "onResizeStop", "onResizeStart", "resizeHandles", "transformScale"];
  function i(v, f) {
    if (typeof WeakMap == "function") var d = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new WeakMap();
    return (i = function(w, D) {
      if (!D && w && w.__esModule) return w;
      var B, P, T = { __proto__: null, default: w };
      if (w === null || typeof w != "object" && typeof w != "function") return T;
      if (B = D ? g : d) {
        if (B.has(w)) return B.get(w);
        B.set(w, T);
      }
      for (const $ in w) $ !== "default" && {}.hasOwnProperty.call(w, $) && ((P = (B = Object.defineProperty) && Object.getOwnPropertyDescriptor(w, $)) && (P.get || P.set) ? B(T, $, P) : T[$] = w[$]);
      return T;
    })(v, f);
  }
  function o() {
    return o = Object.assign ? Object.assign.bind() : function(v) {
      for (var f = 1; f < arguments.length; f++) {
        var d = arguments[f];
        for (var g in d) ({}).hasOwnProperty.call(d, g) && (v[g] = d[g]);
      }
      return v;
    }, o.apply(null, arguments);
  }
  function c(v, f) {
    if (v == null) return {};
    var d = {};
    for (var g in v) if ({}.hasOwnProperty.call(v, g)) {
      if (f.indexOf(g) !== -1) continue;
      d[g] = v[g];
    }
    return d;
  }
  function u(v, f) {
    var d = Object.keys(v);
    if (Object.getOwnPropertySymbols) {
      var g = Object.getOwnPropertySymbols(v);
      f && (g = g.filter(function(w) {
        return Object.getOwnPropertyDescriptor(v, w).enumerable;
      })), d.push.apply(d, g);
    }
    return d;
  }
  function x(v) {
    for (var f = 1; f < arguments.length; f++) {
      var d = arguments[f] != null ? arguments[f] : {};
      f % 2 ? u(Object(d), !0).forEach(function(g) {
        m(v, g, d[g]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(d)) : u(Object(d)).forEach(function(g) {
        Object.defineProperty(v, g, Object.getOwnPropertyDescriptor(d, g));
      });
    }
    return v;
  }
  function m(v, f, d) {
    return (f = p(f)) in v ? Object.defineProperty(v, f, { value: d, enumerable: !0, configurable: !0, writable: !0 }) : v[f] = d, v;
  }
  function p(v) {
    var f = b(v, "string");
    return typeof f == "symbol" ? f : f + "";
  }
  function b(v, f) {
    if (typeof v != "object" || !v) return v;
    var d = v[Symbol.toPrimitive];
    if (d !== void 0) {
      var g = d.call(v, f);
      if (typeof g != "object") return g;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (f === "string" ? String : Number)(v);
  }
  let C = class extends e.Component {
    constructor() {
      super(...arguments), this.handleRefs = {}, this.lastHandleRect = null, this.slack = null, this.lastSize = null;
    }
    componentWillUnmount() {
      this.resetData();
    }
    resetData() {
      this.lastHandleRect = this.slack = this.lastSize = null;
    }
    // Clamp width and height within provided constraints
    runConstraints(f, d) {
      const g = this.props, w = g.minConstraints, D = g.maxConstraints, B = g.lockAspectRatio;
      if (!w && !D && !B) return [f, d];
      if (B) {
        const J = this.props.width / this.props.height, M = f - this.props.width, j = d - this.props.height;
        Math.abs(M) > Math.abs(j * J) ? d = f / J : f = d * J;
      }
      const P = f, T = d;
      let $ = this.slack || [0, 0], O = $[0], V = $[1];
      return f += O, d += V, w && (f = Math.max(w[0], f), d = Math.max(w[1], d)), D && (f = Math.min(D[0], f), d = Math.min(D[1], d)), this.slack = [O + (P - f), V + (T - d)], [f, d];
    }
    /**
     * Wrapper around drag events to provide more useful data.
     *
     * @param  {String} handlerName Handler name to wrap.
     * @return {Function}           Handler function.
     */
    resizeHandler(f, d) {
      return (g, w) => {
        var D, B, P, T;
        let $ = w.node, O = w.deltaX, V = w.deltaY;
        f === "onResizeStart" && this.resetData();
        const J = (this.props.axis === "both" || this.props.axis === "x") && d !== "n" && d !== "s", M = (this.props.axis === "both" || this.props.axis === "y") && d !== "e" && d !== "w";
        if (!J && !M) return;
        const j = d[0], S = d[d.length - 1], L = $.getBoundingClientRect();
        if (this.lastHandleRect != null) {
          if (S === "w") {
            const ve = L.left - this.lastHandleRect.left;
            O += ve;
          }
          if (j === "n") {
            const ve = L.top - this.lastHandleRect.top;
            V += ve;
          }
        }
        this.lastHandleRect = L, S === "w" && (O = -O), j === "n" && (V = -V);
        const te = (D = (B = this.lastSize) == null ? void 0 : B.width) != null ? D : this.props.width, k = (P = (T = this.lastSize) == null ? void 0 : T.height) != null ? P : this.props.height;
        let I = te + (J ? O / this.props.transformScale : 0), K = k + (M ? V / this.props.transformScale : 0);
        var ne = this.runConstraints(I, K);
        if (I = ne[0], K = ne[1], f === "onResizeStop" && this.lastSize) {
          var U = this.lastSize;
          I = U.width, K = U.height;
        }
        const Y = I !== te || K !== k;
        f !== "onResizeStop" && (this.lastSize = {
          width: I,
          height: K
        });
        const _ = typeof this.props[f] == "function" ? this.props[f] : null;
        _ && !(f === "onResize" && !Y) && (g.persist == null || g.persist(), _(g, {
          node: $,
          size: {
            width: I,
            height: K
          },
          handle: d
        })), f === "onResizeStop" && this.resetData();
      };
    }
    // Render a resize handle given an axis & DOM ref. Ref *must* be attached for
    // the underlying draggable library to work properly.
    renderResizeHandle(f, d) {
      const g = this.props.handle;
      if (!g)
        return /* @__PURE__ */ e.createElement("span", {
          className: "react-resizable-handle react-resizable-handle-" + f,
          ref: d
        });
      if (typeof g == "function")
        return g(f, d);
      const w = typeof g.type == "string", D = x({
        ref: d
      }, w ? {} : {
        handleAxis: f
      });
      return /* @__PURE__ */ e.cloneElement(g, D);
    }
    render() {
      const f = this.props, d = f.children, g = f.className, w = f.draggableOpts;
      f.width, f.height, f.handle, f.handleSize, f.lockAspectRatio, f.axis, f.minConstraints, f.maxConstraints, f.onResize, f.onResizeStop, f.onResizeStart;
      const D = f.resizeHandles;
      f.transformScale;
      const B = c(f, s);
      return (0, n.cloneElement)(d, x(x({}, B), {}, {
        className: (g ? g + " " : "") + "react-resizable",
        children: [...e.Children.toArray(d.props.children), ...D.map((P) => {
          var T;
          const $ = (T = this.handleRefs[P]) != null ? T : this.handleRefs[P] = /* @__PURE__ */ e.createRef();
          return /* @__PURE__ */ e.createElement(t.DraggableCore, o({}, w, {
            nodeRef: $,
            key: "resizableHandle-" + P,
            onStop: this.resizeHandler("onResizeStop", P),
            onStart: this.resizeHandler("onResizeStart", P),
            onDrag: this.resizeHandler("onResize", P)
          }), this.renderResizeHandle(P, $));
        })]
      }));
    }
  };
  return _t.default = C, C.propTypes = r.resizableProps, C.defaultProps = {
    axis: "both",
    handleSize: [20, 20],
    lockAspectRatio: !1,
    minConstraints: [20, 20],
    maxConstraints: [1 / 0, 1 / 0],
    resizeHandles: ["se"],
    transformScale: 1
  }, _t;
}
var Ft = {}, os;
function Md() {
  if (os) return Ft;
  os = 1, Ft.__esModule = !0, Ft.default = void 0;
  var e = o(Yt()), t = i(/* @__PURE__ */ qt()), n = i(Ia()), r = _a();
  const s = ["handle", "handleSize", "onResize", "onResizeStart", "onResizeStop", "draggableOpts", "minConstraints", "maxConstraints", "lockAspectRatio", "axis", "width", "height", "resizeHandles", "style", "transformScale"];
  function i(f) {
    return f && f.__esModule ? f : { default: f };
  }
  function o(f, d) {
    if (typeof WeakMap == "function") var g = /* @__PURE__ */ new WeakMap(), w = /* @__PURE__ */ new WeakMap();
    return (o = function(D, B) {
      if (!B && D && D.__esModule) return D;
      var P, T, $ = { __proto__: null, default: D };
      if (D === null || typeof D != "object" && typeof D != "function") return $;
      if (P = B ? w : g) {
        if (P.has(D)) return P.get(D);
        P.set(D, $);
      }
      for (const O in D) O !== "default" && {}.hasOwnProperty.call(D, O) && ((T = (P = Object.defineProperty) && Object.getOwnPropertyDescriptor(D, O)) && (T.get || T.set) ? P($, O, T) : $[O] = D[O]);
      return $;
    })(f, d);
  }
  function c() {
    return c = Object.assign ? Object.assign.bind() : function(f) {
      for (var d = 1; d < arguments.length; d++) {
        var g = arguments[d];
        for (var w in g) ({}).hasOwnProperty.call(g, w) && (f[w] = g[w]);
      }
      return f;
    }, c.apply(null, arguments);
  }
  function u(f, d) {
    var g = Object.keys(f);
    if (Object.getOwnPropertySymbols) {
      var w = Object.getOwnPropertySymbols(f);
      d && (w = w.filter(function(D) {
        return Object.getOwnPropertyDescriptor(f, D).enumerable;
      })), g.push.apply(g, w);
    }
    return g;
  }
  function x(f) {
    for (var d = 1; d < arguments.length; d++) {
      var g = arguments[d] != null ? arguments[d] : {};
      d % 2 ? u(Object(g), !0).forEach(function(w) {
        m(f, w, g[w]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(g)) : u(Object(g)).forEach(function(w) {
        Object.defineProperty(f, w, Object.getOwnPropertyDescriptor(g, w));
      });
    }
    return f;
  }
  function m(f, d, g) {
    return (d = p(d)) in f ? Object.defineProperty(f, d, { value: g, enumerable: !0, configurable: !0, writable: !0 }) : f[d] = g, f;
  }
  function p(f) {
    var d = b(f, "string");
    return typeof d == "symbol" ? d : d + "";
  }
  function b(f, d) {
    if (typeof f != "object" || !f) return f;
    var g = f[Symbol.toPrimitive];
    if (g !== void 0) {
      var w = g.call(f, d);
      if (typeof w != "object") return w;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (d === "string" ? String : Number)(f);
  }
  function C(f, d) {
    if (f == null) return {};
    var g = {};
    for (var w in f) if ({}.hasOwnProperty.call(f, w)) {
      if (d.indexOf(w) !== -1) continue;
      g[w] = f[w];
    }
    return g;
  }
  let v = class extends e.Component {
    constructor() {
      super(...arguments), this.state = {
        width: this.props.width,
        height: this.props.height,
        propsWidth: this.props.width,
        propsHeight: this.props.height
      }, this.onResize = (d, g) => {
        const w = g.size;
        this.props.onResize ? (d.persist == null || d.persist(), this.setState(w, () => this.props.onResize && this.props.onResize(d, g))) : this.setState(w);
      };
    }
    static getDerivedStateFromProps(d, g) {
      return g.propsWidth !== d.width || g.propsHeight !== d.height ? {
        width: d.width,
        height: d.height,
        propsWidth: d.width,
        propsHeight: d.height
      } : null;
    }
    render() {
      const d = this.props, g = d.handle, w = d.handleSize;
      d.onResize;
      const D = d.onResizeStart, B = d.onResizeStop, P = d.draggableOpts, T = d.minConstraints, $ = d.maxConstraints, O = d.lockAspectRatio, V = d.axis;
      d.width, d.height;
      const J = d.resizeHandles, M = d.style, j = d.transformScale, S = C(d, s);
      return /* @__PURE__ */ e.createElement(n.default, {
        axis: V,
        draggableOpts: P,
        handle: g,
        handleSize: w,
        height: this.state.height,
        lockAspectRatio: O,
        maxConstraints: $,
        minConstraints: T,
        onResizeStart: D,
        onResize: this.onResize,
        onResizeStop: B,
        resizeHandles: J,
        transformScale: j,
        width: this.state.width
      }, /* @__PURE__ */ e.createElement("div", c({}, S, {
        style: x(x({}, M), {}, {
          width: this.state.width + "px",
          height: this.state.height + "px"
        })
      })));
    }
  };
  return Ft.default = v, v.propTypes = x(x({}, r.resizableProps), {}, {
    children: t.default.element
  }), Ft;
}
var as;
function Nd() {
  return as || (as = 1, Tt.exports = function() {
    throw new Error("Don't instantiate Resizable directly! Use require('react-resizable').Resizable");
  }, Tt.exports.Resizable = Ia().default, Tt.exports.ResizableBox = Md().default), Tt.exports;
}
var Rd = Nd();
function is(e) {
  const {
    children: t,
    cols: n,
    containerWidth: r,
    margin: s,
    containerPadding: i,
    rowHeight: o,
    maxRows: c,
    isDraggable: u,
    isResizable: x,
    isBounded: m,
    static: p,
    useCSSTransforms: b = !0,
    usePercentages: C = !1,
    transformScale: v = 1,
    positionStrategy: f,
    dragThreshold: d = 0,
    droppingPosition: g,
    className: w = "",
    style: D,
    handle: B = "",
    cancel: P = "",
    x: T,
    y: $,
    w: O,
    h: V,
    minW: J = 1,
    maxW: M = 1 / 0,
    minH: j = 1,
    maxH: S = 1 / 0,
    i: L,
    resizeHandles: te,
    resizeHandle: k,
    constraints: I = ya,
    layoutItem: K,
    layout: ne = [],
    onDragStart: U,
    onDrag: Y,
    onDragStop: _,
    onResizeStart: ue,
    onResize: ve,
    onResizeStop: De
  } = e, [re, pe] = l.useState(!1), [N, z] = l.useState(!1), F = l.useRef(null), W = l.useRef({ left: 0, top: 0 }), se = l.useRef({
    top: 0,
    left: 0,
    width: 0,
    height: 0
  }), oe = l.useRef(
    void 0
  ), ke = l.useRef(ne);
  ke.current = ne;
  const ye = l.useRef(null), Ne = l.useRef(null), Ae = l.useRef(!1), Ye = l.useRef({ x: 0, y: 0 }), ie = l.useRef(!1), q = l.useMemo(
    () => ({
      cols: n,
      containerPadding: i,
      containerWidth: r,
      margin: s,
      maxRows: c,
      rowHeight: o
    }),
    [n, i, r, s, c, o]
  ), _e = l.useMemo(
    () => ({
      cols: n,
      maxRows: c,
      containerWidth: r,
      containerHeight: 0,
      // Auto-height grids don't have a fixed container height
      rowHeight: o,
      margin: s,
      // Use empty layout here - the actual layout will be accessed via layoutRef when needed
      // This prevents the context from changing when layout changes, avoiding callback recreation
      layout: []
    }),
    [n, c, r, o, s]
  ), Re = l.useCallback(
    () => ({
      ..._e,
      layout: ke.current
    }),
    [_e]
  ), je = l.useMemo(
    () => K ?? {
      i: L,
      x: T,
      y: $,
      w: O,
      h: V,
      minW: J,
      maxW: M,
      minH: j,
      maxH: S
    },
    [K, L, T, $, O, V, J, M, j, S]
  ), Fe = l.useCallback(
    (ae) => {
      if (f != null && f.calcStyle)
        return f.calcStyle(ae);
      if (b)
        return Da(ae);
      const le = Dc(ae);
      return C ? {
        ...le,
        left: Fr(ae.left / r),
        width: Fr(ae.width / r)
      } : le;
    },
    [f, b, C, r]
  ), ze = l.useCallback(
    (ae, { node: le }) => {
      if (!U) return;
      const { offsetParent: we } = le;
      if (!we) return;
      const de = we.getBoundingClientRect(), Pe = le.getBoundingClientRect(), Ie = Pe.left / v, We = de.left / v, Le = Pe.top / v, Ze = de.top / v;
      let Je;
      if (f != null && f.calcDragPosition) {
        const Q = ae;
        Je = f.calcDragPosition(
          Q.clientX,
          Q.clientY,
          Q.clientX - Pe.left,
          Q.clientY - Pe.top
        );
      } else
        Je = {
          left: Ie - We + we.scrollLeft,
          top: Le - Ze + we.scrollTop
        };
      if (W.current = Je, d > 0) {
        const Q = ae;
        Ye.current = {
          x: Q.clientX,
          y: Q.clientY
        }, Ae.current = !0, ie.current = !1, pe(!0);
        return;
      }
      pe(!0);
      const ut = ln(
        q,
        Je.top,
        Je.left
      ), { x: ct, y: H } = un(
        I,
        je,
        ut.x,
        ut.y,
        Re()
      );
      U(L, ct, H, {
        e: ae,
        node: le,
        newPosition: Je
      });
    },
    [
      U,
      v,
      q,
      f,
      d,
      I,
      je,
      Re,
      L
    ]
  ), Xe = l.useCallback(
    (ae, { node: le, deltaX: we, deltaY: de }) => {
      if (!Y || !re) return;
      const Pe = ae;
      if (Ae.current && !ie.current) {
        const ct = Pe.clientX - Ye.current.x, H = Pe.clientY - Ye.current.y;
        if (Math.hypot(ct, H) < d)
          return;
        if (ie.current = !0, Ae.current = !1, U) {
          const X = ln(
            q,
            W.current.top,
            W.current.left
          ), { x: ce, y: xe } = un(
            I,
            je,
            X.x,
            X.y,
            Re()
          );
          U(L, ce, xe, {
            e: ae,
            node: le,
            newPosition: W.current
          });
        }
      }
      let Ie = W.current.top + de, We = W.current.left + we;
      if (m) {
        const { offsetParent: ct } = le;
        if (ct) {
          const H = ct.clientHeight - nt(V, o, s[1]);
          Ie = xn(Ie, 0, H);
          const Q = Ct(q), X = r - nt(O, Q, s[0]);
          We = xn(We, 0, X);
        }
      }
      const Le = { top: Ie, left: We };
      W.current = Le;
      const Ze = ln(q, Ie, We), { x: Je, y: ut } = un(
        I,
        je,
        Ze.x,
        Ze.y,
        Re()
      );
      Y(L, Je, ut, {
        e: ae,
        node: le,
        newPosition: Le
      });
    },
    [
      Y,
      U,
      re,
      d,
      m,
      V,
      o,
      s,
      q,
      r,
      O,
      L,
      I,
      je,
      Re
    ]
  ), Ue = l.useCallback(
    (ae, { node: le }) => {
      if (!_ || !re) return;
      const we = Ae.current;
      if (Ae.current = !1, ie.current = !1, Ye.current = { x: 0, y: 0 }, we) {
        pe(!1), W.current = { left: 0, top: 0 };
        return;
      }
      const { left: de, top: Pe } = W.current, Ie = { top: Pe, left: de };
      pe(!1), W.current = { left: 0, top: 0 };
      const We = ln(q, Pe, de), { x: Le, y: Ze } = un(
        I,
        je,
        We.x,
        We.y,
        Re()
      );
      _(L, Le, Ze, {
        e: ae,
        node: le,
        newPosition: Ie
      });
    },
    [
      _,
      re,
      q,
      I,
      je,
      Re,
      L
    ]
  );
  ye.current = ze, Ne.current = Xe;
  const h = l.useCallback(
    (ae, { node: le, size: we, handle: de }, Pe, Ie) => {
      const We = Ie === "onResizeStart" ? ue : Ie === "onResize" ? ve : De;
      if (!We) return;
      let Le;
      le ? Le = Bc(
        de,
        Pe,
        we,
        r
      ) : Le = {
        ...we,
        top: Pe.top,
        left: Pe.left
      }, se.current = Le;
      const Ze = hc(
        q,
        Le.width,
        Le.height
      ), { w: Je, h: ut } = yc(
        I,
        je,
        Ze.w,
        Ze.h,
        de,
        Re()
      );
      We(L, Je, ut, {
        // react-resizable forwards react-draggable's callback event, which is
        // already a native MouseEvent/TouchEvent and has no `nativeEvent`.
        // Reading it unconditionally handed consumers `undefined` (#2264).
        // The drag handlers above pass the raw event for the same reason.
        e: ae.nativeEvent ?? ae,
        node: le,
        size: Le,
        handle: de
      });
    },
    [
      ue,
      ve,
      De,
      r,
      q,
      L,
      I,
      je,
      Re
    ]
  ), y = l.useCallback(
    (ae, le) => {
      z(!0);
      const we = an(q, T, $, O, V), de = {
        ...le,
        handle: le.handle
      };
      h(ae, de, we, "onResizeStart");
    },
    [h, q, T, $, O, V]
  ), E = l.useCallback(
    (ae, le) => {
      const we = an(q, T, $, O, V), de = {
        ...le,
        handle: le.handle
      };
      h(ae, de, we, "onResize");
    },
    [h, q, T, $, O, V]
  ), R = l.useCallback(
    (ae, le) => {
      z(!1), se.current = { top: 0, left: 0, width: 0, height: 0 };
      const we = an(q, T, $, O, V), de = {
        ...le,
        handle: le.handle
      };
      h(ae, de, we, "onResizeStop");
    },
    [h, q, T, $, O, V]
  );
  l.useEffect(() => {
    var de, Pe;
    if (!g) return;
    const ae = F.current;
    if (!ae) return;
    const le = oe.current || {
      left: 0,
      top: 0
    }, we = re && (g.left !== le.left || g.top !== le.top);
    if (re) {
      if (we) {
        const Ie = g.left - W.current.left, We = g.top - W.current.top, Le = {
          node: ae,
          deltaX: Ie,
          deltaY: We,
          lastX: W.current.left,
          lastY: W.current.top,
          x: g.left,
          y: g.top
        };
        (Pe = Ne.current) == null || Pe.call(
          Ne,
          g.e,
          Le
        );
      }
    } else {
      const Ie = {
        node: ae,
        deltaX: g.left,
        deltaY: g.top,
        lastX: 0,
        lastY: 0,
        x: g.left,
        y: g.top
      };
      (de = ye.current) == null || de.call(
        ye,
        g.e,
        Ie
      );
    }
    oe.current = g;
  }, [g, re, L]);
  const A = an(
    q,
    T,
    $,
    O,
    V,
    re ? W.current : null,
    N ? se.current : null
  ), me = be.Children.only(t), ee = Ct(q), ge = [
    nt(J, ee, s[0]),
    nt(j, o, s[1])
  ], Oe = [
    nt(M, ee, s[0]),
    nt(S, o, s[1])
  ], Be = me.props, tt = Be.className, lt = Be.style;
  let Qe = be.cloneElement(me, {
    ref: F,
    className: nr("react-grid-item", tt, w, {
      static: p,
      resizing: N,
      "react-draggable": u,
      "react-draggable-dragging": re,
      dropping: !!g,
      cssTransforms: b
    }),
    style: {
      ...D,
      ...lt,
      ...Fe(A)
    }
  });
  const zt = k;
  return Qe = /* @__PURE__ */ a.jsx(
    Rd.Resizable,
    {
      draggableOpts: { disabled: !x },
      className: x ? void 0 : "react-resizable-hide",
      width: A.width,
      height: A.height,
      minConstraints: ge,
      maxConstraints: Oe,
      onResizeStart: y,
      onResize: E,
      onResizeStop: R,
      transformScale: v,
      resizeHandles: te,
      handle: zt,
      children: Qe
    }
  ), Qe = /* @__PURE__ */ a.jsx(
    St,
    {
      disabled: !u,
      onStart: ze,
      onDrag: Xe,
      onStop: Ue,
      handle: B,
      cancel: ".react-resizable-handle" + (P ? "," + P : ""),
      scale: v,
      nodeRef: F,
      children: Qe
    }
  ), Qe;
}
var ot = () => {
}, ls = "react-grid-layout", La = !1;
try {
  La = /firefox/i.test(navigator.userAgent);
} catch {
}
function zd(e, t) {
  const n = be.Children.toArray(e), r = be.Children.toArray(t);
  if (n.length !== r.length) return !1;
  for (let s = 0; s < n.length; s++) {
    const i = n[s], o = r[s];
    if ((i == null ? void 0 : i.key) !== (o == null ? void 0 : o.key)) return !1;
  }
  return !0;
}
function us(e, t, n, r) {
  const s = [], i = /* @__PURE__ */ new Set();
  be.Children.forEach(t, (c) => {
    if (!be.isValidElement(c) || c.key === null) return;
    const u = String(c.key);
    i.add(u);
    const x = e.find((m) => m.i === u);
    if (x)
      s.push(Mt(x));
    else {
      const p = c.props["data-grid"];
      p ? s.push({
        i: u,
        x: p.x ?? 0,
        y: p.y ?? 0,
        w: p.w ?? 1,
        h: p.h ?? 1,
        minW: p.minW,
        maxW: p.maxW,
        minH: p.minH,
        maxH: p.maxH,
        static: p.static,
        isDraggable: p.isDraggable,
        isResizable: p.isResizable,
        resizeHandles: p.resizeHandles,
        isBounded: p.isBounded
      }) : s.push({
        i: u,
        x: 0,
        y: dr(s),
        w: 1,
        h: 1
      });
    }
  });
  const o = vc(s, { cols: n });
  return r.compact(o, n);
}
function Ad(e) {
  const {
    // Required
    children: t,
    width: n,
    // Composable config interfaces
    gridConfig: r,
    dragConfig: s,
    resizeConfig: i,
    dropConfig: o,
    positionStrategy: c = Mc,
    compactor: u,
    constraints: x = ya,
    // Layout data
    layout: m = [],
    droppingItem: p,
    // Container props
    autoSize: b = !0,
    className: C = "",
    style: v = {},
    innerRef: f,
    // Callbacks
    onLayoutChange: d = ot,
    onDragStart: g = ot,
    onDrag: w = ot,
    onDragStop: D = ot,
    onResizeStart: B = ot,
    onResize: P = ot,
    onResizeStop: T = ot,
    onDrop: $ = ot,
    onDropDragOver: O = ot
  } = e, V = l.useMemo(
    () => ({ ...Nc, ...r }),
    [r]
  ), J = l.useMemo(
    () => ({ ...Rc, ...s }),
    [s]
  ), M = l.useMemo(
    () => ({ ...zc, ...i }),
    [i]
  ), j = l.useMemo(
    () => ({ ...Ac, ...o }),
    [o]
  ), { cols: S, rowHeight: L, maxRows: te, margin: k, containerPadding: I } = V, {
    enabled: K,
    bounded: ne,
    handle: U,
    cancel: Y,
    threshold: _
  } = J, {
    enabled: ue,
    handles: ve,
    handleComponent: De
  } = M, {
    enabled: re,
    defaultItem: pe,
    onDragOver: N
  } = j, z = u ?? _c(), F = z.type, W = z.allowOverlap, se = z.preventCollision ?? !1, oe = l.useMemo(
    () => p ?? {
      i: "__dropping-elem__",
      ...pe
    },
    [p, pe]
  ), ke = c.type === "transform", ye = c.scale, Ne = I ?? k, [Ae, Ye] = l.useState(!1), [ie, q] = l.useState(
    () => us(m, t, S, z)
  ), [_e, Re] = l.useState(null), [je, Fe] = l.useState(!1), [ze, Xe] = l.useState(
    null
  ), [Ue, h] = l.useState(), y = l.useRef(null), E = l.useRef(null), R = l.useRef(null), A = l.useRef(0), me = l.useRef(ie), ee = l.useRef(m), ge = l.useRef(t), Oe = l.useRef(F), Be = l.useRef(ie);
  Be.current = ie, l.useEffect(() => {
    Ye(!0), Et(ie, m) || d(ie);
  }, []), l.useEffect(() => {
    if (_e || ze) return;
    const H = !Et(m, ee.current), Q = !zd(t, ge.current), X = F !== Oe.current;
    if (H || Q || X) {
      const xe = us(
        H ? m : ie,
        t,
        S,
        z
      );
      Et(xe, ie) || q(xe);
    }
    ee.current = m, ge.current = t, Oe.current = F;
  }, [
    m,
    t,
    S,
    F,
    z,
    _e,
    ze,
    ie
  ]), l.useEffect(() => {
    if (!_e && !Et(ie, me.current)) {
      me.current = ie;
      const H = ie.filter((Q) => Q.i !== oe.i);
      d(H);
    }
  }, [ie, _e, d, oe.i]);
  const tt = l.useMemo(() => {
    if (!b) return;
    const H = dr(ie), Q = Ne[1];
    return H * L + (H - 1) * k[1] + Q * 2 + "px";
  }, [b, ie, L, k, Ne]), lt = l.useCallback(
    (H, Q, X, ce) => {
      const xe = Be.current, fe = bt(xe, H);
      if (!fe) return;
      const Ce = {
        w: fe.w,
        h: fe.h,
        x: fe.x,
        y: fe.y,
        i: H
      };
      y.current = Mt(fe), R.current = xe, Re(Ce), g(xe, fe, fe, null, ce.e, ce.node);
    },
    [g]
  ), Qe = l.useCallback(
    (H, Q, X, ce) => {
      const xe = Be.current, fe = y.current, Ce = bt(xe, H);
      if (!Ce) return;
      const Te = {
        w: Ce.w,
        h: Ce.h,
        x: Ce.x,
        y: Ce.y,
        i: H
      }, $e = yt(
        xe,
        Ce,
        Q,
        X,
        !0,
        se,
        F,
        S,
        W
      );
      w($e, fe, Ce, Te, ce.e, ce.node), q(z.compact($e, S)), Re(Te);
    },
    [se, F, S, W, z, w]
  ), zt = l.useCallback(
    (H, Q, X, ce) => {
      if (!_e) return;
      const xe = Be.current, fe = y.current, Ce = bt(xe, H);
      if (!Ce) return;
      const Te = yt(
        xe,
        Ce,
        Q,
        X,
        !0,
        se,
        F,
        S,
        W
      ), $e = z.compact(Te, S);
      D($e, fe, Ce, null, ce.e, ce.node);
      const He = R.current;
      y.current = null, R.current = null, Re(null), q($e), He && !Et(He, $e) && d($e);
    },
    [
      _e,
      se,
      F,
      S,
      W,
      z,
      D,
      d
    ]
  ), ae = l.useCallback(
    (H, Q, X, ce) => {
      const xe = Be.current, fe = bt(xe, H);
      fe && (E.current = Mt(fe), R.current = xe, Fe(!0), B(xe, fe, fe, null, ce.e, ce.node));
    },
    [B]
  ), le = l.useCallback(
    (H, Q, X, ce) => {
      const xe = Be.current, fe = E.current, { handle: Ce } = ce;
      let Te = !1, $e, He;
      const [Ut, st] = bc(xe, H, (Se) => ($e = Se.x, He = Se.y, ["sw", "w", "nw", "n", "ne"].includes(Ce) && (["sw", "nw", "w"].includes(Ce) && ($e = Se.x + (Se.w - Q), Q = Se.x !== $e && $e < 0 ? Se.w : Q, $e = $e < 0 ? 0 : $e), ["ne", "n", "nw"].includes(Ce) && (He = Se.y + (Se.h - X), X = Se.y !== He && He < 0 ? Se.h : X, He = He < 0 ? 0 : He), Te = !0), se && !W && ga(xe, {
        ...Se,
        w: Q,
        h: X,
        x: $e ?? Se.x,
        y: He ?? Se.y
      }).filter((Zt) => Zt.i !== Se.i).length > 0 && (He = Se.y, X = Se.h, $e = Se.x, Q = Se.w, Te = !1), Se.w = Q, Se.h = X, Se));
      if (!st) return;
      let At = Ut;
      Te && $e !== void 0 && He !== void 0 && (At = yt(
        Ut,
        st,
        $e,
        He,
        !0,
        se,
        F,
        S,
        W
      ));
      const Gt = {
        w: st.w,
        h: st.h,
        x: st.x,
        y: st.y,
        i: H,
        static: !0
      };
      P(
        At,
        fe,
        st,
        Gt,
        ce.e,
        ce.node
      ), q(z.compact(At, S)), Re(Gt);
    },
    [se, F, S, W, z, P]
  ), we = l.useCallback(
    (H, Q, X, ce) => {
      const xe = Be.current, fe = E.current, Ce = bt(xe, H), Te = z.compact(xe, S);
      T(
        Te,
        fe,
        Ce ?? null,
        null,
        ce.e,
        ce.node
      );
      const $e = R.current;
      E.current = null, R.current = null, Re(null), Fe(!1), q(Te), $e && !Et($e, Te) && d(Te);
    },
    [S, z, T, d]
  ), de = l.useCallback(() => {
    const H = Be.current;
    if (!H.some((ce) => ce.i === oe.i)) {
      Xe(null), Re(null), h(void 0);
      return;
    }
    const X = z.compact(
      H.filter((ce) => ce.i !== oe.i),
      S
    );
    q(X), Xe(null), Re(null), h(void 0);
  }, [oe.i, S, z]), Pe = l.useCallback(
    (H) => {
      var vr;
      if (H.preventDefault(), H.stopPropagation(), La && !((vr = H.nativeEvent.target) != null && vr.classList.contains(
        ls
      )))
        return !1;
      const Q = N ? N(H.nativeEvent) : O(H);
      if (Q === !1)
        return ze && de(), !1;
      const {
        dragOffsetX: X = 0,
        dragOffsetY: ce = 0,
        ...xe
      } = Q ?? {}, fe = { ...oe, ...xe }, Ce = H.currentTarget.getBoundingClientRect(), Te = {
        cols: S,
        margin: k,
        maxRows: te,
        rowHeight: L,
        containerWidth: n,
        containerPadding: Ne
      }, $e = Ct(Te), He = nt(
        fe.w,
        $e,
        k[0]
      ), Ut = nt(
        fe.h,
        L,
        k[1]
      ), st = He / 2, At = Ut / 2, Gt = H.clientX - Ce.left + X - st, Se = H.clientY - Ce.top + ce - At, Sn = Math.max(0, Gt), Zt = Math.max(0, Se), Jt = {
        left: Sn / ye,
        top: Zt / ye,
        e: H.nativeEvent
      };
      if (ze)
        Ue && (Ue.left !== Jt.left || Ue.top !== Jt.top) && h(Jt);
      else {
        const En = fc(
          Te,
          Zt,
          Sn,
          fe.w,
          fe.h
        );
        Xe(/* @__PURE__ */ a.jsx("div", {}, fe.i)), h(Jt);
        const Ha = Be.current.filter(
          (Va) => Va.i !== fe.i
        );
        q([
          ...Ha,
          {
            ...fe,
            x: En.x,
            y: En.y,
            static: !1,
            isDraggable: !0
          }
        ]);
      }
    },
    [
      ze,
      Ue,
      oe,
      N,
      O,
      de,
      ye,
      S,
      k,
      te,
      L,
      n,
      Ne
    ]
  ), Ie = l.useCallback(
    (H) => {
      H.preventDefault(), H.stopPropagation(), A.current--, A.current < 0 && (A.current = 0), A.current === 0 && de();
    },
    [de]
  ), We = l.useCallback((H) => {
    H.preventDefault(), H.stopPropagation(), A.current++;
  }, []), Le = l.useCallback(
    (H) => {
      H.preventDefault(), H.stopPropagation();
      const Q = Be.current, X = Q.find((ce) => ce.i === oe.i);
      A.current = 0, de(), $(Q, X, H.nativeEvent);
    },
    [oe.i, de, $]
  ), Ze = l.useCallback(
    (H, Q) => {
      if (!H || !H.key) return null;
      const X = bt(ie, String(H.key));
      if (!X) return null;
      const ce = typeof X.isDraggable == "boolean" ? X.isDraggable : !X.static && K, xe = typeof X.isResizable == "boolean" ? X.isResizable : !X.static && ue, fe = X.resizeHandles || [...ve], Ce = ce && ne && X.isBounded !== !1, Te = De;
      return /* @__PURE__ */ a.jsx(
        is,
        {
          containerWidth: n,
          cols: S,
          margin: k,
          containerPadding: Ne,
          maxRows: te,
          rowHeight: L,
          cancel: Y,
          handle: U,
          onDragStart: lt,
          onDrag: Qe,
          onDragStop: zt,
          onResizeStart: ae,
          onResize: le,
          onResizeStop: we,
          isDraggable: ce,
          isResizable: xe,
          isBounded: Ce,
          useCSSTransforms: ke && Ae,
          usePercentages: !Ae,
          transformScale: ye,
          positionStrategy: c,
          dragThreshold: _,
          w: X.w,
          h: X.h,
          x: X.x,
          y: X.y,
          i: X.i,
          minH: X.minH,
          minW: X.minW,
          maxH: X.maxH,
          maxW: X.maxW,
          static: X.static,
          droppingPosition: Q ? Ue : void 0,
          resizeHandles: fe,
          resizeHandle: Te,
          constraints: x,
          layoutItem: X,
          layout: ie,
          children: H
        },
        X.i
      );
    },
    [
      ie,
      n,
      S,
      k,
      Ne,
      te,
      L,
      Y,
      U,
      lt,
      Qe,
      zt,
      ae,
      le,
      we,
      K,
      ue,
      ne,
      ke,
      Ae,
      ye,
      c,
      _,
      Ue,
      ve,
      De,
      x
    ]
  ), Je = () => _e ? /* @__PURE__ */ a.jsx(
    is,
    {
      w: _e.w,
      h: _e.h,
      x: _e.x,
      y: _e.y,
      i: _e.i,
      className: `react-grid-placeholder ${je ? "placeholder-resizing" : ""}`,
      containerWidth: n,
      cols: S,
      margin: k,
      containerPadding: Ne,
      maxRows: te,
      rowHeight: L,
      isDraggable: !1,
      isResizable: !1,
      isBounded: !1,
      useCSSTransforms: ke,
      transformScale: ye,
      constraints: x,
      layout: ie,
      children: /* @__PURE__ */ a.jsx("div", {})
    }
  ) : null, ut = nr(ls, C), ct = {
    height: tt,
    ...v
  };
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      ref: f,
      className: ut,
      style: ct,
      onDrop: re ? Le : void 0,
      onDragLeave: re ? Ie : void 0,
      onDragEnter: re ? We : void 0,
      onDragOver: re ? Pe : void 0,
      children: [
        be.Children.map(t, (H) => be.isValidElement(H) ? Ze(H) : null),
        re && ze && Ze(ze, !0),
        Je()
      ]
    }
  );
}
function Od({
  width: e,
  cols: t,
  rowHeight: n,
  margin: r = [10, 10],
  containerPadding: s,
  rows: i = 10,
  height: o,
  color: c = "#e0e0e0",
  borderRadius: u = 4,
  className: x,
  style: m
}) {
  const p = l.useMemo(
    () => pc({
      width: e,
      cols: t,
      rowHeight: n,
      margin: r,
      containerPadding: s
    }),
    [e, t, n, r, s]
  ), b = l.useMemo(() => i !== "auto" ? i : o ? Math.ceil(
    (o - (s ?? r)[1] * 2 + r[1]) / (n + r[1])
  ) : 10, [i, o, n, r, s]), C = l.useMemo(() => (s ?? r)[1] * 2 + b * n + (b - 1) * r[1], [b, n, r, s]), v = l.useMemo(() => {
    const f = [], { cellWidth: d, cellHeight: g, offsetX: w, offsetY: D, gapX: B, gapY: P } = p;
    for (let T = 0; T < b; T++)
      for (let $ = 0; $ < t; $++) {
        const O = w + $ * (d + B), V = D + T * (g + P);
        f.push(
          /* @__PURE__ */ a.jsx(
            "rect",
            {
              x: O,
              y: V,
              width: d,
              height: g,
              rx: u,
              ry: u,
              fill: c
            },
            `${T}-${$}`
          )
        );
      }
    return f;
  }, [p, b, t, u, c]);
  return /* @__PURE__ */ a.jsx(
    "svg",
    {
      className: x,
      style: {
        position: "absolute",
        top: 0,
        left: 0,
        width: e,
        height: C,
        pointerEvents: "none",
        ...m
      },
      "aria-hidden": "true",
      children: v
    }
  );
}
function Td(e, t) {
  return {
    type: null,
    allowOverlap: !1,
    compact(n, r) {
      const s = e(), i = t(), o = n.map((c) => {
        const u = s && c.i !== s ? i.get(c.i) : void 0;
        return u ? { ...c, x: u.x, y: u.y } : { ...c };
      });
      return Sl(o, r, s ?? void 0);
    }
  };
}
const hn = 148, pt = 12, Fa = (e, t) => e.reduce((n, r) => Math.max(n, r.y + Vt(r.size, t).h), 0);
function _d(e) {
  const { placements: t, cols: n, isEditing: r, renderCard: s } = e;
  if (r) return /* @__PURE__ */ a.jsx(Id, { ...e });
  const i = {
    gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${Fa(t, n)}, ${hn}px)`,
    gap: pt
  };
  return /* @__PURE__ */ a.jsx("div", { className: "grid", style: i, children: Ts(t).map((o) => {
    const c = Vt(o.size, n);
    return /* @__PURE__ */ a.jsx("div", { className: "min-w-0", style: { gridColumn: `${o.x + 1} / span ${c.w}`, gridRow: `${o.y + 1} / span ${c.h}` }, children: s(o) }, o.i);
  }) });
}
function Id({ placements: e, cols: t, allowedSizes: n, onChange: r, renderCard: s }) {
  const { setDragActive: i } = Nt(), o = Fi("(pointer: fine)"), { width: c, containerRef: u, mounted: x } = nd({ measureBeforeMount: !0 }), m = l.useRef(null), p = l.useRef(/* @__PURE__ */ new Map());
  p.current = new Map(e.map((D) => [D.i, { x: D.x, y: D.y }]));
  const b = l.useMemo(
    () => Td(
      () => m.current,
      () => p.current
    ),
    []
  );
  l.useEffect(() => () => i == null ? void 0 : i(!1), [i]);
  const C = (D, B, P) => {
    m.current = (P == null ? void 0 : P.i) ?? null;
  }, v = () => {
    m.current = null;
  }, f = l.useMemo(
    () => [
      ba,
      va,
      {
        name: "snapToAllowedSize",
        constrainSize: (D, B, P, T, $) => Vt(Er(B, P, n(D.i), $.cols), $.cols)
      }
    ],
    [n]
  ), d = l.useMemo(
    () => e.map((D) => ({ i: D.i, x: D.x, y: D.y, ...Vt(D.size, t), isResizable: n(D.i).length > 1 })),
    [e, t, n]
  ), g = (D) => {
    let B = D.length !== e.length, P = !1;
    const T = D.map(($) => {
      const O = n($.i), V = El($.w, $.h, O, t) ?? Er($.w, $.h, O, t), J = Vt(V, t);
      (J.w !== $.w || J.h !== $.h) && (P = !0);
      const M = e.find((j) => j.i === $.i);
      return (!M || M.x !== $.x || M.y !== $.y || M.size !== V) && (B = !0), { i: $.i, x: $.x, y: $.y, size: V };
    });
    if (P) {
      const $ = T.reduce((O, V) => _s(O, V.i, V.size, t), T);
      r($);
    } else B && r(T);
  }, w = Fa(e, t) + 1;
  return (
    // One spare row of cells shows where a card can be dropped below the others.
    /* @__PURE__ */ a.jsx("div", { ref: u, className: "pro-rgl relative min-w-0", style: { minHeight: w * hn + (w - 1) * pt }, children: x ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx(
        Od,
        {
          width: c,
          cols: t,
          rowHeight: hn,
          margin: [pt, pt],
          containerPadding: [0, 0],
          rows: w,
          color: "color-mix(in oklab, var(--accent) 7%, transparent)",
          borderRadius: 20,
          className: "pointer-events-none absolute inset-0"
        }
      ),
      /* @__PURE__ */ a.jsx(
        Ad,
        {
          width: c,
          layout: d,
          gridConfig: { cols: t, rowHeight: hn, margin: [pt, pt], containerPadding: [0, 0] },
          dragConfig: { enabled: !0, handle: ".pro-drag-handle", threshold: 4 },
          resizeConfig: {
            enabled: o,
            handles: ["se"],
            handleComponent: (D, B) => /* @__PURE__ */ a.jsx("span", { ref: B, className: "pro-rgl-handle", "aria-hidden": "true" })
          },
          constraints: f,
          compactor: b,
          onDragStart: C,
          onDragStop: v,
          onResizeStart: C,
          onResizeStop: v,
          onLayoutChange: g,
          children: e.map((D) => /* @__PURE__ */ a.jsx("div", { children: s(D) }, D.i))
        }
      )
    ] }) : null })
  );
}
function Ld({ widgets: e, api: t, cols: n, onlySection: r, sideBySide: s = !0, onOpenSection: i, onRenameSection: o }) {
  var J, M;
  const c = Bs(), { currentUser: u } = Nt(), x = Ge(tr((j) => j.resolvedEntities)), m = Ge((j) => j.resolvedAreas), p = Xt((j) => j.byId), b = l.useMemo(() => new Map(e.map((j) => [j.id, j])), [e]), C = l.useCallback((j) => {
    var S;
    return ((S = b.get(j)) == null ? void 0 : S.sizes) ?? ["s", "w", "t", "l"];
  }, [b]), { layout: v, isEditing: f, update: d } = t, [g, w] = l.useState(null), D = l.useMemo(
    () => ({
      open: (j) => c(j),
      setSize: (j, S, L, te) => d((k) => kn(k, j, _s(k.items[j] ?? [], S, L, te))),
      move: (j, S, L, te) => d((k) => kn(k, j, Bl(k.items[j] ?? [], S, L, te))),
      hide: (j, S) => d((L) => Is(L, j, S)),
      setDesign: (j, S) => d((L) => kl(L, j, S)),
      moveToSection: (j, S, L) => d((te) => jl(te, j, S, L, n, e)),
      editVisibility: (j, S) => w({ scope: "card", id: j, label: S })
    }),
    [c, d, n, e]
  ), B = l.useCallback(
    (j, S) => d((L) => Pl(L, j, S, rr[t.device])),
    [d, t.device]
  ), P = l.useMemo(
    () => v.sectionOrder.filter((j) => (v.items[j] ?? []).some((S) => !v.hidden.includes(S.i)) || kt(v, j)).map((j) => ({ id: j, title: wt(v, j) })),
    [v]
  ), $ = (f ? Ls(v) : Fs(v)).map((j) => ({ ...j, items: j.items.filter((S) => b.has(S.i) || mn(S.i)) })).filter((j) => {
    if (!f && j.items.length === 0) return !1;
    const S = Pt(v, j.section);
    return !f && (S === "hidden" || !r && S === "tab_only") ? !1 : !r || j.section === r;
  }), O = f ? $ : Ps(
    $,
    { sectionRules: v.sectionRules, cardRules: v.cardRules },
    {
      entities: x,
      device: t.device,
      user: u ? { id: u.id, isAdmin: u.isAdmin } : null,
      widgetStatuses: p,
      resolvedAreas: m
    }
  ), V = (g == null ? void 0 : g.scope) === "section" ? ((J = v.sectionRules) == null ? void 0 : J[g.id]) ?? [] : (g == null ? void 0 : g.scope) === "card" ? ((M = v.cardRules) == null ? void 0 : M[g.id]) ?? [] : [];
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx("div", { className: "grid w-full", style: { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, rowGap: pt * 2, columnGap: pt, gridAutoFlow: "row dense" }, children: O.map(({ section: j, items: S }, L) => {
      var ne, U;
      const te = f || !s || r ? n : Ml(S, n), k = Ts(S).map((Y) => Y.i), I = kt(v, j), K = wt(v, j);
      return /* @__PURE__ */ a.jsx(
        Ju,
        {
          id: j,
          title: K,
          count: S.length,
          span: te,
          isEditing: f,
          isCollapsed: !r && v.collapsed.includes(j),
          isFirst: L === 0,
          isLast: L === O.length - 1,
          visibility: Pt(v, j),
          isCustom: I,
          hasVisibilityRules: !!((U = (ne = v.sectionRules) == null ? void 0 : ne[j]) != null && U.length),
          onToggleCollapsed: () => t.toggleCollapsed(j),
          onMove: (Y) => d((_) => Nl(_, j, Y)),
          onSetVisibility: (Y) => d((_) => Ns(_, j, Y)),
          onEditVisibility: () => w({ scope: "section", id: j, label: `${K} section` }),
          onRename: I && o ? () => o(j) : void 0,
          onDelete: I ? () => d((Y) => zs(Y, j, e, n)) : void 0,
          onOpenTab: !f && !r && i ? () => i(j) : void 0,
          children: S.length === 0 && f ? /* @__PURE__ */ a.jsx("div", { className: "flex min-h-24 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section — use “Add widgets” or a card’s “⋯” menu to place cards here." }) : /* @__PURE__ */ a.jsx(
            _d,
            {
              placements: S,
              cols: te,
              isEditing: f,
              allowedSizes: C,
              onChange: (Y) => d((_) => kn(_, j, Y)),
              renderCard: (Y) => {
                var De, re, pe;
                const _ = k.indexOf(Y.i), ue = !!((re = (De = v.cardRules) == null ? void 0 : De[Y.i]) != null && re.length);
                if (mn(Y.i))
                  return /* @__PURE__ */ a.jsx(
                    dc,
                    {
                      cardId: Y.i,
                      section: j,
                      sections: P,
                      size: Y.size,
                      span: te,
                      isEditing: f,
                      canMoveEarlier: _ > 0,
                      canMoveLater: _ < k.length - 1,
                      onSetSize: D.setSize,
                      onMove: D.move,
                      onMoveToSection: D.moveToSection,
                      onRemove: B,
                      hasVisibilityRules: ue,
                      onEditVisibility: D.editVisibility
                    }
                  );
                const ve = b.get(Y.i);
                return ve ? /* @__PURE__ */ a.jsx(
                  rc,
                  {
                    widget: ve,
                    section: j,
                    sections: P,
                    span: te,
                    size: Y.size,
                    isEditing: f,
                    canMoveEarlier: _ > 0,
                    canMoveLater: _ < k.length - 1,
                    design: (pe = v.styles) == null ? void 0 : pe[ve.id],
                    hasVisibilityRules: ue,
                    actions: D
                  }
                ) : null;
              }
            }
          )
        },
        j
      );
    }) }),
    /* @__PURE__ */ a.jsx(
      Rl,
      {
        isOpen: !!g,
        onOpenChange: (j) => !j && w(null),
        page: "overview",
        targetLabel: (g == null ? void 0 : g.label) ?? "",
        rules: V,
        onSave: (j) => {
          g && (g.scope === "section" ? d((S) => ({ ...S, sectionRules: wr(S.sectionRules, g.id, j) })) : d((S) => ({ ...S, cardRules: wr(S.cardRules, g.id, j) })));
        }
      }
    )
  ] });
}
const Fd = {
  danger: "bg-[hsl(0_100%_96%)] text-[hsl(0_70%_38%)] ring-[hsl(0_80%_85%)] dark:bg-[hsl(0_60%_18%)] dark:text-[hsl(0_100%_85%)] dark:ring-[hsl(0_60%_30%)]",
  warning: "bg-[hsl(42_100%_94%)] text-[hsl(30_80%_30%)] ring-[hsl(40_90%_80%)] dark:bg-[hsl(38_55%_18%)] dark:text-[hsl(42_100%_75%)] dark:ring-[hsl(38_50%_30%)]"
};
function Wd({ pills: e, byId: t, onActivate: n }) {
  return e.length === 0 ? null : /* @__PURE__ */ a.jsx(
    Or,
    {
      "aria-label": "Needs attention",
      onAction: (r) => {
        const s = e.find((i) => i.widgetId === r);
        s && n(s);
      },
      children: /* @__PURE__ */ a.jsx(Or.List, { className: "flex flex-wrap items-center gap-2", children: e.map((r) => {
        const s = t.get(r.widgetId);
        return /* @__PURE__ */ a.jsxs(
          Tu,
          {
            id: r.widgetId,
            textValue: `${r.label}. ${s != null && s.Sheet ? "Open details" : "Show section"}`,
            className: Ke("min-h-9 gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition-[filter] hover:brightness-95", Fd[r.tone]),
            children: [
              /* @__PURE__ */ a.jsx(Z, { icon: r.tone === "danger" ? Cr : (s == null ? void 0 : s.icon) ?? Cr, size: 15, className: "shrink-0" }),
              r.label
            ]
          },
          r.widgetId
        );
      }) })
    }
  );
}
const cs = 0.35, Hd = 0.11, Vd = 6, Kd = 100, ds = 0.35, Yd = { type: "spring", stiffness: 420, damping: 38 }, Xd = [0.23, 1, 0.32, 1], fs = (e, t, n) => e + (t - e) * n, qn = (e, t, n) => Math.min(Math.max(e, t), n);
function qd(e, t) {
  const n = e.length - 1;
  if (n < 0) return null;
  const r = qn(t, 0, n), s = Math.min(Math.floor(r), Math.max(n - 1, 0)), i = e[s], o = e[Math.min(s + 1, n)], c = r - s;
  let u = fs(i.left, o.left, c), x = fs(i.width, o.width, c);
  const m = t < 0 ? -t : t - n;
  if (m > 0) {
    const p = x * Math.min(m, 0.5) * 0.4;
    x -= p, t > n && (u += p);
  }
  return { left: u, width: x, top: i.top, height: i.height };
}
function Ud(e, t) {
  return e < 0 ? e * cs : e > t ? t + (e - t) * cs : e;
}
function hs(e, t, n, r, s = !1) {
  const i = !n || t;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    e.icon ? /* @__PURE__ */ a.jsx(Z, { icon: e.icon, size: 16, className: "shrink-0" }) : null,
    /* @__PURE__ */ a.jsx("span", { className: Ke("whitespace-nowrap", !i && "hidden md:inline"), children: e.title }),
    (s || t) && e.badge ? /* @__PURE__ */ a.jsx(
      $r,
      {
        size: "sm",
        variant: "soft",
        color: r ? "default" : e.badgeTone ?? "default",
        className: Ke(
          "static transform-none! min-h-4.5 min-w-0 rounded-full border-0 px-1.5 py-0 text-[10px] font-semibold tabular-nums",
          !s && "md:hidden",
          r && "bg-black/20 text-[var(--accent-foreground)]"
        ),
        children: /* @__PURE__ */ a.jsx($r.Label, { children: e.badge })
      }
    ) : null
  ] });
}
function Gd({
  items: e,
  defaultTabId: t,
  value: n,
  onChange: r,
  className: s,
  activeColor: i = "pro-accent",
  activeTextColor: o = "text-[var(--accent-foreground)]",
  label: c = "Sections",
  mobileIconOnlyInactive: u = !1,
  badges: x = "selected-mobile"
}) {
  const m = x === "always", p = e.length, b = e.some((N) => N.content !== void 0), C = (N) => Math.max(e.findIndex((z) => z.id === N), 0), [v, f] = l.useState(() => C(t)), d = n === void 0 ? qn(v, 0, Math.max(p - 1, 0)) : C(n), [g] = l.useState(d), w = Iu(d), D = l.useId(), B = l.useRef(null), P = l.useRef(null), T = l.useRef(null), $ = l.useRef([]), O = l.useRef([]), V = l.useRef([]), J = l.useRef({ width: 0, height: 0 }), M = l.useRef(null), j = l.useRef(d), S = l.useRef(null), L = l.useRef(!1), te = l.useRef(!1), k = l.useRef({ count: p, items: e, selected: d, onChange: r });
  k.current = { count: p, items: e, selected: d, onChange: r };
  const I = l.useCallback(
    (N) => {
      const z = T.current;
      z && (z.style.transform = `translate3d(${-N * 100 / Math.max(p, 1)}%, 0, 0)`), O.current.forEach((se, oe) => {
        if (se) {
          const ke = Math.min(Math.abs(N - oe), 1);
          se.style.opacity = String(1 - ke * (1 - ds));
        }
      });
      const F = P.current, W = qd(V.current, N);
      if (F && W) {
        const se = Math.max(0, J.current.width - W.left - W.width), oe = Math.max(0, J.current.height - W.top - W.height);
        F.style.clipPath = `inset(${W.top}px ${se}px ${oe}px ${W.left}px round ${W.height / 2}px)`;
      }
    },
    [p]
  );
  l.useLayoutEffect(() => {
    var ke;
    const N = B.current;
    if (!N) return;
    let z = !0, F = 0;
    const W = () => {
      if (!z) return;
      const ye = N.getBoundingClientRect(), Ne = ye.width / (N.offsetWidth || 1), Ae = Math.abs(Ne - 1) < 0.01 ? 1 : Ne;
      J.current = { width: ye.width / Ae, height: ye.height / Ae }, V.current = $.current.slice(0, p).map((Ye) => {
        const ie = Ye == null ? void 0 : Ye.getBoundingClientRect();
        return ie ? {
          left: (ie.left - ye.left) / Ae,
          width: ie.width / Ae,
          top: (ie.top - ye.top) / Ae,
          height: ie.height / Ae
        } : { left: 0, width: 0, top: 0, height: 0 };
      }), I(w.get());
    }, se = () => {
      F && window.cancelAnimationFrame(F), F = window.requestAnimationFrame(W);
    };
    W();
    const oe = new ResizeObserver(se);
    return oe.observe(N), $.current.slice(0, p).forEach((ye) => {
      ye && oe.observe(ye);
    }), (ke = document.fonts) == null || ke.ready.then(W).catch(() => {
    }), () => {
      z = !1, F && window.cancelAnimationFrame(F), oe.disconnect();
    };
  }, [p, d, e, I, w]), l.useEffect(() => {
    const N = w.on("change", I), z = window.matchMedia("(prefers-reduced-motion: reduce)"), F = () => {
      te.current = z.matches;
    };
    return F(), z.addEventListener("change", F), () => {
      var W;
      N(), z.removeEventListener("change", F), (W = M.current) == null || W.stop();
    };
  }, [I, w]);
  const K = l.useCallback(
    (N, z = {}) => {
      var F;
      if (j.current = N, (F = M.current) == null || F.stop(), M.current = null, z.instant) {
        w.jump(N);
        return;
      }
      M.current = te.current ? Br(w, N, { duration: 0.15, ease: Xd }) : Br(w, N, { ...Yd, velocity: z.velocity ?? 0 });
    },
    [w]
  ), ne = l.useCallback(
    (N, z) => {
      var ke, ye;
      const { count: F, items: W, selected: se } = k.current;
      if (F === 0) return;
      const oe = qn(N, 0, F - 1);
      K(oe, z), oe !== se && (f(oe), (ye = (ke = k.current).onChange) == null || ye.call(ke, W[oe].id));
    },
    [K]
  );
  l.useEffect(() => {
    d !== j.current && !S.current && K(d);
  }, [d, K]), l.useEffect(() => {
    const N = $.current[d];
    N == null || N.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [d]);
  const U = (N, z) => {
    var se, oe;
    if (p === 0) return;
    const W = {
      ArrowRight: (z + 1) % p,
      ArrowLeft: (z - 1 + p) % p,
      Home: 0,
      End: p - 1
    }[N.key];
    W !== void 0 && (N.preventDefault(), (oe = (se = $.current[W]) == null ? void 0 : se.querySelector("button")) == null || oe.focus(), ne(W, { instant: N.repeat }));
  }, Y = (N) => {
    !b || p < 2 || N.pointerType === "mouse" && N.button !== 0 || (S.current = {
      pointerId: N.pointerId,
      startX: N.clientX,
      startY: N.clientY,
      startProgress: w.get(),
      axis: null,
      width: N.currentTarget.clientWidth || 1,
      samples: [{ x: N.clientX, t: N.timeStamp }]
    });
  }, _ = (N, z) => {
    var se;
    const F = z.clientX - N.startX, W = z.clientY - N.startY;
    Math.max(Math.abs(F), Math.abs(W)) < Vd || (N.axis = Math.abs(F) > Math.abs(W) ? "x" : "y", N.axis === "x" && ((se = M.current) == null || se.stop(), N.startProgress = w.get(), N.startX = z.clientX, N.samples = [{ x: z.clientX, t: z.timeStamp }], z.currentTarget.setPointerCapture(z.pointerId), z.currentTarget.dataset.dragging = ""));
  }, ue = (N) => {
    const z = S.current;
    if (!z || z.pointerId !== N.pointerId || (z.axis === null && _(z, N), z.axis !== "x")) return;
    for (z.samples.push({ x: N.clientX, t: N.timeStamp }); z.samples.length > 2 && N.timeStamp - z.samples[0].t > Kd; )
      z.samples.shift();
    const F = z.startProgress - (N.clientX - z.startX) / z.width;
    w.set(Ud(F, p - 1));
  }, ve = (N, z) => {
    const F = S.current;
    if (!F || F.pointerId !== N.pointerId || (S.current = null, delete N.currentTarget.dataset.dragging, F.axis !== "x")) return;
    z || (L.current = !0, window.setTimeout(() => {
      L.current = !1;
    }, 0));
    const W = F.samples[0], se = (N.clientX - W.x) / Math.max(N.timeStamp - W.t, 1), oe = w.get();
    let ke = Math.round(oe);
    !z && Math.abs(se) > Hd && (ke = se < 0 ? Math.floor(oe) + 1 : Math.ceil(oe) - 1), ne(ke, { velocity: -se * 1e3 / F.width });
  }, De = (N) => `${D}-tab-${N}`, re = (N) => `${D}-panel-${N}`, pe = "inline-flex h-9! min-h-9! w-auto! min-w-0! shrink-0 items-center justify-center gap-1.5! rounded-full! text-sm! leading-none font-medium! whitespace-nowrap [&_svg]:mx-0! [&_svg]:my-0! [&_svg]:size-4!";
  return /* @__PURE__ */ a.jsxs("div", { className: Ke("flex min-w-0 flex-col gap-3", s), children: [
    /* @__PURE__ */ a.jsx(su, { orientation: "horizontal", hideScrollBar: !0, className: "w-full max-w-full overflow-x-auto p-0.5", children: /* @__PURE__ */ a.jsxs(
      "div",
      {
        ref: B,
        role: "group",
        "aria-label": c,
        className: "pro-surface relative inline-flex w-max items-center gap-0.5 rounded-full p-1",
        children: [
          e.map((N, z) => {
            const F = z === d, W = !u || F;
            return /* @__PURE__ */ a.jsx(
              "div",
              {
                ref: (se) => {
                  $.current[z] = se;
                },
                className: "inline-flex shrink-0",
                children: /* @__PURE__ */ a.jsx(
                  Ee,
                  {
                    id: De(z),
                    variant: "ghost",
                    "aria-pressed": F,
                    "aria-label": N.ariaLabel ?? N.title,
                    excludeFromTabOrder: !F,
                    onPress: () => ne(z),
                    onKeyDown: (se) => U(se, z),
                    className: Ke(
                      pe,
                      "text-muted transition-colors hover:text-foreground",
                      W ? "px-3!" : "px-2.5! md:px-3!"
                    ),
                    children: hs(N, F, u, !1, m)
                  }
                )
              },
              N.id
            );
          }),
          /* @__PURE__ */ a.jsx(
            "div",
            {
              ref: P,
              "aria-hidden": "true",
              className: Ke("pointer-events-none absolute inset-0 z-10 flex items-center gap-0.5 p-1", i),
              style: { clipPath: "inset(0 100% 0 0)" },
              children: e.map((N, z) => {
                const F = z === d, W = !u || F;
                return /* @__PURE__ */ a.jsx(
                  "span",
                  {
                    className: Ke(
                      pe,
                      W ? "px-3!" : "px-2.5! md:px-3!",
                      o
                    ),
                    children: hs(N, F, u, !0, m)
                  },
                  N.id
                );
              })
            }
          )
        ]
      }
    ) }),
    b ? /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "relative touch-pan-y select-none overflow-hidden rounded-2xl pro-surface data-dragging:cursor-grabbing",
        onClickCapture: (N) => {
          L.current && (L.current = !1, N.preventDefault(), N.stopPropagation());
        },
        onLostPointerCapture: (N) => ve(N, !1),
        onPointerCancel: (N) => ve(N, !0),
        onPointerDown: Y,
        onPointerMove: ue,
        onPointerUp: (N) => ve(N, !1),
        children: /* @__PURE__ */ a.jsx(
          "div",
          {
            ref: T,
            className: "flex will-change-transform",
            style: {
              width: `${p * 100}%`,
              transform: `translate3d(${-g * 100 / p}%, 0, 0)`
            },
            children: e.map((N, z) => /* @__PURE__ */ a.jsx(
              "div",
              {
                id: re(z),
                ref: (F) => {
                  O.current[z] = F;
                },
                role: "tabpanel",
                "aria-labelledby": De(z),
                inert: z !== d,
                tabIndex: z === d ? 0 : -1,
                className: "p-4 outline-none",
                style: {
                  width: `${100 / p}%`,
                  opacity: z === g ? 1 : ds
                },
                children: N.content
              },
              N.id
            ))
          }
        )
      }
    ) : null
  ] });
}
const Zd = {
  all: Wn,
  lights: qi,
  switches: Xi,
  energy: Yi,
  security: Ki,
  cameras: Vi,
  climate: Hi,
  openings: Wi,
  media: au,
  vacuums: ou
};
function Jd(e) {
  if (e === "all") return Wn;
  if (e === "rooms") return Es;
  if (e === "people") return Ui;
  const t = zl(e);
  return Zd[t] ?? Wn;
}
function Qd({ tabs: e, value: t, onChange: n }) {
  const r = l.useMemo(
    () => e.map((s) => ({
      id: s.id,
      title: s.label,
      icon: Jd(s.id),
      // A tab with something wrong but nothing to count still gets a dot of colour.
      badge: s.count > 0 ? String(s.count) : s.tone ? "!" : void 0,
      badgeTone: s.tone ?? "default",
      ariaLabel: [s.label, s.count > 0 ? String(s.count) : null, s.tone === "danger" ? "needs attention now" : s.tone === "warning" ? "needs attention" : null].filter(Boolean).join(", ")
    })),
    [e]
  );
  return /* @__PURE__ */ a.jsx(Gd, { items: r, value: t, onChange: (s) => n(s), label: "Overview sections", mobileIconOnlyInactive: !0, badges: "always", className: "w-full" });
}
const ef = l.memo(function({
  sections: t,
  sectionLabels: n,
  byId: r,
  isEditing: s,
  isDemo: i,
  watches: o,
  showAttentionPills: c = !0,
  showTabs: u = !0,
  toolbar: x,
  tab: m,
  onSelectTab: p,
  onActivate: b
}) {
  const C = Xt((w) => w.byId), v = l.useMemo(() => Xu(t, C, n), [t, C, n]), f = l.useMemo(() => qu(t, C), [t, C]);
  if (s) return null;
  const d = c && (f.length > 0 || o) || i, g = u && t.length > 1;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    d ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2", children: [
      c ? /* @__PURE__ */ a.jsx(Wd, { pills: f, byId: r, onActivate: b }) : null,
      c && f.length === 0 && o ? /* @__PURE__ */ a.jsxs("p", { className: "flex items-center gap-1.5 text-xs font-medium text-muted", children: [
        /* @__PURE__ */ a.jsx(Z, { icon: Fn, size: 15, className: "text-success" }),
        "Nothing needs attention"
      ] }) : null,
      i ? /* @__PURE__ */ a.jsxs("p", { className: "flex items-center gap-1.5 text-xs text-muted sm:ml-auto", children: [
        /* @__PURE__ */ a.jsx(Z, { icon: Gi, size: 14 }),
        "Demo home: changes stay on this screen"
      ] }) : null
    ] }) : null,
    g || x ? /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ a.jsx("div", { className: "min-w-0 flex-1", children: g ? /* @__PURE__ */ a.jsx(Qd, { tabs: v, value: m, onChange: p }) : null }),
      x ? /* @__PURE__ */ a.jsx("div", { className: "shrink-0", children: x }) : null
    ] }) : null
  ] });
});
function tf({ widget: e }) {
  return fa(e, e.useModel()), null;
}
function nf({ widgets: e }) {
  return /* @__PURE__ */ a.jsx(a.Fragment, { children: e.filter((t) => t.count || t.attention).map((t) => /* @__PURE__ */ a.jsx(tf, { widget: t }, t.id)) });
}
function rf({ isEditing: e, onAdd: t, onRestore: n }) {
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "No widgets", className: "pro-surface flex flex-col items-center gap-3 px-6 py-12 text-center", children: [
    /* @__PURE__ */ a.jsx("span", { className: "pro-soft grid size-12 place-items-center rounded-2xl", children: /* @__PURE__ */ a.jsx(Z, { icon: _u, size: 24 }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ a.jsx("h2", { className: "text-base font-semibold", children: "Nothing on your Overview" }),
      /* @__PURE__ */ a.jsx("p", { className: "max-w-sm text-sm text-muted", children: e ? "Add the widgets or entities you want here, then Save." : "Every widget is hidden. Add some back, or start again from the default layout." })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "primary", onPress: t, children: [
        /* @__PURE__ */ a.jsx(Z, { icon: Dt, size: 15 }),
        "Add widgets"
      ] }),
      e ? null : /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "tertiary", onPress: n, children: [
        /* @__PURE__ */ a.jsx(Z, { icon: Al, size: 15 }),
        "Restore default layout"
      ] })
    ] })
  ] });
}
function sf({ widgets: e, api: t, cols: n, onAddWidgets: r, onRenameSection: s, toolbar: i }) {
  var S, L, te;
  const o = Bs(), [c, u] = Ku(), { currentUser: x } = Nt(), m = Ge(tr((k) => k.resolvedEntities)), p = Ge((k) => k.resolvedAreas), b = Xt((k) => k.byId), C = l.useMemo(() => new Map(e.map((k) => [k.id, k])), [e]), v = Zi.isDemo(), f = l.useMemo(
    () => Fs(t.layout).map((k) => ({ ...k, items: k.items.filter((I) => C.has(I.i) || mn(I.i)) })).filter((k) => k.items.length > 0 && Pt(t.layout, k.section) !== "hidden"),
    [t.layout, C]
  ), d = l.useMemo(
    () => t.isEditing ? f : Ps(
      f,
      { sectionRules: t.layout.sectionRules, cardRules: t.layout.cardRules },
      {
        entities: m,
        device: t.device,
        user: x ? { id: x.id, isAdmin: x.isAdmin } : null,
        widgetStatuses: b,
        resolvedAreas: p
      }
    ),
    [t.isEditing, f, t.layout.sectionRules, t.layout.cardRules, m, t.device, x, b, p]
  ), g = l.useMemo(() => {
    const k = {};
    for (const I of t.layout.sectionOrder)
      k[I] = wt(t.layout, I);
    return k;
  }, [t.layout]), w = l.useMemo(
    () => Ls(t.layout).map((k) => ({
      ...k,
      items: k.items.filter((I) => C.has(I.i) || mn(I.i))
    })),
    [t.layout, C]
  ), D = l.useMemo(
    () => d.flatMap((k) => k.items.map((I) => C.get(I.i)).filter((I) => !!I)),
    [d, C]
  ), B = (S = t.layout.header) != null && S.defaultTab && t.layout.header.defaultTab !== "all" ? t.layout.header.defaultTab : null, P = t.isEditing ? "all" : Uu(c ?? B, d), T = D.some((k) => k.attention), $ = t.layout.collapsed, O = l.useMemo(() => {
    const k = /* @__PURE__ */ new Set();
    for (const ne of d) {
      const U = Pt(t.layout, ne.section);
      if (!(P === "all" && U === "tab_only") && Gu(ne.section, P, $))
        for (const Y of ne.items)
          C.has(Y.i) && k.add(Y.i);
    }
    const I = [], K = /* @__PURE__ */ new Set();
    for (const ne of f)
      for (const U of ne.items) {
        if (k.has(U.i) || K.has(U.i)) continue;
        const Y = C.get(U.i);
        Y && (K.add(U.i), I.push(Y));
      }
    return I;
  }, [f, d, t.layout, P, $, C]), V = l.useCallback(
    (k) => {
      var I;
      (I = C.get(k.widgetId)) != null && I.Sheet ? o(k.widgetId) : u(k.section);
    },
    [C, o, u]
  ), J = () => {
    t.isEditing || t.begin(), r();
  }, M = () => {
    t.begin(), t.resetToDefault();
  }, j = t.isEditing ? w.length > 0 : d.length > 0;
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsx(nf, { widgets: O }),
    /* @__PURE__ */ a.jsx(
      ef,
      {
        sections: d,
        sectionLabels: g,
        byId: C,
        isEditing: t.isEditing,
        isDemo: v,
        watches: T,
        showAttentionPills: ((L = t.layout.header) == null ? void 0 : L.showAttentionPills) ?? !0,
        showTabs: ((te = t.layout.header) == null ? void 0 : te.showTabs) ?? !0,
        toolbar: i,
        tab: P,
        onSelectTab: u,
        onActivate: V
      }
    ),
    j ? /* @__PURE__ */ a.jsx(
      Ld,
      {
        widgets: e,
        api: t,
        cols: n,
        onlySection: P === "all" ? void 0 : P,
        onOpenSection: u,
        onRenameSection: s
      }
    ) : /* @__PURE__ */ a.jsx(rf, { isEditing: t.isEditing, onAdd: J, onRestore: M })
  ] });
}
const { energyNowWidget: of, energyTodayWidget: af, energyFlowWidget: lf } = Ji({ now: lu, today: uu, flow: iu }), Me = (e) => e, Kt = [
  Me(el),
  Me(tl),
  Me(nl),
  Me(rl),
  Me(sl),
  Me(ol),
  Me(al),
  Me(il),
  Me(ll),
  Me(of),
  Me(af),
  Me(lf),
  Me(ul),
  Me(cl),
  Me(dl),
  Me(fl),
  Me(hl),
  Me(pl),
  Me(ml),
  Me(gl)
], uf = new Map(Kt.map((e) => [e.id, e])), ps = Kt.map(Qi), cf = {
  weather_hourly: "weather",
  doors: "openings",
  windows: "openings",
  leak: "safety",
  smoke: "safety",
  power_flow: "energy_now",
  power_flow_chart: "energy_now",
  energy_usage: "energy_today",
  energy_usage_chart: "energy_today",
  solar_production: "energy_today",
  solar_production_chart: "energy_today",
  energy_gauges: "energy_today"
};
function df({ widget: e, itemId: t, onClose: n }) {
  const r = e.useModel(), s = e.Sheet;
  return s ? /* @__PURE__ */ a.jsx(l.Suspense, { fallback: null, children: /* @__PURE__ */ a.jsx(s, { model: r, itemId: t ?? void 0, onClose: n }) }) : null;
}
function ff() {
  const { sheet: e, itemId: t, close: n } = Ms(), r = e ? uf.get(e) : void 0;
  return r != null && r.Sheet ? /* @__PURE__ */ a.jsx(Dn, { variant: "silent", label: `${r.title} sheet`, resetKeys: [r.id, t], children: /* @__PURE__ */ a.jsx(df, { widget: r, itemId: t, onClose: n }, r.id) }) : null;
}
const at = js((e) => ({
  device: null,
  draft: null,
  drafts: {},
  histories: {},
  begin: (t, n) => {
    const r = sn(n);
    e({
      device: t,
      draft: r.present,
      drafts: { [t]: r.present },
      histories: { [t]: r }
    });
  },
  switchDevice: (t, n) => e((r) => {
    if (!r.draft) return r;
    const i = r.histories[t] ?? sn(n);
    return {
      device: t,
      draft: i.present,
      drafts: {
        ...r.drafts,
        ...r.device ? { [r.device]: r.draft } : {},
        [t]: i.present
      },
      histories: {
        ...r.histories,
        [t]: i
      }
    };
  }),
  update: (t) => e((n) => {
    if (!n.draft || !n.device) return n;
    const r = n.histories[n.device] ?? sn(n.draft), s = jr(r, t(n.draft));
    return s === r ? n : {
      draft: s.present,
      drafts: { ...n.drafts, [n.device]: s.present },
      histories: { ...n.histories, [n.device]: s }
    };
  }),
  replaceDrafts: (t) => e((n) => {
    if (!n.draft || !n.device) return n;
    const r = { ...n.histories }, s = { ...n.drafts };
    for (const [i, o] of Object.entries(t)) {
      if (!o) continue;
      const c = i, u = r[c] ?? sn(o), x = jr(u, o);
      r[c] = x, s[c] = x.present;
    }
    return {
      draft: s[n.device] ?? n.draft,
      drafts: s,
      histories: r
    };
  }),
  undo: () => e((t) => {
    if (!t.device) return t;
    const n = t.histories[t.device];
    if (!n) return t;
    const r = Tl(n);
    return r === n ? t : {
      draft: r.present,
      drafts: { ...t.drafts, [t.device]: r.present },
      histories: { ...t.histories, [t.device]: r }
    };
  }),
  redo: () => e((t) => {
    if (!t.device) return t;
    const n = t.histories[t.device];
    if (!n) return t;
    const r = Ol(n);
    return r === n ? t : {
      draft: r.present,
      drafts: { ...t.drafts, [t.device]: r.present },
      histories: { ...t.histories, [t.device]: r }
    };
  }),
  end: () => e({ device: null, draft: null, drafts: {}, histories: {} })
})), Wa = (e) => `had.pro.overview.collapsed.${e}`;
function hf(e) {
  try {
    const t = window.localStorage.getItem(Wa(e));
    if (!t) return null;
    const n = JSON.parse(t);
    return Array.isArray(n) ? n : null;
  } catch {
    return null;
  }
}
function pf(e, t) {
  try {
    window.localStorage.setItem(Wa(e), JSON.stringify(t));
  } catch {
  }
}
function mf(e, t, n) {
  const { config: r } = Nt(), { effectivePrefs: s, saveScopedPrefs: i } = er(), [o, c] = l.useState(0), u = s.proOverviewLayout ?? {}, x = s.overviewMode === "auto" || s.overviewMode === "custom" ? s.overviewMode : u[t] ? "custom" : "auto", m = l.useCallback(
    (_) => (s.overviewMode === "auto" || s.overviewMode === "custom" ? s.overviewMode : u[_] ? "custom" : "auto") === "auto" && !u[_] ? kr(e, _) : _l({ ...r, preferences: s }, e, _, n),
    [r, s, u, e, n]
  ), p = l.useMemo(() => m(t), [m, t]), b = l.useMemo(() => {
    const _ = hf(t);
    return _ ? { ...p, collapsed: _ } : p;
  }, [p, t, o]), C = at((_) => _.device), v = at((_) => _.draft), f = at((_) => _.drafts), d = at((_) => _.histories), { begin: g, switchDevice: w, update: D, replaceDrafts: B, undo: P, redo: T, end: $ } = at.getState(), O = v !== null && C === t, V = O ? v : b, J = O ? d[t] : void 0, M = Il(J), j = Ll(J), S = l.useMemo(() => O ? Object.entries(f).some(([_, ue]) => ue ? JSON.stringify(ue) !== JSON.stringify(m(_)) : !1) : !1, [O, f, m]), L = l.useCallback(() => g(t, p), [g, t, p]), te = l.useCallback(
    (_) => {
      w(_, m(_));
    },
    [w, m]
  ), k = l.useCallback(
    (_) => {
      const ue = f[_] ?? m(_);
      D(() => Fl(ue, e, t));
    },
    [f, m, D, e, t]
  ), I = l.useCallback(() => {
    const _ = at.getState().draft;
    if (!_) return;
    const ue = new Set(_.hidden), ve = new Map(e.map((re) => [re.id, re])), De = { ...at.getState().drafts, [t]: _ };
    for (const re of Wl) {
      if (re === t) continue;
      let pe = De[re] ? structuredClone(De[re]) : m(re);
      const N = re === "phone" ? 2 : re === "tablet" ? 4 : 6;
      for (const z of e) {
        const F = ue.has(z.id), W = pe.hidden.includes(z.id);
        F && !W ? pe = Is(pe, z, N) : !F && W && (pe = Ws(pe, z, N));
      }
      pe = { ...pe, hidden: pe.hidden.filter((z) => ve.has(z)) }, De[re] = pe;
    }
    B(De);
  }, [t, m, B, e]), K = l.useCallback(async () => {
    var De;
    const _ = at.getState(), ue = Object.keys(_.drafts).length > 0 ? _.drafts : _.draft && _.device ? { [_.device]: _.draft } : {}, ve = { version: 1 };
    for (const [re, pe] of Object.entries(ue)) {
      if (!pe) continue;
      const N = re, z = Hl(pe, e, N), F = Kl(N, z);
      Object.assign(ve, ((De = F.preferences) == null ? void 0 : De.proOverviewLayout) ?? {});
    }
    Object.keys(ve).length > 1 && await i({ overviewMode: "custom", proOverviewLayout: ve }, !0), $();
  }, [$, i, e]), ne = l.useCallback(
    () => D(() => kr(e, t)),
    [t, D, e]
  ), U = l.useCallback(async () => {
    var ue;
    const _ = Yl(t);
    await i(
      {
        overviewMode: "auto",
        proOverviewLayout: (ue = _.preferences) == null ? void 0 : ue.proOverviewLayout
      },
      !0
    ), $();
  }, [t, i, $]), Y = l.useCallback(
    (_) => {
      if (O)
        D((ue) => Vl(ue, _));
      else {
        const ue = b.collapsed, ve = ue.includes(_) ? ue.filter((De) => De !== _) : [...ue, _];
        pf(t, ve), c((De) => De + 1);
      }
    },
    [t, O, D, b.collapsed]
  );
  return {
    device: t,
    layout: V,
    mode: x,
    isEditing: O,
    isDirty: S,
    canUndo: M,
    canRedo: j,
    begin: L,
    switchEditingDevice: te,
    copyFromDevice: k,
    applyHiddenToAllDevices: I,
    update: D,
    undo: P,
    redo: T,
    cancel: $,
    save: K,
    resetToDefault: ne,
    resetToAuto: U,
    toggleCollapsed: Y
  };
}
function gf({ layout: e }) {
  const { sheet: t } = Ms();
  return xl(e.items, t) ? /* @__PURE__ */ a.jsx(cu, {}) : null;
}
const xf = { phone: 430, tablet: 1024, desktop: void 0 };
function Tf() {
  const { device: e, detected: t, pinned: n, setPinned: r } = Os(), i = at((B) => B.device) ?? e, o = mf(ps, i, cf), { scope: c } = er(), u = Xl((B) => B.setEditingPage), x = rr[i], [m, p] = l.useState(!1), [b, C] = l.useState(!1), [v, f] = l.useState(null), d = l.useMemo(() => o.layout.hidden.filter((B) => Kt.some((P) => P.id === B)).length, [o.layout.hidden]), g = l.useMemo(() => ql(o.layout), [o.layout]), w = l.useMemo(
    () => o.layout.sectionOrder.filter((B) => (o.layout.items[B] ?? []).some((P) => !o.layout.hidden.includes(P.i)) || kt(o.layout, B)).map((B) => ({ id: B, title: wt(o.layout, B) })),
    [o.layout]
  );
  l.useEffect(() => {
    u(o.isEditing ? "overview" : null);
  }, [o.isEditing, u]), l.useEffect(() => () => u(null), [u]), l.useEffect(() => {
    if (!o.isDirty) return;
    const B = (P) => P.preventDefault();
    return window.addEventListener("beforeunload", B), () => window.removeEventListener("beforeunload", B);
  }, [o.isDirty]), l.useEffect(() => {
    if (!o.isEditing) return;
    const B = (P) => {
      P.key === "Escape" && !P.defaultPrevented && !document.querySelector('[role="dialog"]') && o.cancel();
    };
    return window.addEventListener("keydown", B), () => window.removeEventListener("keydown", B);
  }, [o]);
  const D = /* @__PURE__ */ a.jsx(
    Wu,
    {
      isEditing: o.isEditing,
      isDirty: o.isDirty,
      hiddenCount: d,
      onBegin: o.begin,
      onAddWidgets: () => p(!0),
      onReset: o.resetToDefault,
      onCancel: o.cancel,
      onSave: () => void o.save()
    }
  );
  return /* @__PURE__ */ a.jsxs("div", { className: Ke("pro flex flex-col gap-4", o.isEditing && "pb-24"), "data-page": "overview", children: [
    /* @__PURE__ */ a.jsx("div", { className: "mx-auto w-full", style: { maxWidth: xf[i] }, children: /* @__PURE__ */ a.jsx(
      sf,
      {
        widgets: Kt,
        api: o,
        cols: x,
        onAddWidgets: () => p(!0),
        onRenameSection: (B) => {
          f(B), C(!0);
        },
        toolbar: o.isEditing ? null : D
      }
    ) }),
    o.isEditing ? /* @__PURE__ */ a.jsx(
      Ul,
      {
        pageLabel: "Overview",
        editingDevice: i,
        detectedDevice: t,
        pinnedDevice: n,
        scope: c,
        mode: o.mode,
        isDirty: o.isDirty,
        canUndo: o.canUndo,
        canRedo: o.canRedo,
        onUndo: o.undo,
        onRedo: o.redo,
        onCancel: o.cancel,
        onSave: () => void o.save(),
        onReset: o.resetToDefault,
        onSelectEditingDevice: (B) => o.switchEditingDevice(B),
        onSetPinnedDevice: r,
        onCopyFrom: (B) => o.copyFromDevice(B),
        onAdminTargetChange: (B) => {
          o.cancel();
        },
        onToggleShare: (B) => {
        },
        onForkToPersonal: () => {
          o.cancel();
        },
        onRevertToShared: () => {
          o.cancel();
        },
        onResetToAuto: () => void o.resetToAuto(),
        primaryAction: {
          label: "Add",
          icon: Dt,
          badge: d,
          onPress: () => p(!0)
        },
        extraActions: /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs(Ee, { size: "sm", variant: "ghost", onPress: () => C(!0), className: "h-7 gap-1 text-xs", children: [
            /* @__PURE__ */ a.jsx(Z, { icon: da, size: 13 }),
            "Sections & header"
          ] }),
          d > 0 ? /* @__PURE__ */ a.jsx(Ee, { size: "sm", variant: "ghost", onPress: o.applyHiddenToAllDevices, className: "h-7 text-xs", children: "Sync hidden to all devices" }) : null
        ] })
      }
    ) : null,
    /* @__PURE__ */ a.jsx(
      Fu,
      {
        isOpen: m,
        onOpenChange: p,
        widgets: Kt,
        hidden: o.layout.hidden,
        sections: w,
        pinnedIds: g,
        onAdd: (B) => o.update((P) => Ws(P, B, x)),
        onPinCard: (B, P) => o.update((T) => Gl(T, B, P, x))
      }
    ),
    /* @__PURE__ */ a.jsx(
      Vu,
      {
        isOpen: b,
        onOpenChange: C,
        layout: o.layout,
        device: i,
        widgets: ps,
        renameTargetId: v,
        onClearRenameTarget: () => f(null),
        onUpdateLayout: o.update
      }
    ),
    /* @__PURE__ */ a.jsx(ff, {}),
    /* @__PURE__ */ a.jsx(gf, { layout: o.layout })
  ] });
}
export {
  Tf as default
};
