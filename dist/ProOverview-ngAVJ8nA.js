import { r as l, fp as _a, c2 as ur, fq as Ia, fr as La, fs as Fa, ft as cr, fu as Ha, fv as Wa, ca as Xn, cb as fe, fw as Ka, cc as yn, bj as it, bk as Ct, j as a, fx as Un, fy as Va, bd as Ya, fz as fn, fA as dr, fB as fr, fC as qa, bc as hr, fD as pr, fE as Xa, fF as Ua, fG as Ga, fH as mr, fI as ys, fJ as Qt, fK as en, fL as dt, fM as mt, fN as gt, bm as Ot, f2 as Za, fO as tn, fP as Ja, fQ as Qa, fR as ei, fS as ti, bi as ni, c4 as Gn, fT as si, fU as ri, fV as oi, c7 as ai, cg as gr, ch as ii, cd as br, fW as li, fX as xr, fY as ui, fZ as ci, f_ as di, ev as fi, cm as hi, ce as pi, f$ as mi, g0 as gi, cj as Zn, g1 as bi, g as Ye, ct as vr, m as Dt, N as In, a as X, eN as xi, cK as ie, l as we, cB as Ln, b$ as Fn, H as yr, g2 as vi, eG as Dr, c as st, cM as Wt, cC as yi, aU as Jn, cL as nn, cN as Di, cD as wi, g3 as $i, e as zt, d as Qn, cn as Ci, cv as Si, g4 as Ei, cF as ji, g5 as ki, cG as Bi, s as es, g6 as Pi, ep as Ni, g7 as zi, ek as Ri, f0 as wr, g8 as ts, g9 as Yt, ga as Ds, eF as Mi, aP as $r, gb as Cr, w as ws, _ as $s, aT as Ai, ay as Oi, br as Ti, aS as _i, F as Ii, eO as Li, aB as Fi, e4 as Hn, U as Hi, eH as Wi, bw as Ki, gc as Vi, gd as Yi, ge as qi, gf as Xi, gg as Ui, gh as Gi, gi as Zi, gj as Ji, gk as Qi, gl as el, gm as tl, gn as nl, go as sl, gp as rl, gq as ol, gr as al, gs as il, gt as ll, gu as ul, gv as Sr, gw as cl } from "./cards-DTdrTi1P.js";
import { l as dl, T as Wn, I as vt, L as We, O as pn, D as fl, s as wt, m as Pt, n as kt, o as jn, q as Er, j as jr, t as kr, v as hl, w as pl, x as ns, M as Br, i as ml, S as sn, y as Cs, h as gl, z as bl, u as Pr, A as xl, B as Nr, E as Kt, F as Ss, G as vl, H as zr, J as yl, K as Dl, N as Rr, Q as kn, R as wl, U as $l, W as Mr, X as Ar, Y as mn, Z as Cl, _ as Sl, V as El, $ as jl, a0 as kl, r as Bl, b as Pl, c as rn, p as Es, a1 as js, a2 as Nl, f as zl, e as Rl, a3 as Ml, d as Al, a4 as Or, a5 as Ol, a6 as Tl, a7 as _l, a8 as Il, a as Ll, a9 as Fl, P as Hl, aa as Wl } from "./useProEditChrome-BLzOVZ6e.js";
import { L as Kl } from "./Layers01Icon-CpQf5s7M.js";
import { C as Vl } from "./Camera01Icon-D-wyZPmE.js";
import { S as Tr } from "./SlidersHorizontalIcon-R0UddzW8.js";
import { S as ft } from "./index-C3IMrgrY.js";
import { E as _r } from "./EyeIcon-yIexdAeB.js";
import { u as Yl } from "./useTileActions-B79foxiL.js";
import { C as ql } from "./chosenTiles-d6-NHNcG.js";
import { S as Xl } from "./SmoothTab-CLlneDiu.js";
import { R as Ul } from "./Robot01Icon-CoJRM1B3.js";
import { M as Gl } from "./MusicNote01Icon-CLAJ8qEi.js";
import Zl from "./EnergyFlowCard-BRNIH9pa.js";
import Jl from "./EnergyNowCard-DPQ-iZgg.js";
import Ql from "./EnergyTodayCard-DdW_Caj1.js";
import { EnergyDataBridge as eu } from "./EnergyDataBridge-DjLd_nOJ.js";
function tu(e, t) {
  const n = l.useRef(!0), s = l.useRef(null);
  let r = _a(e);
  l.useEffect(() => (n.current = !0, () => {
    n.current = !1;
  }), []), l.useEffect(() => {
    let i = s.current;
    n.current ? n.current = !1 : (!i || t.some((o, c) => !Object.is(o, i[c]))) && r(), s.current = t;
  }, t);
}
const nu = ur({
  slots: {
    base: "tag-group",
    list: "tag-group__list"
  }
}), su = ur({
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
class ks {
  constructor(t) {
    this.keyMap = /* @__PURE__ */ new Map(), this.firstKey = null, this.lastKey = null, this.iterable = t;
    let n = (o) => {
      if (this.keyMap.set(o.key, o), o.childNodes && o.type === "section") for (let c of o.childNodes) n(c);
    };
    for (let o of t) n(o);
    let s = null, r = 0, i = 0;
    for (let [o, c] of this.keyMap)
      s ? (s.nextKey = o, c.prevKey = s.key) : (this.firstKey = o, c.prevKey = void 0), c.type === "item" && (c.index = r++), (c.type === "section" || c.type === "item") && i++, s = c, s.nextKey = void 0;
    this._size = i, this.lastKey = (s == null ? void 0 : s.key) ?? null;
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
function ru(e) {
  let { filter: t, layoutDelegate: n } = e, s = Ia(e), r = l.useMemo(() => e.disabledKeys ? new Set(e.disabledKeys) : /* @__PURE__ */ new Set(), [
    e.disabledKeys
  ]), i = l.useCallback((x) => t ? new ks(t(x)) : new ks(x), [
    t
  ]), o = l.useMemo(() => ({
    suppressTextValueWarning: e.suppressTextValueWarning
  }), [
    e.suppressTextValueWarning
  ]), c = La(e, i, o), u = l.useMemo(() => new Fa(c, s, {
    layoutDelegate: n
  }), [
    c,
    s,
    n
  ]);
  return Ir(c, u), {
    collection: c,
    disabledKeys: r,
    selectionManager: u
  };
}
function ou(e, t) {
  let n = l.useMemo(() => t ? e.collection.filter(t) : e.collection, [
    e.collection,
    t
  ]), s = e.selectionManager.withCollection(n);
  return Ir(n, s), {
    collection: n,
    selectionManager: s,
    disabledKeys: e.disabledKeys
  };
}
function Ir(e, t) {
  const n = l.useRef(null);
  l.useEffect(() => {
    if (t.focusedKey != null && !e.getItem(t.focusedKey) && n.current) {
      let s = n.current.getKeyAfter(t.focusedKey), r = null;
      for (; s != null; ) {
        let i = e.getItem(s);
        if (i && i.type === "item" && !t.isDisabled(s)) {
          r = s;
          break;
        }
        s = n.current.getKeyAfter(s);
      }
      if (r == null)
        for (s = n.current.getKeyBefore(t.focusedKey); s != null; ) {
          let i = e.getItem(s);
          if (i && i.type === "item" && !t.isDisabled(s)) {
            r = s;
            break;
          }
          s = n.current.getKeyBefore(s);
        }
      t.setFocusedKey(r);
    }
    n.current = e;
  }, [
    e,
    t
  ]);
}
const Rt = /* @__PURE__ */ l.createContext(null);
cr(Ha, function(t, n, s) {
  let r = l.useContext(Rt), { isLoading: i, onLoadMore: o, scrollOffset: c, ...u } = t, x = l.useRef(null), p = l.useMemo(() => ({
    onLoadMore: o,
    collection: r == null ? void 0 : r.collection,
    sentinelRef: x,
    scrollOffset: c
  }), [
    o,
    c,
    r == null ? void 0 : r.collection
  ]);
  Wa(p, x);
  let m = Xn({
    ...u,
    id: void 0,
    children: s.rendered,
    defaultClassName: "react-aria-ListBoxLoadingIndicator",
    values: void 0
  }), b = {
    // For Android talkback
    tabIndex: -1
  };
  return /* @__PURE__ */ fe.createElement(fe.Fragment, null, /* @__PURE__ */ fe.createElement("div", {
    style: {
      position: "relative",
      width: 0,
      height: 0
    },
    inert: Ka(!0)
  }, /* @__PURE__ */ fe.createElement("div", {
    "data-testid": "loadMoreSentinel",
    ref: x,
    style: {
      position: "absolute",
      height: 1,
      width: 1
    }
  })), i && m.children && /* @__PURE__ */ fe.createElement(fe.Fragment, null, /* @__PURE__ */ fe.createElement(yn.div, {
    ...it(Ct(t, {
      global: !0
    }), b),
    ...m,
    // aria-selected isn't needed here since this option is not selectable.
    role: "option",
    ref: n
  }, m.children)));
});
const au = /* @__PURE__ */ l.createContext(!1), iu = ({
  children: e
}) => /* @__PURE__ */ a.jsx(au, {
  value: !0,
  children: e
}), ss = /* @__PURE__ */ new WeakMap();
function Bs(e, t) {
  let { id: n } = ss.get(e) ?? {};
  if (!n) throw new Error("Unknown list");
  return `${n}-${lu(t)}`;
}
function lu(e) {
  return typeof e == "string" ? e.replace(/\s*/g, "") : "" + e;
}
var Lr = {};
Lr = {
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
var Fr = {};
Fr = {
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
var Hr = {};
Hr = {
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
var Wr = {};
Wr = {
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
var Kr = {};
Kr = {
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
var Vr = {};
Vr = {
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
var Yr = {};
Yr = {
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
var qr = {};
qr = {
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
var Xr = {};
Xr = {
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
var Ur = {};
Ur = {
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
var Gr = {};
Gr = {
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
var Zr = {};
Zr = {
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
var Jr = {};
Jr = {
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
var Qr = {};
Qr = {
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
var eo = {};
eo = {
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
var to = {};
to = {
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
var no = {};
no = {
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
var so = {};
so = {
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
var ro = {};
ro = {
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
var oo = {};
oo = {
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
var ao = {};
ao = {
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
var io = {};
io = {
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
var lo = {};
lo = {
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
var uo = {};
uo = {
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
var co = {};
co = {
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
var fo = {};
fo = {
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
var ho = {};
ho = {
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
var po = {};
po = {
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
var mo = {};
mo = {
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
var go = {};
go = {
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
var bo = {};
bo = {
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
var xo = {};
xo = {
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
var vo = {};
vo = {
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
var yo = {};
yo = {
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
var rs = {};
rs = {
  "ar-AE": Lr,
  "bg-BG": Fr,
  "cs-CZ": Hr,
  "da-DK": Wr,
  "de-DE": Kr,
  "el-GR": Vr,
  "en-US": Yr,
  "es-ES": qr,
  "et-EE": Xr,
  "fi-FI": Ur,
  "fr-FR": Gr,
  "he-IL": Zr,
  "hr-HR": Jr,
  "hu-HU": Qr,
  "it-IT": eo,
  "ja-JP": to,
  "ko-KR": no,
  "lt-LT": so,
  "lv-LV": ro,
  "nb-NO": oo,
  "nl-NL": ao,
  "pl-PL": io,
  "pt-BR": lo,
  "pt-PT": uo,
  "ro-RO": co,
  "ru-RU": fo,
  "sk-SK": ho,
  "sl-SI": po,
  "sr-SP": mo,
  "sv-SE": go,
  "tr-TR": bo,
  "uk-UA": xo,
  "zh-CN": vo,
  "zh-TW": yo
};
function uu(e) {
  return e && e.__esModule ? e.default : e;
}
function cu(e, t) {
  let { getRowText: n = (c) => {
    var u, x, p;
    return ((x = (u = t.collection).getTextValue) == null ? void 0 : x.call(u, c)) ?? ((p = t.collection.getItem(c)) == null ? void 0 : p.textValue);
  } } = e, s = Un(uu(rs), "@react-aria/grid"), r = t.selectionManager.rawSelection, i = l.useRef(r), o = l.useCallback(() => {
    var m;
    if (!t.selectionManager.isFocused || r === i.current) {
      i.current = r;
      return;
    }
    let c = Ps(r, i.current), u = Ps(i.current, r), x = t.selectionManager.selectionBehavior === "replace", p = [];
    if (t.selectionManager.selectedKeys.size === 1 && x) {
      let b = t.selectionManager.selectedKeys.keys().next().value;
      if (b != null && t.collection.getItem(b)) {
        let C = n(b);
        C && p.push(s.format("selectedItem", {
          item: C
        }));
      }
    } else if (c.size === 1 && u.size === 0) {
      let b = c.keys().next().value;
      if (b != null) {
        let C = n(b);
        C && p.push(s.format("selectedItem", {
          item: C
        }));
      }
    } else if (u.size === 1 && c.size === 0) {
      let b = u.keys().next().value;
      if (b != null && t.collection.getItem(b)) {
        let C = n(b);
        C && p.push(s.format("deselectedItem", {
          item: C
        }));
      }
    }
    t.selectionManager.selectionMode === "multiple" && (p.length === 0 || r === "all" || r.size > 1 || i.current === "all" || ((m = i.current) == null ? void 0 : m.size) > 1) && p.push(r === "all" ? s.format("selectedAll") : s.format("selectedCount", {
      count: r.size
    })), p.length > 0 && Va(p.join(" ")), i.current = r;
  }, [
    r,
    t.selectionManager.selectedKeys,
    t.selectionManager.isFocused,
    t.selectionManager.selectionBehavior,
    t.selectionManager.selectionMode,
    t.collection,
    n,
    s
  ]);
  tu(() => {
    if (t.selectionManager.isFocused) o();
    else {
      let c = requestAnimationFrame(o);
      return () => cancelAnimationFrame(c);
    }
  }, [
    r,
    t.selectionManager.isFocused
  ]);
}
function Ps(e, t) {
  let n = /* @__PURE__ */ new Set();
  if (e === "all" || t === "all") return n;
  for (let s of e.keys()) t.has(s) || n.add(s);
  return n;
}
function du(e, t) {
  let n = t == null ? void 0 : t.isDisabled, [s, r] = l.useState(!1);
  return Ya(() => {
    if (e != null && e.current && !n) {
      let i = () => {
        if (e.current) {
          let c = fn(e.current, {
            tabbable: !0
          });
          r(!!c.nextNode());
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
  }), n ? !1 : s;
}
function fu(e) {
  return e && e.__esModule ? e.default : e;
}
function hu(e) {
  let t = Un(fu(rs), "@react-aria/grid"), n = dr(), s = (n === "pointer" || n === "virtual" || n == null) && typeof window < "u" && "ontouchstart" in window, r = l.useMemo(() => {
    let o = e.selectionManager.selectionMode, c = e.selectionManager.selectionBehavior, u;
    return s && (u = t.format("longPressToSelect")), c === "replace" && o !== "none" && e.hasItemActions ? u : void 0;
  }, [
    e.selectionManager.selectionMode,
    e.selectionManager.selectionBehavior,
    e.hasItemActions,
    t,
    s
  ]);
  return fr(r);
}
function pu(e, t, n) {
  let { isVirtualized: s, keyboardDelegate: r, layoutDelegate: i, onAction: o, disallowTypeAhead: c, linkBehavior: u = "action", keyboardNavigationBehavior: x = "arrow", escapeKeyBehavior: p = "clearSelection", shouldSelectOnPressUp: m } = e;
  !e["aria-label"] && !e["aria-labelledby"] && console.warn("An aria-label or aria-labelledby prop is required for accessibility.");
  let { listProps: b } = qa({
    selectionManager: t.selectionManager,
    collection: t.collection,
    disabledKeys: t.disabledKeys,
    ref: n,
    keyboardDelegate: r,
    layoutDelegate: i,
    isVirtualized: s,
    selectOnFocus: t.selectionManager.selectionBehavior === "replace",
    shouldFocusWrap: e.shouldFocusWrap,
    linkBehavior: u,
    disallowTypeAhead: c,
    autoFocus: e.autoFocus,
    escapeKeyBehavior: p,
    UNSTABLE_focusOnEntry: e.UNSTABLE_focusOnEntry
  }), C = hr(e.id);
  ss.set(t, {
    id: C,
    onAction: o,
    linkBehavior: u,
    keyboardNavigationBehavior: x,
    shouldSelectOnPressUp: m
  });
  let v = hu({
    selectionManager: t.selectionManager,
    hasItemActions: !!o
  }), d = du(n, {
    isDisabled: t.collection.size !== 0
  }), h = Ct(e, {
    labelable: !0
  }), g = it(
    h,
    {
      role: "grid",
      id: C,
      "aria-multiselectable": t.selectionManager.selectionMode === "multiple" ? "true" : void 0
    },
    // If collection is empty, make sure the grid is tabbable unless there is a child tabbable element.
    t.collection.size === 0 ? {
      tabIndex: d ? -1 : 0
    } : b,
    v
  );
  return s && (g["aria-rowcount"] = t.collection.size, g["aria-colcount"] = 1), cu({}, t), {
    gridProps: g
  };
}
const Ns = {
  expand: {
    ltr: "ArrowRight",
    rtl: "ArrowLeft"
  },
  collapse: {
    ltr: "ArrowLeft",
    rtl: "ArrowRight"
  }
};
function mu(e, t, n) {
  var E, S, T, Z;
  let { node: s, isVirtualized: r, focusMode: i = "row", allowsArrowNavigation: o } = e, { direction: c } = pr(), { onAction: u, linkBehavior: x, keyboardNavigationBehavior: p, shouldSelectOnPressUp: m } = ss.get(t), b = Xa(), C = l.useRef(null), v = () => {
    if (n.current !== null) {
      if (i === "child") {
        if (ys(n.current) && n.current !== Qt(en(n.current))) return;
        let _ = fn(n.current, {
          tabbable: !0
        }).firstChild();
        if (_) {
          dt(_), mt(_, {
            containingElement: gt(_)
          });
          return;
        }
      }
      (C.current != null && s.key !== C.current || !ys(n.current)) && dt(n.current);
    }
  }, d = {}, h = e.hasChildItems, g = t.selectionManager.isLink(s.key);
  if (s != null && "expandedKeys" in t) {
    let k = (S = (E = t.collection).getChildren) == null ? void 0 : S.call(E, s.key);
    h = h || [
      ...k ?? []
    ].length > 1, u == null && !g && t.selectionManager.selectionMode === "none" && h && (u = () => t.toggleKey(s.key));
    let _ = h ? t.expandedKeys.has(s.key) : void 0, K = 1, te = s.index;
    if (s.level >= 0 && (s == null ? void 0 : s.parentKey) != null) {
      let q = t.collection.getItem(s.parentKey);
      if (q) {
        let H = gu(q, t.collection);
        K = [
          ...H
        ].filter((O) => O.type === "item").length, te > 0 && H[0].type !== "item" && (te -= 1);
      }
    } else K = [
      ...t.collection
    ].filter((q) => q.level === 0 && q.type === "item").length;
    d = {
      "aria-expanded": _,
      "aria-level": s.level + 1,
      "aria-posinset": te + 1,
      "aria-setsize": K
    };
  }
  let { itemProps: D, ...w } = Ua({
    selectionManager: t.selectionManager,
    key: s.key,
    ref: n,
    isVirtualized: r,
    shouldSelectOnPressUp: e.shouldSelectOnPressUp || m,
    onAction: u || (T = s.props) != null && T.onAction ? Ga((Z = s.props) == null ? void 0 : Z.onAction, u ? () => u(s.key) : void 0) : void 0,
    focus: v,
    linkBehavior: x
  }), B = (k) => {
    var te;
    let _ = Qt(en(n.current));
    if (!tn(k.currentTarget, Ot(k)) || !n.current || !_) return;
    let K = fn(n.current);
    if (K.currentNode = _, !zs(k, t, s, h, c, _, n.current, o))
      switch (k.key) {
        case "ArrowLeft":
          if (p === "arrow") {
            let q = c === "rtl" ? K.nextNode() : K.previousNode();
            if (q)
              k.preventDefault(), k.stopPropagation(), dt(q), mt(q, {
                containingElement: gt(n.current)
              });
            else if (k.preventDefault(), k.stopPropagation(), c === "rtl")
              dt(n.current), mt(n.current, {
                containingElement: gt(n.current)
              });
            else {
              K.currentNode = n.current;
              let H = Rs(K);
              H && (dt(H), mt(H, {
                containingElement: gt(n.current)
              }));
            }
          }
          break;
        case "ArrowRight":
          if (p === "arrow") {
            let q = c === "rtl" ? K.previousNode() : K.nextNode();
            if (q)
              k.preventDefault(), k.stopPropagation(), dt(q), mt(q, {
                containingElement: gt(n.current)
              });
            else if (k.preventDefault(), k.stopPropagation(), c === "ltr")
              dt(n.current), mt(n.current, {
                containingElement: gt(n.current)
              });
            else {
              K.currentNode = n.current;
              let H = Rs(K);
              H && (dt(H), mt(H, {
                containingElement: gt(n.current)
              }));
            }
          }
          break;
        case "ArrowUp":
        case "ArrowDown":
          !k.altKey && tn(n.current, Ot(k)) && (k.stopPropagation(), k.preventDefault(), (te = n.current.parentElement) == null || te.dispatchEvent(new KeyboardEvent(k.nativeEvent.type, k.nativeEvent)));
          break;
      }
  }, N = (k) => {
    if (C.current = s.key, Ot(k) !== n.current) {
      Za() || t.selectionManager.setFocusedKey(s.key);
      return;
    }
    i === "child" && k.relatedTarget && tn(n.current, k.relatedTarget) || requestAnimationFrame(() => {
      i === "child" && Qt(en(n.current)) === n.current && v();
    });
  }, M = (k) => {
    let _ = Qt(en(n.current));
    if (!(!tn(k.currentTarget, Ot(k)) || !n.current || !_)) {
      if (p === "tab") {
        if (Ot(k) !== n.current && k.key !== "Tab") {
          k.stopPropagation();
          return;
        }
        if (zs(k, t, s, h, c, _, n.current, o)) return;
      }
      switch (k.key) {
        case "Tab":
          if (p === "tab") {
            let K = fn(n.current, {
              tabbable: !0
            });
            K.currentNode = _, (k.shiftKey ? K.previousNode() : K.nextNode()) && k.stopPropagation();
          }
      }
    }
  }, j = mr(s.props), A = w.hasAction ? j : {}, L = it(D, A, {
    role: "row",
    onKeyDownCapture: p === "arrow" || o ? B : void 0,
    onFocus: N,
    // 'aria-label': [(node.textValue || undefined), rowAnnouncement].filter(Boolean).join(', '),
    "aria-label": s["aria-label"] || s.textValue || void 0,
    "aria-selected": t.selectionManager.canSelectItem(s.key) ? t.selectionManager.isSelected(s.key) : void 0,
    "aria-disabled": t.selectionManager.isDisabled(s.key) || void 0,
    "aria-labelledby": b && (s["aria-label"] || s.textValue) ? `${Bs(t, s.key)} ${b}` : void 0,
    id: Bs(t, s.key)
  });
  i === "child" && o && p === "tab" && (L.tabIndex = -1);
  let F = L.onKeyDown;
  if (L.onKeyDown = (k) => {
    M(k), k.isPropagationStopped() || F == null || F(k);
  }, r) {
    let { collection: k } = t, _ = [
      ...k
    ];
    L["aria-rowindex"] = _.find((K) => K.type === "section") ? [
      ...k.getKeys()
    ].filter((K) => {
      var te;
      return ((te = k.getItem(K)) == null ? void 0 : te.type) !== "section";
    }).findIndex((K) => K === s.key) + 1 : s.index + 1;
  }
  let z = {
    role: "gridcell",
    "aria-colindex": 1
  };
  return {
    rowProps: {
      ...it(L, d)
    },
    gridCellProps: z,
    descriptionProps: {
      id: b
    },
    ...w
  };
}
function zs(e, t, n, s, r, i, o, c) {
  var u;
  if (!("expandedKeys" in t) || !c && i !== o) return !1;
  if (e.key === Ns.expand[r] && t.selectionManager.focusedKey === n.key && s && !t.expandedKeys.has(n.key))
    return t.toggleKey(n.key), e.stopPropagation(), !0;
  if (e.key === Ns.collapse[r] && t.selectionManager.focusedKey === n.key) {
    if (s && t.expandedKeys.has(n.key))
      return t.toggleKey(n.key), e.stopPropagation(), !0;
    if (!t.expandedKeys.has(n.key) && n.parentKey && ((u = t.collection.getItem(n.parentKey)) == null ? void 0 : u.type) === "item")
      return t.selectionManager.setFocusedKey(n.parentKey), e.stopPropagation(), !0;
  }
  return !1;
}
function Rs(e) {
  let t = null, n = null;
  do
    n = e.lastChild(), n && (t = n);
  while (n);
  return t;
}
function gu(e, t) {
  var o;
  let n = (o = t.getChildren) == null ? void 0 : o.call(t, e.key), s = n ? Array.from(n) : [], r = s.length > 0 ? s[0] : null, i = [];
  for (; r; )
    i.push(r), r = r.nextKey != null ? t.getItem(r.nextKey) : null;
  return i;
}
const Do = /* @__PURE__ */ new WeakMap();
function bu(e, t, n) {
  let { direction: s } = pr(), r = e.keyboardDelegate || new Ja({
    collection: t.collection,
    ref: n,
    orientation: "horizontal",
    direction: s,
    disabledKeys: t.disabledKeys,
    disabledBehavior: t.selectionManager.disabledBehavior
  }), { labelProps: i, fieldProps: o, descriptionProps: c, errorMessageProps: u } = Qa({
    ...e,
    labelElementType: "span"
  }), { gridProps: x } = pu({
    ...e,
    ...o,
    keyboardDelegate: r,
    shouldFocusWrap: !0,
    linkBehavior: "override",
    keyboardNavigationBehavior: "tab"
  }, t, n), [p, m] = l.useState(!1), { focusWithinProps: b } = ei({
    onFocusWithinChange: m
  }), C = Ct(e), v = l.useRef(t.collection.size);
  return l.useEffect(() => {
    n.current && v.current > 0 && t.collection.size === 0 && p && n.current.focus(), v.current = t.collection.size;
  }, [
    t.collection.size,
    p,
    n
  ]), Do.set(t, {
    onRemove: e.onRemove
  }), {
    gridProps: it(x, C, {
      role: t.collection.size ? "grid" : "group",
      "aria-atomic": !1,
      "aria-relevant": "additions",
      "aria-live": p ? "polite" : "off",
      ...b,
      ...o
    }),
    labelProps: i,
    descriptionProps: c,
    errorMessageProps: u
  };
}
var wo = {};
wo = {
  removeButtonLabel: "إزالة",
  removeDescription: "اضغط على مفتاح DELETE لإزالة علامة."
};
var $o = {};
$o = {
  removeButtonLabel: "Премахване",
  removeDescription: "Натиснете Delete, за да премахнете маркера."
};
var Co = {};
Co = {
  removeButtonLabel: "Odebrat",
  removeDescription: "Stisknutím klávesy Delete odeberete značku."
};
var So = {};
So = {
  removeButtonLabel: "Fjern",
  removeDescription: "Tryk på Slet for at fjerne tag."
};
var Eo = {};
Eo = {
  removeButtonLabel: "Entfernen",
  removeDescription: "Auf „Löschen“ drücken, um das Tag zu entfernen."
};
var jo = {};
jo = {
  removeButtonLabel: "Κατάργηση",
  removeDescription: "Πατήστε Διαγραφή για να καταργήσετε την ετικέτα."
};
var ko = {};
ko = {
  removeDescription: "Press Delete to remove tag.",
  removeButtonLabel: "Remove"
};
var Bo = {};
Bo = {
  removeButtonLabel: "Quitar",
  removeDescription: "Pulse Eliminar para quitar la etiqueta."
};
var Po = {};
Po = {
  removeButtonLabel: "Eemalda",
  removeDescription: "Sildi eemaldamiseks vajutage kustutusklahvi Delete."
};
var No = {};
No = {
  removeButtonLabel: "Poista",
  removeDescription: "Poista tunniste painamalla Poista-painiketta."
};
var zo = {};
zo = {
  removeButtonLabel: "Supprimer",
  removeDescription: "Appuyez sur Supprimer pour supprimer l’étiquette."
};
var Ro = {};
Ro = {
  removeButtonLabel: "הסר",
  removeDescription: "לחץ על מחק כדי להסיר תג."
};
var Mo = {};
Mo = {
  removeButtonLabel: "Ukloni",
  removeDescription: "Pritisnite Delete za uklanjanje oznake."
};
var Ao = {};
Ao = {
  removeButtonLabel: "Eltávolítás",
  removeDescription: "Nyomja meg a Delete billentyűt a címke eltávolításához."
};
var Oo = {};
Oo = {
  removeButtonLabel: "Rimuovi",
  removeDescription: "Premi Elimina per rimuovere il tag."
};
var To = {};
To = {
  removeButtonLabel: "削除",
  removeDescription: "タグを削除するには、Delete キーを押します。"
};
var _o = {};
_o = {
  removeButtonLabel: "제거",
  removeDescription: "태그를 제거하려면 Delete 키를 누르십시오."
};
var Io = {};
Io = {
  removeButtonLabel: "Pašalinti",
  removeDescription: "Norėdami pašalinti žymą, paspauskite „Delete“ klavišą."
};
var Lo = {};
Lo = {
  removeButtonLabel: "Noņemt",
  removeDescription: "Nospiediet Delete [Dzēst], lai noņemtu tagu."
};
var Fo = {};
Fo = {
  removeButtonLabel: "Fjern",
  removeDescription: "Trykk på Slett for å fjerne taggen."
};
var Ho = {};
Ho = {
  removeButtonLabel: "Verwijderen",
  removeDescription: "Druk op Verwijderen om de tag te verwijderen."
};
var Wo = {};
Wo = {
  removeButtonLabel: "Usuń",
  removeDescription: "Naciśnij Usuń, aby usunąć znacznik."
};
var Ko = {};
Ko = {
  removeButtonLabel: "Remover",
  removeDescription: "Pressione Delete para remover a tag."
};
var Vo = {};
Vo = {
  removeButtonLabel: "Eliminar",
  removeDescription: "Prima Delete para eliminar a tag."
};
var Yo = {};
Yo = {
  removeButtonLabel: "Îndepărtaţi",
  removeDescription: "Apăsați pe Delete (Ștergere) pentru a elimina eticheta."
};
var qo = {};
qo = {
  removeButtonLabel: "Удалить",
  removeDescription: "Нажмите DELETE, чтобы удалить тег."
};
var Xo = {};
Xo = {
  removeButtonLabel: "Odstrániť",
  removeDescription: "Ak chcete odstrániť značku, stlačte kláves Delete."
};
var Uo = {};
Uo = {
  removeButtonLabel: "Odstrani",
  removeDescription: "Pritisnite Delete, da odstranite oznako."
};
var Go = {};
Go = {
  removeButtonLabel: "Ukloni",
  removeDescription: "Pritisnite Obriši da biste uklonili oznaku."
};
var Zo = {};
Zo = {
  removeButtonLabel: "Ta bort",
  removeDescription: "Tryck på Radera för att ta bort taggen."
};
var Jo = {};
Jo = {
  removeButtonLabel: "Kaldır",
  removeDescription: "Etiketi kaldırmak için Sil tuşuna basın."
};
var Qo = {};
Qo = {
  removeButtonLabel: "Вилучити",
  removeDescription: "Натисніть Delete, щоб вилучити тег."
};
var ea = {};
ea = {
  removeButtonLabel: "删除",
  removeDescription: "按下“删除”以删除标记。"
};
var ta = {};
ta = {
  removeButtonLabel: "移除",
  removeDescription: "按 Delete 鍵以移除標記。"
};
var na = {};
na = {
  "ar-AE": wo,
  "bg-BG": $o,
  "cs-CZ": Co,
  "da-DK": So,
  "de-DE": Eo,
  "el-GR": jo,
  "en-US": ko,
  "es-ES": Bo,
  "et-EE": Po,
  "fi-FI": No,
  "fr-FR": zo,
  "he-IL": Ro,
  "hr-HR": Mo,
  "hu-HU": Ao,
  "it-IT": Oo,
  "ja-JP": To,
  "ko-KR": _o,
  "lt-LT": Io,
  "lv-LV": Lo,
  "nb-NO": Fo,
  "nl-NL": Ho,
  "pl-PL": Wo,
  "pt-BR": Ko,
  "pt-PT": Vo,
  "ro-RO": Yo,
  "ru-RU": qo,
  "sk-SK": Xo,
  "sl-SI": Uo,
  "sr-SP": Go,
  "sv-SE": Zo,
  "tr-TR": Jo,
  "uk-UA": Qo,
  "zh-CN": ea,
  "zh-TW": ta
};
function xu(e) {
  return e && e.__esModule ? e.default : e;
}
function vu(e, t, n) {
  let { item: s } = e, r = Un(xu(na), "@react-aria/tag"), i = hr(), { onRemove: o } = Do.get(t) || {}, { rowProps: c, gridCellProps: u, ...x } = mu({
    node: s
  }, t, n), { descriptionProps: p, ...m } = x, b = t.disabledKeys.has(s.key) || s.props.isDisabled, { keyboardProps: C } = ti({
    isDisabled: b,
    shortcuts: {
      Delete: () => {
        t.selectionManager.isSelected(s.key) ? o == null || o(new Set(t.selectionManager.selectedKeys)) : o == null || o(/* @__PURE__ */ new Set([
          s.key
        ]));
      },
      Backspace: () => {
        t.selectionManager.isSelected(s.key) ? o == null || o(new Set(t.selectionManager.selectedKeys)) : o == null || o(/* @__PURE__ */ new Set([
          s.key
        ]));
      }
    },
    allowRepeats: !0
  }), v = dr();
  v === "virtual" && typeof window < "u" && "ontouchstart" in window && (v = "pointer");
  let d = o && (v === "keyboard" || v === "virtual") ? r.format("removeDescription") : "", h = fr(d), g = s.key === t.selectionManager.focusedKey, D = t.selectionManager.focusedKey != null, w = -1;
  !b && (g || !D) && (w = 0);
  let B = Ct(s.props), N = mr(s.props), { focusableProps: M } = ni({
    ...s.props,
    isDisabled: b
  }, n);
  return {
    removeButtonProps: {
      "aria-label": r.format("removeButtonLabel"),
      "aria-labelledby": `${i} ${c.id}`,
      isDisabled: b,
      id: i,
      onPress: () => o ? o(/* @__PURE__ */ new Set([
        s.key
      ])) : null
    },
    rowProps: it(M, c, B, N, {
      tabIndex: w,
      ...o ? C : {},
      "aria-describedby": h["aria-describedby"]
    }),
    gridCellProps: it(u, {
      "aria-errormessage": e["aria-errormessage"],
      "aria-label": e["aria-label"]
    }),
    ...m,
    allowsRemoving: !!o
  };
}
const yu = /* @__PURE__ */ l.createContext(null), sa = /* @__PURE__ */ l.createContext(null), Du = /* @__PURE__ */ l.forwardRef(function(t, n) {
  return [t, n] = Gn(t, n, yu), /* @__PURE__ */ fe.createElement(Rt.Provider, {
    value: null
  }, /* @__PURE__ */ fe.createElement(si, {
    content: t.children
  }, (s) => /* @__PURE__ */ fe.createElement(wu, {
    props: t,
    forwardedRef: n,
    collection: s
  })));
});
function wu({ props: e, forwardedRef: t, collection: n }) {
  let s = l.useRef(null), { id: r, ...i } = e;
  [i, s] = Gn(i, s, di);
  let { filter: o, shouldUseVirtualFocus: c, ...u } = i, [x, p] = fi(!e["aria-label"] && !e["aria-labelledby"]), m = ru({
    ...u,
    children: void 0,
    collection: n
  }), b = ou(m, o), C = Ct(i, {
    global: !0
  }), v = Object.fromEntries(Object.entries(C).map(([w, B]) => [
    w,
    w === "id" ? B : void 0
  ])), { gridProps: d, labelProps: h, descriptionProps: g, errorMessageProps: D } = bu({
    ...u,
    ...v,
    label: p
  }, b, s);
  return /* @__PURE__ */ fe.createElement(yn.div, {
    render: e.render,
    ...C,
    id: r,
    ref: t,
    slot: e.slot || void 0,
    className: e.className ?? "react-aria-TagGroup",
    style: e.style
  }, /* @__PURE__ */ fe.createElement(br, {
    values: [
      [
        hi,
        {
          ...h,
          elementType: "span",
          ref: x
        }
      ],
      [
        sa,
        {
          ...d,
          ref: s
        }
      ],
      [
        Rt,
        b
      ],
      [
        pi,
        {
          slots: {
            description: g,
            errorMessage: D
          }
        }
      ]
    ]
  }, e.children));
}
const $u = /* @__PURE__ */ l.forwardRef(function(t, n) {
  return l.useContext(Rt) ? /* @__PURE__ */ fe.createElement(Cu, {
    props: t,
    forwardedRef: n
  }) : /* @__PURE__ */ fe.createElement(ri, t);
});
function Cu({ props: e, forwardedRef: t }) {
  let n = l.useContext(Rt), { CollectionRoot: s } = l.useContext(xr), [r, i] = Gn({}, t, sa), { focusProps: o, isFocused: c, isFocusVisible: u } = gr(), x = {
    isEmpty: n.collection.size === 0,
    isFocused: c,
    isFocusVisible: u,
    state: n
  }, p = Xn({
    ...e,
    children: void 0,
    defaultClassName: "react-aria-TagList",
    values: x
  }), m = mi(n.selectionManager.focusedKey), b = Ct(e, {
    global: !0
  });
  return /* @__PURE__ */ fe.createElement(yn.div, {
    ...it(b, p, r, o),
    ref: i,
    "data-empty": n.collection.size === 0 || void 0,
    "data-focused": c || void 0,
    "data-focus-visible": u || void 0
  }, /* @__PURE__ */ fe.createElement(gi, null, n.collection.size === 0 && e.renderEmptyState ? e.renderEmptyState(x) : /* @__PURE__ */ fe.createElement(s, {
    collection: n.collection,
    persistedKeys: m
  })));
}
const Su = /* @__PURE__ */ cr(oi, (e, t, n) => {
  let s = l.useContext(Rt), r = ai(t), { focusProps: i, isFocusVisible: o } = gr({
    within: !1
  }), { rowProps: c, gridCellProps: u, removeButtonProps: x, ...p } = vu({
    item: n
  }, s, r), { hoverProps: m, isHovered: b } = ii({
    isDisabled: !p.allowsSelection && !p.hasAction,
    onHoverStart: n.props.onHoverStart,
    onHoverChange: n.props.onHoverChange,
    onHoverEnd: n.props.onHoverEnd
  }), C = Xn({
    ...e,
    id: void 0,
    children: n.rendered,
    defaultClassName: "react-aria-Tag",
    values: {
      ...p,
      isFocusVisible: o,
      isHovered: b,
      selectionMode: s.selectionManager.selectionMode,
      selectionBehavior: s.selectionManager.selectionBehavior
    }
  });
  l.useEffect(() => {
    n.textValue;
  }, [
    n.textValue
  ]);
  let v = Ct(e, {
    global: !0
  });
  return delete v.id, delete v.onClick, /* @__PURE__ */ fe.createElement(yn.div, {
    ref: r,
    ...it(v, C, c, i, m),
    "data-selected": p.isSelected || void 0,
    "data-disabled": p.isDisabled || void 0,
    "data-hovered": b || void 0,
    "data-focused": p.isFocused || void 0,
    "data-focus-visible": o || void 0,
    "data-pressed": p.isPressed || void 0,
    "data-allows-removing": p.allowsRemoving || void 0,
    "data-selection-mode": s.selectionManager.selectionMode === "none" ? void 0 : s.selectionManager.selectionMode
  }, /* @__PURE__ */ fe.createElement("div", {
    ...u,
    style: {
      display: "contents"
    }
  }, /* @__PURE__ */ fe.createElement(br, {
    values: [
      [
        li,
        {
          slots: {
            remove: x
          }
        }
      ],
      [
        xr,
        ui
      ],
      [
        ci,
        {
          isSelected: p.isSelected
        }
      ]
    ]
  }, C.children)));
}), Eu = (e, t) => {
  var i;
  const n = [], s = (i = l.Children.map(e, (o) => /* @__PURE__ */ l.isValidElement(o) && o.type === t ? (n.push(o), null) : o)) == null ? void 0 : i.filter(Boolean), r = n.length > 0 ? n : void 0;
  return [s, r];
}, os = /* @__PURE__ */ l.createContext({}), Kn = ({
  children: e,
  className: t,
  size: n,
  variant: s,
  ...r
}) => {
  const i = l.useMemo(() => nu(), []), o = l.useMemo(() => ({
    slots: i,
    size: n,
    variant: s
  }), [i, n, s]);
  return /* @__PURE__ */ a.jsx(iu, {
    children: /* @__PURE__ */ a.jsx(os, {
      value: o,
      children: /* @__PURE__ */ a.jsx(Du, {
        className: i.base({
          className: t
        }),
        "data-slot": "tag-group",
        ...r,
        children: e
      })
    })
  });
};
Kn.displayName = "HeroUI.TagGroup";
const ra = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: s
  } = l.use(os);
  return /* @__PURE__ */ a.jsx($u, {
    className: Zn(t, s == null ? void 0 : s.list()),
    "data-slot": "tag-group-list",
    ...n,
    children: e
  });
};
ra.displayName = "HeroUI.TagGroup.List";
const Ms = Object.assign(Kn, {
  Root: Kn,
  List: ra
}), oa = /* @__PURE__ */ l.createContext({}), Vn = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    size: s,
    variant: r
  } = l.use(os), i = l.useMemo(() => su({
    size: s,
    variant: r
  }), [s, r]), o = l.useMemo(() => {
    if (typeof e == "string")
      return e;
    if (typeof e == "object")
      return l.Children.toArray(e).filter((p) => typeof p == "string").at(0);
  }, [e]), [c, u] = l.useMemo(() => typeof e == "function" ? [e, void 0] : Eu(e, gn), [e]), x = l.useMemo(() => ({
    slots: i
  }), [i]);
  return /* @__PURE__ */ a.jsx(Su, {
    className: Zn(t, i.base()),
    "data-slot": "tag",
    textValue: o,
    ...n,
    children: (p) => /* @__PURE__ */ a.jsx(oa, {
      value: x,
      children: typeof e == "function" ? e(p) : /* @__PURE__ */ a.jsxs(a.Fragment, {
        children: [c, !!p.allowsRemoving && (u && u.length > 0 ? u : /* @__PURE__ */ a.jsx(gn, {}))]
      })
    })
  });
};
Vn.displayName = "HeroUI.Tag";
const gn = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: s
  } = l.use(oa);
  return /* @__PURE__ */ a.jsx(bi, {
    "aria-label": "Remove tag",
    className: Zn(t, s == null ? void 0 : s.removeButton()),
    "data-slot": "tag-remove-button",
    slot: "remove",
    ...n,
    children: e
  });
};
gn.displayName = "HeroUI.Tag.RemoveButton";
const ju = Object.assign(Vn, {
  Root: Vn,
  RemoveButton: gn
}), ku = [
  ["path", { d: "M17.25 3V10.5M21 6.75L13.5 6.75", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], Bu = /* @__PURE__ */ new Set(["light", "switch", "input_boolean", "climate", "fan", "cover", "lock", "media_player", "vacuum", "sensor", "binary_sensor"]);
function Pu({
  isOpen: e,
  onOpenChange: t,
  widgets: n,
  hidden: s,
  sections: r = [],
  pinnedIds: i = [],
  onAdd: o,
  onPinCard: c
}) {
  var F;
  const [u, x] = l.useState("widgets"), [p, m] = l.useState(""), [b, C] = l.useState(""), v = Ye((z) => z.resolvedEntities), d = Ye((z) => z.resolvedAreas), h = l.useMemo(() => {
    var E;
    if (b && r.some((S) => S.id === b)) return b;
    const z = r.find((S) => S.id.startsWith("custom:"));
    return (z == null ? void 0 : z.id) ?? ((E = r[0]) == null ? void 0 : E.id) ?? "rooms";
  }, [b, r]), g = l.useMemo(() => new Set(i), [i]), D = p.trim().toLowerCase(), w = l.useMemo(
    () => dl.map((z) => ({
      section: z,
      items: n.filter((E) => E.section === z)
    })).filter((z) => z.items.length > 0),
    [n]
  ), B = l.useMemo(() => {
    const z = Object.values(v).filter((S) => !S.hidden && Bu.has(S.domain));
    return (D ? z.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(D)) : z).sort((S, T) => S.name.localeCompare(T.name)).slice(0, 60);
  }, [v, D]), N = l.useMemo(() => {
    const z = Object.values(v).filter((S) => !S.hidden && (S.domain === "scene" || S.domain === "script" || S.domain === "button"));
    return (D ? z.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(D)) : z).sort((S, T) => S.name.localeCompare(T.name)).slice(0, 60);
  }, [v, D]), M = l.useMemo(() => {
    const z = Object.values(v).filter((S) => !S.hidden && S.domain === "camera");
    return (D ? z.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(D)) : z).sort((S, T) => S.name.localeCompare(T.name));
  }, [v, D]), j = l.useMemo(() => (D ? d.filter((E) => `${E.name} ${E.area_id}`.toLowerCase().includes(D)) : d).slice(0, 60), [d, D]), A = ((F = r.find((z) => z.id === h)) == null ? void 0 : F.title) ?? "Overview", L = (z, E, S, T) => {
    const Z = g.has(z);
    return /* @__PURE__ */ a.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
      /* @__PURE__ */ a.jsx("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ a.jsx(X, { icon: T, size: 16 }) }),
      /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
        /* @__PURE__ */ a.jsx("span", { className: "truncate text-sm font-medium", children: E }),
        /* @__PURE__ */ a.jsx("span", { className: "truncate text-[11px] text-muted", children: S })
      ] }),
      Z ? /* @__PURE__ */ a.jsxs("span", { className: "inline-flex shrink-0 items-center gap-1 text-xs text-muted", children: [
        /* @__PURE__ */ a.jsx(X, { icon: Fn, size: 14, className: "text-success" }),
        "Pinned"
      ] }) : /* @__PURE__ */ a.jsxs(
        we,
        {
          size: "sm",
          variant: "tertiary",
          className: "pro-touch-44 shrink-0",
          isDisabled: !c,
          "aria-label": `Pin ${E}`,
          onPress: () => c == null ? void 0 : c(z, h),
          children: [
            /* @__PURE__ */ a.jsx(X, { icon: Dt, size: 14 }),
            "Pin"
          ]
        }
      )
    ] }, z);
  };
  return /* @__PURE__ */ a.jsx(vr, { isOpen: e, onOpenChange: t, title: "Add to Overview", subtitle: `${s.length} hidden widgets · ${i.length} pinned cards`, icon: Dt, page: "overview", size: "lg", children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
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
      /* @__PURE__ */ a.jsx(Wn, { "aria-label": "Search items", value: p, onChange: m, className: "min-w-[180px] flex-1", children: /* @__PURE__ */ a.jsxs(vt, { fullWidth: !0, variant: "secondary", children: [
        /* @__PURE__ */ a.jsx(vt.Prefix, { children: /* @__PURE__ */ a.jsx(X, { icon: xi, size: 15, className: "text-muted" }) }),
        /* @__PURE__ */ a.jsx(vt.Input, { placeholder: "Filter by name or entity ID…" })
      ] }) }),
      r.length > 0 ? /* @__PURE__ */ a.jsxs(ie, { children: [
        /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "secondary", className: "h-10 gap-1.5 text-xs", children: [
          /* @__PURE__ */ a.jsxs("span", { children: [
            "Section: ",
            A
          ] }),
          /* @__PURE__ */ a.jsx(X, { icon: Ln, size: 13 })
        ] }),
        /* @__PURE__ */ a.jsx(ie.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-48 overflow-y-auto", children: /* @__PURE__ */ a.jsx(ie.Menu, { "aria-label": "Target section", onAction: (z) => C(String(z)), children: r.map((z) => /* @__PURE__ */ a.jsx(ie.Item, { id: z.id, textValue: z.title, children: /* @__PURE__ */ a.jsx(We, { children: z.title }) }, z.id)) }) })
      ] }) : null
    ] }) : null,
    u === "widgets" ? w.map(({ section: z, items: E }) => /* @__PURE__ */ a.jsxs("section", { "aria-label": pn[z], className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ a.jsx("h3", { className: "px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: pn[z] }),
      /* @__PURE__ */ a.jsx("ul", { className: "flex flex-col gap-1.5", children: E.map((S) => {
        const T = s.includes(S.id);
        return /* @__PURE__ */ a.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
          /* @__PURE__ */ a.jsx("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ a.jsx(X, { icon: S.icon, size: 16 }) }),
          /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-medium", children: S.title }),
          T ? /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "tertiary", className: "pro-touch-44", "aria-label": `Add ${S.title}`, onPress: () => o(S), children: [
            /* @__PURE__ */ a.jsx(X, { icon: Dt, size: 14 }),
            "Add"
          ] }) : /* @__PURE__ */ a.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted", children: [
            /* @__PURE__ */ a.jsx(X, { icon: Fn, size: 14, className: "text-success" }),
            "On the page"
          ] })
        ] }, S.id);
      }) })
    ] }, z)) : u === "entities" ? /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      B.map((z) => L(`entity:${z.entity_id}`, z.name || z.entity_id, z.entity_id, Kl)),
      B.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching entities." }) : null
    ] }) : u === "rooms" ? /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      j.map((z) => {
        var E;
        return L(`room:${z.area_id}`, z.name, `${((E = z.entities) == null ? void 0 : E.length) ?? 0} entities`, yr);
      }),
      j.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching rooms." }) : null
    ] }) : u === "scenes" ? /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      N.map(
        (z) => L(`${z.domain === "script" ? "script" : "scene"}:${z.entity_id}`, z.name || z.entity_id, z.entity_id, vi)
      ),
      N.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching scenes or scripts." }) : null
    ] }) : /* @__PURE__ */ a.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      M.map((z) => L(`camera:${z.entity_id}`, z.name || z.entity_id, z.entity_id, Vl)),
      M.length === 0 ? /* @__PURE__ */ a.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching cameras." }) : null
    ] })
  ] }) });
}
function Nu({ isEditing: e, isDirty: t, hiddenCount: n, onBegin: s, onAddWidgets: r, onReset: i, onCancel: o, onSave: c }) {
  return e ? /* @__PURE__ */ a.jsxs("div", { role: "toolbar", "aria-label": "Customize Overview", className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "tertiary", onPress: r, children: [
      /* @__PURE__ */ a.jsx(X, { icon: Dt, size: 16 }),
      "Add widgets",
      n > 0 ? ` (${n})` : ""
    ] }),
    /* @__PURE__ */ a.jsx(we, { size: "sm", variant: "ghost", onPress: i, children: "Reset" }),
    /* @__PURE__ */ a.jsx(we, { size: "sm", variant: "ghost", onPress: o, children: "Cancel" }),
    /* @__PURE__ */ a.jsx(we, { size: "sm", variant: "primary", onPress: c, isDisabled: !t, children: "Save" })
  ] }) : /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "tertiary", onPress: s, children: [
    /* @__PURE__ */ a.jsx(X, { icon: fl, size: 16 }),
    "Customize"
  ] });
}
const zu = [
  { id: "all_and_tab", label: "All + Tab" },
  { id: "tab_only", label: "Tab only" },
  { id: "hidden", label: "Hidden" }
];
function Ru({
  isOpen: e,
  onOpenChange: t,
  layout: n,
  device: s,
  widgets: r,
  renameTargetId: i,
  onClearRenameTarget: o,
  onUpdateLayout: c
}) {
  var B, N, M;
  const [u, x] = l.useState(""), [p, m] = l.useState(""), b = ns[s];
  l.useEffect(() => {
    i && m(wt(n, i));
  }, [i, n]);
  const C = () => {
    const j = u.trim();
    j && (c((A) => pl(A, j).layout), x(""));
  }, v = () => {
    if (!i) return;
    const j = p.trim();
    j && c((A) => hl(A, i, j)), o == null || o();
  }, d = n.sectionOrder.filter(
    (j) => Pt(n, j) !== "hidden" && ((n.items[j] ?? []).some((A) => !n.hidden.includes(A.i)) || kt(n, j))
  ), h = [
    { id: "all", label: "All" },
    ...d.map((j) => ({ id: j, label: wt(n, j) }))
  ], g = ((B = n.header) == null ? void 0 : B.showAttentionPills) ?? !0, D = ((N = n.header) == null ? void 0 : N.showTabs) ?? !0, w = (M = n.header) != null && M.defaultTab && h.some((j) => {
    var A;
    return j.id === ((A = n.header) == null ? void 0 : A.defaultTab);
  }) ? n.header.defaultTab : "all";
  return /* @__PURE__ */ a.jsx(
    vr,
    {
      isOpen: e,
      onOpenChange: (j) => {
        j || o == null || o(), t(j);
      },
      title: "Sections & header",
      subtitle: "Applies to draft — tap Save to keep",
      icon: Tr,
      page: "overview",
      size: "lg",
      children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-5", children: [
        i && kt(n, i) ? /* @__PURE__ */ a.jsxs("section", { "aria-label": "Rename section", className: "flex flex-col gap-2 rounded-2xl bg-default/40 p-3", children: [
          /* @__PURE__ */ a.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Rename custom section" }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ a.jsx(Wn, { "aria-label": "Section name", value: p, onChange: m, className: "min-w-0 flex-1", children: /* @__PURE__ */ a.jsx(vt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ a.jsx(
              vt.Input,
              {
                placeholder: "Section name",
                onKeyDown: (j) => {
                  j.key === "Enter" && v();
                }
              }
            ) }) }),
            /* @__PURE__ */ a.jsx(we, { size: "sm", variant: "primary", onPress: v, className: "h-10 px-3 text-xs", children: "Rename" })
          ] })
        ] }) : null,
        /* @__PURE__ */ a.jsxs("section", { "aria-label": "Create custom section", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ a.jsx("h3", { className: "text-xs font-semibold text-muted", children: "New custom section" }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ a.jsx(Wn, { "aria-label": "New section title", value: u, onChange: x, className: "min-w-0 flex-1", children: /* @__PURE__ */ a.jsx(vt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ a.jsx(
              vt.Input,
              {
                placeholder: "e.g. Quick Controls, Downstairs, Morning…",
                onKeyDown: (j) => {
                  j.key === "Enter" && C();
                }
              }
            ) }) }),
            /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "secondary", onPress: C, isDisabled: !u.trim(), className: "h-10 gap-1 px-3 text-xs", children: [
              /* @__PURE__ */ a.jsx(X, { icon: Dt, size: 14 }),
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
                onChange: () => c((j) => jn(j, { showAttentionPills: !g })),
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
                isSelected: D,
                onChange: () => c((j) => jn(j, { showTabs: !D })),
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
                value: w,
                onChange: (j) => c((A) => jn(A, { defaultTab: j })),
                options: h
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a.jsxs("section", { "aria-label": "Section visibility", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ a.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Section visibility" }),
          n.sectionOrder.map((j) => {
            const A = kt(n, j), L = Pt(n, j);
            if ((n.items[j] ?? []).filter((E) => !n.hidden.includes(E.i)).length === 0 && !A) return null;
            const z = wt(n, j);
            return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-xl bg-default/40 px-3 py-2", children: [
              /* @__PURE__ */ a.jsxs("span", { className: "min-w-0 flex-1 truncate text-sm font-medium", children: [
                z,
                A ? /* @__PURE__ */ a.jsx("span", { className: "ml-1.5 text-xs font-normal text-muted", children: "(custom)" }) : null
              ] }),
              /* @__PURE__ */ a.jsx(
                In,
                {
                  label: `${z} visibility`,
                  value: L,
                  onChange: (E) => c((S) => Er(S, j, E)),
                  options: zu
                }
              ),
              A ? /* @__PURE__ */ a.jsx(
                we,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: "ghost",
                  "aria-label": `Delete ${z}`,
                  onPress: () => c((E) => kr(E, j, r, b)),
                  className: "size-8 min-w-0 text-danger",
                  children: /* @__PURE__ */ a.jsx(X, { icon: jr, size: 15 })
                }
              ) : null
            ] }, j);
          })
        ] })
      ] })
    }
  );
}
const As = () => new URLSearchParams(window.location.search).get("tab");
function Mu() {
  const [e, t] = l.useState(As);
  l.useEffect(() => {
    const s = () => t(As());
    return window.addEventListener("popstate", s), () => window.removeEventListener("popstate", s);
  }, []);
  const n = l.useCallback((s) => {
    const r = new URL(window.location.href);
    s === "all" ? r.searchParams.delete("tab") : r.searchParams.set("tab", s), window.history.replaceState(window.history.state, "", `${r.pathname}${r.search}${r.hash}`), t(s === "all" ? null : s);
  }, []);
  return [e, n];
}
const qt = Dr((e) => ({
  byId: {},
  report: (t, n) => e((s) => {
    var i, o, c, u;
    const r = s.byId[t];
    return r && r.count === n.count && ((i = r.attention) == null ? void 0 : i.label) === ((o = n.attention) == null ? void 0 : o.label) && ((c = r.attention) == null ? void 0 : c.tone) === ((u = n.attention) == null ? void 0 : u.tone) ? s : { byId: { ...s.byId, [t]: n } };
  }),
  drop: (t) => e((n) => {
    if (!(t in n.byId)) return n;
    const s = { ...n.byId };
    return delete s[t], { byId: s };
  })
}));
function aa(e, t) {
  var x, p;
  const n = !!(e.count || e.attention), s = ((x = e.count) == null ? void 0 : x.call(e, t)) ?? 0, r = ((p = e.attention) == null ? void 0 : p.call(e, t)) ?? null, i = qt((m) => m.report), o = qt((m) => m.drop), c = r == null ? void 0 : r.label, u = r == null ? void 0 : r.tone;
  l.useEffect(() => {
    n && i(e.id, { count: s, attention: c && u ? { label: c, tone: u } : null });
  }, [n, i, e.id, s, c, u]), l.useEffect(() => n ? () => o(e.id) : void 0, [n, o, e.id]);
}
const Au = (e, t) => e === "danger" || t === "danger" ? "danger" : e ?? t;
function Ou(e, t, n) {
  const s = e.map(({ section: r, items: i }) => {
    var x;
    let o = 0, c = null;
    for (const { i: p } of i) {
      const m = t[p];
      m && (o += Math.max(0, Math.round(m.count || 0)), c = Au(c, ((x = m.attention) == null ? void 0 : x.tone) ?? null));
    }
    const u = (n == null ? void 0 : n[r]) ?? pn[r] ?? String(r);
    return { id: r, label: u, count: o, tone: c };
  });
  return [{ id: "all", label: "All", count: 0, tone: null }, ...s];
}
function Tu(e, t) {
  var s;
  const n = [];
  for (const { section: r, items: i } of e)
    for (const { i: o } of i) {
      const c = (s = t[o]) == null ? void 0 : s.attention;
      c && n.push({ widgetId: o, section: r, label: c.label, tone: c.tone });
    }
  return n.map((r, i) => ({ p: r, idx: i })).sort((r, i) => +(i.p.tone === "danger") - +(r.p.tone === "danger") || r.idx - i.idx).map(({ p: r }) => r);
}
function _u(e, t) {
  var n;
  return ((n = t.find((s) => s.section === e)) == null ? void 0 : n.section) ?? "all";
}
function Iu(e, t, n) {
  return t === "all" ? !n.includes(e) : e === t;
}
const Lu = {
  all_and_tab: null,
  tab_only: "Tab only",
  hidden: "Hidden"
};
function Fu({
  id: e,
  title: t,
  count: n,
  span: s,
  isEditing: r,
  isCollapsed: i,
  isFirst: o,
  isLast: c,
  visibility: u = "all_and_tab",
  isCustom: x = !1,
  hasVisibilityRules: p = !1,
  onToggleCollapsed: m,
  onMove: b,
  onSetVisibility: C,
  onEditVisibility: v,
  onRename: d,
  onDelete: h,
  onOpenTab: g,
  children: D
}) {
  const w = t ?? pn[e] ?? String(e), B = Lu[u], N = { gridColumn: `span ${s} / span ${s}` };
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": `${w} section`, className: "flex min-w-0 flex-col gap-2", style: N, children: [
    /* @__PURE__ */ a.jsxs("header", { className: "flex min-h-9 items-center gap-1", children: [
      /* @__PURE__ */ a.jsxs(
        we,
        {
          variant: "ghost",
          size: "sm",
          className: "gap-1.5 px-1.5 text-sm font-semibold",
          "aria-expanded": !i,
          "aria-label": `${w} section, ${n} ${n === 1 ? "widget" : "widgets"}. ${i ? "Expand" : "Collapse"}`,
          onPress: m,
          children: [
            /* @__PURE__ */ a.jsx(X, { icon: Ln, size: 14, className: st("transition-transform motion-reduce:transition-none", i && "-rotate-90") }),
            w
          ]
        }
      ),
      r && B ? /* @__PURE__ */ a.jsx("span", { className: "rounded-full bg-default/60 px-2 py-0.5 text-[10px] font-medium text-muted", children: B }) : null,
      r && p ? /* @__PURE__ */ a.jsx("span", { className: "rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Conditional" }) : null,
      r ? /* @__PURE__ */ a.jsxs("span", { className: "ml-auto flex items-center gap-1", children: [
        C || v || x ? /* @__PURE__ */ a.jsxs(ie, { children: [
          /* @__PURE__ */ a.jsx(we, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `${w} section options`, className: "size-8 min-w-0", children: /* @__PURE__ */ a.jsx(X, { icon: Br, size: 16 }) }),
          /* @__PURE__ */ a.jsx(ie.Popover, { placement: "bottom end", children: /* @__PURE__ */ a.jsxs(
            ie.Menu,
            {
              "aria-label": `${w} options`,
              onAction: (M) => {
                const j = String(M);
                j === "vis:all_and_tab" ? C == null || C("all_and_tab") : j === "vis:tab_only" ? C == null || C("tab_only") : j === "vis:hidden" ? C == null || C("hidden") : j === "rules" ? v == null || v() : j === "rename" ? d == null || d() : j === "delete" && (h == null || h());
              },
              children: [
                v ? /* @__PURE__ */ a.jsx(ie.Section, { children: /* @__PURE__ */ a.jsxs(ie.Item, { id: "rules", textValue: "Visibility rules", children: [
                  /* @__PURE__ */ a.jsx(X, { icon: _r, size: 15, className: p ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
                  /* @__PURE__ */ a.jsx(We, { children: "Visibility rules…" })
                ] }) }) : null,
                C ? /* @__PURE__ */ a.jsxs(ie.Section, { children: [
                  /* @__PURE__ */ a.jsxs(ie.Item, { id: "vis:all_and_tab", textValue: "Overview and Tab", children: [
                    /* @__PURE__ */ a.jsx(X, { icon: Wt, size: 15, className: u === "all_and_tab" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ a.jsx(We, { children: "Show on Overview & Tab" })
                  ] }),
                  /* @__PURE__ */ a.jsxs(ie.Item, { id: "vis:tab_only", textValue: "Tab only", children: [
                    /* @__PURE__ */ a.jsx(X, { icon: Wt, size: 15, className: u === "tab_only" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ a.jsx(We, { children: "Tab only" })
                  ] }),
                  /* @__PURE__ */ a.jsxs(ie.Item, { id: "vis:hidden", textValue: "Hidden", children: [
                    /* @__PURE__ */ a.jsx(X, { icon: Wt, size: 15, className: u === "hidden" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ a.jsx(We, { children: "Hide section" })
                  ] })
                ] }) : null,
                x ? /* @__PURE__ */ a.jsxs(ie.Section, { children: [
                  d ? /* @__PURE__ */ a.jsxs(ie.Item, { id: "rename", textValue: "Rename section", children: [
                    /* @__PURE__ */ a.jsx(X, { icon: ml, size: 15, className: "shrink-0" }),
                    /* @__PURE__ */ a.jsx(We, { children: "Rename section…" })
                  ] }) : null,
                  h ? /* @__PURE__ */ a.jsxs(ie.Item, { id: "delete", textValue: "Delete section", children: [
                    /* @__PURE__ */ a.jsx(X, { icon: jr, size: 15, className: "shrink-0 text-danger" }),
                    /* @__PURE__ */ a.jsx(We, { children: "Delete section" })
                  ] }) : null
                ] }) : null
              ]
            }
          ) })
        ] }) : null,
        /* @__PURE__ */ a.jsx(we, { isIconOnly: !0, size: "sm", variant: "ghost", className: "pro-touch-44", "aria-label": `Move ${w} section up`, isDisabled: o, onPress: () => b(-1), children: /* @__PURE__ */ a.jsx(X, { icon: yi, size: 16 }) }),
        /* @__PURE__ */ a.jsx(we, { isIconOnly: !0, size: "sm", variant: "ghost", className: "pro-touch-44", "aria-label": `Move ${w} section down`, isDisabled: c, onPress: () => b(1), children: /* @__PURE__ */ a.jsx(X, { icon: Ln, size: 16 }) })
      ] }) : g ? /* @__PURE__ */ a.jsx(we, { isIconOnly: !0, size: "sm", variant: "ghost", className: "ml-auto size-8 min-w-0 text-muted", "aria-label": `Show only ${w}`, onPress: g, children: /* @__PURE__ */ a.jsx(X, { icon: Jn, size: 15 }) }) : null
    ] }),
    i ? null : D
  ] });
}
let on = null;
function Hu() {
  return on || typeof IntersectionObserver > "u" || (on = new IntersectionObserver(
    (e) => {
      for (const t of e)
        t.isIntersecting ? t.target.removeAttribute("data-offscreen") : t.target.setAttribute("data-offscreen", "");
    },
    // A little early, so an animation is already running when its card scrolls in.
    { rootMargin: "120px 0px" }
  )), on;
}
function ia() {
  const e = l.useRef(null);
  return l.useCallback((t) => {
    const n = Hu();
    e.current && n && n.unobserve(e.current), e.current = t, t && n && n.observe(t);
  }, []);
}
const Wu = /* @__PURE__ */ new Map([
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
]), Ku = /* @__PURE__ */ new Map([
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
]), Vu = l.createContext({
  color: "currentColor",
  size: "1em",
  weight: "regular",
  mirrored: !1
}), as = l.forwardRef(
  (e, t) => {
    const {
      alt: n,
      color: s,
      size: r,
      weight: i,
      mirrored: o,
      children: c,
      weights: u,
      ...x
    } = e, {
      color: p = "currentColor",
      size: m,
      weight: b = "regular",
      mirrored: C = !1,
      ...v
    } = l.useContext(Vu);
    return /* @__PURE__ */ l.createElement(
      "svg",
      {
        ref: t,
        xmlns: "http://www.w3.org/2000/svg",
        width: r ?? m,
        height: r ?? m,
        fill: s ?? p,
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
as.displayName = "IconBase";
const la = l.forwardRef((e, t) => /* @__PURE__ */ l.createElement(as, { ref: t, ...e, weights: Wu }));
la.displayName = "ArrowsClockwiseIcon";
const Os = la, ua = l.forwardRef((e, t) => /* @__PURE__ */ l.createElement(as, { ref: t, ...e, weights: Ku }));
ua.displayName = "WarningCircleIcon";
const Ts = ua;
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
    const n = t.resetKeys || [], s = this.props.resetKeys || [];
    (n.length !== s.length || n.some((r, i) => !Object.is(r, s[i]))) && this.setState({ error: null });
  }
  render() {
    const { error: t } = this.state;
    if (!t) return this.props.children;
    const { variant: n = "card", label: s } = this.props;
    return n === "silent" ? null : n === "card" ? /* @__PURE__ */ a.jsxs(
      "div",
      {
        onClick: (r) => r.stopPropagation(),
        className: "relative w-full h-full min-h-[88px] rounded-3xl border border-rose-500/25 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md shadow-xs flex flex-col items-center justify-center gap-2 p-3 text-center",
        children: [
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs font-semibold", children: [
            /* @__PURE__ */ a.jsx(Ts, { size: 18, weight: "duotone", className: "text-rose-500 dark:text-rose-400 shrink-0" }),
            /* @__PURE__ */ a.jsx("span", { children: s ? `${s} couldn't load` : "This card couldn't load" })
          ] }),
          /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              onClick: this.handleRetry,
              className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 transition-colors cursor-pointer",
              children: [
                /* @__PURE__ */ a.jsx(Os, { size: 12, weight: "bold" }),
                "Retry"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ a.jsx("div", { className: "flex-1 flex items-center justify-center py-16", children: /* @__PURE__ */ a.jsxs("div", { className: "max-w-sm w-full p-6 rounded-3xl bg-white/70 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 shadow-sm backdrop-blur-xl text-center space-y-4", children: [
      /* @__PURE__ */ a.jsx("div", { className: "w-12 h-12 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 dark:text-rose-400", children: /* @__PURE__ */ a.jsx(Ts, { size: 28, weight: "duotone" }) }),
      /* @__PURE__ */ a.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ a.jsx("h2", { className: "text-base font-bold text-slate-900 dark:text-white", children: s ? `${s} hit an error` : "This page hit an error" }),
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
              /* @__PURE__ */ a.jsx(Os, { size: 14, weight: "bold" }),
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
function is({
  title: e,
  size: t,
  sizes: n,
  designs: s,
  design: r,
  onSetDesign: i,
  canMoveEarlier: o,
  canMoveLater: c,
  onSetSize: u,
  onMove: x,
  onHide: p,
  sections: m,
  currentSection: b,
  onMoveToSection: C,
  hasVisibilityRules: v = !1,
  onEditVisibility: d,
  hideLabel: h = "Hide"
}) {
  const g = !!(s && s.length > 1 && i), D = (m ?? []).filter((w) => w.id !== b);
  return /* @__PURE__ */ a.jsxs(ie, { children: [
    /* @__PURE__ */ a.jsx(we, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${e}: ${sn[t]}`, className: "pro-touch-44 shrink-0", children: /* @__PURE__ */ a.jsx(X, { icon: Br, size: 18 }) }),
    /* @__PURE__ */ a.jsx(ie.Popover, { placement: "bottom end", className: "max-h-[65dvh] overflow-y-auto", children: /* @__PURE__ */ a.jsxs(
      ie.Menu,
      {
        "aria-label": `Edit ${e}`,
        onAction: (w) => {
          const B = String(w);
          B.startsWith("size:") ? u(B.slice(5)) : B.startsWith("style:") ? i == null || i(B.slice(6)) : B.startsWith("move:") ? C == null || C(B.slice(5)) : B === "earlier" ? x(-1) : B === "later" ? x(1) : B === "visibility" ? d == null || d() : B === "hide" && p();
        },
        children: [
          n.length > 1 ? /* @__PURE__ */ a.jsxs(ie.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Size" }),
            n.map((w) => /* @__PURE__ */ a.jsxs(ie.Item, { id: `size:${w}`, textValue: w === t ? `${sn[w]}, current size` : sn[w], children: [
              /* @__PURE__ */ a.jsx(X, { icon: Wt, size: 16, className: w === t ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ a.jsx(We, { children: sn[w] }),
              /* @__PURE__ */ a.jsxs("span", { className: "ml-auto pl-4 text-xs text-muted", children: [
                Cs[w].w,
                "×",
                Cs[w].h
              ] })
            ] }, w))
          ] }) : null,
          g && s ? /* @__PURE__ */ a.jsxs(ie.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Style" }),
            s.map((w) => /* @__PURE__ */ a.jsxs(ie.Item, { id: `style:${w.id}`, textValue: w.id === r ? `${w.name}, current style` : w.name, children: [
              /* @__PURE__ */ a.jsx(X, { icon: Wt, size: 16, className: w.id === r ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-col", children: [
                /* @__PURE__ */ a.jsx(We, { children: w.name }),
                /* @__PURE__ */ a.jsx("span", { className: "text-xs text-muted", children: w.description })
              ] })
            ] }, w.id))
          ] }) : null,
          /* @__PURE__ */ a.jsxs(ie.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Arrange" }),
            /* @__PURE__ */ a.jsxs(ie.Item, { id: "earlier", textValue: "Move earlier", isDisabled: !o, children: [
              /* @__PURE__ */ a.jsx(X, { icon: Di, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx(We, { children: "Move earlier" })
            ] }),
            /* @__PURE__ */ a.jsxs(ie.Item, { id: "later", textValue: "Move later", isDisabled: !c, children: [
              /* @__PURE__ */ a.jsx(X, { icon: Jn, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx(We, { children: "Move later" })
            ] }),
            d ? /* @__PURE__ */ a.jsxs(ie.Item, { id: "visibility", textValue: "Visibility rules", children: [
              /* @__PURE__ */ a.jsx(X, { icon: _r, size: 16, className: v ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
              /* @__PURE__ */ a.jsx(We, { children: v ? "Visibility rules (active)…" : "Visibility rules…" })
            ] }) : null,
            /* @__PURE__ */ a.jsxs(ie.Item, { id: "hide", textValue: h, children: [
              /* @__PURE__ */ a.jsx(X, { icon: wi, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ a.jsx(We, { children: h })
            ] })
          ] }),
          C && D.length > 0 ? /* @__PURE__ */ a.jsxs(ie.Section, { children: [
            /* @__PURE__ */ a.jsx(nn, { children: "Move to section" }),
            D.map((w) => /* @__PURE__ */ a.jsx(ie.Item, { id: `move:${w.id}`, textValue: `Move to ${w.title}`, children: /* @__PURE__ */ a.jsx(We, { children: w.title }) }, w.id))
          ] }) : null
        ]
      }
    ) })
  ] });
}
const Yu = l.memo(function({ widget: t, section: n, sections: s, span: r, size: i, isEditing: o, canMoveEarlier: c, canMoveLater: u, design: x, hasVisibilityRules: p, actions: m }) {
  const b = t.id, C = l.useCallback(() => m.open(b), [m, b]), v = l.useCallback((N) => m.setSize(n, b, N, r), [m, n, b, r]), d = l.useCallback((N) => m.move(n, b, N, r), [m, n, b, r]), h = l.useCallback(() => m.hide(t, r), [m, t, r]), g = l.useCallback((N) => m.setDesign(b, N), [m, b]), D = l.useCallback((N) => m.moveToSection(b, n, N), [m, b, n]), w = m.editVisibility ? () => m.editVisibility(b, t.title) : void 0, B = ia();
  return /* @__PURE__ */ a.jsx("div", { ref: B, className: "h-full min-h-0", children: /* @__PURE__ */ a.jsx(Dn, { variant: "card", label: t.title, resetKeys: [i, o], children: /* @__PURE__ */ a.jsx(
    Xu,
    {
      widget: t,
      size: i,
      isEditing: o,
      canMoveEarlier: c,
      canMoveLater: u,
      onOpen: C,
      onSetSize: v,
      onMove: d,
      onHide: h,
      sections: s,
      currentSection: n,
      onMoveToSection: D,
      hasVisibilityRules: p,
      onEditVisibility: w,
      design: x,
      onSetDesign: g
    }
  ) }) });
}), qu = "pro-drag-handle pro-touch-44 grid size-8 shrink-0 cursor-grab place-items-center rounded-lg active:cursor-grabbing";
function ls({ className: e }) {
  return /* @__PURE__ */ a.jsx(
    "span",
    {
      "aria-hidden": "true",
      title: "Drag to move",
      style: { touchAction: "none" },
      className: st(qu, e),
      children: /* @__PURE__ */ a.jsx(X, { icon: gl, size: 16 })
    }
  );
}
function Xu(e) {
  const t = e.widget.useModel();
  aa(e.widget, t);
  const n = $i(e.widget, e.design);
  return n ? /* @__PURE__ */ a.jsx(Uu, { ...e, model: t, DesignBody: n.Body, designId: n.id }) : /* @__PURE__ */ a.jsx(Gu, { ...e, model: t });
}
function Uu({
  widget: e,
  size: t,
  isEditing: n,
  canMoveEarlier: s,
  canMoveLater: r,
  onOpen: i,
  onSetSize: o,
  onMove: c,
  onHide: u,
  sections: x,
  currentSection: p,
  onMoveToSection: m,
  hasVisibilityRules: b,
  onEditVisibility: C,
  onSetDesign: v,
  DesignBody: d,
  designId: h,
  model: g
}) {
  return /* @__PURE__ */ a.jsxs("div", { className: st("relative h-full min-h-0 rounded-[24px]", n && "ring-2 ring-[var(--accent)]/50"), children: [
    /* @__PURE__ */ a.jsx("div", { className: st("h-full", n && "opacity-80"), inert: n, children: /* @__PURE__ */ a.jsx(Dn, { variant: "card", label: e.title, resetKeys: [t, h], children: /* @__PURE__ */ a.jsx(d, { model: g, size: t, onOpenDetails: e.Sheet && !n ? i : void 0 }) }) }),
    n ? /* @__PURE__ */ a.jsxs("div", { className: "absolute inset-x-1.5 top-1.5 z-20 flex items-center gap-1 rounded-2xl bg-[var(--surface)]/90 p-0.5 text-foreground shadow-sm backdrop-blur-md", children: [
      /* @__PURE__ */ a.jsx(ls, { className: "text-muted hover:bg-default" }),
      /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: e.title }),
      b ? /* @__PURE__ */ a.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null,
      /* @__PURE__ */ a.jsx(
        is,
        {
          title: e.title,
          size: t,
          sizes: e.sizes,
          designs: e.designs,
          design: h,
          canMoveEarlier: s,
          canMoveLater: r,
          onSetSize: o,
          onSetDesign: v,
          onMove: c,
          onHide: u,
          sections: x,
          currentSection: p,
          onMoveToSection: m,
          hasVisibilityRules: b,
          onEditVisibility: C
        }
      )
    ] }) : null
  ] });
}
function Gu({ widget: e, model: t, size: n, isEditing: s, canMoveEarlier: r, canMoveLater: i, onOpen: o, onSetSize: c, onMove: u, onHide: x, sections: p, currentSection: m, onMoveToSection: b, hasVisibilityRules: C, onEditVisibility: v }) {
  var w;
  const d = e.Body, h = (w = e.subtitle) == null ? void 0 : w.call(e, t), g = !!e.Sheet && !s, D = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    s ? null : /* @__PURE__ */ a.jsx("span", { className: "grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ a.jsx(X, { icon: e.icon, size: 16 }) }),
    /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-1 flex-col items-start text-left", children: [
      /* @__PURE__ */ a.jsx("span", { className: "w-full truncate text-sm font-semibold leading-tight", children: e.title }),
      h && n !== "s" ? /* @__PURE__ */ a.jsx("span", { className: "w-full truncate text-xs font-normal leading-tight text-muted", children: h }) : null
    ] })
  ] });
  return /* @__PURE__ */ a.jsxs("article", { "aria-label": e.title, className: st("pro-surface relative flex h-full min-h-0 flex-col gap-2 overflow-hidden p-3", s && "ring-1 ring-[var(--accent)]/40"), children: [
    /* @__PURE__ */ a.jsxs("header", { className: "relative z-[1] flex min-w-0 items-center gap-1", children: [
      s ? /* @__PURE__ */ a.jsx(ls, { className: "text-muted hover:bg-default" }) : null,
      s ? (
        // Edit mode: handle and menu share the top row; the title gets its own line below so it
        // stays readable on a Small card on a phone.
        /* @__PURE__ */ a.jsx("span", { className: "flex-1" })
      ) : g ? /* @__PURE__ */ a.jsxs(
        we,
        {
          variant: "ghost",
          size: "sm",
          className: "h-auto min-h-9 min-w-0 flex-1 justify-start gap-2 px-1.5 py-1",
          "aria-label": `Open ${e.title} details${h ? `, ${h}` : ""}`,
          onPress: o,
          children: [
            D,
            /* @__PURE__ */ a.jsx(X, { icon: Jn, size: 14, className: "shrink-0 text-muted" })
          ]
        }
      ) : /* @__PURE__ */ a.jsx("div", { className: "flex min-h-9 min-w-0 flex-1 items-center gap-2 px-1.5", children: D }),
      s ? /* @__PURE__ */ a.jsx(
        is,
        {
          title: e.title,
          size: n,
          sizes: e.sizes,
          canMoveEarlier: r,
          canMoveLater: i,
          onSetSize: c,
          onMove: u,
          onHide: x,
          sections: p,
          currentSection: m,
          onMoveToSection: b,
          hasVisibilityRules: C,
          onEditVisibility: v
        }
      ) : null
    ] }),
    s ? /* @__PURE__ */ a.jsxs("div", { className: "relative z-[1] -mt-1 flex items-center gap-1.5 px-1.5", children: [
      /* @__PURE__ */ a.jsx("p", { className: "min-w-0 flex-1 truncate text-sm font-semibold leading-tight", children: e.title }),
      C ? /* @__PURE__ */ a.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null
    ] }) : null,
    /* @__PURE__ */ a.jsx("div", { className: st("min-h-0 flex-1 px-1.5", s && "opacity-70"), inert: s, children: /* @__PURE__ */ a.jsx(Dn, { variant: "card", label: e.title, resetKeys: [n], children: d ? /* @__PURE__ */ a.jsx(d, { model: t, size: n }) : null }) })
  ] });
}
function Zu(e) {
  const t = e.indexOf(":");
  return t > 0 ? { kind: e.slice(0, t), targetId: e.slice(t + 1) } : { kind: "entity", targetId: e };
}
function Ju({
  areaId: e,
  size: t,
  isEditing: n
}) {
  var C;
  const { config: s } = zt(), { effectiveFavorites: r, effectivePrefs: i } = Qn(), { device: o } = Pr(), c = Ye((v) => v.resolvedAreas.find((d) => d.area_id === e) ?? null), u = Ye((v) => v.floors), x = l.useMemo(() => Ci(i, o), [i, o]), p = l.useMemo(() => Si(x), [x]), m = l.useMemo(() => {
    var h, g, D;
    if (!c) return null;
    const v = c.floor_id ? ((h = u.find((w) => w.floor_id === c.floor_id)) == null ? void 0 : h.name) ?? null : null, d = (D = (g = s.rooms) == null ? void 0 : g.areaOverrides) == null ? void 0 : D[e];
    return Ei(c, v, r.includes(e), d);
  }, [c, u, (C = s.rooms) == null ? void 0 : C.areaOverrides, e, r]);
  if (!m)
    return /* @__PURE__ */ a.jsxs("div", { className: "pro-surface flex h-full items-center justify-center rounded-[24px] p-3 text-xs text-muted", children: [
      "Room unavailable (",
      e,
      ")"
    ] });
  const b = t === "s" ? "standard" : "expanded";
  return /* @__PURE__ */ a.jsx(
    ji,
    {
      r: m,
      size: b,
      prefs: x,
      actions: Bi(m, p),
      onOpen: n ? () => {
      } : ki
    }
  );
}
function Qu({
  entityId: e,
  size: t
}) {
  var v;
  const { config: n } = zt(), s = Ye((d) => d.serverUrl), r = Ye((d) => d.resolvedEntities[e] ?? null), i = Ye(es((d) => d.resolvedEntities)), [o, c] = l.useState({});
  l.useEffect(() => {
    c({});
  }, [e]);
  const u = l.useCallback((d, h) => {
    c((g) => ({ ...g, ...h }));
  }, []), x = Ye((d) => {
    const h = new Map(d.resolvedAreas.map((g) => [g.name.toLowerCase(), g.area_id]));
    return (g) => h.get(g.toLowerCase()) ?? null;
  }), p = Yl(u, { areaIdOf: x }), m = l.useMemo(() => {
    var g, D;
    if (!r) return null;
    const d = r.device_id ? Object.values(i).filter((w) => w.device_id === r.device_id && w.entity_id !== r.entity_id) : [], h = Pi(r, {
      room: "",
      now: Date.now(),
      siblings: d,
      forceInclude: !0,
      picture: (w) => Ni(w, s) || null
    });
    return h ? zi(h, (D = (g = n.entities) == null ? void 0 : g.customizations) == null ? void 0 : D[e]) : null;
  }, [r, i, s, (v = n.entities) == null ? void 0 : v.customizations, e]), b = l.useMemo(() => m ? { ...m, ...o } : null, [m, o]), C = l.useCallback(
    (d) => {
      b && p({ key: e, model: b }, d);
    },
    [b, p, e]
  );
  return b ? /* @__PURE__ */ a.jsx(ql, { e: b, size: t, act: C }) : /* @__PURE__ */ a.jsxs("div", { className: "pro-surface flex h-full items-center justify-center rounded-[24px] p-3 text-xs text-muted", children: [
    "Entity unavailable (",
    e,
    ")"
  ] });
}
const ec = l.memo(function({
  cardId: t,
  section: n,
  sections: s,
  size: r,
  isEditing: i,
  canMoveEarlier: o,
  canMoveLater: c,
  onSetSize: u,
  onMove: x,
  onMoveToSection: p,
  onRemove: m,
  hasVisibilityRules: b = !1,
  onEditVisibility: C,
  span: v
}) {
  const { kind: d, targetId: h } = Zu(t), g = ia(), w = Ye(
    (N) => {
      var M, j;
      return d === "room" ? (M = N.resolvedAreas.find((A) => A.area_id === h)) == null ? void 0 : M.name : (j = N.resolvedEntities[h]) == null ? void 0 : j.name;
    }
  ) || h, B = bl(t);
  return /* @__PURE__ */ a.jsxs("div", { ref: g, className: st("relative h-full min-h-0 rounded-[24px]", i && "ring-2 ring-[var(--accent)]/50"), children: [
    /* @__PURE__ */ a.jsx("div", { className: st("h-full", i && "opacity-80"), inert: i, children: d === "room" ? /* @__PURE__ */ a.jsx(Ju, { areaId: h, size: r, isEditing: i }) : /* @__PURE__ */ a.jsx(Qu, { entityId: h, size: r }) }),
    i ? /* @__PURE__ */ a.jsxs("div", { className: "absolute inset-x-1.5 top-1.5 z-20 flex items-center gap-1 rounded-2xl bg-[var(--surface)]/90 p-0.5 text-foreground shadow-sm backdrop-blur-md", children: [
      /* @__PURE__ */ a.jsx(ls, { className: "text-muted hover:bg-default" }),
      /* @__PURE__ */ a.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: w }),
      b ? /* @__PURE__ */ a.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null,
      /* @__PURE__ */ a.jsx(
        is,
        {
          title: w,
          size: r,
          sizes: B,
          canMoveEarlier: o,
          canMoveLater: c,
          onSetSize: (N) => u(n, t, N, v),
          onMove: (N) => x(n, t, N, v),
          onHide: () => m(t, n),
          hideLabel: "Remove",
          sections: s,
          currentSection: n,
          onMoveToSection: (N) => p(t, n, N),
          hasVisibilityRules: b,
          onEditVisibility: C ? () => C(t, w) : void 0
        }
      )
    ] }) : null
  ] });
});
function $t(e) {
  const { margin: t, containerPadding: n, containerWidth: s, cols: r } = e;
  return (s - t[0] * (r - 1) - n[0] * 2) / r;
}
function tt(e, t, n) {
  return Number.isFinite(e) ? Math.round(
    t * e + Math.max(0, e - 1) * n
  ) : e;
}
function an(e, t, n, s, r, i, o) {
  const { margin: c, containerPadding: u, rowHeight: x } = e, p = $t(e);
  let m, b, C, v;
  if (o ? (m = Math.round(o.width), b = Math.round(o.height)) : (m = tt(s, p, c[0]), b = tt(r, x, c[1])), i ? (C = Math.round(i.top), v = Math.round(i.left)) : o ? (C = Math.round(o.top), v = Math.round(o.left)) : (C = Math.round((x + c[1]) * n + u[1]), v = Math.round((p + c[0]) * t + u[0])), !i && !o) {
    if (Number.isFinite(s)) {
      const h = Math.round(
        (p + c[0]) * (t + s) + u[0]
      ) - v - m;
      h !== c[0] && (m += h - c[0]);
    }
    if (Number.isFinite(r)) {
      const h = Math.round(
        (x + c[1]) * (n + r) + u[1]
      ) - C - b;
      h !== c[1] && (b += h - c[1]);
    }
  }
  return { top: C, left: v, width: m, height: b };
}
function tc(e, t, n, s, r) {
  const { margin: i, containerPadding: o, cols: c, rowHeight: u, maxRows: x } = e, p = $t(e);
  let m = Math.round((n - o[0]) / (p + i[0])), b = Math.round((t - o[1]) / (u + i[1]));
  return m = bn(m, 0, c - s), b = bn(b, 0, x - r), { x: m, y: b };
}
function ln(e, t, n) {
  const { margin: s, containerPadding: r, rowHeight: i } = e, o = $t(e), c = Math.round((n - r[0]) / (o + s[0])), u = Math.round((t - r[1]) / (i + s[1]));
  return { x: c, y: u };
}
function nc(e, t, n) {
  const { margin: s, rowHeight: r } = e, i = $t(e), o = Math.max(
    1,
    Math.round((t + s[0]) / (i + s[0]))
  ), c = Math.max(
    1,
    Math.round((n + s[1]) / (r + s[1]))
  );
  return { w: o, h: c };
}
function bn(e, t, n) {
  return Math.max(Math.min(e, n), t);
}
function sc(e) {
  const {
    width: t,
    cols: n,
    rowHeight: s,
    margin: r = [10, 10],
    containerPadding: i
  } = e, o = i ?? r;
  return {
    cellWidth: (t - o[0] * 2 - r[0] * (n - 1)) / n,
    cellHeight: s,
    offsetX: o[0],
    offsetY: o[1],
    gapX: r[0],
    gapY: r[1],
    cols: n,
    containerWidth: t
  };
}
function us(e, t) {
  return !(e.i === t.i || e.x + e.w <= t.x || e.x >= t.x + t.w || e.y + e.h <= t.y || e.y >= t.y + t.h);
}
function xn(e, t) {
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    if (s !== void 0 && us(s, t))
      return s;
  }
}
function ca(e, t) {
  return e.filter((n) => us(n, t));
}
function rc(e, t) {
  return t === "horizontal" ? oc(e) : t === "vertical" || t === "wrap" ? Yn(e) : [...e];
}
function Yn(e) {
  return [...e].sort((t, n) => t.y !== n.y ? t.y - n.y : t.x - n.x);
}
function oc(e) {
  return [...e].sort((t, n) => t.x !== n.x ? t.x - n.x : t.y - n.y);
}
function cs(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    if (s !== void 0) {
      const r = s.y + s.h;
      r > t && (t = r);
    }
  }
  return t;
}
function xt(e, t) {
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    if (s !== void 0 && s.i === t)
      return s;
  }
}
function ds(e) {
  return e.filter((t) => t.static === !0);
}
function Nt(e) {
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
function da(e) {
  const t = new Array(e.length);
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    s !== void 0 && (t[n] = Nt(s));
  }
  return t;
}
function ac(e, t) {
  const n = new Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    r !== void 0 && (t.i === r.i ? n[s] = t : n[s] = r);
  }
  return n;
}
function ic(e, t, n) {
  let s = xt(e, t);
  return s ? (s = n(Nt(s)), [ac(e, s), s]) : [[...e], null];
}
function lc(e, t) {
  const n = ds(e);
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    if (r !== void 0)
      if (r.x + r.w > t.cols && (r.x = t.cols - r.w), r.x < 0 && (r.x = 0, r.w = t.cols), !r.static)
        n.push(r);
      else
        for (; xn(n, r); )
          r.y++;
  }
  return e;
}
function yt(e, t, n, s, r, i, o, c, u) {
  if (t.static && t.isDraggable !== !0)
    return [...e];
  if (t.y === s && t.x === n)
    return [...e];
  const x = t.x, p = t.y;
  typeof n == "number" && (t.x = n), typeof s == "number" && (t.y = s), t.moved = !0;
  let m = rc(e, o);
  (o === "vertical" && typeof s == "number" ? p >= s : o === "horizontal" && typeof n == "number" ? x >= n : !1) && (m = m.reverse());
  const C = ca(m, t), v = C.length > 0;
  if (v && u)
    return da(e);
  if (v && i)
    return t.x = x, t.y = p, t.moved = !1, e;
  let d = [...e];
  for (let h = 0; h < C.length; h++) {
    const g = C[h];
    g !== void 0 && (g.moved || (g.static ? d = _s(
      d,
      g,
      t,
      r,
      o
    ) : d = _s(
      d,
      t,
      g,
      r,
      o
    )));
  }
  return d;
}
function _s(e, t, n, s, r, i) {
  const o = r === "horizontal", c = r === "vertical", u = t.static;
  if (s) {
    s = !1;
    const m = {
      x: o ? Math.max(t.x - n.w, 0) : n.x,
      y: c ? Math.max(t.y - n.h, 0) : n.y,
      w: n.w,
      h: n.h,
      i: "-1"
    }, b = xn(e, m), C = b !== void 0 && b.y + b.h > t.y, v = b !== void 0 && t.x + t.w > b.x;
    if (!b)
      return yt(
        e,
        n,
        o ? m.x : void 0,
        c ? m.y : void 0,
        s,
        u,
        r
      );
    if (C && c)
      return yt(
        e,
        n,
        void 0,
        n.y + 1,
        s,
        u,
        r
      );
    if (C && r === null)
      return t.y = n.y, n.y = n.y + n.h, [...e];
    if (v && o)
      return yt(
        e,
        t,
        n.x,
        void 0,
        s,
        u,
        r
      );
  }
  const x = o ? n.x + 1 : void 0, p = c ? n.y + 1 : void 0;
  return x === void 0 && p === void 0 ? [...e] : yt(
    e,
    n,
    x,
    p,
    s,
    u,
    r
  );
}
function jt(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
var fa = {
  name: "gridBounds",
  constrainPosition(e, t, n, { cols: s, maxRows: r }) {
    return {
      x: jt(t, 0, Math.max(0, s - e.w)),
      y: jt(n, 0, Math.max(0, r - e.h))
    };
  },
  constrainSize(e, t, n, s, { cols: r, maxRows: i }) {
    const o = s === "w" || s === "nw" || s === "sw" ? e.x + e.w : r - e.x, c = s === "n" || s === "nw" || s === "ne" ? e.y + e.h : i - e.y;
    return {
      w: jt(t, 1, Math.max(1, o)),
      h: jt(n, 1, Math.max(1, c))
    };
  }
}, ha = {
  name: "minMaxSize",
  constrainSize(e, t, n) {
    return {
      w: jt(t, e.minW ?? 1, e.maxW ?? 1 / 0),
      h: jt(n, e.minH ?? 1, e.maxH ?? 1 / 0)
    };
  }
}, pa = [fa, ha];
function un(e, t, n, s, r) {
  let i = { x: n, y: s };
  for (const o of e)
    o.constrainPosition && (i = o.constrainPosition(t, i.x, i.y, r));
  if (t.constraints)
    for (const o of t.constraints)
      o.constrainPosition && (i = o.constrainPosition(
        t,
        i.x,
        i.y,
        r
      ));
  return i;
}
function uc(e, t, n, s, r, i) {
  let o = { w: n, h: s };
  for (const c of e)
    c.constrainSize && (o = c.constrainSize(
      t,
      o.w,
      o.h,
      r,
      i
    ));
  if (t.constraints)
    for (const c of t.constraints)
      c.constrainSize && (o = c.constrainSize(
        t,
        o.w,
        o.h,
        r,
        i
      ));
  return o;
}
function fs({
  top: e,
  left: t,
  width: n,
  height: s
}) {
  const r = `translate(${t}px,${e}px)`;
  return {
    transform: r,
    WebkitTransform: r,
    MozTransform: r,
    msTransform: r,
    OTransform: r,
    width: `${n}px`,
    height: `${s}px`,
    position: "absolute"
  };
}
function cc({
  top: e,
  left: t,
  width: n,
  height: s
}) {
  return {
    top: `${e}px`,
    left: `${t}px`,
    width: `${n}px`,
    height: `${s}px`,
    position: "absolute"
  };
}
function Is(e) {
  return e * 100 + "%";
}
function dc(e, t, n, s) {
  return e + n > s ? t : n;
}
function ma(e, t, n) {
  return e < 0 ? t : n;
}
function fc(e) {
  return Math.max(0, e);
}
function vn(e) {
  return Math.max(0, e);
}
var hs = (e, t, n) => {
  const { left: s, height: r, width: i } = t, o = e.top - (r - e.height);
  return {
    left: s,
    width: i,
    height: ma(o, e.height, r),
    top: vn(o)
  };
}, ps = (e, t, n) => {
  const { top: s, left: r, height: i, width: o } = t;
  return {
    top: s,
    height: i,
    width: dc(
      e.left,
      e.width,
      o,
      n
    ),
    left: fc(r)
  };
}, ms = (e, t, n) => {
  const { top: s, height: r, width: i } = t, o = e.left + e.width - i;
  return o < 0 ? {
    height: r,
    width: e.left + e.width,
    top: vn(s),
    left: 0
  } : {
    height: r,
    width: i,
    top: vn(s),
    left: o
  };
}, gs = (e, t, n) => {
  const { top: s, left: r, height: i, width: o } = t;
  return {
    width: o,
    left: r,
    height: ma(s, e.height, i),
    top: vn(s)
  };
}, hc = (e, t, n) => hs(
  e,
  ps(e, t, n)
), pc = (e, t, n) => hs(
  e,
  ms(e, t)
), mc = (e, t, n) => gs(
  e,
  ps(e, t, n)
), gc = (e, t, n) => gs(
  e,
  ms(e, t)
), bc = {
  n: hs,
  ne: hc,
  e: ps,
  se: mc,
  s: gs,
  sw: gc,
  w: ms,
  nw: pc
};
function xc(e, t, n, s) {
  const r = bc[e];
  return r ? r(t, { ...t, ...n }, s) : n;
}
var vc = {
  type: "transform",
  scale: 1,
  calcStyle(e) {
    return fs(e);
  }
};
function yc(e) {
  return {
    type: "transform",
    scale: e,
    calcStyle(t) {
      return fs(t);
    },
    calcDragPosition(t, n, s, r) {
      return {
        left: (t - s) / e,
        top: (n - r) / e
      };
    }
  };
}
var Dc = vc, wc = {
  cols: 12,
  rowHeight: 150,
  margin: [10, 10],
  containerPadding: null,
  maxRows: 1 / 0
}, $c = {
  enabled: !0,
  bounded: !1,
  threshold: 3
}, Cc = {
  enabled: !0,
  handles: ["se"]
}, Sc = {
  enabled: !1,
  defaultItem: { w: 1, h: 1 }
};
function ga(e, t, n, s, r) {
  t[s] += 1;
  const o = e.findIndex((u) => u.i === t.i), c = r ?? ds(e).length > 0;
  for (let u = o + 1; u < e.length; u++) {
    const x = e[u];
    if (x !== void 0 && !x.static) {
      if (!c && x.y > t.y + t.h) break;
      us(t, x) && ga(
        e,
        x,
        n + t.h,
        s,
        c
      );
    }
  }
  t[s] = n;
}
function Ec(e, t, n, s) {
  for (t.x = Math.max(t.x, 0), t.y = Math.max(t.y, 0), t.y = Math.min(s, t.y); t.y > 0 && !xn(e, t); )
    t.y--;
  let r;
  for (; (r = xn(e, t)) !== void 0; )
    ga(n, t, r.y + r.h, "y");
  return t.y = Math.max(t.y, 0), t;
}
var ba = {
  type: "vertical",
  allowOverlap: !1,
  compact(e, t) {
    const n = ds(e);
    let s = cs(n);
    const r = Yn(e), i = new Array(e.length);
    for (let o = 0; o < r.length; o++) {
      const c = r[o];
      if (c === void 0) continue;
      let u = Nt(c);
      u.static || (u = Ec(n, u, r, s), s = Math.max(s, u.y + u.h), n.push(u));
      const x = e.indexOf(c);
      i[x] = u, u.moved = !1;
    }
    return i;
  }
}, jc = {
  ...ba,
  allowOverlap: !0,
  compact(e, t) {
    return da(e);
  }
};
function kc(e, t = !1, n = !1) {
  let s;
  return t ? s = jc : s = ba, n ? { ...s, preventCollision: n } : s;
}
function xa(e) {
  return function(n, s, r, i, o, c, u) {
    return e(n, s, u);
  };
}
function wn(e) {
  return function(n, s, r, i) {
    if (!n || !s || typeof n != "object" || typeof s != "object")
      return e(n, s, r, i);
    var o = i.get(n), c = i.get(s);
    if (o && c)
      return o === s && c === n;
    i.set(n, s), i.set(s, n);
    var u = e(n, s, r, i);
    return i.delete(n), i.delete(s), u;
  };
}
function va(e, t) {
  var n = {};
  for (var s in e)
    n[s] = e[s];
  for (var s in t)
    n[s] = t[s];
  return n;
}
function Ls(e) {
  return e.constructor === Object || e.constructor == null;
}
function Fs(e) {
  return typeof e.then == "function";
}
function $n(e, t) {
  return e === t || e !== e && t !== t;
}
var Bc = "[object Arguments]", Pc = "[object Boolean]", Nc = "[object Date]", zc = "[object RegExp]", Rc = "[object Map]", Mc = "[object Number]", Ac = "[object Object]", Oc = "[object Set]", Tc = "[object String]", Hs = Object.prototype.toString;
function Cn(e) {
  var t = e.areArraysEqual, n = e.areDatesEqual, s = e.areMapsEqual, r = e.areObjectsEqual, i = e.areRegExpsEqual, o = e.areSetsEqual, c = e.createIsNestedEqual, u = c(x);
  function x(p, m, b) {
    if (p === m)
      return !0;
    if (!p || !m || typeof p != "object" || typeof m != "object")
      return p !== p && m !== m;
    if (Ls(p) && Ls(m))
      return r(p, m, u, b);
    var C = Array.isArray(p), v = Array.isArray(m);
    if (C || v)
      return C === v && t(p, m, u, b);
    var d = Hs.call(p);
    return d !== Hs.call(m) ? !1 : d === Nc ? n(p, m, u, b) : d === zc ? i(p, m, u, b) : d === Rc ? s(p, m, u, b) : d === Oc ? o(p, m, u, b) : d === Ac || d === Bc ? Fs(p) || Fs(m) ? !1 : r(p, m, u, b) : d === Pc || d === Mc || d === Tc ? $n(p.valueOf(), m.valueOf()) : !1;
  }
  return x;
}
function ya(e, t, n, s) {
  var r = e.length;
  if (t.length !== r)
    return !1;
  for (; r-- > 0; )
    if (!n(e[r], t[r], r, r, e, t, s))
      return !1;
  return !0;
}
var _c = wn(ya);
function Da(e, t) {
  return $n(e.valueOf(), t.valueOf());
}
function wa(e, t, n, s) {
  var r = e.size === t.size;
  if (!r)
    return !1;
  if (!e.size)
    return !0;
  var i = {}, o = 0;
  return e.forEach(function(c, u) {
    if (r) {
      var x = !1, p = 0;
      t.forEach(function(m, b) {
        !x && !i[p] && (x = n(u, b, o, p, e, t, s) && n(c, m, u, b, e, t, s)) && (i[p] = !0), p++;
      }), o++, r = x;
    }
  }), r;
}
var Ic = wn(wa), Lc = "_owner", Fc = Object.prototype.hasOwnProperty;
function $a(e, t, n, s) {
  var r = Object.keys(e), i = r.length;
  if (Object.keys(t).length !== i)
    return !1;
  for (var o; i-- > 0; ) {
    if (o = r[i], o === Lc) {
      var c = !!e.$$typeof, u = !!t.$$typeof;
      if ((c || u) && c !== u)
        return !1;
    }
    if (!Fc.call(t, o) || !n(e[o], t[o], o, o, e, t, s))
      return !1;
  }
  return !0;
}
var Hc = wn($a);
function Ca(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function Sa(e, t, n, s) {
  var r = e.size === t.size;
  if (!r)
    return !1;
  if (!e.size)
    return !0;
  var i = {};
  return e.forEach(function(o, c) {
    if (r) {
      var u = !1, x = 0;
      t.forEach(function(p, m) {
        !u && !i[x] && (u = n(o, p, c, m, e, t, s)) && (i[x] = !0), x++;
      }), r = u;
    }
  }), r;
}
var Wc = wn(Sa), Ea = Object.freeze({
  areArraysEqual: ya,
  areDatesEqual: Da,
  areMapsEqual: wa,
  areObjectsEqual: $a,
  areRegExpsEqual: Ca,
  areSetsEqual: Sa,
  createIsNestedEqual: xa
}), ja = Object.freeze({
  areArraysEqual: _c,
  areDatesEqual: Da,
  areMapsEqual: Ic,
  areObjectsEqual: Hc,
  areRegExpsEqual: Ca,
  areSetsEqual: Wc,
  createIsNestedEqual: xa
}), Kc = Cn(Ea);
function Et(e, t) {
  return Kc(e, t, void 0);
}
Cn(va(Ea, { createIsNestedEqual: function() {
  return $n;
} }));
Cn(ja);
Cn(va(ja, {
  createIsNestedEqual: function() {
    return $n;
  }
}));
function Vc(e) {
  const t = typeof globalThis.getComputedStyle == "function" ? globalThis.getComputedStyle(e) : null;
  if (!t) return e.clientWidth;
  const n = (r) => {
    const i = Number.parseFloat(r);
    return Number.isFinite(i) ? i : 0;
  }, s = Number.parseFloat(t.width);
  return Number.isFinite(s) ? Math.max(0, s) : Math.max(
    0,
    e.clientWidth - n(t.paddingLeft) - n(t.paddingRight)
  );
}
function Yc(e = {}) {
  const { measureBeforeMount: t = !1, initialWidth: n = 1280 } = e, [s, r] = l.useState(n), [i, o] = l.useState(!t), c = l.useRef(null), u = l.useRef(null), x = l.useCallback(() => {
    const p = c.current;
    if (p) {
      const m = Math.round(Vc(p));
      r((b) => b === m ? b : m), i || o(!0);
    }
  }, [i]);
  return l.useEffect(() => {
    const p = c.current;
    if (p) {
      if (x(), typeof ResizeObserver < "u") {
        let m = null;
        return u.current = new ResizeObserver((b) => {
          const C = b[0];
          if (C) {
            const v = Math.round(C.contentRect.width);
            m !== null && cancelAnimationFrame(m), m = requestAnimationFrame(() => {
              r((d) => d === v ? d : v), m = null;
            });
          }
        }), u.current.observe(p), () => {
          m !== null && cancelAnimationFrame(m), u.current && (u.current.disconnect(), u.current = null);
        };
      }
      return () => {
        u.current && (u.current.disconnect(), u.current = null);
      };
    }
  }, [x]), {
    width: s,
    mounted: i,
    containerRef: c,
    measureWidth: x
  };
}
var Bn = { exports: {} }, Pn, Ws;
function qc() {
  if (Ws) return Pn;
  Ws = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Pn = e, Pn;
}
var Nn, Ks;
function Xc() {
  if (Ks) return Nn;
  Ks = 1;
  var e = /* @__PURE__ */ qc();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, Nn = function() {
    function s(o, c, u, x, p, m) {
      if (m !== e) {
        var b = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw b.name = "Invariant Violation", b;
      }
    }
    s.isRequired = s;
    function r() {
      return s;
    }
    var i = {
      array: s,
      bigint: s,
      bool: s,
      func: s,
      number: s,
      object: s,
      string: s,
      symbol: s,
      any: s,
      arrayOf: r,
      element: s,
      elementType: s,
      instanceOf: r,
      node: s,
      objectOf: r,
      oneOf: r,
      oneOfType: r,
      shape: r,
      exact: r,
      checkPropTypes: n,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, Nn;
}
var Vs;
function Xt() {
  return Vs || (Vs = 1, Bn.exports = /* @__PURE__ */ Xc()()), Bn.exports;
}
var Uc = /* @__PURE__ */ Xt();
const Y = /* @__PURE__ */ Ri(Uc);
function qn(e, t) {
  for (let n = 0, s = e.length; n < s; n++)
    if (t.apply(t, [e[n], n, e])) return e[n];
}
function Ys(e) {
  return typeof e == "function" || Object.prototype.toString.call(e) === "[object Function]";
}
function Ht(e) {
  return typeof e == "number" && !isNaN(e);
}
function _e(e) {
  return parseInt(e, 10);
}
function Bt(e, t, n) {
  if (e[t])
    return new Error(`Invalid prop ${t} passed to ${n} - do not set this, set it on the child.`);
}
var zn = ["Moz", "Webkit", "O", "ms"];
function Gc(e = "transform") {
  var t, n;
  if (typeof window > "u") return "";
  const s = (n = (t = window.document) == null ? void 0 : t.documentElement) == null ? void 0 : n.style;
  if (!s || e in s) return "";
  for (let r = 0; r < zn.length; r++)
    if (ka(e, zn[r]) in s) return zn[r];
  return "";
}
function ka(e, t) {
  return t ? `${t}${Zc(e)}` : e;
}
function Zc(e) {
  let t = "", n = !0;
  for (let s = 0; s < e.length; s++)
    n ? (t += e[s].toUpperCase(), n = !1) : e[s] === "-" ? n = !0 : t += e[s];
  return t;
}
var Jc = Gc(), Rn = "";
function Qc(e, t) {
  var n;
  Rn || (Rn = (n = qn([
    "matches",
    "webkitMatchesSelector",
    "mozMatchesSelector",
    "msMatchesSelector",
    "oMatchesSelector"
  ], function(r) {
    return Ys(e[r]);
  })) != null ? n : "");
  const s = e[Rn];
  return Ys(s) ? !!s.call(e, t) : !1;
}
function qs(e, t, n) {
  let s = e;
  do {
    if (Qc(s, t)) return !0;
    if (s === n) return !1;
    s = s.parentNode;
  } while (s);
  return !1;
}
function Mn(e, t, n, s) {
  if (!e) return;
  const r = { capture: !0, ...s }, i = n;
  e.addEventListener ? e.addEventListener(t, i, r) : e.attachEvent ? e.attachEvent("on" + t, i) : e["on" + t] = i;
}
function bt(e, t, n, s) {
  if (!e) return;
  const r = { capture: !0, ...s }, i = n;
  e.removeEventListener ? e.removeEventListener(t, i, r) : e.detachEvent ? e.detachEvent("on" + t, i) : e["on" + t] = null;
}
function ed(e) {
  let t = e.clientHeight;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t += _e(n.borderTopWidth), t += _e(n.borderBottomWidth), t;
}
function td(e) {
  let t = e.clientWidth;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t += _e(n.borderLeftWidth), t += _e(n.borderRightWidth), t;
}
function nd(e) {
  let t = e.clientHeight;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t -= _e(n.paddingTop), t -= _e(n.paddingBottom), t;
}
function sd(e) {
  let t = e.clientWidth;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t -= _e(n.paddingLeft), t -= _e(n.paddingRight), t;
}
function rd(e, t, n) {
  const r = t === t.ownerDocument.body ? { left: 0, top: 0 } : t.getBoundingClientRect(), i = (e.clientX + t.scrollLeft - r.left) / n, o = (e.clientY + t.scrollTop - r.top) / n;
  return { x: i, y: o };
}
function od(e, t) {
  const n = Ba(e, t, "px");
  return { [ka("transform", Jc)]: n };
}
function ad(e, t) {
  return Ba(e, t, "");
}
function Ba({ x: e, y: t }, n, s) {
  let r = `translate(${e}${s},${t}${s})`;
  if (n) {
    const i = `${typeof n.x == "string" ? n.x : n.x + s}`, o = `${typeof n.y == "string" ? n.y : n.y + s}`;
    r = `translate(${i}, ${o})` + r;
  }
  return r;
}
function id(e, t) {
  return e.targetTouches && qn(e.targetTouches, (n) => t === n.identifier) || e.changedTouches && qn(e.changedTouches, (n) => t === n.identifier);
}
function ld(e) {
  if (e.targetTouches && e.targetTouches[0]) return e.targetTouches[0].identifier;
  if (e.changedTouches && e.changedTouches[0]) return e.changedTouches[0].identifier;
}
function ud() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
function cd(e, t) {
  if (!e) return;
  let n = e.getElementById("react-draggable-style-el");
  if (!n) {
    n = e.createElement("style"), n.type = "text/css", n.id = "react-draggable-style-el";
    const s = t ?? ud();
    s && n.setAttribute("nonce", s), n.innerHTML = `.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`, n.innerHTML += `.react-draggable-transparent-selection *::selection {all: inherit;}
`, e.getElementsByTagName("head")[0].appendChild(n);
  }
  e.body && dd(e.body, "react-draggable-transparent-selection");
}
function Xs(e) {
  window.requestAnimationFrame ? window.requestAnimationFrame(() => {
    Us(e);
  }) : Us(e);
}
function Us(e) {
  if (e)
    try {
      e.body && fd(e.body, "react-draggable-transparent-selection");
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
function dd(e, t) {
  e.classList ? e.classList.add(t) : e.className.match(new RegExp(`(?:^|\\s)${t}(?!\\S)`)) || (e.className += ` ${t}`);
}
function fd(e, t) {
  e.classList ? e.classList.remove(t) : e.className = e.className.replace(new RegExp(`(?:^|\\s)${t}(?!\\S)`, "g"), "");
}
function hd(e, t, n) {
  if (!e.props.bounds) return [t, n];
  let { bounds: s } = e.props;
  s = typeof s == "string" ? s : gd(s);
  const r = bs(e);
  if (typeof s == "string") {
    const { ownerDocument: i } = r, o = i.defaultView;
    if (!o)
      throw new Error("Cannot resolve the owner window of the draggable node.");
    let c;
    if (s === "parent" ? c = r.parentNode : c = r.getRootNode().querySelector(s), !(c instanceof o.HTMLElement))
      throw new Error('Bounds selector "' + s + '" could not find an element.');
    const u = c, x = o.getComputedStyle(r), p = o.getComputedStyle(u);
    s = {
      left: -r.offsetLeft + _e(p.paddingLeft) + _e(x.marginLeft),
      top: -r.offsetTop + _e(p.paddingTop) + _e(x.marginTop),
      right: sd(u) - td(r) - r.offsetLeft + _e(p.paddingRight) - _e(x.marginRight),
      bottom: nd(u) - ed(r) - r.offsetTop + _e(p.paddingBottom) - _e(x.marginBottom)
    };
  }
  return Ht(s.right) && (t = Math.min(t, s.right)), Ht(s.bottom) && (n = Math.min(n, s.bottom)), Ht(s.left) && (t = Math.max(t, s.left)), Ht(s.top) && (n = Math.max(n, s.top)), [t, n];
}
function Gs(e, t, n) {
  const s = Math.round(t / e[0]) * e[0], r = Math.round(n / e[1]) * e[1];
  return [s, r];
}
function pd(e) {
  return e.props.axis === "both" || e.props.axis === "x";
}
function md(e) {
  return e.props.axis === "both" || e.props.axis === "y";
}
function An(e, t, n) {
  const s = typeof t == "number" ? id(e, t) : null;
  if (typeof t == "number" && !s) return null;
  const r = bs(n), i = n.props.offsetParent || r.offsetParent || r.ownerDocument.body;
  return rd(s || e, i, n.props.scale);
}
function On(e, t, n) {
  const s = !Ht(e.lastX), r = bs(e);
  return s ? {
    node: r,
    deltaX: 0,
    deltaY: 0,
    lastX: t,
    lastY: n,
    x: t,
    y: n
  } : {
    node: r,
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
function gd(e) {
  return {
    left: e.left,
    top: e.top,
    right: e.right,
    bottom: e.bottom
  };
}
function bs(e) {
  const t = e.findDOMNode();
  if (!t)
    throw new Error("<DraggableCore>: Unmounted during event!");
  return t;
}
var bd = typeof process < "u" && process.env.DRAGGABLE_DEBUG ? console.log.bind(console) : function() {
}, nt = bd, Ze = {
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
}, ht = Ze.mouse, St = class extends l.Component {
  constructor() {
    super(...arguments), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = (e) => {
      if (this.props.onMouseDown(e), !this.props.allowAnyClick && (typeof e.button == "number" && e.button !== 0 || e.ctrlKey)) return !1;
      const t = this.findDOMNode();
      if (!t || !t.ownerDocument || !t.ownerDocument.body)
        throw new Error("<DraggableCore> not mounted on DragStart!");
      const { ownerDocument: n } = t;
      if (this.props.disabled || !(e.target instanceof n.defaultView.Node) || this.props.handle && !qs(e.target, this.props.handle, t) || this.props.cancel && qs(e.target, this.props.cancel, t))
        return;
      e.type === "touchstart" && !this.props.allowMobileScroll && e.preventDefault();
      const s = ld(e);
      this.touchIdentifier = s;
      const r = An(e, s, this);
      if (r == null) return;
      const { x: i, y: o } = r, c = On(this, i, o);
      nt("DraggableCore: handleDragStart: %j", c), nt("calling", this.props.onStart), !(this.props.onStart(e, c) === !1 || this.mounted === !1) && (this.props.enableUserSelectHack && cd(n, this.props.nonce), this.dragging = !0, this.lastX = i, this.lastY = o, Mn(n, ht.move, this.handleDrag), Mn(n, ht.stop, this.handleDragStop));
    }, this.handleDrag = (e) => {
      const t = An(e, this.touchIdentifier, this);
      if (t == null) return;
      let { x: n, y: s } = t;
      if (Array.isArray(this.props.grid)) {
        let o = n - this.lastX, c = s - this.lastY;
        if ([o, c] = Gs(this.props.grid, o, c), !o && !c) return;
        n = this.lastX + o, s = this.lastY + c;
      }
      const r = On(this, n, s);
      if (nt("DraggableCore: handleDrag: %j", r), this.props.onDrag(e, r) === !1 || this.mounted === !1) {
        try {
          this.handleDragStop(new MouseEvent("mouseup"));
        } catch {
          const o = document.createEvent("MouseEvents");
          o.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(o);
        }
        return;
      }
      this.lastX = n, this.lastY = s;
    }, this.handleDragStop = (e) => {
      if (!this.dragging) return;
      const t = An(e, this.touchIdentifier, this);
      if (t == null) return;
      let { x: n, y: s } = t;
      if (Array.isArray(this.props.grid)) {
        let c = n - this.lastX || 0, u = s - this.lastY || 0;
        [c, u] = Gs(this.props.grid, c, u), n = this.lastX + c, s = this.lastY + u;
      }
      const r = On(this, n, s);
      if (this.props.onStop(e, r) === !1 || this.mounted === !1) return !1;
      const o = this.findDOMNode();
      o && this.props.enableUserSelectHack && Xs(o.ownerDocument), nt("DraggableCore: handleDragStop: %j", r), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, o && (nt("DraggableCore: Removing handlers"), bt(o.ownerDocument, ht.move, this.handleDrag), bt(o.ownerDocument, ht.stop, this.handleDragStop));
    }, this.onMouseDown = (e) => (ht = Ze.mouse, this.handleDragStart(e)), this.onMouseUp = (e) => (ht = Ze.mouse, this.handleDragStop(e)), this.onTouchStart = (e) => (ht = Ze.touch, this.handleDragStart(e)), this.onTouchEnd = (e) => (ht = Ze.touch, this.handleDragStop(e));
  }
  componentDidMount() {
    this.mounted = !0;
    const e = this.findDOMNode();
    e && Mn(e, Ze.touch.start, this.onTouchStart, { passive: !1 });
  }
  componentWillUnmount() {
    this.mounted = !1;
    const e = this.findDOMNode();
    if (e) {
      const { ownerDocument: t } = e;
      bt(t, Ze.mouse.move, this.handleDrag), bt(t, Ze.touch.move, this.handleDrag), bt(t, Ze.mouse.stop, this.handleDragStop), bt(t, Ze.touch.stop, this.handleDragStop), bt(e, Ze.touch.start, this.onTouchStart, { passive: !1 }), this.props.enableUserSelectHack && Xs(t);
    }
  }
  // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
  // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
  findDOMNode() {
    var e;
    if ((e = this.props) != null && e.nodeRef)
      return this.props.nodeRef.current;
    const t = wr;
    return typeof t.findDOMNode == "function" ? t.findDOMNode(this) : (nt(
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
  allowAnyClick: Y.bool,
  /**
   * `allowMobileScroll` turns off cancellation of the 'touchstart' event
   * on mobile devices. Only enable this if you are having trouble with click
   * events. Prefer using 'handle' / 'cancel' instead.
   *
   * Defaults to `false`.
   */
  allowMobileScroll: Y.bool,
  children: Y.node.isRequired,
  /**
   * `disabled`, if true, stops the <Draggable> from dragging. All handlers,
   * with the exception of `onMouseDown`, will not fire.
   */
  disabled: Y.bool,
  /**
   * By default, we add 'user-select:none' attributes to the document body
   * to prevent ugly text selection during drag. If this is causing problems
   * for your app, set this to `false`.
   */
  enableUserSelectHack: Y.bool,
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
  grid: Y.arrayOf(Y.number),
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
  handle: Y.string,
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
  cancel: Y.string,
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
  nodeRef: Y.object,
  /**
   * `nonce` is applied to the dynamically-injected <style> element used by the
   * user-select hack, so it isn't blocked under a strict Content Security
   * Policy (`style-src` without `'unsafe-inline'`). If omitted, webpack's
   * `__webpack_nonce__` global is used when available.
   */
  nonce: Y.string,
  /**
   * Called when dragging starts.
   * If this function returns the boolean false, dragging will be canceled.
   */
  onStart: Y.func,
  /**
   * Called while dragging.
   * If this function returns the boolean false, dragging will be canceled.
   */
  onDrag: Y.func,
  /**
   * Called when dragging stops.
   * If this function returns the boolean false, the drag will remain active.
   */
  onStop: Y.func,
  /**
   * A workaround option which can be passed if onMouseDown needs to be accessed,
   * since it'll always be blocked (as there is internal use of onMouseDown)
   */
  onMouseDown: Y.func,
  /**
   * `scale`, if set, applies scaling while dragging an element
   */
  scale: Y.number,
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
var xs = class extends l.Component {
  constructor(e) {
    super(e), this.onDragStart = (t, n) => {
      if (nt("Draggable: onDragStart: %j", n), this.props.onStart(t, Tn(this, n)) === !1) return !1;
      this.setState({ dragging: !0, dragged: !0 });
    }, this.onDrag = (t, n) => {
      if (!this.state.dragging) return !1;
      nt("Draggable: onDrag: %j", n);
      const s = Tn(this, n), r = {
        x: s.x,
        y: s.y,
        slackX: 0,
        slackY: 0
      };
      if (this.props.bounds) {
        const { x: o, y: c } = r;
        r.x += this.state.slackX, r.y += this.state.slackY;
        const [u, x] = hd(this, r.x, r.y);
        r.x = u, r.y = x, r.slackX = this.state.slackX + (o - r.x), r.slackY = this.state.slackY + (c - r.y), s.x = r.x, s.y = r.y, s.deltaX = r.x - this.state.x, s.deltaY = r.y - this.state.y;
      }
      if (this.props.onDrag(t, s) === !1) return !1;
      this.setState(r);
    }, this.onDragStop = (t, n) => {
      if (!this.state.dragging || this.props.onStop(t, Tn(this, n)) === !1) return !1;
      nt("Draggable: onDragStop: %j", n);
      const r = {
        dragging: !1,
        slackX: 0,
        slackY: 0
      };
      if (!!this.props.position) {
        const { x: o, y: c } = this.props.position;
        r.x = o, r.y = c;
      }
      this.setState(r);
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
    return e && (!t || e.x !== t.x || e.y !== t.y) ? (nt("Draggable: getDerivedStateFromProps %j", { position: e, prevPropsPosition: t }), {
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
    const t = wr;
    return typeof t.findDOMNode == "function" ? t.findDOMNode(this) : null;
  }
  render() {
    const {
      axis: e,
      bounds: t,
      children: n,
      defaultPosition: s,
      defaultClassName: r,
      defaultClassNameDragging: i,
      defaultClassNameDragged: o,
      position: c,
      positionOffset: u,
      scale: x,
      ...p
    } = this.props;
    let m = {}, b = null;
    const v = !!!c || this.state.dragging, d = c || s, h = {
      // Set left if horizontal drag is enabled
      x: pd(this) && v ? this.state.x : d.x,
      // Set top if vertical drag is enabled
      y: md(this) && v ? this.state.y : d.y
    };
    this.state.isElementSVG ? b = ad(h, u) : m = od(h, u);
    const g = l.Children.only(n), D = ts(g.props.className || "", r, {
      [i]: this.state.dragging,
      [o]: this.state.dragged
    });
    return /* @__PURE__ */ l.createElement(St, { ...p, onStart: this.onDragStart, onDrag: this.onDrag, onStop: this.onDragStop }, l.cloneElement(g, {
      className: D,
      style: { ...g.props.style, ...m },
      transform: b
    }));
  }
};
xs.displayName = "Draggable";
xs.propTypes = {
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
  axis: Y.oneOf(["both", "x", "y", "none"]),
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
  bounds: Y.oneOfType([
    Y.shape({
      left: Y.number,
      right: Y.number,
      top: Y.number,
      bottom: Y.number
    }),
    Y.string,
    Y.oneOf([!1])
  ]),
  defaultClassName: Y.string,
  defaultClassNameDragging: Y.string,
  defaultClassNameDragged: Y.string,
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
  defaultPosition: Y.shape({
    x: Y.number,
    y: Y.number
  }),
  positionOffset: Y.shape({
    x: Y.oneOfType([Y.number, Y.string]),
    y: Y.oneOfType([Y.number, Y.string])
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
  position: Y.shape({
    x: Y.number,
    y: Y.number
  }),
  /**
   * These properties should be defined on the child, not here.
   */
  className: Bt,
  style: Bt,
  transform: Bt
};
xs.defaultProps = {
  ...St.defaultProps,
  axis: "both",
  bounds: !1,
  defaultClassName: "react-draggable",
  defaultClassNameDragging: "react-draggable-dragging",
  defaultClassNameDragged: "react-draggable-dragged",
  defaultPosition: { x: 0, y: 0 },
  scale: 1
};
var Tt = { exports: {} }, _t = {}, It = { exports: {} }, cn = { exports: {} }, Zs;
function xd() {
  if (Zs) return cn.exports;
  Zs = 1;
  function e(n) {
    var s, r, i = "";
    if (typeof n == "string" || typeof n == "number") i += n;
    else if (typeof n == "object") if (Array.isArray(n)) {
      var o = n.length;
      for (s = 0; s < o; s++) n[s] && (r = e(n[s])) && (i && (i += " "), i += r);
    } else for (r in n) n[r] && (i && (i += " "), i += r);
    return i;
  }
  function t() {
    for (var n, s, r = 0, i = "", o = arguments.length; r < o; r++) (n = arguments[r]) && (s = e(n)) && (i && (i += " "), i += s);
    return i;
  }
  return cn.exports = t, cn.exports.clsx = t, cn.exports;
}
var _n, Js;
function vd() {
  if (Js) return _n;
  Js = 1;
  var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, s = Object.getOwnPropertyNames, r = Object.getPrototypeOf, i = Object.prototype.hasOwnProperty, o = (f, y) => {
    for (var $ in y)
      t(f, $, { get: y[$], enumerable: !0 });
  }, c = (f, y, $, P) => {
    if (y && typeof y == "object" || typeof y == "function")
      for (let R of s(y))
        !i.call(f, R) && R !== $ && t(f, R, { get: () => y[R], enumerable: !(P = n(y, R)) || P.enumerable });
    return f;
  }, u = (f, y, $) => ($ = f != null ? e(r(f)) : {}, c(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    !f || !f.__esModule ? t($, "default", { value: f, enumerable: !0 }) : $,
    f
  )), x = (f) => c(t({}, "__esModule", { value: !0 }), f), p = {};
  o(p, {
    DraggableCore: () => He,
    default: () => Ve
  }), _n = x(p);
  var m = u(Yt()), b = u(/* @__PURE__ */ Xt()), C = u(Ds()), v = xd();
  function d(f, y) {
    for (let $ = 0, P = f.length; $ < P; $++)
      if (y.apply(y, [f[$], $, f])) return f[$];
  }
  function h(f) {
    return typeof f == "function" || Object.prototype.toString.call(f) === "[object Function]";
  }
  function g(f) {
    return typeof f == "number" && !isNaN(f);
  }
  function D(f) {
    return parseInt(f, 10);
  }
  function w(f, y, $) {
    if (f[y])
      return new Error(`Invalid prop ${y} passed to ${$} - do not set this, set it on the child.`);
  }
  var B = ["Moz", "Webkit", "O", "ms"];
  function N(f = "transform") {
    var y, $;
    if (typeof window > "u") return "";
    const P = ($ = (y = window.document) == null ? void 0 : y.documentElement) == null ? void 0 : $.style;
    if (!P || f in P) return "";
    for (let R = 0; R < B.length; R++)
      if (M(f, B[R]) in P) return B[R];
    return "";
  }
  function M(f, y) {
    return y ? `${y}${j(f)}` : f;
  }
  function j(f) {
    let y = "", $ = !0;
    for (let P = 0; P < f.length; P++)
      $ ? (y += f[P].toUpperCase(), $ = !1) : f[P] === "-" ? $ = !0 : y += f[P];
    return y;
  }
  var A = N(), L = "";
  function F(f, y) {
    var $;
    L || (L = ($ = d([
      "matches",
      "webkitMatchesSelector",
      "mozMatchesSelector",
      "msMatchesSelector",
      "oMatchesSelector"
    ], function(R) {
      return h(f[R]);
    })) != null ? $ : "");
    const P = f[L];
    return h(P) ? !!P.call(f, y) : !1;
  }
  function z(f, y, $) {
    let P = f;
    do {
      if (F(P, y)) return !0;
      if (P === $) return !1;
      P = P.parentNode;
    } while (P);
    return !1;
  }
  function E(f, y, $, P) {
    if (!f) return;
    const R = { capture: !0, ...P }, ue = $;
    f.addEventListener ? f.addEventListener(y, ue, R) : f.attachEvent ? f.attachEvent("on" + y, ue) : f["on" + y] = ue;
  }
  function S(f, y, $, P) {
    if (!f) return;
    const R = { capture: !0, ...P }, ue = $;
    f.removeEventListener ? f.removeEventListener(y, ue, R) : f.detachEvent ? f.detachEvent("on" + y, ue) : f["on" + y] = null;
  }
  function T(f) {
    let y = f.clientHeight;
    const $ = f.ownerDocument.defaultView.getComputedStyle(f);
    return y += D($.borderTopWidth), y += D($.borderBottomWidth), y;
  }
  function Z(f) {
    let y = f.clientWidth;
    const $ = f.ownerDocument.defaultView.getComputedStyle(f);
    return y += D($.borderLeftWidth), y += D($.borderRightWidth), y;
  }
  function k(f) {
    let y = f.clientHeight;
    const $ = f.ownerDocument.defaultView.getComputedStyle(f);
    return y -= D($.paddingTop), y -= D($.paddingBottom), y;
  }
  function _(f) {
    let y = f.clientWidth;
    const $ = f.ownerDocument.defaultView.getComputedStyle(f);
    return y -= D($.paddingLeft), y -= D($.paddingRight), y;
  }
  function K(f, y, $) {
    const R = y === y.ownerDocument.body ? { left: 0, top: 0 } : y.getBoundingClientRect(), ue = (f.clientX + y.scrollLeft - R.left) / $, G = (f.clientY + y.scrollTop - R.top) / $;
    return { x: ue, y: G };
  }
  function te(f, y) {
    const $ = H(f, y, "px");
    return { [M("transform", A)]: $ };
  }
  function q(f, y) {
    return H(f, y, "");
  }
  function H({ x: f, y }, $, P) {
    let R = `translate(${f}${P},${y}${P})`;
    if ($) {
      const ue = `${typeof $.x == "string" ? $.x : $.x + P}`, G = `${typeof $.y == "string" ? $.y : $.y + P}`;
      R = `translate(${ue}, ${G})` + R;
    }
    return R;
  }
  function O(f, y) {
    return f.targetTouches && d(f.targetTouches, ($) => y === $.identifier) || f.changedTouches && d(f.changedTouches, ($) => y === $.identifier);
  }
  function oe(f) {
    if (f.targetTouches && f.targetTouches[0]) return f.targetTouches[0].identifier;
    if (f.changedTouches && f.changedTouches[0]) return f.changedTouches[0].identifier;
  }
  function xe() {
    return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
  }
  function ye(f, y) {
    if (!f) return;
    let $ = f.getElementById("react-draggable-style-el");
    if (!$) {
      $ = f.createElement("style"), $.type = "text/css", $.id = "react-draggable-style-el";
      const P = y ?? xe();
      P && $.setAttribute("nonce", P), $.innerHTML = `.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`, $.innerHTML += `.react-draggable-transparent-selection *::selection {all: inherit;}
`, f.getElementsByTagName("head")[0].appendChild($);
    }
    f.body && Le(f.body, "react-draggable-transparent-selection");
  }
  function J(f) {
    window.requestAnimationFrame ? window.requestAnimationFrame(() => {
      pe(f);
    }) : pe(f);
  }
  function pe(f) {
    if (f)
      try {
        f.body && ae(f.body, "react-draggable-transparent-selection");
        const y = f.selection;
        if (y)
          y.empty();
        else {
          const $ = (f.defaultView || window).getSelection();
          $ && $.type !== "Caret" && $.removeAllRanges();
        }
      } catch {
      }
  }
  function Le(f, y) {
    f.classList ? f.classList.add(y) : f.className.match(new RegExp(`(?:^|\\s)${y}(?!\\S)`)) || (f.className += ` ${y}`);
  }
  function ae(f, y) {
    f.classList ? f.classList.remove(y) : f.className = f.className.replace(new RegExp(`(?:^|\\s)${y}(?!\\S)`, "g"), "");
  }
  function $e(f, y, $) {
    if (!f.props.bounds) return [y, $];
    let { bounds: P } = f.props;
    P = typeof P == "string" ? P : Ue(P);
    const R = Qe(f);
    if (typeof P == "string") {
      const { ownerDocument: ue } = R, G = ue.defaultView;
      if (!G)
        throw new Error("Cannot resolve the owner window of the draggable node.");
      let ce;
      if (P === "parent" ? ce = R.parentNode : ce = R.getRootNode().querySelector(P), !(ce instanceof G.HTMLElement))
        throw new Error('Bounds selector "' + P + '" could not find an element.');
      const Be = ce, Ce = G.getComputedStyle(R), et = G.getComputedStyle(Be);
      P = {
        left: -R.offsetLeft + D(et.paddingLeft) + D(Ce.marginLeft),
        top: -R.offsetTop + D(et.paddingTop) + D(Ce.marginTop),
        right: _(Be) - Z(R) - R.offsetLeft + D(et.paddingRight) - D(Ce.marginRight),
        bottom: k(Be) - T(R) - R.offsetTop + D(et.paddingBottom) - D(Ce.marginBottom)
      };
    }
    return g(P.right) && (y = Math.min(y, P.right)), g(P.bottom) && ($ = Math.min($, P.bottom)), g(P.left) && (y = Math.max(y, P.left)), g(P.top) && ($ = Math.max($, P.top)), [y, $];
  }
  function le(f, y, $) {
    const P = Math.round(y / f[0]) * f[0], R = Math.round($ / f[1]) * f[1];
    return [P, R];
  }
  function Ke(f) {
    return f.props.axis === "both" || f.props.axis === "x";
  }
  function Fe(f) {
    return f.props.axis === "both" || f.props.axis === "y";
  }
  function Je(f, y, $) {
    const P = typeof y == "number" ? O(f, y) : null;
    if (typeof y == "number" && !P) return null;
    const R = Qe($), ue = $.props.offsetParent || R.offsetParent || R.ownerDocument.body;
    return K(P || f, ue, $.props.scale);
  }
  function Ie(f, y, $) {
    const P = !g(f.lastX), R = Qe(f);
    return P ? {
      node: R,
      deltaX: 0,
      deltaY: 0,
      lastX: y,
      lastY: $,
      x: y,
      y: $
    } : {
      node: R,
      deltaX: y - f.lastX,
      deltaY: $ - f.lastY,
      lastX: f.lastX,
      lastY: f.lastY,
      x: y,
      y: $
    };
  }
  function Me(f, y) {
    const $ = f.props.scale;
    return {
      node: y.node,
      x: f.state.x + y.deltaX / $,
      y: f.state.y + y.deltaY / $,
      deltaX: y.deltaX / $,
      deltaY: y.deltaY / $,
      lastX: f.state.x,
      lastY: f.state.y
    };
  }
  function Ue(f) {
    return {
      left: f.left,
      top: f.top,
      right: f.right,
      bottom: f.bottom
    };
  }
  function Qe(f) {
    const y = f.findDOMNode();
    if (!y)
      throw new Error("<DraggableCore>: Unmounted during event!");
    return y;
  }
  var he = u(Yt()), V = u(/* @__PURE__ */ Xt()), Ne = u(Ds()), je = typeof process < "u" && process.env.DRAGGABLE_DEBUG ? console.log.bind(console) : function() {
  }, De = je, Ae = {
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
  }, ke = Ae.mouse, He = class extends he.Component {
    constructor() {
      super(...arguments), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = (f) => {
        if (this.props.onMouseDown(f), !this.props.allowAnyClick && (typeof f.button == "number" && f.button !== 0 || f.ctrlKey)) return !1;
        const y = this.findDOMNode();
        if (!y || !y.ownerDocument || !y.ownerDocument.body)
          throw new Error("<DraggableCore> not mounted on DragStart!");
        const { ownerDocument: $ } = y;
        if (this.props.disabled || !(f.target instanceof $.defaultView.Node) || this.props.handle && !z(f.target, this.props.handle, y) || this.props.cancel && z(f.target, this.props.cancel, y))
          return;
        f.type === "touchstart" && !this.props.allowMobileScroll && f.preventDefault();
        const P = oe(f);
        this.touchIdentifier = P;
        const R = Je(f, P, this);
        if (R == null) return;
        const { x: ue, y: G } = R, ce = Ie(this, ue, G);
        De("DraggableCore: handleDragStart: %j", ce), De("calling", this.props.onStart), !(this.props.onStart(f, ce) === !1 || this.mounted === !1) && (this.props.enableUserSelectHack && ye($, this.props.nonce), this.dragging = !0, this.lastX = ue, this.lastY = G, E($, ke.move, this.handleDrag), E($, ke.stop, this.handleDragStop));
      }, this.handleDrag = (f) => {
        const y = Je(f, this.touchIdentifier, this);
        if (y == null) return;
        let { x: $, y: P } = y;
        if (Array.isArray(this.props.grid)) {
          let G = $ - this.lastX, ce = P - this.lastY;
          if ([G, ce] = le(this.props.grid, G, ce), !G && !ce) return;
          $ = this.lastX + G, P = this.lastY + ce;
        }
        const R = Ie(this, $, P);
        if (De("DraggableCore: handleDrag: %j", R), this.props.onDrag(f, R) === !1 || this.mounted === !1) {
          try {
            this.handleDragStop(new MouseEvent("mouseup"));
          } catch {
            const G = document.createEvent("MouseEvents");
            G.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(G);
          }
          return;
        }
        this.lastX = $, this.lastY = P;
      }, this.handleDragStop = (f) => {
        if (!this.dragging) return;
        const y = Je(f, this.touchIdentifier, this);
        if (y == null) return;
        let { x: $, y: P } = y;
        if (Array.isArray(this.props.grid)) {
          let ce = $ - this.lastX || 0, Be = P - this.lastY || 0;
          [ce, Be] = le(this.props.grid, ce, Be), $ = this.lastX + ce, P = this.lastY + Be;
        }
        const R = Ie(this, $, P);
        if (this.props.onStop(f, R) === !1 || this.mounted === !1) return !1;
        const G = this.findDOMNode();
        G && this.props.enableUserSelectHack && J(G.ownerDocument), De("DraggableCore: handleDragStop: %j", R), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, G && (De("DraggableCore: Removing handlers"), S(G.ownerDocument, ke.move, this.handleDrag), S(G.ownerDocument, ke.stop, this.handleDragStop));
      }, this.onMouseDown = (f) => (ke = Ae.mouse, this.handleDragStart(f)), this.onMouseUp = (f) => (ke = Ae.mouse, this.handleDragStop(f)), this.onTouchStart = (f) => (ke = Ae.touch, this.handleDragStart(f)), this.onTouchEnd = (f) => (ke = Ae.touch, this.handleDragStop(f));
    }
    componentDidMount() {
      this.mounted = !0;
      const f = this.findDOMNode();
      f && E(f, Ae.touch.start, this.onTouchStart, { passive: !1 });
    }
    componentWillUnmount() {
      this.mounted = !1;
      const f = this.findDOMNode();
      if (f) {
        const { ownerDocument: y } = f;
        S(y, Ae.mouse.move, this.handleDrag), S(y, Ae.touch.move, this.handleDrag), S(y, Ae.mouse.stop, this.handleDragStop), S(y, Ae.touch.stop, this.handleDragStop), S(f, Ae.touch.start, this.onTouchStart, { passive: !1 }), this.props.enableUserSelectHack && J(y);
      }
    }
    // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
    // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
    findDOMNode() {
      var f;
      if ((f = this.props) != null && f.nodeRef)
        return this.props.nodeRef.current;
      const y = Ne.default;
      return typeof y.findDOMNode == "function" ? y.findDOMNode(this) : (De(
        "react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef"
      ), null);
    }
    render() {
      return he.cloneElement(he.Children.only(this.props.children), {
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
  He.displayName = "DraggableCore", He.propTypes = {
    /**
     * `allowAnyClick` allows dragging using any mouse button.
     * By default, we only accept the left button.
     *
     * Defaults to `false`.
     */
    allowAnyClick: V.default.bool,
    /**
     * `allowMobileScroll` turns off cancellation of the 'touchstart' event
     * on mobile devices. Only enable this if you are having trouble with click
     * events. Prefer using 'handle' / 'cancel' instead.
     *
     * Defaults to `false`.
     */
    allowMobileScroll: V.default.bool,
    children: V.default.node.isRequired,
    /**
     * `disabled`, if true, stops the <Draggable> from dragging. All handlers,
     * with the exception of `onMouseDown`, will not fire.
     */
    disabled: V.default.bool,
    /**
     * By default, we add 'user-select:none' attributes to the document body
     * to prevent ugly text selection during drag. If this is causing problems
     * for your app, set this to `false`.
     */
    enableUserSelectHack: V.default.bool,
    /**
     * `offsetParent`, if set, uses the passed DOM node to compute drag offsets
     * instead of using the parent node.
     */
    offsetParent: function(f, y) {
      if (f[y] && f[y].nodeType !== 1)
        throw new Error("Draggable's offsetParent must be a DOM Node.");
    },
    /**
     * `grid` specifies the x and y that dragging should snap to.
     */
    grid: V.default.arrayOf(V.default.number),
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
    handle: V.default.string,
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
    cancel: V.default.string,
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
    nodeRef: V.default.object,
    /**
     * `nonce` is applied to the dynamically-injected <style> element used by the
     * user-select hack, so it isn't blocked under a strict Content Security
     * Policy (`style-src` without `'unsafe-inline'`). If omitted, webpack's
     * `__webpack_nonce__` global is used when available.
     */
    nonce: V.default.string,
    /**
     * Called when dragging starts.
     * If this function returns the boolean false, dragging will be canceled.
     */
    onStart: V.default.func,
    /**
     * Called while dragging.
     * If this function returns the boolean false, dragging will be canceled.
     */
    onDrag: V.default.func,
    /**
     * Called when dragging stops.
     * If this function returns the boolean false, the drag will remain active.
     */
    onStop: V.default.func,
    /**
     * A workaround option which can be passed if onMouseDown needs to be accessed,
     * since it'll always be blocked (as there is internal use of onMouseDown)
     */
    onMouseDown: V.default.func,
    /**
     * `scale`, if set, applies scaling while dragging an element
     */
    scale: V.default.number,
    /**
     * These properties should be defined on the child, not here.
     */
    className: w,
    style: w,
    transform: w
  }, He.defaultProps = {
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
  var Ve = class extends m.Component {
    constructor(f) {
      super(f), this.onDragStart = (y, $) => {
        if (De("Draggable: onDragStart: %j", $), this.props.onStart(y, Me(this, $)) === !1) return !1;
        this.setState({ dragging: !0, dragged: !0 });
      }, this.onDrag = (y, $) => {
        if (!this.state.dragging) return !1;
        De("Draggable: onDrag: %j", $);
        const P = Me(this, $), R = {
          x: P.x,
          y: P.y,
          slackX: 0,
          slackY: 0
        };
        if (this.props.bounds) {
          const { x: G, y: ce } = R;
          R.x += this.state.slackX, R.y += this.state.slackY;
          const [Be, Ce] = $e(this, R.x, R.y);
          R.x = Be, R.y = Ce, R.slackX = this.state.slackX + (G - R.x), R.slackY = this.state.slackY + (ce - R.y), P.x = R.x, P.y = R.y, P.deltaX = R.x - this.state.x, P.deltaY = R.y - this.state.y;
        }
        if (this.props.onDrag(y, P) === !1) return !1;
        this.setState(R);
      }, this.onDragStop = (y, $) => {
        if (!this.state.dragging || this.props.onStop(y, Me(this, $)) === !1) return !1;
        De("Draggable: onDragStop: %j", $);
        const R = {
          dragging: !1,
          slackX: 0,
          slackY: 0
        };
        if (!!this.props.position) {
          const { x: G, y: ce } = this.props.position;
          R.x = G, R.y = ce;
        }
        this.setState(R);
      }, this.state = {
        // Whether or not we are currently dragging.
        dragging: !1,
        // Whether or not we have been dragged before.
        dragged: !1,
        // Current transform x and y.
        x: f.position ? f.position.x : f.defaultPosition.x,
        y: f.position ? f.position.y : f.defaultPosition.y,
        prevPropsPosition: { ...f.position },
        // Used for compensating for out-of-bounds drags
        slackX: 0,
        slackY: 0,
        // Can only determine if SVG after mounting
        isElementSVG: !1
      }, f.position && !(f.onDrag || f.onStop) && console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.");
    }
    // React 16.3+
    // Arity (props, state)
    static getDerivedStateFromProps({ position: f }, { prevPropsPosition: y }) {
      return f && (!y || f.x !== y.x || f.y !== y.y) ? (De("Draggable: getDerivedStateFromProps %j", { position: f, prevPropsPosition: y }), {
        x: f.x,
        y: f.y,
        prevPropsPosition: { ...f }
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
      var f;
      if ((f = this.props) != null && f.nodeRef)
        return this.props.nodeRef.current;
      const y = C.default;
      return typeof y.findDOMNode == "function" ? y.findDOMNode(this) : null;
    }
    render() {
      const {
        axis: f,
        bounds: y,
        children: $,
        defaultPosition: P,
        defaultClassName: R,
        defaultClassNameDragging: ue,
        defaultClassNameDragged: G,
        position: ce,
        positionOffset: Be,
        scale: Ce,
        ...et
      } = this.props;
      let lt = {}, Ge = null;
      const Q = !!!ce || this.state.dragging, ee = ce || P, me = {
        // Set left if horizontal drag is enabled
        x: Ke(this) && Q ? this.state.x : ee.x,
        // Set top if vertical drag is enabled
        y: Fe(this) && Q ? this.state.y : ee.y
      };
      this.state.isElementSVG ? Ge = q(me, Be) : lt = te(me, Be);
      const se = m.Children.only($), Se = (0, v.clsx)(se.props.className || "", R, {
        [ue]: this.state.dragging,
        [G]: this.state.dragged
      });
      return /* @__PURE__ */ m.createElement(He, { ...et, onStart: this.onDragStart, onDrag: this.onDrag, onStop: this.onDragStop }, m.cloneElement(se, {
        className: Se,
        style: { ...se.props.style, ...lt },
        transform: Ge
      }));
    }
  };
  return Ve.displayName = "Draggable", Ve.propTypes = {
    // Accepts all props <DraggableCore> accepts.
    ...He.propTypes,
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
    className: w,
    style: w,
    transform: w
  }, Ve.defaultProps = {
    ...He.defaultProps,
    axis: "both",
    bounds: !1,
    defaultClassName: "react-draggable",
    defaultClassNameDragging: "react-draggable-dragging",
    defaultClassNameDragged: "react-draggable-dragged",
    defaultPosition: { x: 0, y: 0 },
    scale: 1
  }, _n;
}
var Qs;
function Pa() {
  if (Qs) return It.exports;
  Qs = 1;
  const e = vd(), t = e.DraggableCore, n = e.default || e;
  return It.exports = n, It.exports.default = n, It.exports.DraggableCore = t, It.exports;
}
var dn = {}, er;
function yd() {
  if (er) return dn;
  er = 1, dn.__esModule = !0, dn.cloneElement = c;
  var e = t(Yt());
  function t(u) {
    return u && u.__esModule ? u : { default: u };
  }
  function n(u, x) {
    var p = Object.keys(u);
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(u);
      x && (m = m.filter(function(b) {
        return Object.getOwnPropertyDescriptor(u, b).enumerable;
      })), p.push.apply(p, m);
    }
    return p;
  }
  function s(u) {
    for (var x = 1; x < arguments.length; x++) {
      var p = arguments[x] != null ? arguments[x] : {};
      x % 2 ? n(Object(p), !0).forEach(function(m) {
        r(u, m, p[m]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(u, Object.getOwnPropertyDescriptors(p)) : n(Object(p)).forEach(function(m) {
        Object.defineProperty(u, m, Object.getOwnPropertyDescriptor(p, m));
      });
    }
    return u;
  }
  function r(u, x, p) {
    return (x = i(x)) in u ? Object.defineProperty(u, x, { value: p, enumerable: !0, configurable: !0, writable: !0 }) : u[x] = p, u;
  }
  function i(u) {
    var x = o(u, "string");
    return typeof x == "symbol" ? x : x + "";
  }
  function o(u, x) {
    if (typeof u != "object" || !u) return u;
    var p = u[Symbol.toPrimitive];
    if (p !== void 0) {
      var m = p.call(u, x);
      if (typeof m != "object") return m;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (x === "string" ? String : Number)(u);
  }
  function c(u, x) {
    return x.style && u.props.style && (x.style = s(s({}, u.props.style), x.style)), x.className && u.props.className && (x.className = u.props.className + " " + x.className), /* @__PURE__ */ e.default.cloneElement(u, x);
  }
  return dn;
}
var Lt = {}, tr;
function Na() {
  if (tr) return Lt;
  tr = 1, Lt.__esModule = !0, Lt.resizableProps = void 0;
  var e = t(/* @__PURE__ */ Xt());
  Pa();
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
      for (var n = arguments.length, s = new Array(n), r = 0; r < n; r++)
        s[r] = arguments[r];
      const i = s[0];
      return i.axis === "both" || i.axis === "y" ? e.default.number.isRequired(...s) : e.default.number(...s);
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
      for (var n = arguments.length, s = new Array(n), r = 0; r < n; r++)
        s[r] = arguments[r];
      const i = s[0];
      return i.axis === "both" || i.axis === "x" ? e.default.number.isRequired(...s) : e.default.number(...s);
    }
  }, Lt;
}
var nr;
function za() {
  if (nr) return _t;
  nr = 1, _t.__esModule = !0, _t.default = void 0;
  var e = i(Yt()), t = Pa(), n = yd(), s = Na();
  const r = ["children", "className", "draggableOpts", "width", "height", "handle", "handleSize", "lockAspectRatio", "axis", "minConstraints", "maxConstraints", "onResize", "onResizeStop", "onResizeStart", "resizeHandles", "transformScale"];
  function i(v, d) {
    if (typeof WeakMap == "function") var h = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new WeakMap();
    return (i = function(D, w) {
      if (!w && D && D.__esModule) return D;
      var B, N, M = { __proto__: null, default: D };
      if (D === null || typeof D != "object" && typeof D != "function") return M;
      if (B = w ? g : h) {
        if (B.has(D)) return B.get(D);
        B.set(D, M);
      }
      for (const j in D) j !== "default" && {}.hasOwnProperty.call(D, j) && ((N = (B = Object.defineProperty) && Object.getOwnPropertyDescriptor(D, j)) && (N.get || N.set) ? B(M, j, N) : M[j] = D[j]);
      return M;
    })(v, d);
  }
  function o() {
    return o = Object.assign ? Object.assign.bind() : function(v) {
      for (var d = 1; d < arguments.length; d++) {
        var h = arguments[d];
        for (var g in h) ({}).hasOwnProperty.call(h, g) && (v[g] = h[g]);
      }
      return v;
    }, o.apply(null, arguments);
  }
  function c(v, d) {
    if (v == null) return {};
    var h = {};
    for (var g in v) if ({}.hasOwnProperty.call(v, g)) {
      if (d.indexOf(g) !== -1) continue;
      h[g] = v[g];
    }
    return h;
  }
  function u(v, d) {
    var h = Object.keys(v);
    if (Object.getOwnPropertySymbols) {
      var g = Object.getOwnPropertySymbols(v);
      d && (g = g.filter(function(D) {
        return Object.getOwnPropertyDescriptor(v, D).enumerable;
      })), h.push.apply(h, g);
    }
    return h;
  }
  function x(v) {
    for (var d = 1; d < arguments.length; d++) {
      var h = arguments[d] != null ? arguments[d] : {};
      d % 2 ? u(Object(h), !0).forEach(function(g) {
        p(v, g, h[g]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(h)) : u(Object(h)).forEach(function(g) {
        Object.defineProperty(v, g, Object.getOwnPropertyDescriptor(h, g));
      });
    }
    return v;
  }
  function p(v, d, h) {
    return (d = m(d)) in v ? Object.defineProperty(v, d, { value: h, enumerable: !0, configurable: !0, writable: !0 }) : v[d] = h, v;
  }
  function m(v) {
    var d = b(v, "string");
    return typeof d == "symbol" ? d : d + "";
  }
  function b(v, d) {
    if (typeof v != "object" || !v) return v;
    var h = v[Symbol.toPrimitive];
    if (h !== void 0) {
      var g = h.call(v, d);
      if (typeof g != "object") return g;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (d === "string" ? String : Number)(v);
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
    runConstraints(d, h) {
      const g = this.props, D = g.minConstraints, w = g.maxConstraints, B = g.lockAspectRatio;
      if (!D && !w && !B) return [d, h];
      if (B) {
        const F = this.props.width / this.props.height, z = d - this.props.width, E = h - this.props.height;
        Math.abs(z) > Math.abs(E * F) ? h = d / F : d = h * F;
      }
      const N = d, M = h;
      let j = this.slack || [0, 0], A = j[0], L = j[1];
      return d += A, h += L, D && (d = Math.max(D[0], d), h = Math.max(D[1], h)), w && (d = Math.min(w[0], d), h = Math.min(w[1], h)), this.slack = [A + (N - d), L + (M - h)], [d, h];
    }
    /**
     * Wrapper around drag events to provide more useful data.
     *
     * @param  {String} handlerName Handler name to wrap.
     * @return {Function}           Handler function.
     */
    resizeHandler(d, h) {
      return (g, D) => {
        var w, B, N, M;
        let j = D.node, A = D.deltaX, L = D.deltaY;
        d === "onResizeStart" && this.resetData();
        const F = (this.props.axis === "both" || this.props.axis === "x") && h !== "n" && h !== "s", z = (this.props.axis === "both" || this.props.axis === "y") && h !== "e" && h !== "w";
        if (!F && !z) return;
        const E = h[0], S = h[h.length - 1], T = j.getBoundingClientRect();
        if (this.lastHandleRect != null) {
          if (S === "w") {
            const xe = T.left - this.lastHandleRect.left;
            A += xe;
          }
          if (E === "n") {
            const xe = T.top - this.lastHandleRect.top;
            L += xe;
          }
        }
        this.lastHandleRect = T, S === "w" && (A = -A), E === "n" && (L = -L);
        const Z = (w = (B = this.lastSize) == null ? void 0 : B.width) != null ? w : this.props.width, k = (N = (M = this.lastSize) == null ? void 0 : M.height) != null ? N : this.props.height;
        let _ = Z + (F ? A / this.props.transformScale : 0), K = k + (z ? L / this.props.transformScale : 0);
        var te = this.runConstraints(_, K);
        if (_ = te[0], K = te[1], d === "onResizeStop" && this.lastSize) {
          var q = this.lastSize;
          _ = q.width, K = q.height;
        }
        const H = _ !== Z || K !== k;
        d !== "onResizeStop" && (this.lastSize = {
          width: _,
          height: K
        });
        const O = typeof this.props[d] == "function" ? this.props[d] : null;
        O && !(d === "onResize" && !H) && (g.persist == null || g.persist(), O(g, {
          node: j,
          size: {
            width: _,
            height: K
          },
          handle: h
        })), d === "onResizeStop" && this.resetData();
      };
    }
    // Render a resize handle given an axis & DOM ref. Ref *must* be attached for
    // the underlying draggable library to work properly.
    renderResizeHandle(d, h) {
      const g = this.props.handle;
      if (!g)
        return /* @__PURE__ */ e.createElement("span", {
          className: "react-resizable-handle react-resizable-handle-" + d,
          ref: h
        });
      if (typeof g == "function")
        return g(d, h);
      const D = typeof g.type == "string", w = x({
        ref: h
      }, D ? {} : {
        handleAxis: d
      });
      return /* @__PURE__ */ e.cloneElement(g, w);
    }
    render() {
      const d = this.props, h = d.children, g = d.className, D = d.draggableOpts;
      d.width, d.height, d.handle, d.handleSize, d.lockAspectRatio, d.axis, d.minConstraints, d.maxConstraints, d.onResize, d.onResizeStop, d.onResizeStart;
      const w = d.resizeHandles;
      d.transformScale;
      const B = c(d, r);
      return (0, n.cloneElement)(h, x(x({}, B), {}, {
        className: (g ? g + " " : "") + "react-resizable",
        children: [...e.Children.toArray(h.props.children), ...w.map((N) => {
          var M;
          const j = (M = this.handleRefs[N]) != null ? M : this.handleRefs[N] = /* @__PURE__ */ e.createRef();
          return /* @__PURE__ */ e.createElement(t.DraggableCore, o({}, D, {
            nodeRef: j,
            key: "resizableHandle-" + N,
            onStop: this.resizeHandler("onResizeStop", N),
            onStart: this.resizeHandler("onResizeStart", N),
            onDrag: this.resizeHandler("onResize", N)
          }), this.renderResizeHandle(N, j));
        })]
      }));
    }
  };
  return _t.default = C, C.propTypes = s.resizableProps, C.defaultProps = {
    axis: "both",
    handleSize: [20, 20],
    lockAspectRatio: !1,
    minConstraints: [20, 20],
    maxConstraints: [1 / 0, 1 / 0],
    resizeHandles: ["se"],
    transformScale: 1
  }, _t;
}
var Ft = {}, sr;
function Dd() {
  if (sr) return Ft;
  sr = 1, Ft.__esModule = !0, Ft.default = void 0;
  var e = o(Yt()), t = i(/* @__PURE__ */ Xt()), n = i(za()), s = Na();
  const r = ["handle", "handleSize", "onResize", "onResizeStart", "onResizeStop", "draggableOpts", "minConstraints", "maxConstraints", "lockAspectRatio", "axis", "width", "height", "resizeHandles", "style", "transformScale"];
  function i(d) {
    return d && d.__esModule ? d : { default: d };
  }
  function o(d, h) {
    if (typeof WeakMap == "function") var g = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new WeakMap();
    return (o = function(w, B) {
      if (!B && w && w.__esModule) return w;
      var N, M, j = { __proto__: null, default: w };
      if (w === null || typeof w != "object" && typeof w != "function") return j;
      if (N = B ? D : g) {
        if (N.has(w)) return N.get(w);
        N.set(w, j);
      }
      for (const A in w) A !== "default" && {}.hasOwnProperty.call(w, A) && ((M = (N = Object.defineProperty) && Object.getOwnPropertyDescriptor(w, A)) && (M.get || M.set) ? N(j, A, M) : j[A] = w[A]);
      return j;
    })(d, h);
  }
  function c() {
    return c = Object.assign ? Object.assign.bind() : function(d) {
      for (var h = 1; h < arguments.length; h++) {
        var g = arguments[h];
        for (var D in g) ({}).hasOwnProperty.call(g, D) && (d[D] = g[D]);
      }
      return d;
    }, c.apply(null, arguments);
  }
  function u(d, h) {
    var g = Object.keys(d);
    if (Object.getOwnPropertySymbols) {
      var D = Object.getOwnPropertySymbols(d);
      h && (D = D.filter(function(w) {
        return Object.getOwnPropertyDescriptor(d, w).enumerable;
      })), g.push.apply(g, D);
    }
    return g;
  }
  function x(d) {
    for (var h = 1; h < arguments.length; h++) {
      var g = arguments[h] != null ? arguments[h] : {};
      h % 2 ? u(Object(g), !0).forEach(function(D) {
        p(d, D, g[D]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(d, Object.getOwnPropertyDescriptors(g)) : u(Object(g)).forEach(function(D) {
        Object.defineProperty(d, D, Object.getOwnPropertyDescriptor(g, D));
      });
    }
    return d;
  }
  function p(d, h, g) {
    return (h = m(h)) in d ? Object.defineProperty(d, h, { value: g, enumerable: !0, configurable: !0, writable: !0 }) : d[h] = g, d;
  }
  function m(d) {
    var h = b(d, "string");
    return typeof h == "symbol" ? h : h + "";
  }
  function b(d, h) {
    if (typeof d != "object" || !d) return d;
    var g = d[Symbol.toPrimitive];
    if (g !== void 0) {
      var D = g.call(d, h);
      if (typeof D != "object") return D;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (h === "string" ? String : Number)(d);
  }
  function C(d, h) {
    if (d == null) return {};
    var g = {};
    for (var D in d) if ({}.hasOwnProperty.call(d, D)) {
      if (h.indexOf(D) !== -1) continue;
      g[D] = d[D];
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
      }, this.onResize = (h, g) => {
        const D = g.size;
        this.props.onResize ? (h.persist == null || h.persist(), this.setState(D, () => this.props.onResize && this.props.onResize(h, g))) : this.setState(D);
      };
    }
    static getDerivedStateFromProps(h, g) {
      return g.propsWidth !== h.width || g.propsHeight !== h.height ? {
        width: h.width,
        height: h.height,
        propsWidth: h.width,
        propsHeight: h.height
      } : null;
    }
    render() {
      const h = this.props, g = h.handle, D = h.handleSize;
      h.onResize;
      const w = h.onResizeStart, B = h.onResizeStop, N = h.draggableOpts, M = h.minConstraints, j = h.maxConstraints, A = h.lockAspectRatio, L = h.axis;
      h.width, h.height;
      const F = h.resizeHandles, z = h.style, E = h.transformScale, S = C(h, r);
      return /* @__PURE__ */ e.createElement(n.default, {
        axis: L,
        draggableOpts: N,
        handle: g,
        handleSize: D,
        height: this.state.height,
        lockAspectRatio: A,
        maxConstraints: j,
        minConstraints: M,
        onResizeStart: w,
        onResize: this.onResize,
        onResizeStop: B,
        resizeHandles: F,
        transformScale: E,
        width: this.state.width
      }, /* @__PURE__ */ e.createElement("div", c({}, S, {
        style: x(x({}, z), {}, {
          width: this.state.width + "px",
          height: this.state.height + "px"
        })
      })));
    }
  };
  return Ft.default = v, v.propTypes = x(x({}, s.resizableProps), {}, {
    children: t.default.element
  }), Ft;
}
var rr;
function wd() {
  return rr || (rr = 1, Tt.exports = function() {
    throw new Error("Don't instantiate Resizable directly! Use require('react-resizable').Resizable");
  }, Tt.exports.Resizable = za().default, Tt.exports.ResizableBox = Dd().default), Tt.exports;
}
var $d = wd();
function or(e) {
  const {
    children: t,
    cols: n,
    containerWidth: s,
    margin: r,
    containerPadding: i,
    rowHeight: o,
    maxRows: c,
    isDraggable: u,
    isResizable: x,
    isBounded: p,
    static: m,
    useCSSTransforms: b = !0,
    usePercentages: C = !1,
    transformScale: v = 1,
    positionStrategy: d,
    dragThreshold: h = 0,
    droppingPosition: g,
    className: D = "",
    style: w,
    handle: B = "",
    cancel: N = "",
    x: M,
    y: j,
    w: A,
    h: L,
    minW: F = 1,
    maxW: z = 1 / 0,
    minH: E = 1,
    maxH: S = 1 / 0,
    i: T,
    resizeHandles: Z,
    resizeHandle: k,
    constraints: _ = pa,
    layoutItem: K,
    layout: te = [],
    onDragStart: q,
    onDrag: H,
    onDragStop: O,
    onResizeStart: oe,
    onResize: xe,
    onResizeStop: ye
  } = e, [J, pe] = l.useState(!1), [Le, ae] = l.useState(!1), $e = l.useRef(null), le = l.useRef({ left: 0, top: 0 }), Ke = l.useRef({
    top: 0,
    left: 0,
    width: 0,
    height: 0
  }), Fe = l.useRef(
    void 0
  ), Je = l.useRef(te);
  Je.current = te;
  const Ie = l.useRef(null), Me = l.useRef(null), Ue = l.useRef(!1), Qe = l.useRef({ x: 0, y: 0 }), he = l.useRef(!1), V = l.useMemo(
    () => ({
      cols: n,
      containerPadding: i,
      containerWidth: s,
      margin: r,
      maxRows: c,
      rowHeight: o
    }),
    [n, i, s, r, c, o]
  ), Ne = l.useMemo(
    () => ({
      cols: n,
      maxRows: c,
      containerWidth: s,
      containerHeight: 0,
      // Auto-height grids don't have a fixed container height
      rowHeight: o,
      margin: r,
      // Use empty layout here - the actual layout will be accessed via layoutRef when needed
      // This prevents the context from changing when layout changes, avoiding callback recreation
      layout: []
    }),
    [n, c, s, o, r]
  ), je = l.useCallback(
    () => ({
      ...Ne,
      layout: Je.current
    }),
    [Ne]
  ), De = l.useMemo(
    () => K ?? {
      i: T,
      x: M,
      y: j,
      w: A,
      h: L,
      minW: F,
      maxW: z,
      minH: E,
      maxH: S
    },
    [K, T, M, j, A, L, F, z, E, S]
  ), Ae = l.useCallback(
    (Q) => {
      if (d != null && d.calcStyle)
        return d.calcStyle(Q);
      if (b)
        return fs(Q);
      const ee = cc(Q);
      return C ? {
        ...ee,
        left: Is(Q.left / s),
        width: Is(Q.width / s)
      } : ee;
    },
    [d, b, C, s]
  ), ke = l.useCallback(
    (Q, { node: ee }) => {
      if (!q) return;
      const { offsetParent: me } = ee;
      if (!me) return;
      const se = me.getBoundingClientRect(), Se = ee.getBoundingClientRect(), ze = Se.left / v, Oe = se.left / v, Re = Se.top / v, qe = se.top / v;
      let Xe;
      if (d != null && d.calcDragPosition) {
        const U = Q;
        Xe = d.calcDragPosition(
          U.clientX,
          U.clientY,
          U.clientX - Se.left,
          U.clientY - Se.top
        );
      } else
        Xe = {
          left: ze - Oe + me.scrollLeft,
          top: Re - qe + me.scrollTop
        };
      if (le.current = Xe, h > 0) {
        const U = Q;
        Qe.current = {
          x: U.clientX,
          y: U.clientY
        }, Ue.current = !0, he.current = !1, pe(!0);
        return;
      }
      pe(!0);
      const ut = ln(
        V,
        Xe.top,
        Xe.left
      ), { x: ct, y: I } = un(
        _,
        De,
        ut.x,
        ut.y,
        je()
      );
      q(T, ct, I, {
        e: Q,
        node: ee,
        newPosition: Xe
      });
    },
    [
      q,
      v,
      V,
      d,
      h,
      _,
      De,
      je,
      T
    ]
  ), He = l.useCallback(
    (Q, { node: ee, deltaX: me, deltaY: se }) => {
      if (!H || !J) return;
      const Se = Q;
      if (Ue.current && !he.current) {
        const ct = Se.clientX - Qe.current.x, I = Se.clientY - Qe.current.y;
        if (Math.hypot(ct, I) < h)
          return;
        if (he.current = !0, Ue.current = !1, q) {
          const W = ln(
            V,
            le.current.top,
            le.current.left
          ), { x: ne, y: de } = un(
            _,
            De,
            W.x,
            W.y,
            je()
          );
          q(T, ne, de, {
            e: Q,
            node: ee,
            newPosition: le.current
          });
        }
      }
      let ze = le.current.top + se, Oe = le.current.left + me;
      if (p) {
        const { offsetParent: ct } = ee;
        if (ct) {
          const I = ct.clientHeight - tt(L, o, r[1]);
          ze = bn(ze, 0, I);
          const U = $t(V), W = s - tt(A, U, r[0]);
          Oe = bn(Oe, 0, W);
        }
      }
      const Re = { top: ze, left: Oe };
      le.current = Re;
      const qe = ln(V, ze, Oe), { x: Xe, y: ut } = un(
        _,
        De,
        qe.x,
        qe.y,
        je()
      );
      H(T, Xe, ut, {
        e: Q,
        node: ee,
        newPosition: Re
      });
    },
    [
      H,
      q,
      J,
      h,
      p,
      L,
      o,
      r,
      V,
      s,
      A,
      T,
      _,
      De,
      je
    ]
  ), Ve = l.useCallback(
    (Q, { node: ee }) => {
      if (!O || !J) return;
      const me = Ue.current;
      if (Ue.current = !1, he.current = !1, Qe.current = { x: 0, y: 0 }, me) {
        pe(!1), le.current = { left: 0, top: 0 };
        return;
      }
      const { left: se, top: Se } = le.current, ze = { top: Se, left: se };
      pe(!1), le.current = { left: 0, top: 0 };
      const Oe = ln(V, Se, se), { x: Re, y: qe } = un(
        _,
        De,
        Oe.x,
        Oe.y,
        je()
      );
      O(T, Re, qe, {
        e: Q,
        node: ee,
        newPosition: ze
      });
    },
    [
      O,
      J,
      V,
      _,
      De,
      je,
      T
    ]
  );
  Ie.current = ke, Me.current = He;
  const f = l.useCallback(
    (Q, { node: ee, size: me, handle: se }, Se, ze) => {
      const Oe = ze === "onResizeStart" ? oe : ze === "onResize" ? xe : ye;
      if (!Oe) return;
      let Re;
      ee ? Re = xc(
        se,
        Se,
        me,
        s
      ) : Re = {
        ...me,
        top: Se.top,
        left: Se.left
      }, Ke.current = Re;
      const qe = nc(
        V,
        Re.width,
        Re.height
      ), { w: Xe, h: ut } = uc(
        _,
        De,
        qe.w,
        qe.h,
        se,
        je()
      );
      Oe(T, Xe, ut, {
        // react-resizable forwards react-draggable's callback event, which is
        // already a native MouseEvent/TouchEvent and has no `nativeEvent`.
        // Reading it unconditionally handed consumers `undefined` (#2264).
        // The drag handlers above pass the raw event for the same reason.
        e: Q.nativeEvent ?? Q,
        node: ee,
        size: Re,
        handle: se
      });
    },
    [
      oe,
      xe,
      ye,
      s,
      V,
      T,
      _,
      De,
      je
    ]
  ), y = l.useCallback(
    (Q, ee) => {
      ae(!0);
      const me = an(V, M, j, A, L), se = {
        ...ee,
        handle: ee.handle
      };
      f(Q, se, me, "onResizeStart");
    },
    [f, V, M, j, A, L]
  ), $ = l.useCallback(
    (Q, ee) => {
      const me = an(V, M, j, A, L), se = {
        ...ee,
        handle: ee.handle
      };
      f(Q, se, me, "onResize");
    },
    [f, V, M, j, A, L]
  ), P = l.useCallback(
    (Q, ee) => {
      ae(!1), Ke.current = { top: 0, left: 0, width: 0, height: 0 };
      const me = an(V, M, j, A, L), se = {
        ...ee,
        handle: ee.handle
      };
      f(Q, se, me, "onResizeStop");
    },
    [f, V, M, j, A, L]
  );
  l.useEffect(() => {
    var se, Se;
    if (!g) return;
    const Q = $e.current;
    if (!Q) return;
    const ee = Fe.current || {
      left: 0,
      top: 0
    }, me = J && (g.left !== ee.left || g.top !== ee.top);
    if (J) {
      if (me) {
        const ze = g.left - le.current.left, Oe = g.top - le.current.top, Re = {
          node: Q,
          deltaX: ze,
          deltaY: Oe,
          lastX: le.current.left,
          lastY: le.current.top,
          x: g.left,
          y: g.top
        };
        (Se = Me.current) == null || Se.call(
          Me,
          g.e,
          Re
        );
      }
    } else {
      const ze = {
        node: Q,
        deltaX: g.left,
        deltaY: g.top,
        lastX: 0,
        lastY: 0,
        x: g.left,
        y: g.top
      };
      (se = Ie.current) == null || se.call(
        Ie,
        g.e,
        ze
      );
    }
    Fe.current = g;
  }, [g, J, T]);
  const R = an(
    V,
    M,
    j,
    A,
    L,
    J ? le.current : null,
    Le ? Ke.current : null
  ), ue = fe.Children.only(t), G = $t(V), ce = [
    tt(F, G, r[0]),
    tt(E, o, r[1])
  ], Be = [
    tt(z, G, r[0]),
    tt(S, o, r[1])
  ], Ce = ue.props, et = Ce.className, lt = Ce.style;
  let Ge = fe.cloneElement(ue, {
    ref: $e,
    className: ts("react-grid-item", et, D, {
      static: m,
      resizing: Le,
      "react-draggable": u,
      "react-draggable-dragging": J,
      dropping: !!g,
      cssTransforms: b
    }),
    style: {
      ...w,
      ...lt,
      ...Ae(R)
    }
  });
  const Mt = k;
  return Ge = /* @__PURE__ */ a.jsx(
    $d.Resizable,
    {
      draggableOpts: { disabled: !x },
      className: x ? void 0 : "react-resizable-hide",
      width: R.width,
      height: R.height,
      minConstraints: ce,
      maxConstraints: Be,
      onResizeStart: y,
      onResize: $,
      onResizeStop: P,
      transformScale: v,
      resizeHandles: Z,
      handle: Mt,
      children: Ge
    }
  ), Ge = /* @__PURE__ */ a.jsx(
    St,
    {
      disabled: !u,
      onStart: ke,
      onDrag: He,
      onStop: Ve,
      handle: B,
      cancel: ".react-resizable-handle" + (N ? "," + N : ""),
      scale: v,
      nodeRef: $e,
      children: Ge
    }
  ), Ge;
}
var ot = () => {
}, ar = "react-grid-layout", Ra = !1;
try {
  Ra = /firefox/i.test(navigator.userAgent);
} catch {
}
function Cd(e, t) {
  const n = fe.Children.toArray(e), s = fe.Children.toArray(t);
  if (n.length !== s.length) return !1;
  for (let r = 0; r < n.length; r++) {
    const i = n[r], o = s[r];
    if ((i == null ? void 0 : i.key) !== (o == null ? void 0 : o.key)) return !1;
  }
  return !0;
}
function ir(e, t, n, s) {
  const r = [], i = /* @__PURE__ */ new Set();
  fe.Children.forEach(t, (c) => {
    if (!fe.isValidElement(c) || c.key === null) return;
    const u = String(c.key);
    i.add(u);
    const x = e.find((p) => p.i === u);
    if (x)
      r.push(Nt(x));
    else {
      const m = c.props["data-grid"];
      m ? r.push({
        i: u,
        x: m.x ?? 0,
        y: m.y ?? 0,
        w: m.w ?? 1,
        h: m.h ?? 1,
        minW: m.minW,
        maxW: m.maxW,
        minH: m.minH,
        maxH: m.maxH,
        static: m.static,
        isDraggable: m.isDraggable,
        isResizable: m.isResizable,
        resizeHandles: m.resizeHandles,
        isBounded: m.isBounded
      }) : r.push({
        i: u,
        x: 0,
        y: cs(r),
        w: 1,
        h: 1
      });
    }
  });
  const o = lc(r, { cols: n });
  return s.compact(o, n);
}
function Sd(e) {
  const {
    // Required
    children: t,
    width: n,
    // Composable config interfaces
    gridConfig: s,
    dragConfig: r,
    resizeConfig: i,
    dropConfig: o,
    positionStrategy: c = Dc,
    compactor: u,
    constraints: x = pa,
    // Layout data
    layout: p = [],
    droppingItem: m,
    // Container props
    autoSize: b = !0,
    className: C = "",
    style: v = {},
    innerRef: d,
    // Callbacks
    onLayoutChange: h = ot,
    onDragStart: g = ot,
    onDrag: D = ot,
    onDragStop: w = ot,
    onResizeStart: B = ot,
    onResize: N = ot,
    onResizeStop: M = ot,
    onDrop: j = ot,
    onDropDragOver: A = ot
  } = e, L = l.useMemo(
    () => ({ ...wc, ...s }),
    [s]
  ), F = l.useMemo(
    () => ({ ...$c, ...r }),
    [r]
  ), z = l.useMemo(
    () => ({ ...Cc, ...i }),
    [i]
  ), E = l.useMemo(
    () => ({ ...Sc, ...o }),
    [o]
  ), { cols: S, rowHeight: T, maxRows: Z, margin: k, containerPadding: _ } = L, {
    enabled: K,
    bounded: te,
    handle: q,
    cancel: H,
    threshold: O
  } = F, {
    enabled: oe,
    handles: xe,
    handleComponent: ye
  } = z, {
    enabled: J,
    defaultItem: pe,
    onDragOver: Le
  } = E, ae = u ?? kc(), $e = ae.type, le = ae.allowOverlap, Ke = ae.preventCollision ?? !1, Fe = l.useMemo(
    () => m ?? {
      i: "__dropping-elem__",
      ...pe
    },
    [m, pe]
  ), Je = c.type === "transform", Ie = c.scale, Me = _ ?? k, [Ue, Qe] = l.useState(!1), [he, V] = l.useState(
    () => ir(p, t, S, ae)
  ), [Ne, je] = l.useState(null), [De, Ae] = l.useState(!1), [ke, He] = l.useState(
    null
  ), [Ve, f] = l.useState(), y = l.useRef(null), $ = l.useRef(null), P = l.useRef(null), R = l.useRef(0), ue = l.useRef(he), G = l.useRef(p), ce = l.useRef(t), Be = l.useRef($e), Ce = l.useRef(he);
  Ce.current = he, l.useEffect(() => {
    Qe(!0), Et(he, p) || h(he);
  }, []), l.useEffect(() => {
    if (Ne || ke) return;
    const I = !Et(p, G.current), U = !Cd(t, ce.current), W = $e !== Be.current;
    if (I || U || W) {
      const de = ir(
        I ? p : he,
        t,
        S,
        ae
      );
      Et(de, he) || V(de);
    }
    G.current = p, ce.current = t, Be.current = $e;
  }, [
    p,
    t,
    S,
    $e,
    ae,
    Ne,
    ke,
    he
  ]), l.useEffect(() => {
    if (!Ne && !Et(he, ue.current)) {
      ue.current = he;
      const I = he.filter((U) => U.i !== Fe.i);
      h(I);
    }
  }, [he, Ne, h, Fe.i]);
  const et = l.useMemo(() => {
    if (!b) return;
    const I = cs(he), U = Me[1];
    return I * T + (I - 1) * k[1] + U * 2 + "px";
  }, [b, he, T, k, Me]), lt = l.useCallback(
    (I, U, W, ne) => {
      const de = Ce.current, re = xt(de, I);
      if (!re) return;
      const ge = {
        w: re.w,
        h: re.h,
        x: re.x,
        y: re.y,
        i: I
      };
      y.current = Nt(re), P.current = de, je(ge), g(de, re, re, null, ne.e, ne.node);
    },
    [g]
  ), Ge = l.useCallback(
    (I, U, W, ne) => {
      const de = Ce.current, re = y.current, ge = xt(de, I);
      if (!ge) return;
      const Pe = {
        w: ge.w,
        h: ge.h,
        x: ge.x,
        y: ge.y,
        i: I
      }, be = yt(
        de,
        ge,
        U,
        W,
        !0,
        Ke,
        $e,
        S,
        le
      );
      D(be, re, ge, Pe, ne.e, ne.node), V(ae.compact(be, S)), je(Pe);
    },
    [Ke, $e, S, le, ae, D]
  ), Mt = l.useCallback(
    (I, U, W, ne) => {
      if (!Ne) return;
      const de = Ce.current, re = y.current, ge = xt(de, I);
      if (!ge) return;
      const Pe = yt(
        de,
        ge,
        U,
        W,
        !0,
        Ke,
        $e,
        S,
        le
      ), be = ae.compact(Pe, S);
      w(be, re, ge, null, ne.e, ne.node);
      const Te = P.current;
      y.current = null, P.current = null, je(null), V(be), Te && !Et(Te, be) && h(be);
    },
    [
      Ne,
      Ke,
      $e,
      S,
      le,
      ae,
      w,
      h
    ]
  ), Q = l.useCallback(
    (I, U, W, ne) => {
      const de = Ce.current, re = xt(de, I);
      re && ($.current = Nt(re), P.current = de, Ae(!0), B(de, re, re, null, ne.e, ne.node));
    },
    [B]
  ), ee = l.useCallback(
    (I, U, W, ne) => {
      const de = Ce.current, re = $.current, { handle: ge } = ne;
      let Pe = !1, be, Te;
      const [Ut, rt] = ic(de, I, (ve) => (be = ve.x, Te = ve.y, ["sw", "w", "nw", "n", "ne"].includes(ge) && (["sw", "nw", "w"].includes(ge) && (be = ve.x + (ve.w - U), U = ve.x !== be && be < 0 ? ve.w : U, be = be < 0 ? 0 : be), ["ne", "n", "nw"].includes(ge) && (Te = ve.y + (ve.h - W), W = ve.y !== Te && Te < 0 ? ve.h : W, Te = Te < 0 ? 0 : Te), Pe = !0), Ke && !le && ca(de, {
        ...ve,
        w: U,
        h: W,
        x: be ?? ve.x,
        y: Te ?? ve.y
      }).filter((Zt) => Zt.i !== ve.i).length > 0 && (Te = ve.y, W = ve.h, be = ve.x, U = ve.w, Pe = !1), ve.w = U, ve.h = W, ve));
      if (!rt) return;
      let At = Ut;
      Pe && be !== void 0 && Te !== void 0 && (At = yt(
        Ut,
        rt,
        be,
        Te,
        !0,
        Ke,
        $e,
        S,
        le
      ));
      const Gt = {
        w: rt.w,
        h: rt.h,
        x: rt.x,
        y: rt.y,
        i: I,
        static: !0
      };
      N(
        At,
        re,
        rt,
        Gt,
        ne.e,
        ne.node
      ), V(ae.compact(At, S)), je(Gt);
    },
    [Ke, $e, S, le, ae, N]
  ), me = l.useCallback(
    (I, U, W, ne) => {
      const de = Ce.current, re = $.current, ge = xt(de, I), Pe = ae.compact(de, S);
      M(
        Pe,
        re,
        ge ?? null,
        null,
        ne.e,
        ne.node
      );
      const be = P.current;
      $.current = null, P.current = null, je(null), Ae(!1), V(Pe), be && !Et(be, Pe) && h(Pe);
    },
    [S, ae, M, h]
  ), se = l.useCallback(() => {
    const I = Ce.current;
    if (!I.some((ne) => ne.i === Fe.i)) {
      He(null), je(null), f(void 0);
      return;
    }
    const W = ae.compact(
      I.filter((ne) => ne.i !== Fe.i),
      S
    );
    V(W), He(null), je(null), f(void 0);
  }, [Fe.i, S, ae]), Se = l.useCallback(
    (I) => {
      var vs;
      if (I.preventDefault(), I.stopPropagation(), Ra && !((vs = I.nativeEvent.target) != null && vs.classList.contains(
        ar
      )))
        return !1;
      const U = Le ? Le(I.nativeEvent) : A(I);
      if (U === !1)
        return ke && se(), !1;
      const {
        dragOffsetX: W = 0,
        dragOffsetY: ne = 0,
        ...de
      } = U ?? {}, re = { ...Fe, ...de }, ge = I.currentTarget.getBoundingClientRect(), Pe = {
        cols: S,
        margin: k,
        maxRows: Z,
        rowHeight: T,
        containerWidth: n,
        containerPadding: Me
      }, be = $t(Pe), Te = tt(
        re.w,
        be,
        k[0]
      ), Ut = tt(
        re.h,
        T,
        k[1]
      ), rt = Te / 2, At = Ut / 2, Gt = I.clientX - ge.left + W - rt, ve = I.clientY - ge.top + ne - At, Sn = Math.max(0, Gt), Zt = Math.max(0, ve), Jt = {
        left: Sn / Ie,
        top: Zt / Ie,
        e: I.nativeEvent
      };
      if (ke)
        Ve && (Ve.left !== Jt.left || Ve.top !== Jt.top) && f(Jt);
      else {
        const En = tc(
          Pe,
          Zt,
          Sn,
          re.w,
          re.h
        );
        He(/* @__PURE__ */ a.jsx("div", {}, re.i)), f(Jt);
        const Oa = Ce.current.filter(
          (Ta) => Ta.i !== re.i
        );
        V([
          ...Oa,
          {
            ...re,
            x: En.x,
            y: En.y,
            static: !1,
            isDraggable: !0
          }
        ]);
      }
    },
    [
      ke,
      Ve,
      Fe,
      Le,
      A,
      se,
      Ie,
      S,
      k,
      Z,
      T,
      n,
      Me
    ]
  ), ze = l.useCallback(
    (I) => {
      I.preventDefault(), I.stopPropagation(), R.current--, R.current < 0 && (R.current = 0), R.current === 0 && se();
    },
    [se]
  ), Oe = l.useCallback((I) => {
    I.preventDefault(), I.stopPropagation(), R.current++;
  }, []), Re = l.useCallback(
    (I) => {
      I.preventDefault(), I.stopPropagation();
      const U = Ce.current, W = U.find((ne) => ne.i === Fe.i);
      R.current = 0, se(), j(U, W, I.nativeEvent);
    },
    [Fe.i, se, j]
  ), qe = l.useCallback(
    (I, U) => {
      if (!I || !I.key) return null;
      const W = xt(he, String(I.key));
      if (!W) return null;
      const ne = typeof W.isDraggable == "boolean" ? W.isDraggable : !W.static && K, de = typeof W.isResizable == "boolean" ? W.isResizable : !W.static && oe, re = W.resizeHandles || [...xe], ge = ne && te && W.isBounded !== !1, Pe = ye;
      return /* @__PURE__ */ a.jsx(
        or,
        {
          containerWidth: n,
          cols: S,
          margin: k,
          containerPadding: Me,
          maxRows: Z,
          rowHeight: T,
          cancel: H,
          handle: q,
          onDragStart: lt,
          onDrag: Ge,
          onDragStop: Mt,
          onResizeStart: Q,
          onResize: ee,
          onResizeStop: me,
          isDraggable: ne,
          isResizable: de,
          isBounded: ge,
          useCSSTransforms: Je && Ue,
          usePercentages: !Ue,
          transformScale: Ie,
          positionStrategy: c,
          dragThreshold: O,
          w: W.w,
          h: W.h,
          x: W.x,
          y: W.y,
          i: W.i,
          minH: W.minH,
          minW: W.minW,
          maxH: W.maxH,
          maxW: W.maxW,
          static: W.static,
          droppingPosition: U ? Ve : void 0,
          resizeHandles: re,
          resizeHandle: Pe,
          constraints: x,
          layoutItem: W,
          layout: he,
          children: I
        },
        W.i
      );
    },
    [
      he,
      n,
      S,
      k,
      Me,
      Z,
      T,
      H,
      q,
      lt,
      Ge,
      Mt,
      Q,
      ee,
      me,
      K,
      oe,
      te,
      Je,
      Ue,
      Ie,
      c,
      O,
      Ve,
      xe,
      ye,
      x
    ]
  ), Xe = () => Ne ? /* @__PURE__ */ a.jsx(
    or,
    {
      w: Ne.w,
      h: Ne.h,
      x: Ne.x,
      y: Ne.y,
      i: Ne.i,
      className: `react-grid-placeholder ${De ? "placeholder-resizing" : ""}`,
      containerWidth: n,
      cols: S,
      margin: k,
      containerPadding: Me,
      maxRows: Z,
      rowHeight: T,
      isDraggable: !1,
      isResizable: !1,
      isBounded: !1,
      useCSSTransforms: Je,
      transformScale: Ie,
      constraints: x,
      layout: he,
      children: /* @__PURE__ */ a.jsx("div", {})
    }
  ) : null, ut = ts(ar, C), ct = {
    height: et,
    ...v
  };
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      ref: d,
      className: ut,
      style: ct,
      onDrop: J ? Re : void 0,
      onDragLeave: J ? ze : void 0,
      onDragEnter: J ? Oe : void 0,
      onDragOver: J ? Se : void 0,
      children: [
        fe.Children.map(t, (I) => fe.isValidElement(I) ? qe(I) : null),
        J && ke && qe(ke, !0),
        Xe()
      ]
    }
  );
}
function Ed({
  width: e,
  cols: t,
  rowHeight: n,
  margin: s = [10, 10],
  containerPadding: r,
  rows: i = 10,
  height: o,
  color: c = "#e0e0e0",
  borderRadius: u = 4,
  className: x,
  style: p
}) {
  const m = l.useMemo(
    () => sc({
      width: e,
      cols: t,
      rowHeight: n,
      margin: s,
      containerPadding: r
    }),
    [e, t, n, s, r]
  ), b = l.useMemo(() => i !== "auto" ? i : o ? Math.ceil(
    (o - (r ?? s)[1] * 2 + s[1]) / (n + s[1])
  ) : 10, [i, o, n, s, r]), C = l.useMemo(() => (r ?? s)[1] * 2 + b * n + (b - 1) * s[1], [b, n, s, r]), v = l.useMemo(() => {
    const d = [], { cellWidth: h, cellHeight: g, offsetX: D, offsetY: w, gapX: B, gapY: N } = m;
    for (let M = 0; M < b; M++)
      for (let j = 0; j < t; j++) {
        const A = D + j * (h + B), L = w + M * (g + N);
        d.push(
          /* @__PURE__ */ a.jsx(
            "rect",
            {
              x: A,
              y: L,
              width: h,
              height: g,
              rx: u,
              ry: u,
              fill: c
            },
            `${M}-${j}`
          )
        );
      }
    return d;
  }, [m, b, t, u, c]);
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
        ...p
      },
      "aria-hidden": "true",
      children: v
    }
  );
}
function jd(e, t) {
  return {
    type: null,
    allowOverlap: !1,
    compact(n, s) {
      const r = e(), i = t(), o = n.map((c) => {
        const u = r && c.i !== r ? i.get(c.i) : void 0;
        return u ? { ...c, x: u.x, y: u.y } : { ...c };
      });
      return xl(o, s, r ?? void 0);
    }
  };
}
const hn = 148, pt = 12, Ma = (e, t) => e.reduce((n, s) => Math.max(n, s.y + Kt(s.size, t).h), 0);
function kd(e) {
  const { placements: t, cols: n, isEditing: s, renderCard: r } = e;
  if (s) return /* @__PURE__ */ a.jsx(Bd, { ...e });
  const i = {
    gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${Ma(t, n)}, ${hn}px)`,
    gap: pt
  };
  return /* @__PURE__ */ a.jsx("div", { className: "grid", style: i, children: Nr(t).map((o) => {
    const c = Kt(o.size, n);
    return /* @__PURE__ */ a.jsx("div", { className: "min-w-0", style: { gridColumn: `${o.x + 1} / span ${c.w}`, gridRow: `${o.y + 1} / span ${c.h}` }, children: r(o) }, o.i);
  }) });
}
function Bd({ placements: e, cols: t, allowedSizes: n, onChange: s, renderCard: r }) {
  var N;
  const { setDragActive: i } = zt(), o = Mi("(pointer: fine)"), { width: c, containerRef: u, mounted: x } = Yc({ measureBeforeMount: !0 }), p = x && ((N = u.current) == null ? void 0 : N.currentCSSZoom) || 1, m = l.useMemo(() => p !== 1 ? yc(p) : void 0, [p]), b = l.useRef(null), C = l.useRef(/* @__PURE__ */ new Map());
  C.current = new Map(e.map((M) => [M.i, { x: M.x, y: M.y }]));
  const v = l.useMemo(
    () => jd(
      () => b.current,
      () => C.current
    ),
    []
  );
  l.useEffect(() => () => i == null ? void 0 : i(!1), [i]);
  const d = (M, j, A) => {
    b.current = (A == null ? void 0 : A.i) ?? null;
  }, h = () => {
    b.current = null;
  }, g = l.useMemo(
    () => [
      fa,
      ha,
      {
        name: "snapToAllowedSize",
        constrainSize: (M, j, A, L, F) => Kt(Ss(j, A, n(M.i), F.cols), F.cols)
      }
    ],
    [n]
  ), D = l.useMemo(
    () => e.map((M) => ({ i: M.i, x: M.x, y: M.y, ...Kt(M.size, t), isResizable: n(M.i).length > 1 })),
    [e, t, n]
  ), w = (M) => {
    let j = M.length !== e.length, A = !1;
    const L = M.map((F) => {
      const z = n(F.i), E = vl(F.w, F.h, z, t) ?? Ss(F.w, F.h, z, t), S = Kt(E, t);
      (S.w !== F.w || S.h !== F.h) && (A = !0);
      const T = e.find((Z) => Z.i === F.i);
      return (!T || T.x !== F.x || T.y !== F.y || T.size !== E) && (j = !0), { i: F.i, x: F.x, y: F.y, size: E };
    });
    if (A) {
      const F = L.reduce((z, E) => zr(z, E.i, E.size, t), L);
      s(F);
    } else j && s(L);
  }, B = Ma(e, t) + 1;
  return (
    // One spare row of cells shows where a card can be dropped below the others.
    /* @__PURE__ */ a.jsx("div", { ref: u, className: "pro-rgl relative min-w-0", style: { minHeight: B * hn + (B - 1) * pt }, children: x ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx(
        Ed,
        {
          width: c,
          cols: t,
          rowHeight: hn,
          margin: [pt, pt],
          containerPadding: [0, 0],
          rows: B,
          color: "color-mix(in oklab, var(--accent) 7%, transparent)",
          borderRadius: 20,
          className: "pointer-events-none absolute inset-0"
        }
      ),
      /* @__PURE__ */ a.jsx(
        Sd,
        {
          width: c,
          layout: D,
          gridConfig: { cols: t, rowHeight: hn, margin: [pt, pt], containerPadding: [0, 0] },
          dragConfig: { enabled: !0, handle: ".pro-drag-handle", threshold: 4 },
          positionStrategy: m,
          resizeConfig: {
            enabled: o,
            handles: ["se"],
            handleComponent: (M, j) => /* @__PURE__ */ a.jsx("span", { ref: j, className: "pro-rgl-handle", "aria-hidden": "true" })
          },
          constraints: g,
          compactor: v,
          onDragStart: d,
          onDragStop: h,
          onResizeStart: d,
          onResizeStop: h,
          onLayoutChange: w,
          children: e.map((M) => /* @__PURE__ */ a.jsx("div", { children: r(M) }, M.i))
        }
      )
    ] }) : null })
  );
}
function Pd({ widgets: e, api: t, cols: n, onlySection: s, sideBySide: r = !0, onOpenSection: i, onRenameSection: o }) {
  var F, z;
  const c = $r(), { currentUser: u } = zt(), x = Ye(es((E) => E.resolvedEntities)), p = Ye((E) => E.resolvedAreas), m = qt((E) => E.byId), b = l.useMemo(() => new Map(e.map((E) => [E.id, E])), [e]), C = l.useCallback((E) => {
    var S;
    return ((S = b.get(E)) == null ? void 0 : S.sizes) ?? ["s", "w", "t", "l"];
  }, [b]), { layout: v, isEditing: d, update: h } = t, [g, D] = l.useState(null), w = l.useMemo(
    () => ({
      open: (E) => c(E),
      setSize: (E, S, T, Z) => h((k) => kn(k, E, zr(k.items[E] ?? [], S, T, Z))),
      move: (E, S, T, Z) => h((k) => kn(k, E, wl(k.items[E] ?? [], S, T, Z))),
      hide: (E, S) => h((T) => Rr(T, E, S)),
      setDesign: (E, S) => h((T) => Dl(T, E, S)),
      moveToSection: (E, S, T) => h((Z) => yl(Z, E, S, T, n, e)),
      editVisibility: (E, S) => D({ scope: "card", id: E, label: S })
    }),
    [c, h, n, e]
  ), B = l.useCallback(
    (E, S) => h((T) => $l(T, E, S, ns[t.device])),
    [h, t.device]
  ), N = l.useMemo(
    () => v.sectionOrder.filter((E) => (v.items[E] ?? []).some((S) => !v.hidden.includes(S.i)) || kt(v, E)).map((E) => ({ id: E, title: wt(v, E) })),
    [v]
  ), j = (d ? Mr(v) : Ar(v)).map((E) => ({ ...E, items: E.items.filter((S) => b.has(S.i) || mn(S.i)) })).filter((E) => {
    if (!d && E.items.length === 0) return !1;
    const S = Pt(v, E.section);
    return !d && (S === "hidden" || !s && S === "tab_only") ? !1 : !s || E.section === s;
  }), A = d ? j : Cr(
    j,
    { sectionRules: v.sectionRules, cardRules: v.cardRules },
    {
      entities: x,
      device: t.device,
      user: u ? { id: u.id, isAdmin: u.isAdmin } : null,
      widgetStatuses: m,
      resolvedAreas: p
    }
  ), L = (g == null ? void 0 : g.scope) === "section" ? ((F = v.sectionRules) == null ? void 0 : F[g.id]) ?? [] : (g == null ? void 0 : g.scope) === "card" ? ((z = v.cardRules) == null ? void 0 : z[g.id]) ?? [] : [];
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx("div", { className: "grid w-full", style: { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, rowGap: pt * 2, columnGap: pt, gridAutoFlow: "row dense" }, children: A.map(({ section: E, items: S }, T) => {
      var te, q;
      const Z = d || !r || s ? n : Cl(S, n), k = Nr(S).map((H) => H.i), _ = kt(v, E), K = wt(v, E);
      return /* @__PURE__ */ a.jsx(
        Fu,
        {
          id: E,
          title: K,
          count: S.length,
          span: Z,
          isEditing: d,
          isCollapsed: !s && v.collapsed.includes(E),
          isFirst: T === 0,
          isLast: T === A.length - 1,
          visibility: Pt(v, E),
          isCustom: _,
          hasVisibilityRules: !!((q = (te = v.sectionRules) == null ? void 0 : te[E]) != null && q.length),
          onToggleCollapsed: () => t.toggleCollapsed(E),
          onMove: (H) => h((O) => Sl(O, E, H)),
          onSetVisibility: (H) => h((O) => Er(O, E, H)),
          onEditVisibility: () => D({ scope: "section", id: E, label: `${K} section` }),
          onRename: _ && o ? () => o(E) : void 0,
          onDelete: _ ? () => h((H) => kr(H, E, e, n)) : void 0,
          onOpenTab: !d && !s && i ? () => i(E) : void 0,
          children: S.length === 0 && d ? /* @__PURE__ */ a.jsx("div", { className: "flex min-h-24 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section — use “Add widgets” or a card’s “⋯” menu to place cards here." }) : /* @__PURE__ */ a.jsx(
            kd,
            {
              placements: S,
              cols: Z,
              isEditing: d,
              allowedSizes: C,
              onChange: (H) => h((O) => kn(O, E, H)),
              renderCard: (H) => {
                var ye, J, pe;
                const O = k.indexOf(H.i), oe = !!((J = (ye = v.cardRules) == null ? void 0 : ye[H.i]) != null && J.length);
                if (mn(H.i))
                  return /* @__PURE__ */ a.jsx(
                    ec,
                    {
                      cardId: H.i,
                      section: E,
                      sections: N,
                      size: H.size,
                      span: Z,
                      isEditing: d,
                      canMoveEarlier: O > 0,
                      canMoveLater: O < k.length - 1,
                      onSetSize: w.setSize,
                      onMove: w.move,
                      onMoveToSection: w.moveToSection,
                      onRemove: B,
                      hasVisibilityRules: oe,
                      onEditVisibility: w.editVisibility
                    }
                  );
                const xe = b.get(H.i);
                return xe ? /* @__PURE__ */ a.jsx(
                  Yu,
                  {
                    widget: xe,
                    section: E,
                    sections: N,
                    span: Z,
                    size: H.size,
                    isEditing: d,
                    canMoveEarlier: O > 0,
                    canMoveLater: O < k.length - 1,
                    design: (pe = v.styles) == null ? void 0 : pe[xe.id],
                    hasVisibilityRules: oe,
                    actions: w
                  }
                ) : null;
              }
            }
          )
        },
        E
      );
    }) }),
    /* @__PURE__ */ a.jsx(
      El,
      {
        isOpen: !!g,
        onOpenChange: (E) => !E && D(null),
        page: "overview",
        targetLabel: (g == null ? void 0 : g.label) ?? "",
        rules: L,
        onSave: (E) => {
          g && (g.scope === "section" ? h((S) => ({ ...S, sectionRules: ws(S.sectionRules, g.id, E) })) : h((S) => ({ ...S, cardRules: ws(S.cardRules, g.id, E) })));
        }
      }
    )
  ] });
}
const Nd = {
  danger: "bg-[hsl(0_100%_96%)] text-[hsl(0_70%_38%)] ring-[hsl(0_80%_85%)] dark:bg-[hsl(0_60%_18%)] dark:text-[hsl(0_100%_85%)] dark:ring-[hsl(0_60%_30%)]",
  warning: "bg-[hsl(42_100%_94%)] text-[hsl(30_80%_30%)] ring-[hsl(40_90%_80%)] dark:bg-[hsl(38_55%_18%)] dark:text-[hsl(42_100%_75%)] dark:ring-[hsl(38_50%_30%)]"
};
function zd({ pills: e, byId: t, onActivate: n }) {
  return e.length === 0 ? null : /* @__PURE__ */ a.jsx(
    Ms,
    {
      "aria-label": "Needs attention",
      onAction: (s) => {
        const r = e.find((i) => i.widgetId === s);
        r && n(r);
      },
      children: /* @__PURE__ */ a.jsx(Ms.List, { className: "flex flex-wrap items-center gap-2", children: e.map((s) => {
        const r = t.get(s.widgetId);
        return /* @__PURE__ */ a.jsxs(
          ju,
          {
            id: s.widgetId,
            textValue: `${s.label}. ${r != null && r.Sheet ? "Open details" : "Show section"}`,
            className: st("min-h-9 gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition-[filter] hover:brightness-95", Nd[s.tone]),
            children: [
              /* @__PURE__ */ a.jsx(X, { icon: s.tone === "danger" ? $s : (r == null ? void 0 : r.icon) ?? $s, size: 15, className: "shrink-0" }),
              s.label
            ]
          },
          s.widgetId
        );
      }) })
    }
  );
}
const Rd = {
  all: Hn,
  lights: Fi,
  switches: Li,
  energy: Ii,
  security: _i,
  cameras: Ti,
  climate: Oi,
  openings: Ai,
  media: Gl,
  vacuums: Ul
};
function Md(e) {
  if (e === "all") return Hn;
  if (e === "rooms") return yr;
  if (e === "people") return Hi;
  const t = jl(e);
  return Rd[t] ?? Hn;
}
function Ad({ tabs: e, value: t, onChange: n }) {
  const s = l.useMemo(
    () => e.map((r) => ({
      id: r.id,
      title: r.label,
      icon: Md(r.id),
      // A tab with something wrong but nothing to count still gets a dot of colour.
      badge: r.count > 0 ? String(r.count) : r.tone ? "!" : void 0,
      badgeTone: r.tone ?? "default",
      ariaLabel: [r.label, r.count > 0 ? String(r.count) : null, r.tone === "danger" ? "needs attention now" : r.tone === "warning" ? "needs attention" : null].filter(Boolean).join(", ")
    })),
    [e]
  );
  return /* @__PURE__ */ a.jsx(Xl, { items: s, value: t, onChange: (r) => n(r), label: "Overview sections", mobileIconOnlyInactive: !0, badges: "always", className: "w-full" });
}
const Od = l.memo(function({
  sections: t,
  sectionLabels: n,
  byId: s,
  isEditing: r,
  isDemo: i,
  watches: o,
  showAttentionPills: c = !0,
  showTabs: u = !0,
  toolbar: x,
  tab: p,
  onSelectTab: m,
  onActivate: b
}) {
  const C = qt((D) => D.byId), v = l.useMemo(() => Ou(t, C, n), [t, C, n]), d = l.useMemo(() => Tu(t, C), [t, C]);
  if (r) return null;
  const h = c && (d.length > 0 || o) || i, g = u && t.length > 1;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    h ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2", children: [
      c ? /* @__PURE__ */ a.jsx(zd, { pills: d, byId: s, onActivate: b }) : null,
      c && d.length === 0 && o ? /* @__PURE__ */ a.jsxs("p", { className: "flex items-center gap-1.5 text-xs font-medium text-muted", children: [
        /* @__PURE__ */ a.jsx(X, { icon: Fn, size: 15, className: "text-success" }),
        "Nothing needs attention"
      ] }) : null,
      i ? /* @__PURE__ */ a.jsxs("p", { className: "flex items-center gap-1.5 text-xs text-muted sm:ml-auto", children: [
        /* @__PURE__ */ a.jsx(X, { icon: Wi, size: 14 }),
        "Demo home: changes stay on this screen"
      ] }) : null
    ] }) : null,
    g || x ? /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ a.jsx("div", { className: "min-w-0 flex-1", children: g ? /* @__PURE__ */ a.jsx(Ad, { tabs: v, value: p, onChange: m }) : null }),
      x ? /* @__PURE__ */ a.jsx("div", { className: "shrink-0", children: x }) : null
    ] }) : null
  ] });
});
function Td({ widget: e }) {
  return aa(e, e.useModel()), null;
}
function _d({ widgets: e }) {
  return /* @__PURE__ */ a.jsx(a.Fragment, { children: e.filter((t) => t.count || t.attention).map((t) => /* @__PURE__ */ a.jsx(Td, { widget: t }, t.id)) });
}
function Id({ isEditing: e, onAdd: t, onRestore: n }) {
  return /* @__PURE__ */ a.jsxs("section", { "aria-label": "No widgets", className: "pro-surface flex flex-col items-center gap-3 px-6 py-12 text-center", children: [
    /* @__PURE__ */ a.jsx("span", { className: "pro-soft grid size-12 place-items-center rounded-2xl", children: /* @__PURE__ */ a.jsx(X, { icon: ku, size: 24 }) }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ a.jsx("h2", { className: "text-base font-semibold", children: "Nothing on your Overview" }),
      /* @__PURE__ */ a.jsx("p", { className: "max-w-sm text-sm text-muted", children: e ? "Add the widgets or entities you want here, then Save." : "Every widget is hidden. Add some back, or start again from the default layout." })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "primary", onPress: t, children: [
        /* @__PURE__ */ a.jsx(X, { icon: Dt, size: 15 }),
        "Add widgets"
      ] }),
      e ? null : /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "tertiary", onPress: n, children: [
        /* @__PURE__ */ a.jsx(X, { icon: kl, size: 15 }),
        "Restore default layout"
      ] })
    ] })
  ] });
}
function Ld({ widgets: e, api: t, cols: n, onAddWidgets: s, onRenameSection: r, toolbar: i }) {
  var S, T, Z;
  const o = $r(), [c, u] = Mu(), { currentUser: x } = zt(), p = Ye(es((k) => k.resolvedEntities)), m = Ye((k) => k.resolvedAreas), b = qt((k) => k.byId), C = l.useMemo(() => new Map(e.map((k) => [k.id, k])), [e]), v = Ki.isDemo(), d = l.useMemo(
    () => Ar(t.layout).map((k) => ({ ...k, items: k.items.filter((_) => C.has(_.i) || mn(_.i)) })).filter((k) => k.items.length > 0 && Pt(t.layout, k.section) !== "hidden"),
    [t.layout, C]
  ), h = l.useMemo(
    () => t.isEditing ? d : Cr(
      d,
      { sectionRules: t.layout.sectionRules, cardRules: t.layout.cardRules },
      {
        entities: p,
        device: t.device,
        user: x ? { id: x.id, isAdmin: x.isAdmin } : null,
        widgetStatuses: b,
        resolvedAreas: m
      }
    ),
    [t.isEditing, d, t.layout.sectionRules, t.layout.cardRules, p, t.device, x, b, m]
  ), g = l.useMemo(() => {
    const k = {};
    for (const _ of t.layout.sectionOrder)
      k[_] = wt(t.layout, _);
    return k;
  }, [t.layout]), D = l.useMemo(
    () => Mr(t.layout).map((k) => ({
      ...k,
      items: k.items.filter((_) => C.has(_.i) || mn(_.i))
    })),
    [t.layout, C]
  ), w = l.useMemo(
    () => h.flatMap((k) => k.items.map((_) => C.get(_.i)).filter((_) => !!_)),
    [h, C]
  ), B = (S = t.layout.header) != null && S.defaultTab && t.layout.header.defaultTab !== "all" ? t.layout.header.defaultTab : null, N = t.isEditing ? "all" : _u(c ?? B, h), M = w.some((k) => k.attention), j = t.layout.collapsed, A = l.useMemo(() => {
    const k = /* @__PURE__ */ new Set();
    for (const te of h) {
      const q = Pt(t.layout, te.section);
      if (!(N === "all" && q === "tab_only") && Iu(te.section, N, j))
        for (const H of te.items)
          C.has(H.i) && k.add(H.i);
    }
    const _ = [], K = /* @__PURE__ */ new Set();
    for (const te of d)
      for (const q of te.items) {
        if (k.has(q.i) || K.has(q.i)) continue;
        const H = C.get(q.i);
        H && (K.add(q.i), _.push(H));
      }
    return _;
  }, [d, h, t.layout, N, j, C]), L = l.useCallback(
    (k) => {
      var _;
      (_ = C.get(k.widgetId)) != null && _.Sheet ? o(k.widgetId) : u(k.section);
    },
    [C, o, u]
  ), F = () => {
    t.isEditing || t.begin(), s();
  }, z = () => {
    t.begin(), t.resetToDefault();
  }, E = t.isEditing ? D.length > 0 : h.length > 0;
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ a.jsx(_d, { widgets: A }),
    /* @__PURE__ */ a.jsx(
      Od,
      {
        sections: h,
        sectionLabels: g,
        byId: C,
        isEditing: t.isEditing,
        isDemo: v,
        watches: M,
        showAttentionPills: ((T = t.layout.header) == null ? void 0 : T.showAttentionPills) ?? !0,
        showTabs: ((Z = t.layout.header) == null ? void 0 : Z.showTabs) ?? !0,
        toolbar: i,
        tab: N,
        onSelectTab: u,
        onActivate: L
      }
    ),
    E ? /* @__PURE__ */ a.jsx(
      Pd,
      {
        widgets: e,
        api: t,
        cols: n,
        onlySection: N === "all" ? void 0 : N,
        onOpenSection: u,
        onRenameSection: r
      }
    ) : /* @__PURE__ */ a.jsx(Id, { isEditing: t.isEditing, onAdd: F, onRestore: z })
  ] });
}
const { energyNowWidget: Fd, energyTodayWidget: Hd, energyFlowWidget: Wd } = Vi({ now: Jl, today: Ql, flow: Zl }), Ee = (e) => e, Vt = [
  Ee(qi),
  Ee(Xi),
  Ee(Ui),
  Ee(Gi),
  Ee(Zi),
  Ee(Ji),
  Ee(Qi),
  Ee(el),
  Ee(tl),
  Ee(Fd),
  Ee(Hd),
  Ee(Wd),
  Ee(nl),
  Ee(sl),
  Ee(rl),
  Ee(ol),
  Ee(al),
  Ee(il),
  Ee(ll),
  Ee(ul)
], Kd = new Map(Vt.map((e) => [e.id, e])), lr = Vt.map(Yi), Vd = {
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
function Yd({ widget: e, itemId: t, onClose: n }) {
  const s = e.useModel(), r = e.Sheet;
  return r ? /* @__PURE__ */ a.jsx(l.Suspense, { fallback: null, children: /* @__PURE__ */ a.jsx(r, { model: s, itemId: t ?? void 0, onClose: n }) }) : null;
}
function qd() {
  const { sheet: e, itemId: t, close: n } = Sr(), s = e ? Kd.get(e) : void 0;
  return s != null && s.Sheet ? /* @__PURE__ */ a.jsx(Dn, { variant: "silent", label: `${s.title} sheet`, resetKeys: [s.id, t], children: /* @__PURE__ */ a.jsx(Yd, { widget: s, itemId: t, onClose: n }, s.id) }) : null;
}
const at = Dr((e) => ({
  device: null,
  draft: null,
  drafts: {},
  histories: {},
  begin: (t, n) => {
    const s = rn(n);
    e({
      device: t,
      draft: s.present,
      drafts: { [t]: s.present },
      histories: { [t]: s }
    });
  },
  switchDevice: (t, n) => e((s) => {
    if (!s.draft) return s;
    const i = s.histories[t] ?? rn(n);
    return {
      device: t,
      draft: i.present,
      drafts: {
        ...s.drafts,
        ...s.device ? { [s.device]: s.draft } : {},
        [t]: i.present
      },
      histories: {
        ...s.histories,
        [t]: i
      }
    };
  }),
  update: (t) => e((n) => {
    if (!n.draft || !n.device) return n;
    const s = n.histories[n.device] ?? rn(n.draft), r = Es(s, t(n.draft));
    return r === s ? n : {
      draft: r.present,
      drafts: { ...n.drafts, [n.device]: r.present },
      histories: { ...n.histories, [n.device]: r }
    };
  }),
  replaceDrafts: (t) => e((n) => {
    if (!n.draft || !n.device) return n;
    const s = { ...n.histories }, r = { ...n.drafts };
    for (const [i, o] of Object.entries(t)) {
      if (!o) continue;
      const c = i, u = s[c] ?? rn(o), x = Es(u, o);
      s[c] = x, r[c] = x.present;
    }
    return {
      draft: r[n.device] ?? n.draft,
      drafts: r,
      histories: s
    };
  }),
  undo: () => e((t) => {
    if (!t.device) return t;
    const n = t.histories[t.device];
    if (!n) return t;
    const s = Pl(n);
    return s === n ? t : {
      draft: s.present,
      drafts: { ...t.drafts, [t.device]: s.present },
      histories: { ...t.histories, [t.device]: s }
    };
  }),
  redo: () => e((t) => {
    if (!t.device) return t;
    const n = t.histories[t.device];
    if (!n) return t;
    const s = Bl(n);
    return s === n ? t : {
      draft: s.present,
      drafts: { ...t.drafts, [t.device]: s.present },
      histories: { ...t.histories, [t.device]: s }
    };
  }),
  end: () => e({ device: null, draft: null, drafts: {}, histories: {} })
})), Aa = (e) => `had.pro.overview.collapsed.${e}`;
function Xd(e) {
  try {
    const t = window.localStorage.getItem(Aa(e));
    if (!t) return null;
    const n = JSON.parse(t);
    return Array.isArray(n) ? n : null;
  } catch {
    return null;
  }
}
function Ud(e, t) {
  try {
    window.localStorage.setItem(Aa(e), JSON.stringify(t));
  } catch {
  }
}
function Gd(e, t, n) {
  const { config: s } = zt(), { effectivePrefs: r, saveScopedPrefs: i } = Qn(), [o, c] = l.useState(0), u = r.proOverviewLayout ?? {}, x = r.overviewMode === "auto" || r.overviewMode === "custom" ? r.overviewMode : u[t] ? "custom" : "auto", p = l.useCallback(
    (O) => (r.overviewMode === "auto" || r.overviewMode === "custom" ? r.overviewMode : u[O] ? "custom" : "auto") === "auto" && !u[O] ? js(e, O) : Nl({ ...s, preferences: r }, e, O, n),
    [s, r, u, e, n]
  ), m = l.useMemo(() => p(t), [p, t]), b = l.useMemo(() => {
    const O = Xd(t);
    return O ? { ...m, collapsed: O } : m;
  }, [m, t, o]), C = at((O) => O.device), v = at((O) => O.draft), d = at((O) => O.drafts), h = at((O) => O.histories), { begin: g, switchDevice: D, update: w, replaceDrafts: B, undo: N, redo: M, end: j } = at.getState(), A = v !== null && C === t, L = A ? v : b, F = A ? h[t] : void 0, z = zl(F), E = Rl(F), S = l.useMemo(() => A ? Object.entries(d).some(([O, oe]) => oe ? JSON.stringify(oe) !== JSON.stringify(p(O)) : !1) : !1, [A, d, p]), T = l.useCallback(() => g(t, m), [g, t, m]), Z = l.useCallback(
    (O) => {
      D(O, p(O));
    },
    [D, p]
  ), k = l.useCallback(
    (O) => {
      const oe = d[O] ?? p(O);
      w(() => Ml(oe, e, t));
    },
    [d, p, w, e, t]
  ), _ = l.useCallback(() => {
    const O = at.getState().draft;
    if (!O) return;
    const oe = new Set(O.hidden), xe = new Map(e.map((J) => [J.id, J])), ye = { ...at.getState().drafts, [t]: O };
    for (const J of Al) {
      if (J === t) continue;
      let pe = ye[J] ? structuredClone(ye[J]) : p(J);
      const Le = J === "phone" ? 2 : J === "tablet" ? 4 : 6;
      for (const ae of e) {
        const $e = oe.has(ae.id), le = pe.hidden.includes(ae.id);
        $e && !le ? pe = Rr(pe, ae, Le) : !$e && le && (pe = Or(pe, ae, Le));
      }
      pe = { ...pe, hidden: pe.hidden.filter((ae) => xe.has(ae)) }, ye[J] = pe;
    }
    B(ye);
  }, [t, p, B, e]), K = l.useCallback(async () => {
    var ye;
    const O = at.getState(), oe = Object.keys(O.drafts).length > 0 ? O.drafts : O.draft && O.device ? { [O.device]: O.draft } : {}, xe = { version: 1 };
    for (const [J, pe] of Object.entries(oe)) {
      if (!pe) continue;
      const Le = J, ae = Ol(pe, e, Le), $e = _l(Le, ae);
      Object.assign(xe, ((ye = $e.preferences) == null ? void 0 : ye.proOverviewLayout) ?? {});
    }
    Object.keys(xe).length > 1 && await i({ overviewMode: "custom", proOverviewLayout: xe }, !0), j();
  }, [j, i, e]), te = l.useCallback(
    () => w(() => js(e, t)),
    [t, w, e]
  ), q = l.useCallback(async () => {
    var oe;
    const O = Il(t);
    await i(
      {
        overviewMode: "auto",
        proOverviewLayout: (oe = O.preferences) == null ? void 0 : oe.proOverviewLayout
      },
      !0
    ), j();
  }, [t, i, j]), H = l.useCallback(
    (O) => {
      if (A)
        w((oe) => Tl(oe, O));
      else {
        const oe = b.collapsed, xe = oe.includes(O) ? oe.filter((ye) => ye !== O) : [...oe, O];
        Ud(t, xe), c((ye) => ye + 1);
      }
    },
    [t, A, w, b.collapsed]
  );
  return {
    device: t,
    layout: L,
    mode: x,
    isEditing: A,
    isDirty: S,
    canUndo: z,
    canRedo: E,
    begin: T,
    switchEditingDevice: Z,
    copyFromDevice: k,
    applyHiddenToAllDevices: _,
    update: w,
    undo: N,
    redo: M,
    cancel: j,
    save: K,
    resetToDefault: te,
    resetToAuto: q,
    toggleCollapsed: H
  };
}
function Zd({ layout: e }) {
  const { sheet: t } = Sr();
  return cl(e.items, t) ? /* @__PURE__ */ a.jsx(eu, {}) : null;
}
const Jd = { phone: 430, tablet: 1024, desktop: void 0 };
function xf() {
  const { device: e, detected: t, pinned: n, setPinned: s } = Pr(), i = at((B) => B.device) ?? e, o = Gd(lr, i, Vd), { scope: c } = Qn(), u = Ll((B) => B.setEditingPage), x = ns[i], [p, m] = l.useState(!1), [b, C] = l.useState(!1), [v, d] = l.useState(null), h = l.useMemo(() => o.layout.hidden.filter((B) => Vt.some((N) => N.id === B)).length, [o.layout.hidden]), g = l.useMemo(() => Fl(o.layout), [o.layout]), D = l.useMemo(
    () => o.layout.sectionOrder.filter((B) => (o.layout.items[B] ?? []).some((N) => !o.layout.hidden.includes(N.i)) || kt(o.layout, B)).map((B) => ({ id: B, title: wt(o.layout, B) })),
    [o.layout]
  );
  l.useEffect(() => {
    u(o.isEditing ? "overview" : null);
  }, [o.isEditing, u]), l.useEffect(() => () => u(null), [u]), l.useEffect(() => {
    if (!o.isDirty) return;
    const B = (N) => N.preventDefault();
    return window.addEventListener("beforeunload", B), () => window.removeEventListener("beforeunload", B);
  }, [o.isDirty]), l.useEffect(() => {
    if (!o.isEditing) return;
    const B = (N) => {
      N.key === "Escape" && !N.defaultPrevented && !document.querySelector('[role="dialog"]') && o.cancel();
    };
    return window.addEventListener("keydown", B), () => window.removeEventListener("keydown", B);
  }, [o]);
  const w = /* @__PURE__ */ a.jsx(
    Nu,
    {
      isEditing: o.isEditing,
      isDirty: o.isDirty,
      hiddenCount: h,
      onBegin: o.begin,
      onAddWidgets: () => m(!0),
      onReset: o.resetToDefault,
      onCancel: o.cancel,
      onSave: () => void o.save()
    }
  );
  return /* @__PURE__ */ a.jsxs("div", { className: st("pro flex flex-col gap-4", o.isEditing && "pb-24"), "data-page": "overview", children: [
    /* @__PURE__ */ a.jsx("div", { className: "mx-auto w-full", style: { maxWidth: Jd[i] }, children: /* @__PURE__ */ a.jsx(
      Ld,
      {
        widgets: Vt,
        api: o,
        cols: x,
        onAddWidgets: () => m(!0),
        onRenameSection: (B) => {
          d(B), C(!0);
        },
        toolbar: o.isEditing ? null : w
      }
    ) }),
    o.isEditing ? /* @__PURE__ */ a.jsx(
      Hl,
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
        onSetPinnedDevice: s,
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
          badge: h,
          onPress: () => m(!0)
        },
        extraActions: /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs(we, { size: "sm", variant: "ghost", onPress: () => C(!0), className: "h-7 gap-1 text-xs", children: [
            /* @__PURE__ */ a.jsx(X, { icon: Tr, size: 13 }),
            "Sections & header"
          ] }),
          h > 0 ? /* @__PURE__ */ a.jsx(we, { size: "sm", variant: "ghost", onPress: o.applyHiddenToAllDevices, className: "h-7 text-xs", children: "Sync hidden to all devices" }) : null
        ] })
      }
    ) : null,
    /* @__PURE__ */ a.jsx(
      Pu,
      {
        isOpen: p,
        onOpenChange: m,
        widgets: Vt,
        hidden: o.layout.hidden,
        sections: D,
        pinnedIds: g,
        onAdd: (B) => o.update((N) => Or(N, B, x)),
        onPinCard: (B, N) => o.update((M) => Wl(M, B, N, x))
      }
    ),
    /* @__PURE__ */ a.jsx(
      Ru,
      {
        isOpen: b,
        onOpenChange: C,
        layout: o.layout,
        device: i,
        widgets: lr,
        renameTargetId: v,
        onClearRenameTarget: () => d(null),
        onUpdateLayout: o.update
      }
    ),
    /* @__PURE__ */ a.jsx(qd, {}),
    /* @__PURE__ */ a.jsx(Zd, { layout: o.layout })
  ] });
}
export {
  xf as default
};
