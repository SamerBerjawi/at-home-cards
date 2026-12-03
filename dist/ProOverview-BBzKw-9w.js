import { r as u, gM as Wa, cq as mr, gC as Kn, gN as Va, bG as Ya, gO as dn, gP as gr, gQ as br, eD as Xa, bF as xr, bN as Pt, bM as pt, eU as vr, eG as qa, eI as Ua, eJ as Ka, gR as yr, gS as ws, gT as Jt, gU as Qt, gV as ut, gW as mt, gX as gt, bP as Mt, eK as Ga, gx as en, eX as Za, gw as Ja, eE as Qa, f4 as ei, bL as ti, dn as Gn, cr as Ee, eP as ni, eQ as si, f2 as ri, f3 as oi, cD as ai, dz as Dr, dA as ii, du as wr, dv as Zn, dw as Cr, gD as li, eW as $r, gY as ui, f6 as ci, eT as di, f0 as fi, dD as hi, dx as pi, gZ as mi, e$ as gi, j as o, dC as Jn, g_ as bi, d as Ye, cH as Sr, P as Dt, Z as Ln, T as Fn, I as vt, H as U, cP as xi, cL as ie, B as De, cM as Hn, cN as We, C as hn, p as Er, g$ as vi, eB as jr, c as nt, cK as Ft, cO as yi, a_ as Qn, df as tn, dg as Di, cQ as wi, h0 as kr, b as Nt, a as es, cY as Ci, d3 as $i, h1 as Si, da as Ei, dW as ji, db as ki, y as ts, h2 as Bi, dV as Pi, h3 as Ni, fL as Ri, g2 as Br, h4 as ns, h5 as Vt, h6 as Cs, dX as zi, aV as Pr, h7 as Nr, w as $s, A as Ss, aZ as Mi, aE as Ai, bU as Oi, aY as Ti, F as Ii, dR as _i, aH as Li, dS as Wn, U as Fi, fW as Hi, bc as Wi, h8 as Rr, bZ as zr, h9 as Vi, o as jn } from "./cards-DgYK5OvA.js";
import { k as Yi, O as pn, P as Xi, l as nn, m as Es, b as qi, p as Ui, u as Mr, s as Ki, r as Ar, n as Ht, o as js, q as Gi, t as Or, v as Zi, w as Tr, x as ss, y as kn, z as Ji, A as Qi, B as yn, F as Et, G as ht, I as Ir, J as _r, K as mn, M as kt, N as el, Q as Lr, U as Fr, V as tl, W as nl, R as sl, X as Bn, Y as rl, Z as ol, T as ks, f as Bs, S as Ps, _ as rs, $ as Ns, g as al, d as il, D as ll, a0 as Rs, e as zs, a1 as ul, a2 as cl, a3 as dl, a4 as fl } from "./Thumbs-B3fkJbG5.js";
import { L as hl } from "./Layers01Icon-CpQf5s7M.js";
import { C as pl } from "./Camera01Icon-D-wyZPmE.js";
import { D as ml, M as Hr, V as gl, r as bl, a as xl, c as sn, p as Ms, d as vl, b as yl, u as Dl, P as wl } from "./useProEditChrome-7RJ_4VPt.js";
import { E as Wr } from "./EyeIcon-yIexdAeB.js";
import { D as Vr, A as Cl, H as $l } from "./HubPortal-BZXl_7-q.js";
import { u as Sl } from "./useTileActions-CfdtQXP5.js";
import { C as El } from "./chosenTiles-dGOrYuxy.js";
import { b as qt, $ as jl, f as kl, F as Bl } from "./field-slots-gate-BR-HsVZ7.js";
import { S as Pl } from "./SmoothTab-Dn49rp9a.js";
import { R as Nl } from "./Robot01Icon-CoJRM1B3.js";
import { M as Rl } from "./MusicNote01Icon-CLAJ8qEi.js";
import { a as zl, W as Vn, b as Wt, L as Ml } from "./registry-Cc5eDL5A.js";
import { S as ct } from "./index-D0UollLE.js";
import { EnergyDataBridge as Al } from "./EnergyDataBridge-cekHfu9h.js";
function Ol(e, t) {
  const n = u.useRef(!0), s = u.useRef(null);
  let r = Wa(e);
  u.useEffect(() => (n.current = !0, () => {
    n.current = !1;
  }), []), u.useEffect(() => {
    let i = s.current;
    n.current ? n.current = !1 : (!i || t.some((a, f) => !Object.is(a, i[f]))) && r(), s.current = t;
  }, t);
}
const Tl = mr({
  slots: {
    base: "tag-group",
    list: "tag-group__list"
  }
}), Il = mr({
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
}), os = /* @__PURE__ */ new WeakMap();
function As(e, t) {
  let { id: n } = os.get(e) ?? {};
  if (!n) throw new Error("Unknown list");
  return `${n}-${_l(t)}`;
}
function _l(e) {
  return typeof e == "string" ? e.replace(/\s*/g, "") : "" + e;
}
var Yr = {};
Yr = {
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
var Xr = {};
Xr = {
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
var qr = {};
qr = {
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
var Ur = {};
Ur = {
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
var Gr = {};
Gr = {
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
var Zr = {};
Zr = {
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
var Jr = {};
Jr = {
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
var Qr = {};
Qr = {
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
var so = {};
so = {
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
var ro = {};
ro = {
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
var bo = {};
bo = {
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
var xo = {};
xo = {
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
var as = {};
as = {
  "ar-AE": Yr,
  "bg-BG": Xr,
  "cs-CZ": qr,
  "da-DK": Ur,
  "de-DE": Kr,
  "el-GR": Gr,
  "en-US": Zr,
  "es-ES": Jr,
  "et-EE": Qr,
  "fi-FI": eo,
  "fr-FR": to,
  "he-IL": no,
  "hr-HR": so,
  "hu-HU": ro,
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
  "ru-RU": bo,
  "sk-SK": xo,
  "sl-SI": vo,
  "sr-SP": yo,
  "sv-SE": Do,
  "tr-TR": wo,
  "uk-UA": Co,
  "zh-CN": $o,
  "zh-TW": So
};
function Ll(e) {
  return e && e.__esModule ? e.default : e;
}
function Fl(e, t) {
  let { getRowText: n = (f) => {
    var l, x, p;
    return ((x = (l = t.collection).getTextValue) == null ? void 0 : x.call(l, f)) ?? ((p = t.collection.getItem(f)) == null ? void 0 : p.textValue);
  } } = e, s = Kn(Ll(as), "@react-aria/grid"), r = t.selectionManager.rawSelection, i = u.useRef(r), a = u.useCallback(() => {
    var m;
    if (!t.selectionManager.isFocused || r === i.current) {
      i.current = r;
      return;
    }
    let f = Os(r, i.current), l = Os(i.current, r), x = t.selectionManager.selectionBehavior === "replace", p = [];
    if (t.selectionManager.selectedKeys.size === 1 && x) {
      let g = t.selectionManager.selectedKeys.keys().next().value;
      if (g != null && t.collection.getItem(g)) {
        let C = n(g);
        C && p.push(s.format("selectedItem", {
          item: C
        }));
      }
    } else if (f.size === 1 && l.size === 0) {
      let g = f.keys().next().value;
      if (g != null) {
        let C = n(g);
        C && p.push(s.format("selectedItem", {
          item: C
        }));
      }
    } else if (l.size === 1 && f.size === 0) {
      let g = l.keys().next().value;
      if (g != null && t.collection.getItem(g)) {
        let C = n(g);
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
  Ol(() => {
    if (t.selectionManager.isFocused) a();
    else {
      let f = requestAnimationFrame(a);
      return () => cancelAnimationFrame(f);
    }
  }, [
    r,
    t.selectionManager.isFocused
  ]);
}
function Os(e, t) {
  let n = /* @__PURE__ */ new Set();
  if (e === "all" || t === "all") return n;
  for (let s of e.keys()) t.has(s) || n.add(s);
  return n;
}
function Hl(e, t) {
  let n = t == null ? void 0 : t.isDisabled, [s, r] = u.useState(!1);
  return Ya(() => {
    if (e != null && e.current && !n) {
      let i = () => {
        if (e.current) {
          let f = dn(e.current, {
            tabbable: !0
          });
          r(!!f.nextNode());
        }
      };
      i();
      let a = new MutationObserver(i);
      return a.observe(e.current, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeFilter: [
          "tabIndex",
          "disabled"
        ]
      }), () => {
        a.disconnect();
      };
    }
  }), n ? !1 : s;
}
function Wl(e) {
  return e && e.__esModule ? e.default : e;
}
function Vl(e) {
  let t = Kn(Wl(as), "@react-aria/grid"), n = gr(), s = (n === "pointer" || n === "virtual" || n == null) && typeof window < "u" && "ontouchstart" in window, r = u.useMemo(() => {
    let a = e.selectionManager.selectionMode, f = e.selectionManager.selectionBehavior, l;
    return s && (l = t.format("longPressToSelect")), f === "replace" && a !== "none" && e.hasItemActions ? l : void 0;
  }, [
    e.selectionManager.selectionMode,
    e.selectionManager.selectionBehavior,
    e.hasItemActions,
    t,
    s
  ]);
  return br(r);
}
function Yl(e, t, n) {
  let { isVirtualized: s, keyboardDelegate: r, layoutDelegate: i, onAction: a, disallowTypeAhead: f, linkBehavior: l = "action", keyboardNavigationBehavior: x = "arrow", escapeKeyBehavior: p = "clearSelection", shouldSelectOnPressUp: m } = e;
  !e["aria-label"] && !e["aria-labelledby"] && console.warn("An aria-label or aria-labelledby prop is required for accessibility.");
  let { listProps: g } = Xa({
    selectionManager: t.selectionManager,
    collection: t.collection,
    disabledKeys: t.disabledKeys,
    ref: n,
    keyboardDelegate: r,
    layoutDelegate: i,
    isVirtualized: s,
    selectOnFocus: t.selectionManager.selectionBehavior === "replace",
    shouldFocusWrap: e.shouldFocusWrap,
    linkBehavior: l,
    disallowTypeAhead: f,
    autoFocus: e.autoFocus,
    escapeKeyBehavior: p,
    UNSTABLE_focusOnEntry: e.UNSTABLE_focusOnEntry
  }), C = xr(e.id);
  os.set(t, {
    id: C,
    onAction: a,
    linkBehavior: l,
    keyboardNavigationBehavior: x,
    shouldSelectOnPressUp: m
  });
  let v = Vl({
    selectionManager: t.selectionManager,
    hasItemActions: !!a
  }), c = Hl(n, {
    isDisabled: t.collection.size !== 0
  }), h = Pt(e, {
    labelable: !0
  }), b = pt(
    h,
    {
      role: "grid",
      id: C,
      "aria-multiselectable": t.selectionManager.selectionMode === "multiple" ? "true" : void 0
    },
    // If collection is empty, make sure the grid is tabbable unless there is a child tabbable element.
    t.collection.size === 0 ? {
      tabIndex: c ? -1 : 0
    } : g,
    v
  );
  return s && (b["aria-rowcount"] = t.collection.size, b["aria-colcount"] = 1), Fl({}, t), {
    gridProps: b
  };
}
const Ts = {
  expand: {
    ltr: "ArrowRight",
    rtl: "ArrowLeft"
  },
  collapse: {
    ltr: "ArrowLeft",
    rtl: "ArrowRight"
  }
};
function Xl(e, t, n) {
  var E, S, O, J;
  let { node: s, isVirtualized: r, focusMode: i = "row", allowsArrowNavigation: a } = e, { direction: f } = vr(), { onAction: l, linkBehavior: x, keyboardNavigationBehavior: p, shouldSelectOnPressUp: m } = os.get(t), g = qa(), C = u.useRef(null), v = () => {
    if (n.current !== null) {
      if (i === "child") {
        if (ws(n.current) && n.current !== Jt(Qt(n.current))) return;
        let T = dn(n.current, {
          tabbable: !0
        }).firstChild();
        if (T) {
          ut(T), mt(T, {
            containingElement: gt(T)
          });
          return;
        }
      }
      (C.current != null && s.key !== C.current || !ws(n.current)) && ut(n.current);
    }
  }, c = {}, h = e.hasChildItems, b = t.selectionManager.isLink(s.key);
  if (s != null && "expandedKeys" in t) {
    let k = (S = (E = t.collection).getChildren) == null ? void 0 : S.call(E, s.key);
    h = h || [
      ...k ?? []
    ].length > 1, l == null && !b && t.selectionManager.selectionMode === "none" && h && (l = () => t.toggleKey(s.key));
    let T = h ? t.expandedKeys.has(s.key) : void 0, V = 1, ne = s.index;
    if (s.level >= 0 && (s == null ? void 0 : s.parentKey) != null) {
      let q = t.collection.getItem(s.parentKey);
      if (q) {
        let H = ql(q, t.collection);
        V = [
          ...H
        ].filter((he) => he.type === "item").length, ne > 0 && H[0].type !== "item" && (ne -= 1);
      }
    } else V = [
      ...t.collection
    ].filter((q) => q.level === 0 && q.type === "item").length;
    c = {
      "aria-expanded": T,
      "aria-level": s.level + 1,
      "aria-posinset": ne + 1,
      "aria-setsize": V
    };
  }
  let { itemProps: y, ...w } = Ua({
    selectionManager: t.selectionManager,
    key: s.key,
    ref: n,
    isVirtualized: r,
    shouldSelectOnPressUp: e.shouldSelectOnPressUp || m,
    onAction: l || (O = s.props) != null && O.onAction ? Ka((J = s.props) == null ? void 0 : J.onAction, l ? () => l(s.key) : void 0) : void 0,
    focus: v,
    linkBehavior: x
  }), A = (k) => {
    var ne;
    let T = Jt(Qt(n.current));
    if (!en(k.currentTarget, Mt(k)) || !n.current || !T) return;
    let V = dn(n.current);
    if (V.currentNode = T, !Is(k, t, s, h, f, T, n.current, a))
      switch (k.key) {
        case "ArrowLeft":
          if (p === "arrow") {
            let q = f === "rtl" ? V.nextNode() : V.previousNode();
            if (q)
              k.preventDefault(), k.stopPropagation(), ut(q), mt(q, {
                containingElement: gt(n.current)
              });
            else if (k.preventDefault(), k.stopPropagation(), f === "rtl")
              ut(n.current), mt(n.current, {
                containingElement: gt(n.current)
              });
            else {
              V.currentNode = n.current;
              let H = _s(V);
              H && (ut(H), mt(H, {
                containingElement: gt(n.current)
              }));
            }
          }
          break;
        case "ArrowRight":
          if (p === "arrow") {
            let q = f === "rtl" ? V.previousNode() : V.nextNode();
            if (q)
              k.preventDefault(), k.stopPropagation(), ut(q), mt(q, {
                containingElement: gt(n.current)
              });
            else if (k.preventDefault(), k.stopPropagation(), f === "ltr")
              ut(n.current), mt(n.current, {
                containingElement: gt(n.current)
              });
            else {
              V.currentNode = n.current;
              let H = _s(V);
              H && (ut(H), mt(H, {
                containingElement: gt(n.current)
              }));
            }
          }
          break;
        case "ArrowUp":
        case "ArrowDown":
          !k.altKey && en(n.current, Mt(k)) && (k.stopPropagation(), k.preventDefault(), (ne = n.current.parentElement) == null || ne.dispatchEvent(new KeyboardEvent(k.nativeEvent.type, k.nativeEvent)));
          break;
      }
  }, z = (k) => {
    if (C.current = s.key, Mt(k) !== n.current) {
      Ga() || t.selectionManager.setFocusedKey(s.key);
      return;
    }
    i === "child" && k.relatedTarget && en(n.current, k.relatedTarget) || requestAnimationFrame(() => {
      i === "child" && Jt(Qt(n.current)) === n.current && v();
    });
  }, R = (k) => {
    let T = Jt(Qt(n.current));
    if (!(!en(k.currentTarget, Mt(k)) || !n.current || !T)) {
      if (p === "tab") {
        if (Mt(k) !== n.current && k.key !== "Tab") {
          k.stopPropagation();
          return;
        }
        if (Is(k, t, s, h, f, T, n.current, a)) return;
      }
      switch (k.key) {
        case "Tab":
          if (p === "tab") {
            let V = dn(n.current, {
              tabbable: !0
            });
            V.currentNode = T, (k.shiftKey ? V.previousNode() : V.nextNode()) && k.stopPropagation();
          }
      }
    }
  }, j = yr(s.props), M = w.hasAction ? j : {}, L = pt(y, M, {
    role: "row",
    onKeyDownCapture: p === "arrow" || a ? A : void 0,
    onFocus: z,
    // 'aria-label': [(node.textValue || undefined), rowAnnouncement].filter(Boolean).join(', '),
    "aria-label": s["aria-label"] || s.textValue || void 0,
    "aria-selected": t.selectionManager.canSelectItem(s.key) ? t.selectionManager.isSelected(s.key) : void 0,
    "aria-disabled": t.selectionManager.isDisabled(s.key) || void 0,
    "aria-labelledby": g && (s["aria-label"] || s.textValue) ? `${As(t, s.key)} ${g}` : void 0,
    id: As(t, s.key)
  });
  i === "child" && a && p === "tab" && (L.tabIndex = -1);
  let F = L.onKeyDown;
  if (L.onKeyDown = (k) => {
    R(k), k.isPropagationStopped() || F == null || F(k);
  }, r) {
    let { collection: k } = t, T = [
      ...k
    ];
    L["aria-rowindex"] = T.find((V) => V.type === "section") ? [
      ...k.getKeys()
    ].filter((V) => {
      var ne;
      return ((ne = k.getItem(V)) == null ? void 0 : ne.type) !== "section";
    }).findIndex((V) => V === s.key) + 1 : s.index + 1;
  }
  let P = {
    role: "gridcell",
    "aria-colindex": 1
  };
  return {
    rowProps: {
      ...pt(L, c)
    },
    gridCellProps: P,
    descriptionProps: {
      id: g
    },
    ...w
  };
}
function Is(e, t, n, s, r, i, a, f) {
  var l;
  if (!("expandedKeys" in t) || !f && i !== a) return !1;
  if (e.key === Ts.expand[r] && t.selectionManager.focusedKey === n.key && s && !t.expandedKeys.has(n.key))
    return t.toggleKey(n.key), e.stopPropagation(), !0;
  if (e.key === Ts.collapse[r] && t.selectionManager.focusedKey === n.key) {
    if (s && t.expandedKeys.has(n.key))
      return t.toggleKey(n.key), e.stopPropagation(), !0;
    if (!t.expandedKeys.has(n.key) && n.parentKey && ((l = t.collection.getItem(n.parentKey)) == null ? void 0 : l.type) === "item")
      return t.selectionManager.setFocusedKey(n.parentKey), e.stopPropagation(), !0;
  }
  return !1;
}
function _s(e) {
  let t = null, n = null;
  do
    n = e.lastChild(), n && (t = n);
  while (n);
  return t;
}
function ql(e, t) {
  var a;
  let n = (a = t.getChildren) == null ? void 0 : a.call(t, e.key), s = n ? Array.from(n) : [], r = s.length > 0 ? s[0] : null, i = [];
  for (; r; )
    i.push(r), r = r.nextKey != null ? t.getItem(r.nextKey) : null;
  return i;
}
const Eo = /* @__PURE__ */ new WeakMap();
function Ul(e, t, n) {
  let { direction: s } = vr(), r = e.keyboardDelegate || new Za({
    collection: t.collection,
    ref: n,
    orientation: "horizontal",
    direction: s,
    disabledKeys: t.disabledKeys,
    disabledBehavior: t.selectionManager.disabledBehavior
  }), { labelProps: i, fieldProps: a, descriptionProps: f, errorMessageProps: l } = Ja({
    ...e,
    labelElementType: "span"
  }), { gridProps: x } = Yl({
    ...e,
    ...a,
    keyboardDelegate: r,
    shouldFocusWrap: !0,
    linkBehavior: "override",
    keyboardNavigationBehavior: "tab"
  }, t, n), [p, m] = u.useState(!1), { focusWithinProps: g } = Qa({
    onFocusWithinChange: m
  }), C = Pt(e), v = u.useRef(t.collection.size);
  return u.useEffect(() => {
    n.current && v.current > 0 && t.collection.size === 0 && p && n.current.focus(), v.current = t.collection.size;
  }, [
    t.collection.size,
    p,
    n
  ]), Eo.set(t, {
    onRemove: e.onRemove
  }), {
    gridProps: pt(x, C, {
      role: t.collection.size ? "grid" : "group",
      "aria-atomic": !1,
      "aria-relevant": "additions",
      "aria-live": p ? "polite" : "off",
      ...g,
      ...a
    }),
    labelProps: i,
    descriptionProps: f,
    errorMessageProps: l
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
var No = {};
No = {
  removeButtonLabel: "Entfernen",
  removeDescription: "Auf „Löschen“ drücken, um das Tag zu entfernen."
};
var Ro = {};
Ro = {
  removeButtonLabel: "Κατάργηση",
  removeDescription: "Πατήστε Διαγραφή για να καταργήσετε την ετικέτα."
};
var zo = {};
zo = {
  removeDescription: "Press Delete to remove tag.",
  removeButtonLabel: "Remove"
};
var Mo = {};
Mo = {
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
var Io = {};
Io = {
  removeButtonLabel: "הסר",
  removeDescription: "לחץ על מחק כדי להסיר תג."
};
var _o = {};
_o = {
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
var Ho = {};
Ho = {
  removeButtonLabel: "削除",
  removeDescription: "タグを削除するには、Delete キーを押します。"
};
var Wo = {};
Wo = {
  removeButtonLabel: "제거",
  removeDescription: "태그를 제거하려면 Delete 키를 누르십시오."
};
var Vo = {};
Vo = {
  removeButtonLabel: "Pašalinti",
  removeDescription: "Norėdami pašalinti žymą, paspauskite „Delete“ klavišą."
};
var Yo = {};
Yo = {
  removeButtonLabel: "Noņemt",
  removeDescription: "Nospiediet Delete [Dzēst], lai noņemtu tagu."
};
var Xo = {};
Xo = {
  removeButtonLabel: "Fjern",
  removeDescription: "Trykk på Slett for å fjerne taggen."
};
var qo = {};
qo = {
  removeButtonLabel: "Verwijderen",
  removeDescription: "Druk op Verwijderen om de tag te verwijderen."
};
var Uo = {};
Uo = {
  removeButtonLabel: "Usuń",
  removeDescription: "Naciśnij Usuń, aby usunąć znacznik."
};
var Ko = {};
Ko = {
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
var sa = {};
sa = {
  removeButtonLabel: "Kaldır",
  removeDescription: "Etiketi kaldırmak için Sil tuşuna basın."
};
var ra = {};
ra = {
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
  "de-DE": No,
  "el-GR": Ro,
  "en-US": zo,
  "es-ES": Mo,
  "et-EE": Ao,
  "fi-FI": Oo,
  "fr-FR": To,
  "he-IL": Io,
  "hr-HR": _o,
  "hu-HU": Lo,
  "it-IT": Fo,
  "ja-JP": Ho,
  "ko-KR": Wo,
  "lt-LT": Vo,
  "lv-LV": Yo,
  "nb-NO": Xo,
  "nl-NL": qo,
  "pl-PL": Uo,
  "pt-BR": Ko,
  "pt-PT": Go,
  "ro-RO": Zo,
  "ru-RU": Jo,
  "sk-SK": Qo,
  "sl-SI": ea,
  "sr-SP": ta,
  "sv-SE": na,
  "tr-TR": sa,
  "uk-UA": ra,
  "zh-CN": oa,
  "zh-TW": aa
};
function Kl(e) {
  return e && e.__esModule ? e.default : e;
}
function Gl(e, t, n) {
  let { item: s } = e, r = Kn(Kl(ia), "@react-aria/tag"), i = xr(), { onRemove: a } = Eo.get(t) || {}, { rowProps: f, gridCellProps: l, ...x } = Xl({
    node: s
  }, t, n), { descriptionProps: p, ...m } = x, g = t.disabledKeys.has(s.key) || s.props.isDisabled, { keyboardProps: C } = ei({
    isDisabled: g,
    shortcuts: {
      Delete: () => {
        t.selectionManager.isSelected(s.key) ? a == null || a(new Set(t.selectionManager.selectedKeys)) : a == null || a(/* @__PURE__ */ new Set([
          s.key
        ]));
      },
      Backspace: () => {
        t.selectionManager.isSelected(s.key) ? a == null || a(new Set(t.selectionManager.selectedKeys)) : a == null || a(/* @__PURE__ */ new Set([
          s.key
        ]));
      }
    },
    allowRepeats: !0
  }), v = gr();
  v === "virtual" && typeof window < "u" && "ontouchstart" in window && (v = "pointer");
  let c = a && (v === "keyboard" || v === "virtual") ? r.format("removeDescription") : "", h = br(c), b = s.key === t.selectionManager.focusedKey, y = t.selectionManager.focusedKey != null, w = -1;
  !g && (b || !y) && (w = 0);
  let A = Pt(s.props), z = yr(s.props), { focusableProps: R } = ti({
    ...s.props,
    isDisabled: g
  }, n);
  return {
    removeButtonProps: {
      "aria-label": r.format("removeButtonLabel"),
      "aria-labelledby": `${i} ${f.id}`,
      isDisabled: g,
      id: i,
      onPress: () => a ? a(/* @__PURE__ */ new Set([
        s.key
      ])) : null
    },
    rowProps: pt(R, f, A, z, {
      tabIndex: w,
      ...a ? C : {},
      "aria-describedby": h["aria-describedby"]
    }),
    gridCellProps: pt(l, {
      "aria-errormessage": e["aria-errormessage"],
      "aria-label": e["aria-label"]
    }),
    ...m,
    allowsRemoving: !!a
  };
}
const Zl = /* @__PURE__ */ u.createContext(null), la = /* @__PURE__ */ u.createContext(null), Jl = /* @__PURE__ */ u.forwardRef(function(t, n) {
  return [t, n] = Gn(t, n, Zl), /* @__PURE__ */ Ee.createElement(qt.Provider, {
    value: null
  }, /* @__PURE__ */ Ee.createElement(ni, {
    content: t.children
  }, (s) => /* @__PURE__ */ Ee.createElement(Ql, {
    props: t,
    forwardedRef: n,
    collection: s
  })));
});
function Ql({ props: e, forwardedRef: t, collection: n }) {
  let s = u.useRef(null), { id: r, ...i } = e;
  [i, s] = Gn(i, s, di);
  let { filter: a, shouldUseVirtualFocus: f, ...l } = i, [x, p] = fi(!e["aria-label"] && !e["aria-labelledby"]), m = jl({
    ...l,
    children: void 0,
    collection: n
  }), g = kl(m, a), C = Pt(i, {
    global: !0
  }), v = Object.fromEntries(Object.entries(C).map(([w, A]) => [
    w,
    w === "id" ? A : void 0
  ])), { gridProps: c, labelProps: h, descriptionProps: b, errorMessageProps: y } = Ul({
    ...l,
    ...v,
    label: p
  }, g, s);
  return /* @__PURE__ */ Ee.createElement(Zn.div, {
    render: e.render,
    ...C,
    id: r,
    ref: t,
    slot: e.slot || void 0,
    className: e.className ?? "react-aria-TagGroup",
    style: e.style
  }, /* @__PURE__ */ Ee.createElement(Cr, {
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
        la,
        {
          ...c,
          ref: s
        }
      ],
      [
        qt,
        g
      ],
      [
        pi,
        {
          slots: {
            description: b,
            errorMessage: y
          }
        }
      ]
    ]
  }, e.children));
}
const eu = /* @__PURE__ */ u.forwardRef(function(t, n) {
  return u.useContext(qt) ? /* @__PURE__ */ Ee.createElement(tu, {
    props: t,
    forwardedRef: n
  }) : /* @__PURE__ */ Ee.createElement(si, t);
});
function tu({ props: e, forwardedRef: t }) {
  let n = u.useContext(qt), { CollectionRoot: s } = u.useContext($r), [r, i] = Gn({}, t, la), { focusProps: a, isFocused: f, isFocusVisible: l } = Dr(), x = {
    isEmpty: n.collection.size === 0,
    isFocused: f,
    isFocusVisible: l,
    state: n
  }, p = wr({
    ...e,
    children: void 0,
    defaultClassName: "react-aria-TagList",
    values: x
  }), m = mi(n.selectionManager.focusedKey), g = Pt(e, {
    global: !0
  });
  return /* @__PURE__ */ Ee.createElement(Zn.div, {
    ...pt(g, p, r, a),
    ref: i,
    "data-empty": n.collection.size === 0 || void 0,
    "data-focused": f || void 0,
    "data-focus-visible": l || void 0
  }, /* @__PURE__ */ Ee.createElement(gi, null, n.collection.size === 0 && e.renderEmptyState ? e.renderEmptyState(x) : /* @__PURE__ */ Ee.createElement(s, {
    collection: n.collection,
    persistedKeys: m
  })));
}
const nu = /* @__PURE__ */ ri(oi, (e, t, n) => {
  let s = u.useContext(qt), r = ai(t), { focusProps: i, isFocusVisible: a } = Dr({
    within: !1
  }), { rowProps: f, gridCellProps: l, removeButtonProps: x, ...p } = Gl({
    item: n
  }, s, r), { hoverProps: m, isHovered: g } = ii({
    isDisabled: !p.allowsSelection && !p.hasAction,
    onHoverStart: n.props.onHoverStart,
    onHoverChange: n.props.onHoverChange,
    onHoverEnd: n.props.onHoverEnd
  }), C = wr({
    ...e,
    id: void 0,
    children: n.rendered,
    defaultClassName: "react-aria-Tag",
    values: {
      ...p,
      isFocusVisible: a,
      isHovered: g,
      selectionMode: s.selectionManager.selectionMode,
      selectionBehavior: s.selectionManager.selectionBehavior
    }
  });
  u.useEffect(() => {
    n.textValue;
  }, [
    n.textValue
  ]);
  let v = Pt(e, {
    global: !0
  });
  return delete v.id, delete v.onClick, /* @__PURE__ */ Ee.createElement(Zn.div, {
    ref: r,
    ...pt(v, C, f, i, m),
    "data-selected": p.isSelected || void 0,
    "data-disabled": p.isDisabled || void 0,
    "data-hovered": g || void 0,
    "data-focused": p.isFocused || void 0,
    "data-focus-visible": a || void 0,
    "data-pressed": p.isPressed || void 0,
    "data-allows-removing": p.allowsRemoving || void 0,
    "data-selection-mode": s.selectionManager.selectionMode === "none" ? void 0 : s.selectionManager.selectionMode
  }, /* @__PURE__ */ Ee.createElement("div", {
    ...l,
    style: {
      display: "contents"
    }
  }, /* @__PURE__ */ Ee.createElement(Cr, {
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
        $r,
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
}), su = (e, t) => {
  var i;
  const n = [], s = (i = u.Children.map(e, (a) => /* @__PURE__ */ u.isValidElement(a) && a.type === t ? (n.push(a), null) : a)) == null ? void 0 : i.filter(Boolean), r = n.length > 0 ? n : void 0;
  return [s, r];
}, is = /* @__PURE__ */ u.createContext({}), Yn = ({
  children: e,
  className: t,
  size: n,
  variant: s,
  ...r
}) => {
  const i = u.useMemo(() => Tl(), []), a = u.useMemo(() => ({
    slots: i,
    size: n,
    variant: s
  }), [i, n, s]);
  return /* @__PURE__ */ o.jsx(Bl, {
    children: /* @__PURE__ */ o.jsx(is, {
      value: a,
      children: /* @__PURE__ */ o.jsx(Jl, {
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
Yn.displayName = "HeroUI.TagGroup";
const ua = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: s
  } = u.use(is);
  return /* @__PURE__ */ o.jsx(eu, {
    className: Jn(t, s == null ? void 0 : s.list()),
    "data-slot": "tag-group-list",
    ...n,
    children: e
  });
};
ua.displayName = "HeroUI.TagGroup.List";
const Ls = Object.assign(Yn, {
  Root: Yn,
  List: ua
}), ca = /* @__PURE__ */ u.createContext({}), Xn = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    size: s,
    variant: r
  } = u.use(is), i = u.useMemo(() => Il({
    size: s,
    variant: r
  }), [s, r]), a = u.useMemo(() => {
    if (typeof e == "string")
      return e;
    if (typeof e == "object")
      return u.Children.toArray(e).filter((p) => typeof p == "string").at(0);
  }, [e]), [f, l] = u.useMemo(() => typeof e == "function" ? [e, void 0] : su(e, gn), [e]), x = u.useMemo(() => ({
    slots: i
  }), [i]);
  return /* @__PURE__ */ o.jsx(nu, {
    className: Jn(t, i.base()),
    "data-slot": "tag",
    textValue: a,
    ...n,
    children: (p) => /* @__PURE__ */ o.jsx(ca, {
      value: x,
      children: typeof e == "function" ? e(p) : /* @__PURE__ */ o.jsxs(o.Fragment, {
        children: [f, !!p.allowsRemoving && (l && l.length > 0 ? l : /* @__PURE__ */ o.jsx(gn, {}))]
      })
    })
  });
};
Xn.displayName = "HeroUI.Tag";
const gn = ({
  children: e,
  className: t,
  ...n
}) => {
  const {
    slots: s
  } = u.use(ca);
  return /* @__PURE__ */ o.jsx(bi, {
    "aria-label": "Remove tag",
    className: Jn(t, s == null ? void 0 : s.removeButton()),
    "data-slot": "tag-remove-button",
    slot: "remove",
    ...n,
    children: e
  });
};
gn.displayName = "HeroUI.Tag.RemoveButton";
const ru = Object.assign(Xn, {
  Root: Xn,
  RemoveButton: gn
}), ou = [
  ["path", { d: "M17.25 3V10.5M21 6.75L13.5 6.75", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.6903 19.4567C13.5 18.9973 13.5 18.4149 13.5 17.25C13.5 16.0851 13.5 15.5027 13.6903 15.0433C13.944 14.4307 14.4307 13.944 15.0433 13.6903C15.5027 13.5 16.0851 13.5 17.25 13.5C18.4149 13.5 18.9973 13.5 19.4567 13.6903C20.0693 13.944 20.556 14.4307 20.8097 15.0433C21 15.5027 21 16.0851 21 17.25C21 18.4149 21 18.9973 20.8097 19.4567C20.556 20.0693 20.0693 20.556 19.4567 20.8097C18.9973 21 18.4149 21 17.25 21C16.0851 21 15.5027 21 15.0433 20.8097C14.4307 20.556 13.944 20.0693 13.6903 19.4567Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3.1903 19.4567C3 18.9973 3 18.4149 3 17.25C3 16.0851 3 15.5027 3.1903 15.0433C3.44404 14.4307 3.93072 13.944 4.54329 13.6903C5.00272 13.5 5.58515 13.5 6.75 13.5C7.91485 13.5 8.49728 13.5 8.95671 13.6903C9.56928 13.944 10.056 14.4307 10.3097 15.0433C10.5 15.5027 10.5 16.0851 10.5 17.25C10.5 18.4149 10.5 18.9973 10.3097 19.4567C10.056 20.0693 9.56928 20.556 8.95671 20.8097C8.49728 21 7.91485 21 6.75 21C5.58515 21 5.00272 21 4.54329 20.8097C3.93072 20.556 3.44404 20.0693 3.1903 19.4567Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3.1903 8.95671C3 8.49728 3 7.91485 3 6.75C3 5.58515 3 5.00272 3.1903 4.54329C3.44404 3.93072 3.93072 3.44404 4.54329 3.1903C5.00272 3 5.58515 3 6.75 3C7.91485 3 8.49728 3 8.95671 3.1903C9.56928 3.44404 10.056 3.93072 10.3097 4.54329C10.5 5.00272 10.5 5.58515 10.5 6.75C10.5 7.91485 10.5 8.49728 10.3097 8.95671C10.056 9.56928 9.56928 10.056 8.95671 10.3097C8.49728 10.5 7.91485 10.5 6.75 10.5C5.58515 10.5 5.00272 10.5 4.54329 10.3097C3.93072 10.056 3.44404 9.56928 3.1903 8.95671Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], au = /* @__PURE__ */ new Set(["light", "switch", "input_boolean", "climate", "fan", "cover", "lock", "media_player", "vacuum", "sensor", "binary_sensor"]);
function iu({
  isOpen: e,
  onOpenChange: t,
  widgets: n,
  hidden: s,
  sections: r = [],
  pinnedIds: i = [],
  onAdd: a,
  onPinCard: f
}) {
  var F;
  const [l, x] = u.useState("widgets"), [p, m] = u.useState(""), [g, C] = u.useState(""), v = Ye((P) => P.resolvedEntities), c = Ye((P) => P.resolvedAreas), h = u.useMemo(() => {
    var E;
    if (g && r.some((S) => S.id === g)) return g;
    const P = r.find((S) => S.id.startsWith("custom:"));
    return (P == null ? void 0 : P.id) ?? ((E = r[0]) == null ? void 0 : E.id) ?? "rooms";
  }, [g, r]), b = u.useMemo(() => new Set(i), [i]), y = p.trim().toLowerCase(), w = u.useMemo(
    () => Yi.map((P) => ({
      section: P,
      items: n.filter((E) => E.section === P)
    })).filter((P) => P.items.length > 0),
    [n]
  ), A = u.useMemo(() => {
    const P = Object.values(v).filter((S) => !S.hidden && au.has(S.domain));
    return (y ? P.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(y)) : P).sort((S, O) => S.name.localeCompare(O.name)).slice(0, 60);
  }, [v, y]), z = u.useMemo(() => {
    const P = Object.values(v).filter((S) => !S.hidden && (S.domain === "scene" || S.domain === "script" || S.domain === "button"));
    return (y ? P.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(y)) : P).sort((S, O) => S.name.localeCompare(O.name)).slice(0, 60);
  }, [v, y]), R = u.useMemo(() => {
    const P = Object.values(v).filter((S) => !S.hidden && S.domain === "camera");
    return (y ? P.filter((S) => `${S.name} ${S.entity_id}`.toLowerCase().includes(y)) : P).sort((S, O) => S.name.localeCompare(O.name));
  }, [v, y]), j = u.useMemo(() => (y ? c.filter((E) => `${E.name} ${E.area_id}`.toLowerCase().includes(y)) : c).slice(0, 60), [c, y]), M = ((F = r.find((P) => P.id === h)) == null ? void 0 : F.title) ?? "Overview", L = (P, E, S, O) => {
    const J = b.has(P);
    return /* @__PURE__ */ o.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
      /* @__PURE__ */ o.jsx("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ o.jsx(U, { icon: O, size: 16 }) }),
      /* @__PURE__ */ o.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
        /* @__PURE__ */ o.jsx("span", { className: "truncate text-sm font-medium", children: E }),
        /* @__PURE__ */ o.jsx("span", { className: "truncate text-[11px] text-muted", children: S })
      ] }),
      J ? /* @__PURE__ */ o.jsxs("span", { className: "inline-flex shrink-0 items-center gap-1 text-xs text-muted", children: [
        /* @__PURE__ */ o.jsx(U, { icon: hn, size: 14, className: "text-success" }),
        "Pinned"
      ] }) : /* @__PURE__ */ o.jsxs(
        De,
        {
          size: "sm",
          variant: "tertiary",
          className: "pro-touch-44 shrink-0",
          isDisabled: !f,
          "aria-label": `Pin ${E}`,
          onPress: () => f == null ? void 0 : f(P, h),
          children: [
            /* @__PURE__ */ o.jsx(U, { icon: Dt, size: 14 }),
            "Pin"
          ]
        }
      )
    ] }, P);
  };
  return /* @__PURE__ */ o.jsx(Sr, { isOpen: e, onOpenChange: t, title: "Add to Overview", subtitle: `${s.length} hidden widgets · ${i.length} pinned cards`, icon: Dt, page: "overview", size: "lg", children: /* @__PURE__ */ o.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ o.jsx(
      Ln,
      {
        label: "Category",
        value: l,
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
    l !== "widgets" ? /* @__PURE__ */ o.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ o.jsx(Fn, { "aria-label": "Search items", value: p, onChange: m, className: "min-w-[180px] flex-1", children: /* @__PURE__ */ o.jsxs(vt, { fullWidth: !0, variant: "secondary", children: [
        /* @__PURE__ */ o.jsx(vt.Prefix, { children: /* @__PURE__ */ o.jsx(U, { icon: xi, size: 15, className: "text-muted" }) }),
        /* @__PURE__ */ o.jsx(vt.Input, { placeholder: "Filter by name or entity ID…" })
      ] }) }),
      r.length > 0 ? /* @__PURE__ */ o.jsxs(ie, { children: [
        /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "secondary", className: "h-10 gap-1.5 text-xs", children: [
          /* @__PURE__ */ o.jsxs("span", { children: [
            "Section: ",
            M
          ] }),
          /* @__PURE__ */ o.jsx(U, { icon: Hn, size: 13 })
        ] }),
        /* @__PURE__ */ o.jsx(ie.Popover, { placement: "bottom end", className: "max-h-[50dvh] min-w-48 overflow-y-auto", children: /* @__PURE__ */ o.jsx(ie.Menu, { "aria-label": "Target section", onAction: (P) => C(String(P)), children: r.map((P) => /* @__PURE__ */ o.jsx(ie.Item, { id: P.id, textValue: P.title, children: /* @__PURE__ */ o.jsx(We, { children: P.title }) }, P.id)) }) })
      ] }) : null
    ] }) : null,
    l === "widgets" ? w.map(({ section: P, items: E }) => /* @__PURE__ */ o.jsxs("section", { "aria-label": pn[P], className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ o.jsx("h3", { className: "px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: pn[P] }),
      /* @__PURE__ */ o.jsx("ul", { className: "flex flex-col gap-1.5", children: E.map((S) => {
        const O = s.includes(S.id);
        return /* @__PURE__ */ o.jsxs("li", { className: "flex items-center gap-3 rounded-xl bg-default/40 px-3 py-2", children: [
          /* @__PURE__ */ o.jsx("span", { className: "grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ o.jsx(U, { icon: S.icon, size: 16 }) }),
          /* @__PURE__ */ o.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-medium", children: S.title }),
          O ? /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "tertiary", className: "pro-touch-44", "aria-label": `Add ${S.title}`, onPress: () => a(S), children: [
            /* @__PURE__ */ o.jsx(U, { icon: Dt, size: 14 }),
            "Add"
          ] }) : /* @__PURE__ */ o.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted", children: [
            /* @__PURE__ */ o.jsx(U, { icon: hn, size: 14, className: "text-success" }),
            "On the page"
          ] })
        ] }, S.id);
      }) })
    ] }, P)) : l === "entities" ? /* @__PURE__ */ o.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      A.map((P) => L(`entity:${P.entity_id}`, P.name || P.entity_id, P.entity_id, hl)),
      A.length === 0 ? /* @__PURE__ */ o.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching entities." }) : null
    ] }) : l === "rooms" ? /* @__PURE__ */ o.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      j.map((P) => {
        var E;
        return L(`room:${P.area_id}`, P.name, `${((E = P.entities) == null ? void 0 : E.length) ?? 0} entities`, Er);
      }),
      j.length === 0 ? /* @__PURE__ */ o.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching rooms." }) : null
    ] }) : l === "scenes" ? /* @__PURE__ */ o.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      z.map(
        (P) => L(`${P.domain === "script" ? "script" : "scene"}:${P.entity_id}`, P.name || P.entity_id, P.entity_id, vi)
      ),
      z.length === 0 ? /* @__PURE__ */ o.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching scenes or scripts." }) : null
    ] }) : /* @__PURE__ */ o.jsxs("ul", { className: "flex flex-col gap-1.5", children: [
      R.map((P) => L(`camera:${P.entity_id}`, P.name || P.entity_id, P.entity_id, pl)),
      R.length === 0 ? /* @__PURE__ */ o.jsx("li", { className: "py-6 text-center text-xs text-muted", children: "No matching cameras." }) : null
    ] })
  ] }) });
}
function lu({ isEditing: e, isDirty: t, hiddenCount: n, onBegin: s, onAddWidgets: r, onReset: i, onCancel: a, onSave: f }) {
  return e ? /* @__PURE__ */ o.jsxs("div", { role: "toolbar", "aria-label": "Customize Overview", className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "tertiary", onPress: r, children: [
      /* @__PURE__ */ o.jsx(U, { icon: Dt, size: 16 }),
      "Add widgets",
      n > 0 ? ` (${n})` : ""
    ] }),
    /* @__PURE__ */ o.jsx(De, { size: "sm", variant: "ghost", onPress: i, children: "Reset" }),
    /* @__PURE__ */ o.jsx(De, { size: "sm", variant: "ghost", onPress: a, children: "Cancel" }),
    /* @__PURE__ */ o.jsx(De, { size: "sm", variant: "primary", onPress: f, isDisabled: !t, children: "Save" })
  ] }) : /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "tertiary", onPress: s, children: [
    /* @__PURE__ */ o.jsx(U, { icon: ml, size: 16 }),
    "Customize"
  ] });
}
const Fs = () => new URLSearchParams(window.location.search).get("tab");
function uu() {
  const [e, t] = u.useState(Fs);
  u.useEffect(() => {
    const s = () => t(Fs());
    return window.addEventListener("popstate", s), () => window.removeEventListener("popstate", s);
  }, []);
  const n = u.useCallback((s) => {
    const r = new URL(window.location.href);
    s === "all" ? r.searchParams.delete("tab") : r.searchParams.set("tab", s), window.history.replaceState(window.history.state, "", `${r.pathname}${r.search}${r.hash}`), t(s === "all" ? null : s);
  }, []);
  return [e, n];
}
const Yt = jr((e) => ({
  byId: {},
  report: (t, n) => e((s) => {
    var i, a, f, l;
    const r = s.byId[t];
    return r && r.count === n.count && ((i = r.attention) == null ? void 0 : i.label) === ((a = n.attention) == null ? void 0 : a.label) && ((f = r.attention) == null ? void 0 : f.tone) === ((l = n.attention) == null ? void 0 : l.tone) ? s : { byId: { ...s.byId, [t]: n } };
  }),
  drop: (t) => e((n) => {
    if (!(t in n.byId)) return n;
    const s = { ...n.byId };
    return delete s[t], { byId: s };
  })
}));
function da(e, t) {
  var x, p;
  const n = !!(e.count || e.attention), s = ((x = e.count) == null ? void 0 : x.call(e, t)) ?? 0, r = ((p = e.attention) == null ? void 0 : p.call(e, t)) ?? null, i = Yt((m) => m.report), a = Yt((m) => m.drop), f = r == null ? void 0 : r.label, l = r == null ? void 0 : r.tone;
  u.useEffect(() => {
    n && i(e.id, { count: s, attention: f && l ? { label: f, tone: l } : null });
  }, [n, i, e.id, s, f, l]), u.useEffect(() => n ? () => a(e.id) : void 0, [n, a, e.id]);
}
const cu = (e, t) => e === "danger" || t === "danger" ? "danger" : e ?? t;
function du(e, t, n) {
  const s = e.map(({ section: r, items: i }) => {
    var x;
    let a = 0, f = null;
    for (const { i: p } of i) {
      const m = t[p];
      m && (a += Math.max(0, Math.round(m.count || 0)), f = cu(f, ((x = m.attention) == null ? void 0 : x.tone) ?? null));
    }
    const l = (n == null ? void 0 : n[r]) ?? pn[r] ?? String(r);
    return { id: r, label: l, count: a, tone: f };
  });
  return [{ id: "all", label: "All", count: 0, tone: null }, ...s];
}
function fu(e, t) {
  var s;
  const n = [];
  for (const { section: r, items: i } of e)
    for (const { i: a } of i) {
      const f = (s = t[a]) == null ? void 0 : s.attention;
      f && n.push({ widgetId: a, section: r, label: f.label, tone: f.tone });
    }
  return n.map((r, i) => ({ p: r, idx: i })).sort((r, i) => +(i.p.tone === "danger") - +(r.p.tone === "danger") || r.idx - i.idx).map(({ p: r }) => r);
}
function hu(e, t) {
  var n;
  return ((n = t.find((s) => s.section === e)) == null ? void 0 : n.section) ?? "all";
}
function pu(e, t, n) {
  return t === "all" ? !n.includes(e) : e === t;
}
const mu = {
  all_and_tab: null,
  tab_only: "Tab only",
  hidden: "Hidden"
};
function gu({
  id: e,
  title: t,
  count: n,
  span: s,
  isEditing: r,
  isCollapsed: i,
  isFirst: a,
  isLast: f,
  visibility: l = "all_and_tab",
  isCustom: x = !1,
  hasVisibilityRules: p = !1,
  onToggleCollapsed: m,
  onMove: g,
  onSetVisibility: C,
  onEditVisibility: v,
  onRename: c,
  onDelete: h,
  onOpenTab: b,
  children: y
}) {
  const w = t ?? pn[e] ?? String(e), A = mu[l], z = { gridColumn: `span ${s} / span ${s}` };
  return /* @__PURE__ */ o.jsxs("section", { "aria-label": `${w} section`, className: "flex min-w-0 flex-col gap-2", style: z, children: [
    /* @__PURE__ */ o.jsxs("header", { className: "flex min-h-9 items-center gap-1", children: [
      /* @__PURE__ */ o.jsxs(
        De,
        {
          variant: "ghost",
          size: "sm",
          className: "gap-1.5 px-1.5 text-sm font-semibold",
          "aria-expanded": !i,
          "aria-label": `${w} section, ${n} ${n === 1 ? "widget" : "widgets"}. ${i ? "Expand" : "Collapse"}`,
          onPress: m,
          children: [
            /* @__PURE__ */ o.jsx(U, { icon: Hn, size: 14, className: nt("transition-transform motion-reduce:transition-none", i && "-rotate-90") }),
            w
          ]
        }
      ),
      r && A ? /* @__PURE__ */ o.jsx("span", { className: "rounded-full bg-default/60 px-2 py-0.5 text-[10px] font-medium text-muted", children: A }) : null,
      r && p ? /* @__PURE__ */ o.jsx("span", { className: "rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Conditional" }) : null,
      r ? /* @__PURE__ */ o.jsxs("span", { className: "ml-auto flex items-center gap-1", children: [
        C || v || x ? /* @__PURE__ */ o.jsxs(ie, { children: [
          /* @__PURE__ */ o.jsx(De, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `${w} section options`, className: "size-8 min-w-0", children: /* @__PURE__ */ o.jsx(U, { icon: Hr, size: 16 }) }),
          /* @__PURE__ */ o.jsx(ie.Popover, { placement: "bottom end", children: /* @__PURE__ */ o.jsxs(
            ie.Menu,
            {
              "aria-label": `${w} options`,
              onAction: (R) => {
                const j = String(R);
                j === "vis:all_and_tab" ? C == null || C("all_and_tab") : j === "vis:tab_only" ? C == null || C("tab_only") : j === "vis:hidden" ? C == null || C("hidden") : j === "rules" ? v == null || v() : j === "rename" ? c == null || c() : j === "delete" && (h == null || h());
              },
              children: [
                v ? /* @__PURE__ */ o.jsx(ie.Section, { children: /* @__PURE__ */ o.jsxs(ie.Item, { id: "rules", textValue: "Visibility rules", children: [
                  /* @__PURE__ */ o.jsx(U, { icon: Wr, size: 15, className: p ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
                  /* @__PURE__ */ o.jsx(We, { children: "Visibility rules…" })
                ] }) }) : null,
                C ? /* @__PURE__ */ o.jsxs(ie.Section, { children: [
                  /* @__PURE__ */ o.jsxs(ie.Item, { id: "vis:all_and_tab", textValue: "Overview and Tab", children: [
                    /* @__PURE__ */ o.jsx(U, { icon: Ft, size: 15, className: l === "all_and_tab" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ o.jsx(We, { children: "Show on Overview & Tab" })
                  ] }),
                  /* @__PURE__ */ o.jsxs(ie.Item, { id: "vis:tab_only", textValue: "Tab only", children: [
                    /* @__PURE__ */ o.jsx(U, { icon: Ft, size: 15, className: l === "tab_only" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ o.jsx(We, { children: "Tab only" })
                  ] }),
                  /* @__PURE__ */ o.jsxs(ie.Item, { id: "vis:hidden", textValue: "Hidden", children: [
                    /* @__PURE__ */ o.jsx(U, { icon: Ft, size: 15, className: l === "hidden" ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0" }),
                    /* @__PURE__ */ o.jsx(We, { children: "Hide section" })
                  ] })
                ] }) : null,
                x ? /* @__PURE__ */ o.jsxs(ie.Section, { children: [
                  c ? /* @__PURE__ */ o.jsxs(ie.Item, { id: "rename", textValue: "Rename section", children: [
                    /* @__PURE__ */ o.jsx(U, { icon: Xi, size: 15, className: "shrink-0" }),
                    /* @__PURE__ */ o.jsx(We, { children: "Rename section…" })
                  ] }) : null,
                  h ? /* @__PURE__ */ o.jsxs(ie.Item, { id: "delete", textValue: "Delete section", children: [
                    /* @__PURE__ */ o.jsx(U, { icon: Vr, size: 15, className: "shrink-0 text-danger" }),
                    /* @__PURE__ */ o.jsx(We, { children: "Delete section" })
                  ] }) : null
                ] }) : null
              ]
            }
          ) })
        ] }) : null,
        /* @__PURE__ */ o.jsx(De, { isIconOnly: !0, size: "sm", variant: "ghost", className: "pro-touch-44", "aria-label": `Move ${w} section up`, isDisabled: a, onPress: () => g(-1), children: /* @__PURE__ */ o.jsx(U, { icon: yi, size: 16 }) }),
        /* @__PURE__ */ o.jsx(De, { isIconOnly: !0, size: "sm", variant: "ghost", className: "pro-touch-44", "aria-label": `Move ${w} section down`, isDisabled: f, onPress: () => g(1), children: /* @__PURE__ */ o.jsx(U, { icon: Hn, size: 16 }) })
      ] }) : b ? /* @__PURE__ */ o.jsx(De, { isIconOnly: !0, size: "sm", variant: "ghost", className: "ml-auto size-8 min-w-0 text-muted", "aria-label": `Show only ${w}`, onPress: b, children: /* @__PURE__ */ o.jsx(U, { icon: Qn, size: 15 }) }) : null
    ] }),
    i ? null : y
  ] });
}
let rn = null;
function bu() {
  return rn || typeof IntersectionObserver > "u" || (rn = new IntersectionObserver(
    (e) => {
      for (const t of e)
        t.isIntersecting ? t.target.removeAttribute("data-offscreen") : t.target.setAttribute("data-offscreen", "");
    },
    // A little early, so an animation is already running when its card scrolls in.
    { rootMargin: "120px 0px" }
  )), rn;
}
function fa() {
  const e = u.useRef(null);
  return u.useCallback((t) => {
    const n = bu();
    e.current && n && n.unobserve(e.current), e.current = t, t && n && n.observe(t);
  }, []);
}
const xu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M228,48V96a12,12,0,0,1-12,12H168a12,12,0,0,1,0-24h19l-7.8-7.8a75.55,75.55,0,0,0-53.32-22.26h-.43A75.49,75.49,0,0,0,72.39,75.57,12,12,0,1,1,55.61,58.41a99.38,99.38,0,0,1,69.87-28.47H126A99.42,99.42,0,0,1,196.2,59.23L204,67V48a12,12,0,0,1,24,0ZM183.61,180.43a75.49,75.49,0,0,1-53.09,21.63h-.43A75.55,75.55,0,0,1,76.77,179.8L69,172H88a12,12,0,0,0,0-24H40a12,12,0,0,0-12,12v48a12,12,0,0,0,24,0V189l7.8,7.8A99.42,99.42,0,0,0,130,226.06h.56a99.38,99.38,0,0,0,69.87-28.47,12,12,0,0,0-16.78-17.16Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z", opacity: "0.2" }), /* @__PURE__ */ u.createElement("path", { d: "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M222,48V96a6,6,0,0,1-6,6H168a6,6,0,0,1,0-12h33.52L183.47,72a81.51,81.51,0,0,0-57.53-24h-.46A81.5,81.5,0,0,0,68.19,71.28a6,6,0,1,1-8.38-8.58,93.38,93.38,0,0,1,65.67-26.76H126a93.45,93.45,0,0,1,66,27.53l18,18V48a6,6,0,0,1,12,0ZM187.81,184.72a81.5,81.5,0,0,1-57.29,23.34h-.46a81.51,81.51,0,0,1-57.53-24L54.48,166H88a6,6,0,0,0,0-12H40a6,6,0,0,0-6,6v48a6,6,0,0,0,12,0V174.48l18,18.05a93.45,93.45,0,0,0,66,27.53h.52a93.38,93.38,0,0,0,65.67-26.76,6,6,0,1,0-8.38-8.58Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M220,48V96a4,4,0,0,1-4,4H168a4,4,0,0,1,0-8h38.34L184.89,70.54A84,84,0,0,0,66.8,69.85a4,4,0,1,1-5.6-5.72,92,92,0,0,1,129.34.76L212,86.34V48a4,4,0,0,1,8,0ZM189.2,186.15a83.44,83.44,0,0,1-58.68,23.91h-.47a83.52,83.52,0,0,1-58.94-24.6L49.66,164H88a4,4,0,0,0,0-8H40a4,4,0,0,0-4,4v48a4,4,0,0,0,8,0V169.66l21.46,21.45A91.43,91.43,0,0,0,130,218.06h.51a91.45,91.45,0,0,0,64.28-26.19,4,4,0,1,0-5.6-5.72Z" }))
  ]
]), vu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ u.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-8,56a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm8,104a12,12,0,1,1,12-12A12,12,0,0,1,128,184Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm-6-82V80a6,6,0,0,1,12,0v56a6,6,0,0,1-12,0Zm16,36a10,10,0,1,1-10-10A10,10,0,0,1,138,172Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement("path", { d: "M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220Zm-4-84V80a4,4,0,0,1,8,0v56a4,4,0,0,1-8,0Zm12,36a8,8,0,1,1-8-8A8,8,0,0,1,136,172Z" }))
  ]
]), yu = u.createContext({
  color: "currentColor",
  size: "1em",
  weight: "regular",
  mirrored: !1
}), ls = u.forwardRef(
  (e, t) => {
    const {
      alt: n,
      color: s,
      size: r,
      weight: i,
      mirrored: a,
      children: f,
      weights: l,
      ...x
    } = e, {
      color: p = "currentColor",
      size: m,
      weight: g = "regular",
      mirrored: C = !1,
      ...v
    } = u.useContext(yu);
    return /* @__PURE__ */ u.createElement(
      "svg",
      {
        ref: t,
        xmlns: "http://www.w3.org/2000/svg",
        width: r ?? m,
        height: r ?? m,
        fill: s ?? p,
        viewBox: "0 0 256 256",
        transform: a || C ? "scale(-1, 1)" : void 0,
        ...v,
        ...x
      },
      !!n && /* @__PURE__ */ u.createElement("title", null, n),
      f,
      l.get(i ?? g)
    );
  }
);
ls.displayName = "IconBase";
const ha = u.forwardRef((e, t) => /* @__PURE__ */ u.createElement(ls, { ref: t, ...e, weights: xu }));
ha.displayName = "ArrowsClockwiseIcon";
const Hs = ha, pa = u.forwardRef((e, t) => /* @__PURE__ */ u.createElement(ls, { ref: t, ...e, weights: vu }));
pa.displayName = "WarningCircleIcon";
const Ws = pa;
class Dn extends u.Component {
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
    return n === "silent" ? null : n === "card" ? /* @__PURE__ */ o.jsxs(
      "div",
      {
        onClick: (r) => r.stopPropagation(),
        className: "relative w-full h-full min-h-[88px] rounded-3xl border border-rose-500/25 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md shadow-xs flex flex-col items-center justify-center gap-2 p-3 text-center",
        children: [
          /* @__PURE__ */ o.jsxs("div", { className: "flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs font-semibold", children: [
            /* @__PURE__ */ o.jsx(Ws, { size: 18, weight: "duotone", className: "text-rose-500 dark:text-rose-400 shrink-0" }),
            /* @__PURE__ */ o.jsx("span", { children: s ? `${s} couldn't load` : "This card couldn't load" })
          ] }),
          /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              onClick: this.handleRetry,
              className: "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 transition-colors cursor-pointer",
              children: [
                /* @__PURE__ */ o.jsx(Hs, { size: 12, weight: "bold" }),
                "Retry"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ o.jsx("div", { className: "flex-1 flex items-center justify-center py-16", children: /* @__PURE__ */ o.jsxs("div", { className: "max-w-sm w-full p-6 rounded-3xl bg-white/70 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 shadow-sm backdrop-blur-xl text-center space-y-4", children: [
      /* @__PURE__ */ o.jsx("div", { className: "w-12 h-12 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 dark:text-rose-400", children: /* @__PURE__ */ o.jsx(Ws, { size: 28, weight: "duotone" }) }),
      /* @__PURE__ */ o.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ o.jsx("h2", { className: "text-base font-bold text-slate-900 dark:text-white", children: s ? `${s} hit an error` : "This page hit an error" }),
        /* @__PURE__ */ o.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400 leading-relaxed break-words", children: t.message || "An unexpected rendering error occurred." })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ o.jsxs(
          "button",
          {
            type: "button",
            onClick: this.handleRetry,
            className: "flex items-center gap-1.5 py-2 px-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs transition-all active:scale-95 cursor-pointer",
            children: [
              /* @__PURE__ */ o.jsx(Hs, { size: 14, weight: "bold" }),
              "Retry"
            ]
          }
        ),
        /* @__PURE__ */ o.jsx(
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
function us({
  title: e,
  size: t,
  sizes: n,
  designs: s,
  design: r,
  onSetDesign: i,
  canMoveEarlier: a,
  canMoveLater: f,
  onSetSize: l,
  onMove: x,
  onHide: p,
  sections: m,
  currentSection: g,
  onMoveToSection: C,
  hasVisibilityRules: v = !1,
  onEditVisibility: c,
  hideLabel: h = "Hide"
}) {
  const b = !!(s && s.length > 1 && i), y = (m ?? []).filter((w) => w.id !== g);
  return /* @__PURE__ */ o.jsxs(ie, { children: [
    /* @__PURE__ */ o.jsx(De, { isIconOnly: !0, size: "sm", variant: "ghost", "aria-label": `Edit ${e}: ${nn[t]}`, className: "pro-touch-44 shrink-0", children: /* @__PURE__ */ o.jsx(U, { icon: Hr, size: 18 }) }),
    /* @__PURE__ */ o.jsx(ie.Popover, { placement: "bottom end", className: "max-h-[65dvh] overflow-y-auto", children: /* @__PURE__ */ o.jsxs(
      ie.Menu,
      {
        "aria-label": `Edit ${e}`,
        onAction: (w) => {
          const A = String(w);
          A.startsWith("size:") ? l(A.slice(5)) : A.startsWith("style:") ? i == null || i(A.slice(6)) : A.startsWith("move:") ? C == null || C(A.slice(5)) : A === "earlier" ? x(-1) : A === "later" ? x(1) : A === "visibility" ? c == null || c() : A === "hide" && p();
        },
        children: [
          n.length > 1 ? /* @__PURE__ */ o.jsxs(ie.Section, { children: [
            /* @__PURE__ */ o.jsx(tn, { children: "Size" }),
            n.map((w) => /* @__PURE__ */ o.jsxs(ie.Item, { id: `size:${w}`, textValue: w === t ? `${nn[w]}, current size` : nn[w], children: [
              /* @__PURE__ */ o.jsx(U, { icon: Ft, size: 16, className: w === t ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ o.jsx(We, { children: nn[w] }),
              /* @__PURE__ */ o.jsxs("span", { className: "ml-auto pl-4 text-xs text-muted", children: [
                Es[w].w,
                "×",
                Es[w].h
              ] })
            ] }, w))
          ] }) : null,
          b && s ? /* @__PURE__ */ o.jsxs(ie.Section, { children: [
            /* @__PURE__ */ o.jsx(tn, { children: "Style" }),
            s.map((w) => /* @__PURE__ */ o.jsxs(ie.Item, { id: `style:${w.id}`, textValue: w.id === r ? `${w.name}, current style` : w.name, children: [
              /* @__PURE__ */ o.jsx(U, { icon: Ft, size: 16, className: w.id === r ? "shrink-0 text-[var(--accent)]" : "invisible shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ o.jsxs("span", { className: "flex min-w-0 flex-col", children: [
                /* @__PURE__ */ o.jsx(We, { children: w.name }),
                /* @__PURE__ */ o.jsx("span", { className: "text-xs text-muted", children: w.description })
              ] })
            ] }, w.id))
          ] }) : null,
          /* @__PURE__ */ o.jsxs(ie.Section, { children: [
            /* @__PURE__ */ o.jsx(tn, { children: "Arrange" }),
            /* @__PURE__ */ o.jsxs(ie.Item, { id: "earlier", textValue: "Move earlier", isDisabled: !a, children: [
              /* @__PURE__ */ o.jsx(U, { icon: Di, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ o.jsx(We, { children: "Move earlier" })
            ] }),
            /* @__PURE__ */ o.jsxs(ie.Item, { id: "later", textValue: "Move later", isDisabled: !f, children: [
              /* @__PURE__ */ o.jsx(U, { icon: Qn, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ o.jsx(We, { children: "Move later" })
            ] }),
            c ? /* @__PURE__ */ o.jsxs(ie.Item, { id: "visibility", textValue: "Visibility rules", children: [
              /* @__PURE__ */ o.jsx(U, { icon: Wr, size: 16, className: v ? "shrink-0 text-[var(--accent)]" : "shrink-0" }),
              /* @__PURE__ */ o.jsx(We, { children: v ? "Visibility rules (active)…" : "Visibility rules…" })
            ] }) : null,
            /* @__PURE__ */ o.jsxs(ie.Item, { id: "hide", textValue: h, children: [
              /* @__PURE__ */ o.jsx(U, { icon: wi, size: 16, className: "shrink-0" }),
              /* @__PURE__ */ o.jsx(We, { children: h })
            ] })
          ] }),
          C && y.length > 0 ? /* @__PURE__ */ o.jsxs(ie.Section, { children: [
            /* @__PURE__ */ o.jsx(tn, { children: "Move to section" }),
            y.map((w) => /* @__PURE__ */ o.jsx(ie.Item, { id: `move:${w.id}`, textValue: `Move to ${w.title}`, children: /* @__PURE__ */ o.jsx(We, { children: w.title }) }, w.id))
          ] }) : null
        ]
      }
    ) })
  ] });
}
const Du = u.memo(function({ widget: t, section: n, sections: s, span: r, size: i, isEditing: a, canMoveEarlier: f, canMoveLater: l, design: x, hasVisibilityRules: p, actions: m }) {
  const g = t.id, C = u.useCallback(() => m.open(g), [m, g]), v = u.useCallback((z) => m.setSize(n, g, z, r), [m, n, g, r]), c = u.useCallback((z) => m.move(n, g, z, r), [m, n, g, r]), h = u.useCallback(() => m.hide(t, r), [m, t, r]), b = u.useCallback((z) => m.setDesign(g, z), [m, g]), y = u.useCallback((z) => m.moveToSection(g, n, z), [m, g, n]), w = m.editVisibility ? () => m.editVisibility(g, t.title) : void 0, A = fa();
  return /* @__PURE__ */ o.jsx("div", { ref: A, className: "h-full min-h-0", children: /* @__PURE__ */ o.jsx(Dn, { variant: "card", label: t.title, resetKeys: [i, a], children: /* @__PURE__ */ o.jsx(
    Cu,
    {
      widget: t,
      size: i,
      isEditing: a,
      canMoveEarlier: f,
      canMoveLater: l,
      onOpen: C,
      onSetSize: v,
      onMove: c,
      onHide: h,
      sections: s,
      currentSection: n,
      onMoveToSection: y,
      hasVisibilityRules: p,
      onEditVisibility: w,
      design: x,
      onSetDesign: b
    }
  ) }) });
}), wu = "pro-drag-handle pro-touch-44 grid size-8 shrink-0 cursor-grab place-items-center rounded-lg active:cursor-grabbing";
function cs({ className: e }) {
  return /* @__PURE__ */ o.jsx(
    "span",
    {
      "aria-hidden": "true",
      title: "Drag to move",
      style: { touchAction: "none" },
      className: nt(wu, e),
      children: /* @__PURE__ */ o.jsx(U, { icon: qi, size: 16 })
    }
  );
}
function Cu(e) {
  const t = e.widget.useModel();
  da(e.widget, t);
  const n = kr(e.widget, e.design);
  return n ? /* @__PURE__ */ o.jsx($u, { ...e, model: t, DesignBody: n.Body, designId: n.id }) : /* @__PURE__ */ o.jsx(Su, { ...e, model: t });
}
function $u({
  widget: e,
  size: t,
  isEditing: n,
  canMoveEarlier: s,
  canMoveLater: r,
  onOpen: i,
  onSetSize: a,
  onMove: f,
  onHide: l,
  sections: x,
  currentSection: p,
  onMoveToSection: m,
  hasVisibilityRules: g,
  onEditVisibility: C,
  onSetDesign: v,
  DesignBody: c,
  designId: h,
  model: b
}) {
  return /* @__PURE__ */ o.jsxs("div", { className: nt("relative h-full min-h-0 rounded-[24px]", n && "ring-2 ring-[var(--accent)]/50"), children: [
    /* @__PURE__ */ o.jsx("div", { className: nt("h-full", n && "opacity-80"), inert: n, children: /* @__PURE__ */ o.jsx(Dn, { variant: "card", label: e.title, resetKeys: [t, h], children: /* @__PURE__ */ o.jsx(c, { model: b, size: t, onOpenDetails: e.Sheet && !n ? i : void 0 }) }) }),
    n ? /* @__PURE__ */ o.jsxs("div", { className: "absolute inset-x-1.5 top-1.5 z-20 flex items-center gap-1 rounded-2xl bg-[var(--surface)]/90 p-0.5 text-foreground shadow-sm backdrop-blur-md", children: [
      /* @__PURE__ */ o.jsx(cs, { className: "text-muted hover:bg-default" }),
      /* @__PURE__ */ o.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: e.title }),
      g ? /* @__PURE__ */ o.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null,
      /* @__PURE__ */ o.jsx(
        us,
        {
          title: e.title,
          size: t,
          sizes: e.sizes,
          designs: e.designs,
          design: h,
          canMoveEarlier: s,
          canMoveLater: r,
          onSetSize: a,
          onSetDesign: v,
          onMove: f,
          onHide: l,
          sections: x,
          currentSection: p,
          onMoveToSection: m,
          hasVisibilityRules: g,
          onEditVisibility: C
        }
      )
    ] }) : null
  ] });
}
function Su({ widget: e, model: t, size: n, isEditing: s, canMoveEarlier: r, canMoveLater: i, onOpen: a, onSetSize: f, onMove: l, onHide: x, sections: p, currentSection: m, onMoveToSection: g, hasVisibilityRules: C, onEditVisibility: v }) {
  var w;
  const c = e.Body, h = (w = e.subtitle) == null ? void 0 : w.call(e, t), b = !!e.Sheet && !s, y = /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    s ? null : /* @__PURE__ */ o.jsx("span", { className: "grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]", children: /* @__PURE__ */ o.jsx(U, { icon: e.icon, size: 16 }) }),
    /* @__PURE__ */ o.jsxs("span", { className: "flex min-w-0 flex-1 flex-col items-start text-left", children: [
      /* @__PURE__ */ o.jsx("span", { className: "w-full truncate text-sm font-semibold leading-tight", children: e.title }),
      h && n !== "s" ? /* @__PURE__ */ o.jsx("span", { className: "w-full truncate text-xs font-normal leading-tight text-muted", children: h }) : null
    ] })
  ] });
  return /* @__PURE__ */ o.jsxs("article", { "aria-label": e.title, className: nt("pro-surface relative flex h-full min-h-0 flex-col gap-2 overflow-hidden p-3", s && "ring-1 ring-[var(--accent)]/40"), children: [
    /* @__PURE__ */ o.jsxs("header", { className: "relative z-[1] flex min-w-0 items-center gap-1", children: [
      s ? /* @__PURE__ */ o.jsx(cs, { className: "text-muted hover:bg-default" }) : null,
      s ? (
        // Edit mode: handle and menu share the top row; the title gets its own line below so it
        // stays readable on a Small card on a phone.
        /* @__PURE__ */ o.jsx("span", { className: "flex-1" })
      ) : b ? /* @__PURE__ */ o.jsxs(
        De,
        {
          variant: "ghost",
          size: "sm",
          className: "h-auto min-h-9 min-w-0 flex-1 justify-start gap-2 px-1.5 py-1",
          "aria-label": `Open ${e.title} details${h ? `, ${h}` : ""}`,
          onPress: a,
          children: [
            y,
            /* @__PURE__ */ o.jsx(U, { icon: Qn, size: 14, className: "shrink-0 text-muted" })
          ]
        }
      ) : /* @__PURE__ */ o.jsx("div", { className: "flex min-h-9 min-w-0 flex-1 items-center gap-2 px-1.5", children: y }),
      s ? /* @__PURE__ */ o.jsx(
        us,
        {
          title: e.title,
          size: n,
          sizes: e.sizes,
          canMoveEarlier: r,
          canMoveLater: i,
          onSetSize: f,
          onMove: l,
          onHide: x,
          sections: p,
          currentSection: m,
          onMoveToSection: g,
          hasVisibilityRules: C,
          onEditVisibility: v
        }
      ) : null
    ] }),
    s ? /* @__PURE__ */ o.jsxs("div", { className: "relative z-[1] -mt-1 flex items-center gap-1.5 px-1.5", children: [
      /* @__PURE__ */ o.jsx("p", { className: "min-w-0 flex-1 truncate text-sm font-semibold leading-tight", children: e.title }),
      C ? /* @__PURE__ */ o.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null
    ] }) : null,
    /* @__PURE__ */ o.jsx("div", { className: nt("min-h-0 flex-1 px-1.5", s && "opacity-70"), inert: s, children: /* @__PURE__ */ o.jsx(Dn, { variant: "card", label: e.title, resetKeys: [n], children: c ? /* @__PURE__ */ o.jsx(c, { model: t, size: n }) : null }) })
  ] });
}
function Eu(e) {
  const t = e.indexOf(":");
  return t > 0 ? { kind: e.slice(0, t), targetId: e.slice(t + 1) } : { kind: "entity", targetId: e };
}
function ju({
  areaId: e,
  size: t,
  isEditing: n
}) {
  var C;
  const { config: s } = Nt(), { effectiveFavorites: r, effectivePrefs: i } = es(), { device: a } = Mr(), f = Ye((v) => v.resolvedAreas.find((c) => c.area_id === e) ?? null), l = Ye((v) => v.floors), x = u.useMemo(() => Ci(i, a), [i, a]), p = u.useMemo(() => $i(x), [x]), m = u.useMemo(() => {
    var h, b, y;
    if (!f) return null;
    const v = f.floor_id ? ((h = l.find((w) => w.floor_id === f.floor_id)) == null ? void 0 : h.name) ?? null : null, c = (y = (b = s.rooms) == null ? void 0 : b.areaOverrides) == null ? void 0 : y[e];
    return Si(f, v, r.includes(e), c);
  }, [f, l, (C = s.rooms) == null ? void 0 : C.areaOverrides, e, r]);
  if (!m)
    return /* @__PURE__ */ o.jsxs("div", { className: "pro-surface flex h-full items-center justify-center rounded-[24px] p-3 text-xs text-muted", children: [
      "Room unavailable (",
      e,
      ")"
    ] });
  const g = t === "s" ? "standard" : "expanded";
  return /* @__PURE__ */ o.jsx(
    Ei,
    {
      r: m,
      size: g,
      prefs: x,
      actions: ki(m, p),
      onOpen: n ? () => {
      } : ji
    }
  );
}
function ku({
  entityId: e,
  size: t
}) {
  var v;
  const { config: n } = Nt(), s = Ye((c) => c.serverUrl), r = Ye((c) => c.resolvedEntities[e] ?? null), i = Ye(ts((c) => c.resolvedEntities)), [a, f] = u.useState({});
  u.useEffect(() => {
    f({});
  }, [e]);
  const l = u.useCallback((c, h) => {
    f((b) => ({ ...b, ...h }));
  }, []), x = Ye((c) => {
    const h = new Map(c.resolvedAreas.map((b) => [b.name.toLowerCase(), b.area_id]));
    return (b) => h.get(b.toLowerCase()) ?? null;
  }), p = Sl(l, { areaIdOf: x }), m = u.useMemo(() => {
    var b, y;
    if (!r) return null;
    const c = r.device_id ? Object.values(i).filter((w) => w.device_id === r.device_id && w.entity_id !== r.entity_id) : [], h = Bi(r, {
      room: "",
      now: Date.now(),
      siblings: c,
      forceInclude: !0,
      picture: (w) => Pi(w, s) || null
    });
    return h ? Ni(h, (y = (b = n.entities) == null ? void 0 : b.customizations) == null ? void 0 : y[e]) : null;
  }, [r, i, s, (v = n.entities) == null ? void 0 : v.customizations, e]), g = u.useMemo(() => m ? { ...m, ...a } : null, [m, a]), C = u.useCallback(
    (c) => {
      g && p({ key: e, model: g }, c);
    },
    [g, p, e]
  );
  return g ? /* @__PURE__ */ o.jsx(El, { e: g, size: t, act: C }) : /* @__PURE__ */ o.jsxs("div", { className: "pro-surface flex h-full items-center justify-center rounded-[24px] p-3 text-xs text-muted", children: [
    "Entity unavailable (",
    e,
    ")"
  ] });
}
const Bu = u.memo(function({
  cardId: t,
  section: n,
  sections: s,
  size: r,
  isEditing: i,
  canMoveEarlier: a,
  canMoveLater: f,
  onSetSize: l,
  onMove: x,
  onMoveToSection: p,
  onRemove: m,
  hasVisibilityRules: g = !1,
  onEditVisibility: C,
  span: v
}) {
  const { kind: c, targetId: h } = Eu(t), b = fa(), w = Ye(
    (z) => {
      var R, j;
      return c === "room" ? (R = z.resolvedAreas.find((M) => M.area_id === h)) == null ? void 0 : R.name : (j = z.resolvedEntities[h]) == null ? void 0 : j.name;
    }
  ) || h, A = Ui(t);
  return /* @__PURE__ */ o.jsxs("div", { ref: b, className: nt("relative h-full min-h-0 rounded-[24px]", i && "ring-2 ring-[var(--accent)]/50"), children: [
    /* @__PURE__ */ o.jsx("div", { className: nt("h-full", i && "opacity-80"), inert: i, children: c === "room" ? /* @__PURE__ */ o.jsx(ju, { areaId: h, size: r, isEditing: i }) : /* @__PURE__ */ o.jsx(ku, { entityId: h, size: r }) }),
    i ? /* @__PURE__ */ o.jsxs("div", { className: "absolute inset-x-1.5 top-1.5 z-20 flex items-center gap-1 rounded-2xl bg-[var(--surface)]/90 p-0.5 text-foreground shadow-sm backdrop-blur-md", children: [
      /* @__PURE__ */ o.jsx(cs, { className: "text-muted hover:bg-default" }),
      /* @__PURE__ */ o.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: w }),
      g ? /* @__PURE__ */ o.jsx("span", { className: "shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent)]", children: "Rule" }) : null,
      /* @__PURE__ */ o.jsx(
        us,
        {
          title: w,
          size: r,
          sizes: A,
          canMoveEarlier: a,
          canMoveLater: f,
          onSetSize: (z) => l(n, t, z, v),
          onMove: (z) => x(n, t, z, v),
          onHide: () => m(t, n),
          hideLabel: "Remove",
          sections: s,
          currentSection: n,
          onMoveToSection: (z) => p(t, n, z),
          hasVisibilityRules: g,
          onEditVisibility: C ? () => C(t, w) : void 0
        }
      )
    ] }) : null
  ] });
});
function wt(e) {
  const { margin: t, containerPadding: n, containerWidth: s, cols: r } = e;
  return (s - t[0] * (r - 1) - n[0] * 2) / r;
}
function et(e, t, n) {
  return Number.isFinite(e) ? Math.round(
    t * e + Math.max(0, e - 1) * n
  ) : e;
}
function on(e, t, n, s, r, i, a) {
  const { margin: f, containerPadding: l, rowHeight: x } = e, p = wt(e);
  let m, g, C, v;
  if (a ? (m = Math.round(a.width), g = Math.round(a.height)) : (m = et(s, p, f[0]), g = et(r, x, f[1])), i ? (C = Math.round(i.top), v = Math.round(i.left)) : a ? (C = Math.round(a.top), v = Math.round(a.left)) : (C = Math.round((x + f[1]) * n + l[1]), v = Math.round((p + f[0]) * t + l[0])), !i && !a) {
    if (Number.isFinite(s)) {
      const h = Math.round(
        (p + f[0]) * (t + s) + l[0]
      ) - v - m;
      h !== f[0] && (m += h - f[0]);
    }
    if (Number.isFinite(r)) {
      const h = Math.round(
        (x + f[1]) * (n + r) + l[1]
      ) - C - g;
      h !== f[1] && (g += h - f[1]);
    }
  }
  return { top: C, left: v, width: m, height: g };
}
function Pu(e, t, n, s, r) {
  const { margin: i, containerPadding: a, cols: f, rowHeight: l, maxRows: x } = e, p = wt(e);
  let m = Math.round((n - a[0]) / (p + i[0])), g = Math.round((t - a[1]) / (l + i[1]));
  return m = bn(m, 0, f - s), g = bn(g, 0, x - r), { x: m, y: g };
}
function an(e, t, n) {
  const { margin: s, containerPadding: r, rowHeight: i } = e, a = wt(e), f = Math.round((n - r[0]) / (a + s[0])), l = Math.round((t - r[1]) / (i + s[1]));
  return { x: f, y: l };
}
function Nu(e, t, n) {
  const { margin: s, rowHeight: r } = e, i = wt(e), a = Math.max(
    1,
    Math.round((t + s[0]) / (i + s[0]))
  ), f = Math.max(
    1,
    Math.round((n + s[1]) / (r + s[1]))
  );
  return { w: a, h: f };
}
function bn(e, t, n) {
  return Math.max(Math.min(e, n), t);
}
function Ru(e) {
  const {
    width: t,
    cols: n,
    rowHeight: s,
    margin: r = [10, 10],
    containerPadding: i
  } = e, a = i ?? r;
  return {
    cellWidth: (t - a[0] * 2 - r[0] * (n - 1)) / n,
    cellHeight: s,
    offsetX: a[0],
    offsetY: a[1],
    gapX: r[0],
    gapY: r[1],
    cols: n,
    containerWidth: t
  };
}
function ds(e, t) {
  return !(e.i === t.i || e.x + e.w <= t.x || e.x >= t.x + t.w || e.y + e.h <= t.y || e.y >= t.y + t.h);
}
function xn(e, t) {
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    if (s !== void 0 && ds(s, t))
      return s;
  }
}
function ma(e, t) {
  return e.filter((n) => ds(n, t));
}
function zu(e, t) {
  return t === "horizontal" ? Mu(e) : t === "vertical" || t === "wrap" ? qn(e) : [...e];
}
function qn(e) {
  return [...e].sort((t, n) => t.y !== n.y ? t.y - n.y : t.x - n.x);
}
function Mu(e) {
  return [...e].sort((t, n) => t.x !== n.x ? t.x - n.x : t.y - n.y);
}
function fs(e) {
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
function hs(e) {
  return e.filter((t) => t.static === !0);
}
function Bt(e) {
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
function ga(e) {
  const t = new Array(e.length);
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    s !== void 0 && (t[n] = Bt(s));
  }
  return t;
}
function Au(e, t) {
  const n = new Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const r = e[s];
    r !== void 0 && (t.i === r.i ? n[s] = t : n[s] = r);
  }
  return n;
}
function Ou(e, t, n) {
  let s = xt(e, t);
  return s ? (s = n(Bt(s)), [Au(e, s), s]) : [[...e], null];
}
function Tu(e, t) {
  const n = hs(e);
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
function yt(e, t, n, s, r, i, a, f, l) {
  if (t.static && t.isDraggable !== !0)
    return [...e];
  if (t.y === s && t.x === n)
    return [...e];
  const x = t.x, p = t.y;
  typeof n == "number" && (t.x = n), typeof s == "number" && (t.y = s), t.moved = !0;
  let m = zu(e, a);
  (a === "vertical" && typeof s == "number" ? p >= s : a === "horizontal" && typeof n == "number" ? x >= n : !1) && (m = m.reverse());
  const C = ma(m, t), v = C.length > 0;
  if (v && l)
    return ga(e);
  if (v && i)
    return t.x = x, t.y = p, t.moved = !1, e;
  let c = [...e];
  for (let h = 0; h < C.length; h++) {
    const b = C[h];
    b !== void 0 && (b.moved || (b.static ? c = Vs(
      c,
      b,
      t,
      r,
      a
    ) : c = Vs(
      c,
      t,
      b,
      r,
      a
    )));
  }
  return c;
}
function Vs(e, t, n, s, r, i) {
  const a = r === "horizontal", f = r === "vertical", l = t.static;
  if (s) {
    s = !1;
    const m = {
      x: a ? Math.max(t.x - n.w, 0) : n.x,
      y: f ? Math.max(t.y - n.h, 0) : n.y,
      w: n.w,
      h: n.h,
      i: "-1"
    }, g = xn(e, m), C = g !== void 0 && g.y + g.h > t.y, v = g !== void 0 && t.x + t.w > g.x;
    if (!g)
      return yt(
        e,
        n,
        a ? m.x : void 0,
        f ? m.y : void 0,
        s,
        l,
        r
      );
    if (C && f)
      return yt(
        e,
        n,
        void 0,
        n.y + 1,
        s,
        l,
        r
      );
    if (C && r === null)
      return t.y = n.y, n.y = n.y + n.h, [...e];
    if (v && a)
      return yt(
        e,
        t,
        n.x,
        void 0,
        s,
        l,
        r
      );
  }
  const x = a ? n.x + 1 : void 0, p = f ? n.y + 1 : void 0;
  return x === void 0 && p === void 0 ? [...e] : yt(
    e,
    n,
    x,
    p,
    s,
    l,
    r
  );
}
function St(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
var ba = {
  name: "gridBounds",
  constrainPosition(e, t, n, { cols: s, maxRows: r }) {
    return {
      x: St(t, 0, Math.max(0, s - e.w)),
      y: St(n, 0, Math.max(0, r - e.h))
    };
  },
  constrainSize(e, t, n, s, { cols: r, maxRows: i }) {
    const a = s === "w" || s === "nw" || s === "sw" ? e.x + e.w : r - e.x, f = s === "n" || s === "nw" || s === "ne" ? e.y + e.h : i - e.y;
    return {
      w: St(t, 1, Math.max(1, a)),
      h: St(n, 1, Math.max(1, f))
    };
  }
}, xa = {
  name: "minMaxSize",
  constrainSize(e, t, n) {
    return {
      w: St(t, e.minW ?? 1, e.maxW ?? 1 / 0),
      h: St(n, e.minH ?? 1, e.maxH ?? 1 / 0)
    };
  }
}, va = [ba, xa];
function ln(e, t, n, s, r) {
  let i = { x: n, y: s };
  for (const a of e)
    a.constrainPosition && (i = a.constrainPosition(t, i.x, i.y, r));
  if (t.constraints)
    for (const a of t.constraints)
      a.constrainPosition && (i = a.constrainPosition(
        t,
        i.x,
        i.y,
        r
      ));
  return i;
}
function Iu(e, t, n, s, r, i) {
  let a = { w: n, h: s };
  for (const f of e)
    f.constrainSize && (a = f.constrainSize(
      t,
      a.w,
      a.h,
      r,
      i
    ));
  if (t.constraints)
    for (const f of t.constraints)
      f.constrainSize && (a = f.constrainSize(
        t,
        a.w,
        a.h,
        r,
        i
      ));
  return a;
}
function ps({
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
function _u({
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
function Ys(e) {
  return e * 100 + "%";
}
function Lu(e, t, n, s) {
  return e + n > s ? t : n;
}
function ya(e, t, n) {
  return e < 0 ? t : n;
}
function Fu(e) {
  return Math.max(0, e);
}
function vn(e) {
  return Math.max(0, e);
}
var ms = (e, t, n) => {
  const { left: s, height: r, width: i } = t, a = e.top - (r - e.height);
  return {
    left: s,
    width: i,
    height: ya(a, e.height, r),
    top: vn(a)
  };
}, gs = (e, t, n) => {
  const { top: s, left: r, height: i, width: a } = t;
  return {
    top: s,
    height: i,
    width: Lu(
      e.left,
      e.width,
      a,
      n
    ),
    left: Fu(r)
  };
}, bs = (e, t, n) => {
  const { top: s, height: r, width: i } = t, a = e.left + e.width - i;
  return a < 0 ? {
    height: r,
    width: e.left + e.width,
    top: vn(s),
    left: 0
  } : {
    height: r,
    width: i,
    top: vn(s),
    left: a
  };
}, xs = (e, t, n) => {
  const { top: s, left: r, height: i, width: a } = t;
  return {
    width: a,
    left: r,
    height: ya(s, e.height, i),
    top: vn(s)
  };
}, Hu = (e, t, n) => ms(
  e,
  gs(e, t, n)
), Wu = (e, t, n) => ms(
  e,
  bs(e, t)
), Vu = (e, t, n) => xs(
  e,
  gs(e, t, n)
), Yu = (e, t, n) => xs(
  e,
  bs(e, t)
), Xu = {
  n: ms,
  ne: Hu,
  e: gs,
  se: Vu,
  s: xs,
  sw: Yu,
  w: bs,
  nw: Wu
};
function qu(e, t, n, s) {
  const r = Xu[e];
  return r ? r(t, { ...t, ...n }, s) : n;
}
var Uu = {
  type: "transform",
  scale: 1,
  calcStyle(e) {
    return ps(e);
  }
};
function Ku(e) {
  return {
    type: "transform",
    scale: e,
    calcStyle(t) {
      return ps(t);
    },
    calcDragPosition(t, n, s, r) {
      return {
        left: (t - s) / e,
        top: (n - r) / e
      };
    }
  };
}
var Gu = Uu, Zu = {
  cols: 12,
  rowHeight: 150,
  margin: [10, 10],
  containerPadding: null,
  maxRows: 1 / 0
}, Ju = {
  enabled: !0,
  bounded: !1,
  threshold: 3
}, Qu = {
  enabled: !0,
  handles: ["se"]
}, ec = {
  enabled: !1,
  defaultItem: { w: 1, h: 1 }
};
function Da(e, t, n, s, r) {
  t[s] += 1;
  const a = e.findIndex((l) => l.i === t.i), f = r ?? hs(e).length > 0;
  for (let l = a + 1; l < e.length; l++) {
    const x = e[l];
    if (x !== void 0 && !x.static) {
      if (!f && x.y > t.y + t.h) break;
      ds(t, x) && Da(
        e,
        x,
        n + t.h,
        s,
        f
      );
    }
  }
  t[s] = n;
}
function tc(e, t, n, s) {
  for (t.x = Math.max(t.x, 0), t.y = Math.max(t.y, 0), t.y = Math.min(s, t.y); t.y > 0 && !xn(e, t); )
    t.y--;
  let r;
  for (; (r = xn(e, t)) !== void 0; )
    Da(n, t, r.y + r.h, "y");
  return t.y = Math.max(t.y, 0), t;
}
var wa = {
  type: "vertical",
  allowOverlap: !1,
  compact(e, t) {
    const n = hs(e);
    let s = fs(n);
    const r = qn(e), i = new Array(e.length);
    for (let a = 0; a < r.length; a++) {
      const f = r[a];
      if (f === void 0) continue;
      let l = Bt(f);
      l.static || (l = tc(n, l, r, s), s = Math.max(s, l.y + l.h), n.push(l));
      const x = e.indexOf(f);
      i[x] = l, l.moved = !1;
    }
    return i;
  }
}, nc = {
  ...wa,
  allowOverlap: !0,
  compact(e, t) {
    return ga(e);
  }
};
function sc(e, t = !1, n = !1) {
  let s;
  return t ? s = nc : s = wa, n ? { ...s, preventCollision: n } : s;
}
function Ca(e) {
  return function(n, s, r, i, a, f, l) {
    return e(n, s, l);
  };
}
function wn(e) {
  return function(n, s, r, i) {
    if (!n || !s || typeof n != "object" || typeof s != "object")
      return e(n, s, r, i);
    var a = i.get(n), f = i.get(s);
    if (a && f)
      return a === s && f === n;
    i.set(n, s), i.set(s, n);
    var l = e(n, s, r, i);
    return i.delete(n), i.delete(s), l;
  };
}
function $a(e, t) {
  var n = {};
  for (var s in e)
    n[s] = e[s];
  for (var s in t)
    n[s] = t[s];
  return n;
}
function Xs(e) {
  return e.constructor === Object || e.constructor == null;
}
function qs(e) {
  return typeof e.then == "function";
}
function Cn(e, t) {
  return e === t || e !== e && t !== t;
}
var rc = "[object Arguments]", oc = "[object Boolean]", ac = "[object Date]", ic = "[object RegExp]", lc = "[object Map]", uc = "[object Number]", cc = "[object Object]", dc = "[object Set]", fc = "[object String]", Us = Object.prototype.toString;
function $n(e) {
  var t = e.areArraysEqual, n = e.areDatesEqual, s = e.areMapsEqual, r = e.areObjectsEqual, i = e.areRegExpsEqual, a = e.areSetsEqual, f = e.createIsNestedEqual, l = f(x);
  function x(p, m, g) {
    if (p === m)
      return !0;
    if (!p || !m || typeof p != "object" || typeof m != "object")
      return p !== p && m !== m;
    if (Xs(p) && Xs(m))
      return r(p, m, l, g);
    var C = Array.isArray(p), v = Array.isArray(m);
    if (C || v)
      return C === v && t(p, m, l, g);
    var c = Us.call(p);
    return c !== Us.call(m) ? !1 : c === ac ? n(p, m, l, g) : c === ic ? i(p, m, l, g) : c === lc ? s(p, m, l, g) : c === dc ? a(p, m, l, g) : c === cc || c === rc ? qs(p) || qs(m) ? !1 : r(p, m, l, g) : c === oc || c === uc || c === fc ? Cn(p.valueOf(), m.valueOf()) : !1;
  }
  return x;
}
function Sa(e, t, n, s) {
  var r = e.length;
  if (t.length !== r)
    return !1;
  for (; r-- > 0; )
    if (!n(e[r], t[r], r, r, e, t, s))
      return !1;
  return !0;
}
var hc = wn(Sa);
function Ea(e, t) {
  return Cn(e.valueOf(), t.valueOf());
}
function ja(e, t, n, s) {
  var r = e.size === t.size;
  if (!r)
    return !1;
  if (!e.size)
    return !0;
  var i = {}, a = 0;
  return e.forEach(function(f, l) {
    if (r) {
      var x = !1, p = 0;
      t.forEach(function(m, g) {
        !x && !i[p] && (x = n(l, g, a, p, e, t, s) && n(f, m, l, g, e, t, s)) && (i[p] = !0), p++;
      }), a++, r = x;
    }
  }), r;
}
var pc = wn(ja), mc = "_owner", gc = Object.prototype.hasOwnProperty;
function ka(e, t, n, s) {
  var r = Object.keys(e), i = r.length;
  if (Object.keys(t).length !== i)
    return !1;
  for (var a; i-- > 0; ) {
    if (a = r[i], a === mc) {
      var f = !!e.$$typeof, l = !!t.$$typeof;
      if ((f || l) && f !== l)
        return !1;
    }
    if (!gc.call(t, a) || !n(e[a], t[a], a, a, e, t, s))
      return !1;
  }
  return !0;
}
var bc = wn(ka);
function Ba(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function Pa(e, t, n, s) {
  var r = e.size === t.size;
  if (!r)
    return !1;
  if (!e.size)
    return !0;
  var i = {};
  return e.forEach(function(a, f) {
    if (r) {
      var l = !1, x = 0;
      t.forEach(function(p, m) {
        !l && !i[x] && (l = n(a, p, f, m, e, t, s)) && (i[x] = !0), x++;
      }), r = l;
    }
  }), r;
}
var xc = wn(Pa), Na = Object.freeze({
  areArraysEqual: Sa,
  areDatesEqual: Ea,
  areMapsEqual: ja,
  areObjectsEqual: ka,
  areRegExpsEqual: Ba,
  areSetsEqual: Pa,
  createIsNestedEqual: Ca
}), Ra = Object.freeze({
  areArraysEqual: hc,
  areDatesEqual: Ea,
  areMapsEqual: pc,
  areObjectsEqual: bc,
  areRegExpsEqual: Ba,
  areSetsEqual: xc,
  createIsNestedEqual: Ca
}), vc = $n(Na);
function $t(e, t) {
  return vc(e, t, void 0);
}
$n($a(Na, { createIsNestedEqual: function() {
  return Cn;
} }));
$n(Ra);
$n($a(Ra, {
  createIsNestedEqual: function() {
    return Cn;
  }
}));
function yc(e) {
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
function Dc(e = {}) {
  const { measureBeforeMount: t = !1, initialWidth: n = 1280 } = e, [s, r] = u.useState(n), [i, a] = u.useState(!t), f = u.useRef(null), l = u.useRef(null), x = u.useCallback(() => {
    const p = f.current;
    if (p) {
      const m = Math.round(yc(p));
      r((g) => g === m ? g : m), i || a(!0);
    }
  }, [i]);
  return u.useEffect(() => {
    const p = f.current;
    if (p) {
      if (x(), typeof ResizeObserver < "u") {
        let m = null;
        return l.current = new ResizeObserver((g) => {
          const C = g[0];
          if (C) {
            const v = Math.round(C.contentRect.width);
            m !== null && cancelAnimationFrame(m), m = requestAnimationFrame(() => {
              r((c) => c === v ? c : v), m = null;
            });
          }
        }), l.current.observe(p), () => {
          m !== null && cancelAnimationFrame(m), l.current && (l.current.disconnect(), l.current = null);
        };
      }
      return () => {
        l.current && (l.current.disconnect(), l.current = null);
      };
    }
  }, [x]), {
    width: s,
    mounted: i,
    containerRef: f,
    measureWidth: x
  };
}
var Pn = { exports: {} }, Nn, Ks;
function wc() {
  if (Ks) return Nn;
  Ks = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Nn = e, Nn;
}
var Rn, Gs;
function Cc() {
  if (Gs) return Rn;
  Gs = 1;
  var e = /* @__PURE__ */ wc();
  function t() {
  }
  function n() {
  }
  return n.resetWarningCache = t, Rn = function() {
    function s(a, f, l, x, p, m) {
      if (m !== e) {
        var g = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw g.name = "Invariant Violation", g;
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
  }, Rn;
}
var Zs;
function Xt() {
  return Zs || (Zs = 1, Pn.exports = /* @__PURE__ */ Cc()()), Pn.exports;
}
var $c = /* @__PURE__ */ Xt();
const X = /* @__PURE__ */ Ri($c);
function Un(e, t) {
  for (let n = 0, s = e.length; n < s; n++)
    if (t.apply(t, [e[n], n, e])) return e[n];
}
function Js(e) {
  return typeof e == "function" || Object.prototype.toString.call(e) === "[object Function]";
}
function Lt(e) {
  return typeof e == "number" && !isNaN(e);
}
function _e(e) {
  return parseInt(e, 10);
}
function jt(e, t, n) {
  if (e[t])
    return new Error(`Invalid prop ${t} passed to ${n} - do not set this, set it on the child.`);
}
var zn = ["Moz", "Webkit", "O", "ms"];
function Sc(e = "transform") {
  var t, n;
  if (typeof window > "u") return "";
  const s = (n = (t = window.document) == null ? void 0 : t.documentElement) == null ? void 0 : n.style;
  if (!s || e in s) return "";
  for (let r = 0; r < zn.length; r++)
    if (za(e, zn[r]) in s) return zn[r];
  return "";
}
function za(e, t) {
  return t ? `${t}${Ec(e)}` : e;
}
function Ec(e) {
  let t = "", n = !0;
  for (let s = 0; s < e.length; s++)
    n ? (t += e[s].toUpperCase(), n = !1) : e[s] === "-" ? n = !0 : t += e[s];
  return t;
}
var jc = Sc(), Mn = "";
function kc(e, t) {
  var n;
  Mn || (Mn = (n = Un([
    "matches",
    "webkitMatchesSelector",
    "mozMatchesSelector",
    "msMatchesSelector",
    "oMatchesSelector"
  ], function(r) {
    return Js(e[r]);
  })) != null ? n : "");
  const s = e[Mn];
  return Js(s) ? !!s.call(e, t) : !1;
}
function Qs(e, t, n) {
  let s = e;
  do {
    if (kc(s, t)) return !0;
    if (s === n) return !1;
    s = s.parentNode;
  } while (s);
  return !1;
}
function An(e, t, n, s) {
  if (!e) return;
  const r = { capture: !0, ...s }, i = n;
  e.addEventListener ? e.addEventListener(t, i, r) : e.attachEvent ? e.attachEvent("on" + t, i) : e["on" + t] = i;
}
function bt(e, t, n, s) {
  if (!e) return;
  const r = { capture: !0, ...s }, i = n;
  e.removeEventListener ? e.removeEventListener(t, i, r) : e.detachEvent ? e.detachEvent("on" + t, i) : e["on" + t] = null;
}
function Bc(e) {
  let t = e.clientHeight;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t += _e(n.borderTopWidth), t += _e(n.borderBottomWidth), t;
}
function Pc(e) {
  let t = e.clientWidth;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t += _e(n.borderLeftWidth), t += _e(n.borderRightWidth), t;
}
function Nc(e) {
  let t = e.clientHeight;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t -= _e(n.paddingTop), t -= _e(n.paddingBottom), t;
}
function Rc(e) {
  let t = e.clientWidth;
  const n = e.ownerDocument.defaultView.getComputedStyle(e);
  return t -= _e(n.paddingLeft), t -= _e(n.paddingRight), t;
}
function zc(e, t, n) {
  const r = t === t.ownerDocument.body ? { left: 0, top: 0 } : t.getBoundingClientRect(), i = (e.clientX + t.scrollLeft - r.left) / n, a = (e.clientY + t.scrollTop - r.top) / n;
  return { x: i, y: a };
}
function Mc(e, t) {
  const n = Ma(e, t, "px");
  return { [za("transform", jc)]: n };
}
function Ac(e, t) {
  return Ma(e, t, "");
}
function Ma({ x: e, y: t }, n, s) {
  let r = `translate(${e}${s},${t}${s})`;
  if (n) {
    const i = `${typeof n.x == "string" ? n.x : n.x + s}`, a = `${typeof n.y == "string" ? n.y : n.y + s}`;
    r = `translate(${i}, ${a})` + r;
  }
  return r;
}
function Oc(e, t) {
  return e.targetTouches && Un(e.targetTouches, (n) => t === n.identifier) || e.changedTouches && Un(e.changedTouches, (n) => t === n.identifier);
}
function Tc(e) {
  if (e.targetTouches && e.targetTouches[0]) return e.targetTouches[0].identifier;
  if (e.changedTouches && e.changedTouches[0]) return e.changedTouches[0].identifier;
}
function Ic() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}
function _c(e, t) {
  if (!e) return;
  let n = e.getElementById("react-draggable-style-el");
  if (!n) {
    n = e.createElement("style"), n.type = "text/css", n.id = "react-draggable-style-el";
    const s = t ?? Ic();
    s && n.setAttribute("nonce", s), n.innerHTML = `.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`, n.innerHTML += `.react-draggable-transparent-selection *::selection {all: inherit;}
`, e.getElementsByTagName("head")[0].appendChild(n);
  }
  e.body && Lc(e.body, "react-draggable-transparent-selection");
}
function er(e) {
  window.requestAnimationFrame ? window.requestAnimationFrame(() => {
    tr(e);
  }) : tr(e);
}
function tr(e) {
  if (e)
    try {
      e.body && Fc(e.body, "react-draggable-transparent-selection");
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
function Lc(e, t) {
  e.classList ? e.classList.add(t) : e.className.match(new RegExp(`(?:^|\\s)${t}(?!\\S)`)) || (e.className += ` ${t}`);
}
function Fc(e, t) {
  e.classList ? e.classList.remove(t) : e.className = e.className.replace(new RegExp(`(?:^|\\s)${t}(?!\\S)`, "g"), "");
}
function Hc(e, t, n) {
  if (!e.props.bounds) return [t, n];
  let { bounds: s } = e.props;
  s = typeof s == "string" ? s : Yc(s);
  const r = vs(e);
  if (typeof s == "string") {
    const { ownerDocument: i } = r, a = i.defaultView;
    if (!a)
      throw new Error("Cannot resolve the owner window of the draggable node.");
    let f;
    if (s === "parent" ? f = r.parentNode : f = r.getRootNode().querySelector(s), !(f instanceof a.HTMLElement))
      throw new Error('Bounds selector "' + s + '" could not find an element.');
    const l = f, x = a.getComputedStyle(r), p = a.getComputedStyle(l);
    s = {
      left: -r.offsetLeft + _e(p.paddingLeft) + _e(x.marginLeft),
      top: -r.offsetTop + _e(p.paddingTop) + _e(x.marginTop),
      right: Rc(l) - Pc(r) - r.offsetLeft + _e(p.paddingRight) - _e(x.marginRight),
      bottom: Nc(l) - Bc(r) - r.offsetTop + _e(p.paddingBottom) - _e(x.marginBottom)
    };
  }
  return Lt(s.right) && (t = Math.min(t, s.right)), Lt(s.bottom) && (n = Math.min(n, s.bottom)), Lt(s.left) && (t = Math.max(t, s.left)), Lt(s.top) && (n = Math.max(n, s.top)), [t, n];
}
function nr(e, t, n) {
  const s = Math.round(t / e[0]) * e[0], r = Math.round(n / e[1]) * e[1];
  return [s, r];
}
function Wc(e) {
  return e.props.axis === "both" || e.props.axis === "x";
}
function Vc(e) {
  return e.props.axis === "both" || e.props.axis === "y";
}
function On(e, t, n) {
  const s = typeof t == "number" ? Oc(e, t) : null;
  if (typeof t == "number" && !s) return null;
  const r = vs(n), i = n.props.offsetParent || r.offsetParent || r.ownerDocument.body;
  return zc(s || e, i, n.props.scale);
}
function Tn(e, t, n) {
  const s = !Lt(e.lastX), r = vs(e);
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
function In(e, t) {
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
function Yc(e) {
  return {
    left: e.left,
    top: e.top,
    right: e.right,
    bottom: e.bottom
  };
}
function vs(e) {
  const t = e.findDOMNode();
  if (!t)
    throw new Error("<DraggableCore>: Unmounted during event!");
  return t;
}
var Xc = typeof process < "u" && process.env.DRAGGABLE_DEBUG ? console.log.bind(console) : function() {
}, tt = Xc, Ge = {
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
}, dt = Ge.mouse, Ct = class extends u.Component {
  constructor() {
    super(...arguments), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = (e) => {
      if (this.props.onMouseDown(e), !this.props.allowAnyClick && (typeof e.button == "number" && e.button !== 0 || e.ctrlKey)) return !1;
      const t = this.findDOMNode();
      if (!t || !t.ownerDocument || !t.ownerDocument.body)
        throw new Error("<DraggableCore> not mounted on DragStart!");
      const { ownerDocument: n } = t;
      if (this.props.disabled || !(e.target instanceof n.defaultView.Node) || this.props.handle && !Qs(e.target, this.props.handle, t) || this.props.cancel && Qs(e.target, this.props.cancel, t))
        return;
      e.type === "touchstart" && !this.props.allowMobileScroll && e.preventDefault();
      const s = Tc(e);
      this.touchIdentifier = s;
      const r = On(e, s, this);
      if (r == null) return;
      const { x: i, y: a } = r, f = Tn(this, i, a);
      tt("DraggableCore: handleDragStart: %j", f), tt("calling", this.props.onStart), !(this.props.onStart(e, f) === !1 || this.mounted === !1) && (this.props.enableUserSelectHack && _c(n, this.props.nonce), this.dragging = !0, this.lastX = i, this.lastY = a, An(n, dt.move, this.handleDrag), An(n, dt.stop, this.handleDragStop));
    }, this.handleDrag = (e) => {
      const t = On(e, this.touchIdentifier, this);
      if (t == null) return;
      let { x: n, y: s } = t;
      if (Array.isArray(this.props.grid)) {
        let a = n - this.lastX, f = s - this.lastY;
        if ([a, f] = nr(this.props.grid, a, f), !a && !f) return;
        n = this.lastX + a, s = this.lastY + f;
      }
      const r = Tn(this, n, s);
      if (tt("DraggableCore: handleDrag: %j", r), this.props.onDrag(e, r) === !1 || this.mounted === !1) {
        try {
          this.handleDragStop(new MouseEvent("mouseup"));
        } catch {
          const a = document.createEvent("MouseEvents");
          a.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(a);
        }
        return;
      }
      this.lastX = n, this.lastY = s;
    }, this.handleDragStop = (e) => {
      if (!this.dragging) return;
      const t = On(e, this.touchIdentifier, this);
      if (t == null) return;
      let { x: n, y: s } = t;
      if (Array.isArray(this.props.grid)) {
        let f = n - this.lastX || 0, l = s - this.lastY || 0;
        [f, l] = nr(this.props.grid, f, l), n = this.lastX + f, s = this.lastY + l;
      }
      const r = Tn(this, n, s);
      if (this.props.onStop(e, r) === !1 || this.mounted === !1) return !1;
      const a = this.findDOMNode();
      a && this.props.enableUserSelectHack && er(a.ownerDocument), tt("DraggableCore: handleDragStop: %j", r), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, a && (tt("DraggableCore: Removing handlers"), bt(a.ownerDocument, dt.move, this.handleDrag), bt(a.ownerDocument, dt.stop, this.handleDragStop));
    }, this.onMouseDown = (e) => (dt = Ge.mouse, this.handleDragStart(e)), this.onMouseUp = (e) => (dt = Ge.mouse, this.handleDragStop(e)), this.onTouchStart = (e) => (dt = Ge.touch, this.handleDragStart(e)), this.onTouchEnd = (e) => (dt = Ge.touch, this.handleDragStop(e));
  }
  componentDidMount() {
    this.mounted = !0;
    const e = this.findDOMNode();
    e && An(e, Ge.touch.start, this.onTouchStart, { passive: !1 });
  }
  componentWillUnmount() {
    this.mounted = !1;
    const e = this.findDOMNode();
    if (e) {
      const { ownerDocument: t } = e;
      bt(t, Ge.mouse.move, this.handleDrag), bt(t, Ge.touch.move, this.handleDrag), bt(t, Ge.mouse.stop, this.handleDragStop), bt(t, Ge.touch.stop, this.handleDragStop), bt(e, Ge.touch.start, this.onTouchStart, { passive: !1 }), this.props.enableUserSelectHack && er(t);
    }
  }
  // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
  // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
  findDOMNode() {
    var e;
    if ((e = this.props) != null && e.nodeRef)
      return this.props.nodeRef.current;
    const t = Br;
    return typeof t.findDOMNode == "function" ? t.findDOMNode(this) : (tt(
      "react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef"
    ), null);
  }
  render() {
    return u.cloneElement(u.Children.only(this.props.children), {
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
Ct.displayName = "DraggableCore";
Ct.propTypes = {
  /**
   * `allowAnyClick` allows dragging using any mouse button.
   * By default, we only accept the left button.
   *
   * Defaults to `false`.
   */
  allowAnyClick: X.bool,
  /**
   * `allowMobileScroll` turns off cancellation of the 'touchstart' event
   * on mobile devices. Only enable this if you are having trouble with click
   * events. Prefer using 'handle' / 'cancel' instead.
   *
   * Defaults to `false`.
   */
  allowMobileScroll: X.bool,
  children: X.node.isRequired,
  /**
   * `disabled`, if true, stops the <Draggable> from dragging. All handlers,
   * with the exception of `onMouseDown`, will not fire.
   */
  disabled: X.bool,
  /**
   * By default, we add 'user-select:none' attributes to the document body
   * to prevent ugly text selection during drag. If this is causing problems
   * for your app, set this to `false`.
   */
  enableUserSelectHack: X.bool,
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
  grid: X.arrayOf(X.number),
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
  handle: X.string,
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
  cancel: X.string,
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
  nodeRef: X.object,
  /**
   * `nonce` is applied to the dynamically-injected <style> element used by the
   * user-select hack, so it isn't blocked under a strict Content Security
   * Policy (`style-src` without `'unsafe-inline'`). If omitted, webpack's
   * `__webpack_nonce__` global is used when available.
   */
  nonce: X.string,
  /**
   * Called when dragging starts.
   * If this function returns the boolean false, dragging will be canceled.
   */
  onStart: X.func,
  /**
   * Called while dragging.
   * If this function returns the boolean false, dragging will be canceled.
   */
  onDrag: X.func,
  /**
   * Called when dragging stops.
   * If this function returns the boolean false, the drag will remain active.
   */
  onStop: X.func,
  /**
   * A workaround option which can be passed if onMouseDown needs to be accessed,
   * since it'll always be blocked (as there is internal use of onMouseDown)
   */
  onMouseDown: X.func,
  /**
   * `scale`, if set, applies scaling while dragging an element
   */
  scale: X.number,
  /**
   * These properties should be defined on the child, not here.
   */
  className: jt,
  style: jt,
  transform: jt
};
Ct.defaultProps = {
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
var ys = class extends u.Component {
  constructor(e) {
    super(e), this.onDragStart = (t, n) => {
      if (tt("Draggable: onDragStart: %j", n), this.props.onStart(t, In(this, n)) === !1) return !1;
      this.setState({ dragging: !0, dragged: !0 });
    }, this.onDrag = (t, n) => {
      if (!this.state.dragging) return !1;
      tt("Draggable: onDrag: %j", n);
      const s = In(this, n), r = {
        x: s.x,
        y: s.y,
        slackX: 0,
        slackY: 0
      };
      if (this.props.bounds) {
        const { x: a, y: f } = r;
        r.x += this.state.slackX, r.y += this.state.slackY;
        const [l, x] = Hc(this, r.x, r.y);
        r.x = l, r.y = x, r.slackX = this.state.slackX + (a - r.x), r.slackY = this.state.slackY + (f - r.y), s.x = r.x, s.y = r.y, s.deltaX = r.x - this.state.x, s.deltaY = r.y - this.state.y;
      }
      if (this.props.onDrag(t, s) === !1) return !1;
      this.setState(r);
    }, this.onDragStop = (t, n) => {
      if (!this.state.dragging || this.props.onStop(t, In(this, n)) === !1) return !1;
      tt("Draggable: onDragStop: %j", n);
      const r = {
        dragging: !1,
        slackX: 0,
        slackY: 0
      };
      if (!!this.props.position) {
        const { x: a, y: f } = this.props.position;
        r.x = a, r.y = f;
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
    return e && (!t || e.x !== t.x || e.y !== t.y) ? (tt("Draggable: getDerivedStateFromProps %j", { position: e, prevPropsPosition: t }), {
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
    const t = Br;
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
      defaultClassNameDragged: a,
      position: f,
      positionOffset: l,
      scale: x,
      ...p
    } = this.props;
    let m = {}, g = null;
    const v = !!!f || this.state.dragging, c = f || s, h = {
      // Set left if horizontal drag is enabled
      x: Wc(this) && v ? this.state.x : c.x,
      // Set top if vertical drag is enabled
      y: Vc(this) && v ? this.state.y : c.y
    };
    this.state.isElementSVG ? g = Ac(h, l) : m = Mc(h, l);
    const b = u.Children.only(n), y = ns(b.props.className || "", r, {
      [i]: this.state.dragging,
      [a]: this.state.dragged
    });
    return /* @__PURE__ */ u.createElement(Ct, { ...p, onStart: this.onDragStart, onDrag: this.onDrag, onStop: this.onDragStop }, u.cloneElement(b, {
      className: y,
      style: { ...b.props.style, ...m },
      transform: g
    }));
  }
};
ys.displayName = "Draggable";
ys.propTypes = {
  // Accepts all props <DraggableCore> accepts.
  ...Ct.propTypes,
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
  axis: X.oneOf(["both", "x", "y", "none"]),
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
  bounds: X.oneOfType([
    X.shape({
      left: X.number,
      right: X.number,
      top: X.number,
      bottom: X.number
    }),
    X.string,
    X.oneOf([!1])
  ]),
  defaultClassName: X.string,
  defaultClassNameDragging: X.string,
  defaultClassNameDragged: X.string,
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
  defaultPosition: X.shape({
    x: X.number,
    y: X.number
  }),
  positionOffset: X.shape({
    x: X.oneOfType([X.number, X.string]),
    y: X.oneOfType([X.number, X.string])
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
  position: X.shape({
    x: X.number,
    y: X.number
  }),
  /**
   * These properties should be defined on the child, not here.
   */
  className: jt,
  style: jt,
  transform: jt
};
ys.defaultProps = {
  ...Ct.defaultProps,
  axis: "both",
  bounds: !1,
  defaultClassName: "react-draggable",
  defaultClassNameDragging: "react-draggable-dragging",
  defaultClassNameDragged: "react-draggable-dragged",
  defaultPosition: { x: 0, y: 0 },
  scale: 1
};
var At = { exports: {} }, Ot = {}, Tt = { exports: {} }, un = { exports: {} }, sr;
function qc() {
  if (sr) return un.exports;
  sr = 1;
  function e(n) {
    var s, r, i = "";
    if (typeof n == "string" || typeof n == "number") i += n;
    else if (typeof n == "object") if (Array.isArray(n)) {
      var a = n.length;
      for (s = 0; s < a; s++) n[s] && (r = e(n[s])) && (i && (i += " "), i += r);
    } else for (r in n) n[r] && (i && (i += " "), i += r);
    return i;
  }
  function t() {
    for (var n, s, r = 0, i = "", a = arguments.length; r < a; r++) (n = arguments[r]) && (s = e(n)) && (i && (i += " "), i += s);
    return i;
  }
  return un.exports = t, un.exports.clsx = t, un.exports;
}
var _n, rr;
function Uc() {
  if (rr) return _n;
  rr = 1;
  var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, s = Object.getOwnPropertyNames, r = Object.getPrototypeOf, i = Object.prototype.hasOwnProperty, a = (d, D) => {
    for (var $ in D)
      t(d, $, { get: D[$], enumerable: !0 });
  }, f = (d, D, $, B) => {
    if (D && typeof D == "object" || typeof D == "function")
      for (let N of s(D))
        !i.call(d, N) && N !== $ && t(d, N, { get: () => D[N], enumerable: !(B = n(D, N)) || B.enumerable });
    return d;
  }, l = (d, D, $) => ($ = d != null ? e(r(d)) : {}, f(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    !d || !d.__esModule ? t($, "default", { value: d, enumerable: !0 }) : $,
    d
  )), x = (d) => f(t({}, "__esModule", { value: !0 }), d), p = {};
  a(p, {
    DraggableCore: () => He,
    default: () => Ve
  }), _n = x(p);
  var m = l(Vt()), g = l(/* @__PURE__ */ Xt()), C = l(Cs()), v = qc();
  function c(d, D) {
    for (let $ = 0, B = d.length; $ < B; $++)
      if (D.apply(D, [d[$], $, d])) return d[$];
  }
  function h(d) {
    return typeof d == "function" || Object.prototype.toString.call(d) === "[object Function]";
  }
  function b(d) {
    return typeof d == "number" && !isNaN(d);
  }
  function y(d) {
    return parseInt(d, 10);
  }
  function w(d, D, $) {
    if (d[D])
      return new Error(`Invalid prop ${D} passed to ${$} - do not set this, set it on the child.`);
  }
  var A = ["Moz", "Webkit", "O", "ms"];
  function z(d = "transform") {
    var D, $;
    if (typeof window > "u") return "";
    const B = ($ = (D = window.document) == null ? void 0 : D.documentElement) == null ? void 0 : $.style;
    if (!B || d in B) return "";
    for (let N = 0; N < A.length; N++)
      if (R(d, A[N]) in B) return A[N];
    return "";
  }
  function R(d, D) {
    return D ? `${D}${j(d)}` : d;
  }
  function j(d) {
    let D = "", $ = !0;
    for (let B = 0; B < d.length; B++)
      $ ? (D += d[B].toUpperCase(), $ = !1) : d[B] === "-" ? $ = !0 : D += d[B];
    return D;
  }
  var M = z(), L = "";
  function F(d, D) {
    var $;
    L || (L = ($ = c([
      "matches",
      "webkitMatchesSelector",
      "mozMatchesSelector",
      "msMatchesSelector",
      "oMatchesSelector"
    ], function(N) {
      return h(d[N]);
    })) != null ? $ : "");
    const B = d[L];
    return h(B) ? !!B.call(d, D) : !1;
  }
  function P(d, D, $) {
    let B = d;
    do {
      if (F(B, D)) return !0;
      if (B === $) return !1;
      B = B.parentNode;
    } while (B);
    return !1;
  }
  function E(d, D, $, B) {
    if (!d) return;
    const N = { capture: !0, ...B }, le = $;
    d.addEventListener ? d.addEventListener(D, le, N) : d.attachEvent ? d.attachEvent("on" + D, le) : d["on" + D] = le;
  }
  function S(d, D, $, B) {
    if (!d) return;
    const N = { capture: !0, ...B }, le = $;
    d.removeEventListener ? d.removeEventListener(D, le, N) : d.detachEvent ? d.detachEvent("on" + D, le) : d["on" + D] = null;
  }
  function O(d) {
    let D = d.clientHeight;
    const $ = d.ownerDocument.defaultView.getComputedStyle(d);
    return D += y($.borderTopWidth), D += y($.borderBottomWidth), D;
  }
  function J(d) {
    let D = d.clientWidth;
    const $ = d.ownerDocument.defaultView.getComputedStyle(d);
    return D += y($.borderLeftWidth), D += y($.borderRightWidth), D;
  }
  function k(d) {
    let D = d.clientHeight;
    const $ = d.ownerDocument.defaultView.getComputedStyle(d);
    return D -= y($.paddingTop), D -= y($.paddingBottom), D;
  }
  function T(d) {
    let D = d.clientWidth;
    const $ = d.ownerDocument.defaultView.getComputedStyle(d);
    return D -= y($.paddingLeft), D -= y($.paddingRight), D;
  }
  function V(d, D, $) {
    const N = D === D.ownerDocument.body ? { left: 0, top: 0 } : D.getBoundingClientRect(), le = (d.clientX + D.scrollLeft - N.left) / $, G = (d.clientY + D.scrollTop - N.top) / $;
    return { x: le, y: G };
  }
  function ne(d, D) {
    const $ = H(d, D, "px");
    return { [R("transform", M)]: $ };
  }
  function q(d, D) {
    return H(d, D, "");
  }
  function H({ x: d, y: D }, $, B) {
    let N = `translate(${d}${B},${D}${B})`;
    if ($) {
      const le = `${typeof $.x == "string" ? $.x : $.x + B}`, G = `${typeof $.y == "string" ? $.y : $.y + B}`;
      N = `translate(${le}, ${G})` + N;
    }
    return N;
  }
  function he(d, D) {
    return d.targetTouches && c(d.targetTouches, ($) => D === $.identifier) || d.changedTouches && c(d.changedTouches, ($) => D === $.identifier);
  }
  function _(d) {
    if (d.targetTouches && d.targetTouches[0]) return d.targetTouches[0].identifier;
    if (d.changedTouches && d.changedTouches[0]) return d.changedTouches[0].identifier;
  }
  function Z() {
    return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
  }
  function we(d, D) {
    if (!d) return;
    let $ = d.getElementById("react-draggable-style-el");
    if (!$) {
      $ = d.createElement("style"), $.type = "text/css", $.id = "react-draggable-style-el";
      const B = D ?? Z();
      B && $.setAttribute("nonce", B), $.innerHTML = `.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`, $.innerHTML += `.react-draggable-transparent-selection *::selection {all: inherit;}
`, d.getElementsByTagName("head")[0].appendChild($);
    }
    d.body && Ce(d.body, "react-draggable-transparent-selection");
  }
  function ee(d) {
    window.requestAnimationFrame ? window.requestAnimationFrame(() => {
      pe(d);
    }) : pe(d);
  }
  function pe(d) {
    if (d)
      try {
        d.body && de(d.body, "react-draggable-transparent-selection");
        const D = d.selection;
        if (D)
          D.empty();
        else {
          const $ = (d.defaultView || window).getSelection();
          $ && $.type !== "Caret" && $.removeAllRanges();
        }
      } catch {
      }
  }
  function Ce(d, D) {
    d.classList ? d.classList.add(D) : d.className.match(new RegExp(`(?:^|\\s)${D}(?!\\S)`)) || (d.className += ` ${D}`);
  }
  function de(d, D) {
    d.classList ? d.classList.remove(D) : d.className = d.className.replace(new RegExp(`(?:^|\\s)${D}(?!\\S)`, "g"), "");
  }
  function me(d, D, $) {
    if (!d.props.bounds) return [D, $];
    let { bounds: B } = d.props;
    B = typeof B == "string" ? B : Ue(B);
    const N = Je(d);
    if (typeof B == "string") {
      const { ownerDocument: le } = N, G = le.defaultView;
      if (!G)
        throw new Error("Cannot resolve the owner window of the draggable node.");
      let ue;
      if (B === "parent" ? ue = N.parentNode : ue = N.getRootNode().querySelector(B), !(ue instanceof G.HTMLElement))
        throw new Error('Bounds selector "' + B + '" could not find an element.');
      const Be = ue, $e = G.getComputedStyle(N), Qe = G.getComputedStyle(Be);
      B = {
        left: -N.offsetLeft + y(Qe.paddingLeft) + y($e.marginLeft),
        top: -N.offsetTop + y(Qe.paddingTop) + y($e.marginTop),
        right: T(Be) - J(N) - N.offsetLeft + y(Qe.paddingRight) - y($e.marginRight),
        bottom: k(Be) - O(N) - N.offsetTop + y(Qe.paddingBottom) - y($e.marginBottom)
      };
    }
    return b(B.right) && (D = Math.min(D, B.right)), b(B.bottom) && ($ = Math.min($, B.bottom)), b(B.left) && (D = Math.max(D, B.left)), b(B.top) && ($ = Math.max($, B.top)), [D, $];
  }
  function re(d, D, $) {
    const B = Math.round(D / d[0]) * d[0], N = Math.round($ / d[1]) * d[1];
    return [B, N];
  }
  function Me(d) {
    return d.props.axis === "both" || d.props.axis === "x";
  }
  function Fe(d) {
    return d.props.axis === "both" || d.props.axis === "y";
  }
  function Ze(d, D, $) {
    const B = typeof D == "number" ? he(d, D) : null;
    if (typeof D == "number" && !B) return null;
    const N = Je($), le = $.props.offsetParent || N.offsetParent || N.ownerDocument.body;
    return V(B || d, le, $.props.scale);
  }
  function Le(d, D, $) {
    const B = !b(d.lastX), N = Je(d);
    return B ? {
      node: N,
      deltaX: 0,
      deltaY: 0,
      lastX: D,
      lastY: $,
      x: D,
      y: $
    } : {
      node: N,
      deltaX: D - d.lastX,
      deltaY: $ - d.lastY,
      lastX: d.lastX,
      lastY: d.lastY,
      x: D,
      y: $
    };
  }
  function Ae(d, D) {
    const $ = d.props.scale;
    return {
      node: D.node,
      x: d.state.x + D.deltaX / $,
      y: d.state.y + D.deltaY / $,
      deltaX: D.deltaX / $,
      deltaY: D.deltaY / $,
      lastX: d.state.x,
      lastY: d.state.y
    };
  }
  function Ue(d) {
    return {
      left: d.left,
      top: d.top,
      right: d.right,
      bottom: d.bottom
    };
  }
  function Je(d) {
    const D = d.findDOMNode();
    if (!D)
      throw new Error("<DraggableCore>: Unmounted during event!");
    return D;
  }
  var fe = l(Vt()), Y = l(/* @__PURE__ */ Xt()), Ne = l(Cs()), je = typeof process < "u" && process.env.DRAGGABLE_DEBUG ? console.log.bind(console) : function() {
  }, ye = je, Oe = {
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
  }, ke = Oe.mouse, He = class extends fe.Component {
    constructor() {
      super(...arguments), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = (d) => {
        if (this.props.onMouseDown(d), !this.props.allowAnyClick && (typeof d.button == "number" && d.button !== 0 || d.ctrlKey)) return !1;
        const D = this.findDOMNode();
        if (!D || !D.ownerDocument || !D.ownerDocument.body)
          throw new Error("<DraggableCore> not mounted on DragStart!");
        const { ownerDocument: $ } = D;
        if (this.props.disabled || !(d.target instanceof $.defaultView.Node) || this.props.handle && !P(d.target, this.props.handle, D) || this.props.cancel && P(d.target, this.props.cancel, D))
          return;
        d.type === "touchstart" && !this.props.allowMobileScroll && d.preventDefault();
        const B = _(d);
        this.touchIdentifier = B;
        const N = Ze(d, B, this);
        if (N == null) return;
        const { x: le, y: G } = N, ue = Le(this, le, G);
        ye("DraggableCore: handleDragStart: %j", ue), ye("calling", this.props.onStart), !(this.props.onStart(d, ue) === !1 || this.mounted === !1) && (this.props.enableUserSelectHack && we($, this.props.nonce), this.dragging = !0, this.lastX = le, this.lastY = G, E($, ke.move, this.handleDrag), E($, ke.stop, this.handleDragStop));
      }, this.handleDrag = (d) => {
        const D = Ze(d, this.touchIdentifier, this);
        if (D == null) return;
        let { x: $, y: B } = D;
        if (Array.isArray(this.props.grid)) {
          let G = $ - this.lastX, ue = B - this.lastY;
          if ([G, ue] = re(this.props.grid, G, ue), !G && !ue) return;
          $ = this.lastX + G, B = this.lastY + ue;
        }
        const N = Le(this, $, B);
        if (ye("DraggableCore: handleDrag: %j", N), this.props.onDrag(d, N) === !1 || this.mounted === !1) {
          try {
            this.handleDragStop(new MouseEvent("mouseup"));
          } catch {
            const G = document.createEvent("MouseEvents");
            G.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(G);
          }
          return;
        }
        this.lastX = $, this.lastY = B;
      }, this.handleDragStop = (d) => {
        if (!this.dragging) return;
        const D = Ze(d, this.touchIdentifier, this);
        if (D == null) return;
        let { x: $, y: B } = D;
        if (Array.isArray(this.props.grid)) {
          let ue = $ - this.lastX || 0, Be = B - this.lastY || 0;
          [ue, Be] = re(this.props.grid, ue, Be), $ = this.lastX + ue, B = this.lastY + Be;
        }
        const N = Le(this, $, B);
        if (this.props.onStop(d, N) === !1 || this.mounted === !1) return !1;
        const G = this.findDOMNode();
        G && this.props.enableUserSelectHack && ee(G.ownerDocument), ye("DraggableCore: handleDragStop: %j", N), this.dragging = !1, this.lastX = NaN, this.lastY = NaN, G && (ye("DraggableCore: Removing handlers"), S(G.ownerDocument, ke.move, this.handleDrag), S(G.ownerDocument, ke.stop, this.handleDragStop));
      }, this.onMouseDown = (d) => (ke = Oe.mouse, this.handleDragStart(d)), this.onMouseUp = (d) => (ke = Oe.mouse, this.handleDragStop(d)), this.onTouchStart = (d) => (ke = Oe.touch, this.handleDragStart(d)), this.onTouchEnd = (d) => (ke = Oe.touch, this.handleDragStop(d));
    }
    componentDidMount() {
      this.mounted = !0;
      const d = this.findDOMNode();
      d && E(d, Oe.touch.start, this.onTouchStart, { passive: !1 });
    }
    componentWillUnmount() {
      this.mounted = !1;
      const d = this.findDOMNode();
      if (d) {
        const { ownerDocument: D } = d;
        S(D, Oe.mouse.move, this.handleDrag), S(D, Oe.touch.move, this.handleDrag), S(D, Oe.mouse.stop, this.handleDragStop), S(D, Oe.touch.stop, this.handleDragStop), S(d, Oe.touch.start, this.onTouchStart, { passive: !1 }), this.props.enableUserSelectHack && ee(D);
      }
    }
    // React 19 removed ReactDOM.findDOMNode, so nodeRef is now required.
    // For backward compatibility with React 18 and earlier, we still support findDOMNode if available.
    findDOMNode() {
      var d;
      if ((d = this.props) != null && d.nodeRef)
        return this.props.nodeRef.current;
      const D = Ne.default;
      return typeof D.findDOMNode == "function" ? D.findDOMNode(this) : (ye(
        "react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef"
      ), null);
    }
    render() {
      return fe.cloneElement(fe.Children.only(this.props.children), {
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
    allowAnyClick: Y.default.bool,
    /**
     * `allowMobileScroll` turns off cancellation of the 'touchstart' event
     * on mobile devices. Only enable this if you are having trouble with click
     * events. Prefer using 'handle' / 'cancel' instead.
     *
     * Defaults to `false`.
     */
    allowMobileScroll: Y.default.bool,
    children: Y.default.node.isRequired,
    /**
     * `disabled`, if true, stops the <Draggable> from dragging. All handlers,
     * with the exception of `onMouseDown`, will not fire.
     */
    disabled: Y.default.bool,
    /**
     * By default, we add 'user-select:none' attributes to the document body
     * to prevent ugly text selection during drag. If this is causing problems
     * for your app, set this to `false`.
     */
    enableUserSelectHack: Y.default.bool,
    /**
     * `offsetParent`, if set, uses the passed DOM node to compute drag offsets
     * instead of using the parent node.
     */
    offsetParent: function(d, D) {
      if (d[D] && d[D].nodeType !== 1)
        throw new Error("Draggable's offsetParent must be a DOM Node.");
    },
    /**
     * `grid` specifies the x and y that dragging should snap to.
     */
    grid: Y.default.arrayOf(Y.default.number),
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
    handle: Y.default.string,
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
    cancel: Y.default.string,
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
    nodeRef: Y.default.object,
    /**
     * `nonce` is applied to the dynamically-injected <style> element used by the
     * user-select hack, so it isn't blocked under a strict Content Security
     * Policy (`style-src` without `'unsafe-inline'`). If omitted, webpack's
     * `__webpack_nonce__` global is used when available.
     */
    nonce: Y.default.string,
    /**
     * Called when dragging starts.
     * If this function returns the boolean false, dragging will be canceled.
     */
    onStart: Y.default.func,
    /**
     * Called while dragging.
     * If this function returns the boolean false, dragging will be canceled.
     */
    onDrag: Y.default.func,
    /**
     * Called when dragging stops.
     * If this function returns the boolean false, the drag will remain active.
     */
    onStop: Y.default.func,
    /**
     * A workaround option which can be passed if onMouseDown needs to be accessed,
     * since it'll always be blocked (as there is internal use of onMouseDown)
     */
    onMouseDown: Y.default.func,
    /**
     * `scale`, if set, applies scaling while dragging an element
     */
    scale: Y.default.number,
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
    constructor(d) {
      super(d), this.onDragStart = (D, $) => {
        if (ye("Draggable: onDragStart: %j", $), this.props.onStart(D, Ae(this, $)) === !1) return !1;
        this.setState({ dragging: !0, dragged: !0 });
      }, this.onDrag = (D, $) => {
        if (!this.state.dragging) return !1;
        ye("Draggable: onDrag: %j", $);
        const B = Ae(this, $), N = {
          x: B.x,
          y: B.y,
          slackX: 0,
          slackY: 0
        };
        if (this.props.bounds) {
          const { x: G, y: ue } = N;
          N.x += this.state.slackX, N.y += this.state.slackY;
          const [Be, $e] = me(this, N.x, N.y);
          N.x = Be, N.y = $e, N.slackX = this.state.slackX + (G - N.x), N.slackY = this.state.slackY + (ue - N.y), B.x = N.x, B.y = N.y, B.deltaX = N.x - this.state.x, B.deltaY = N.y - this.state.y;
        }
        if (this.props.onDrag(D, B) === !1) return !1;
        this.setState(N);
      }, this.onDragStop = (D, $) => {
        if (!this.state.dragging || this.props.onStop(D, Ae(this, $)) === !1) return !1;
        ye("Draggable: onDragStop: %j", $);
        const N = {
          dragging: !1,
          slackX: 0,
          slackY: 0
        };
        if (!!this.props.position) {
          const { x: G, y: ue } = this.props.position;
          N.x = G, N.y = ue;
        }
        this.setState(N);
      }, this.state = {
        // Whether or not we are currently dragging.
        dragging: !1,
        // Whether or not we have been dragged before.
        dragged: !1,
        // Current transform x and y.
        x: d.position ? d.position.x : d.defaultPosition.x,
        y: d.position ? d.position.y : d.defaultPosition.y,
        prevPropsPosition: { ...d.position },
        // Used for compensating for out-of-bounds drags
        slackX: 0,
        slackY: 0,
        // Can only determine if SVG after mounting
        isElementSVG: !1
      }, d.position && !(d.onDrag || d.onStop) && console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.");
    }
    // React 16.3+
    // Arity (props, state)
    static getDerivedStateFromProps({ position: d }, { prevPropsPosition: D }) {
      return d && (!D || d.x !== D.x || d.y !== D.y) ? (ye("Draggable: getDerivedStateFromProps %j", { position: d, prevPropsPosition: D }), {
        x: d.x,
        y: d.y,
        prevPropsPosition: { ...d }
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
      var d;
      if ((d = this.props) != null && d.nodeRef)
        return this.props.nodeRef.current;
      const D = C.default;
      return typeof D.findDOMNode == "function" ? D.findDOMNode(this) : null;
    }
    render() {
      const {
        axis: d,
        bounds: D,
        children: $,
        defaultPosition: B,
        defaultClassName: N,
        defaultClassNameDragging: le,
        defaultClassNameDragged: G,
        position: ue,
        positionOffset: Be,
        scale: $e,
        ...Qe
      } = this.props;
      let at = {}, Ke = null;
      const Q = !!!ue || this.state.dragging, te = ue || B, ge = {
        // Set left if horizontal drag is enabled
        x: Me(this) && Q ? this.state.x : te.x,
        // Set top if vertical drag is enabled
        y: Fe(this) && Q ? this.state.y : te.y
      };
      this.state.isElementSVG ? Ke = q(ge, Be) : at = ne(ge, Be);
      const oe = m.Children.only($), Se = (0, v.clsx)(oe.props.className || "", N, {
        [le]: this.state.dragging,
        [G]: this.state.dragged
      });
      return /* @__PURE__ */ m.createElement(He, { ...Qe, onStart: this.onDragStart, onDrag: this.onDrag, onStop: this.onDragStop }, m.cloneElement(oe, {
        className: Se,
        style: { ...oe.props.style, ...at },
        transform: Ke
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
    axis: g.default.oneOf(["both", "x", "y", "none"]),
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
    bounds: g.default.oneOfType([
      g.default.shape({
        left: g.default.number,
        right: g.default.number,
        top: g.default.number,
        bottom: g.default.number
      }),
      g.default.string,
      g.default.oneOf([!1])
    ]),
    defaultClassName: g.default.string,
    defaultClassNameDragging: g.default.string,
    defaultClassNameDragged: g.default.string,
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
    defaultPosition: g.default.shape({
      x: g.default.number,
      y: g.default.number
    }),
    positionOffset: g.default.shape({
      x: g.default.oneOfType([g.default.number, g.default.string]),
      y: g.default.oneOfType([g.default.number, g.default.string])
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
    position: g.default.shape({
      x: g.default.number,
      y: g.default.number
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
var or;
function Aa() {
  if (or) return Tt.exports;
  or = 1;
  const e = Uc(), t = e.DraggableCore, n = e.default || e;
  return Tt.exports = n, Tt.exports.default = n, Tt.exports.DraggableCore = t, Tt.exports;
}
var cn = {}, ar;
function Kc() {
  if (ar) return cn;
  ar = 1, cn.__esModule = !0, cn.cloneElement = f;
  var e = t(Vt());
  function t(l) {
    return l && l.__esModule ? l : { default: l };
  }
  function n(l, x) {
    var p = Object.keys(l);
    if (Object.getOwnPropertySymbols) {
      var m = Object.getOwnPropertySymbols(l);
      x && (m = m.filter(function(g) {
        return Object.getOwnPropertyDescriptor(l, g).enumerable;
      })), p.push.apply(p, m);
    }
    return p;
  }
  function s(l) {
    for (var x = 1; x < arguments.length; x++) {
      var p = arguments[x] != null ? arguments[x] : {};
      x % 2 ? n(Object(p), !0).forEach(function(m) {
        r(l, m, p[m]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(l, Object.getOwnPropertyDescriptors(p)) : n(Object(p)).forEach(function(m) {
        Object.defineProperty(l, m, Object.getOwnPropertyDescriptor(p, m));
      });
    }
    return l;
  }
  function r(l, x, p) {
    return (x = i(x)) in l ? Object.defineProperty(l, x, { value: p, enumerable: !0, configurable: !0, writable: !0 }) : l[x] = p, l;
  }
  function i(l) {
    var x = a(l, "string");
    return typeof x == "symbol" ? x : x + "";
  }
  function a(l, x) {
    if (typeof l != "object" || !l) return l;
    var p = l[Symbol.toPrimitive];
    if (p !== void 0) {
      var m = p.call(l, x);
      if (typeof m != "object") return m;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (x === "string" ? String : Number)(l);
  }
  function f(l, x) {
    return x.style && l.props.style && (x.style = s(s({}, l.props.style), x.style)), x.className && l.props.className && (x.className = l.props.className + " " + x.className), /* @__PURE__ */ e.default.cloneElement(l, x);
  }
  return cn;
}
var It = {}, ir;
function Oa() {
  if (ir) return It;
  ir = 1, It.__esModule = !0, It.resizableProps = void 0;
  var e = t(/* @__PURE__ */ Xt());
  Aa();
  function t(n) {
    return n && n.__esModule ? n : { default: n };
  }
  return It.resizableProps = {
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
  }, It;
}
var lr;
function Ta() {
  if (lr) return Ot;
  lr = 1, Ot.__esModule = !0, Ot.default = void 0;
  var e = i(Vt()), t = Aa(), n = Kc(), s = Oa();
  const r = ["children", "className", "draggableOpts", "width", "height", "handle", "handleSize", "lockAspectRatio", "axis", "minConstraints", "maxConstraints", "onResize", "onResizeStop", "onResizeStart", "resizeHandles", "transformScale"];
  function i(v, c) {
    if (typeof WeakMap == "function") var h = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new WeakMap();
    return (i = function(y, w) {
      if (!w && y && y.__esModule) return y;
      var A, z, R = { __proto__: null, default: y };
      if (y === null || typeof y != "object" && typeof y != "function") return R;
      if (A = w ? b : h) {
        if (A.has(y)) return A.get(y);
        A.set(y, R);
      }
      for (const j in y) j !== "default" && {}.hasOwnProperty.call(y, j) && ((z = (A = Object.defineProperty) && Object.getOwnPropertyDescriptor(y, j)) && (z.get || z.set) ? A(R, j, z) : R[j] = y[j]);
      return R;
    })(v, c);
  }
  function a() {
    return a = Object.assign ? Object.assign.bind() : function(v) {
      for (var c = 1; c < arguments.length; c++) {
        var h = arguments[c];
        for (var b in h) ({}).hasOwnProperty.call(h, b) && (v[b] = h[b]);
      }
      return v;
    }, a.apply(null, arguments);
  }
  function f(v, c) {
    if (v == null) return {};
    var h = {};
    for (var b in v) if ({}.hasOwnProperty.call(v, b)) {
      if (c.indexOf(b) !== -1) continue;
      h[b] = v[b];
    }
    return h;
  }
  function l(v, c) {
    var h = Object.keys(v);
    if (Object.getOwnPropertySymbols) {
      var b = Object.getOwnPropertySymbols(v);
      c && (b = b.filter(function(y) {
        return Object.getOwnPropertyDescriptor(v, y).enumerable;
      })), h.push.apply(h, b);
    }
    return h;
  }
  function x(v) {
    for (var c = 1; c < arguments.length; c++) {
      var h = arguments[c] != null ? arguments[c] : {};
      c % 2 ? l(Object(h), !0).forEach(function(b) {
        p(v, b, h[b]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(h)) : l(Object(h)).forEach(function(b) {
        Object.defineProperty(v, b, Object.getOwnPropertyDescriptor(h, b));
      });
    }
    return v;
  }
  function p(v, c, h) {
    return (c = m(c)) in v ? Object.defineProperty(v, c, { value: h, enumerable: !0, configurable: !0, writable: !0 }) : v[c] = h, v;
  }
  function m(v) {
    var c = g(v, "string");
    return typeof c == "symbol" ? c : c + "";
  }
  function g(v, c) {
    if (typeof v != "object" || !v) return v;
    var h = v[Symbol.toPrimitive];
    if (h !== void 0) {
      var b = h.call(v, c);
      if (typeof b != "object") return b;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (c === "string" ? String : Number)(v);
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
    runConstraints(c, h) {
      const b = this.props, y = b.minConstraints, w = b.maxConstraints, A = b.lockAspectRatio;
      if (!y && !w && !A) return [c, h];
      if (A) {
        const F = this.props.width / this.props.height, P = c - this.props.width, E = h - this.props.height;
        Math.abs(P) > Math.abs(E * F) ? h = c / F : c = h * F;
      }
      const z = c, R = h;
      let j = this.slack || [0, 0], M = j[0], L = j[1];
      return c += M, h += L, y && (c = Math.max(y[0], c), h = Math.max(y[1], h)), w && (c = Math.min(w[0], c), h = Math.min(w[1], h)), this.slack = [M + (z - c), L + (R - h)], [c, h];
    }
    /**
     * Wrapper around drag events to provide more useful data.
     *
     * @param  {String} handlerName Handler name to wrap.
     * @return {Function}           Handler function.
     */
    resizeHandler(c, h) {
      return (b, y) => {
        var w, A, z, R;
        let j = y.node, M = y.deltaX, L = y.deltaY;
        c === "onResizeStart" && this.resetData();
        const F = (this.props.axis === "both" || this.props.axis === "x") && h !== "n" && h !== "s", P = (this.props.axis === "both" || this.props.axis === "y") && h !== "e" && h !== "w";
        if (!F && !P) return;
        const E = h[0], S = h[h.length - 1], O = j.getBoundingClientRect();
        if (this.lastHandleRect != null) {
          if (S === "w") {
            const Z = O.left - this.lastHandleRect.left;
            M += Z;
          }
          if (E === "n") {
            const Z = O.top - this.lastHandleRect.top;
            L += Z;
          }
        }
        this.lastHandleRect = O, S === "w" && (M = -M), E === "n" && (L = -L);
        const J = (w = (A = this.lastSize) == null ? void 0 : A.width) != null ? w : this.props.width, k = (z = (R = this.lastSize) == null ? void 0 : R.height) != null ? z : this.props.height;
        let T = J + (F ? M / this.props.transformScale : 0), V = k + (P ? L / this.props.transformScale : 0);
        var ne = this.runConstraints(T, V);
        if (T = ne[0], V = ne[1], c === "onResizeStop" && this.lastSize) {
          var q = this.lastSize;
          T = q.width, V = q.height;
        }
        const H = T !== J || V !== k;
        c !== "onResizeStop" && (this.lastSize = {
          width: T,
          height: V
        });
        const he = typeof this.props[c] == "function" ? this.props[c] : null;
        he && !(c === "onResize" && !H) && (b.persist == null || b.persist(), he(b, {
          node: j,
          size: {
            width: T,
            height: V
          },
          handle: h
        })), c === "onResizeStop" && this.resetData();
      };
    }
    // Render a resize handle given an axis & DOM ref. Ref *must* be attached for
    // the underlying draggable library to work properly.
    renderResizeHandle(c, h) {
      const b = this.props.handle;
      if (!b)
        return /* @__PURE__ */ e.createElement("span", {
          className: "react-resizable-handle react-resizable-handle-" + c,
          ref: h
        });
      if (typeof b == "function")
        return b(c, h);
      const y = typeof b.type == "string", w = x({
        ref: h
      }, y ? {} : {
        handleAxis: c
      });
      return /* @__PURE__ */ e.cloneElement(b, w);
    }
    render() {
      const c = this.props, h = c.children, b = c.className, y = c.draggableOpts;
      c.width, c.height, c.handle, c.handleSize, c.lockAspectRatio, c.axis, c.minConstraints, c.maxConstraints, c.onResize, c.onResizeStop, c.onResizeStart;
      const w = c.resizeHandles;
      c.transformScale;
      const A = f(c, r);
      return (0, n.cloneElement)(h, x(x({}, A), {}, {
        className: (b ? b + " " : "") + "react-resizable",
        children: [...e.Children.toArray(h.props.children), ...w.map((z) => {
          var R;
          const j = (R = this.handleRefs[z]) != null ? R : this.handleRefs[z] = /* @__PURE__ */ e.createRef();
          return /* @__PURE__ */ e.createElement(t.DraggableCore, a({}, y, {
            nodeRef: j,
            key: "resizableHandle-" + z,
            onStop: this.resizeHandler("onResizeStop", z),
            onStart: this.resizeHandler("onResizeStart", z),
            onDrag: this.resizeHandler("onResize", z)
          }), this.renderResizeHandle(z, j));
        })]
      }));
    }
  };
  return Ot.default = C, C.propTypes = s.resizableProps, C.defaultProps = {
    axis: "both",
    handleSize: [20, 20],
    lockAspectRatio: !1,
    minConstraints: [20, 20],
    maxConstraints: [1 / 0, 1 / 0],
    resizeHandles: ["se"],
    transformScale: 1
  }, Ot;
}
var _t = {}, ur;
function Gc() {
  if (ur) return _t;
  ur = 1, _t.__esModule = !0, _t.default = void 0;
  var e = a(Vt()), t = i(/* @__PURE__ */ Xt()), n = i(Ta()), s = Oa();
  const r = ["handle", "handleSize", "onResize", "onResizeStart", "onResizeStop", "draggableOpts", "minConstraints", "maxConstraints", "lockAspectRatio", "axis", "width", "height", "resizeHandles", "style", "transformScale"];
  function i(c) {
    return c && c.__esModule ? c : { default: c };
  }
  function a(c, h) {
    if (typeof WeakMap == "function") var b = /* @__PURE__ */ new WeakMap(), y = /* @__PURE__ */ new WeakMap();
    return (a = function(w, A) {
      if (!A && w && w.__esModule) return w;
      var z, R, j = { __proto__: null, default: w };
      if (w === null || typeof w != "object" && typeof w != "function") return j;
      if (z = A ? y : b) {
        if (z.has(w)) return z.get(w);
        z.set(w, j);
      }
      for (const M in w) M !== "default" && {}.hasOwnProperty.call(w, M) && ((R = (z = Object.defineProperty) && Object.getOwnPropertyDescriptor(w, M)) && (R.get || R.set) ? z(j, M, R) : j[M] = w[M]);
      return j;
    })(c, h);
  }
  function f() {
    return f = Object.assign ? Object.assign.bind() : function(c) {
      for (var h = 1; h < arguments.length; h++) {
        var b = arguments[h];
        for (var y in b) ({}).hasOwnProperty.call(b, y) && (c[y] = b[y]);
      }
      return c;
    }, f.apply(null, arguments);
  }
  function l(c, h) {
    var b = Object.keys(c);
    if (Object.getOwnPropertySymbols) {
      var y = Object.getOwnPropertySymbols(c);
      h && (y = y.filter(function(w) {
        return Object.getOwnPropertyDescriptor(c, w).enumerable;
      })), b.push.apply(b, y);
    }
    return b;
  }
  function x(c) {
    for (var h = 1; h < arguments.length; h++) {
      var b = arguments[h] != null ? arguments[h] : {};
      h % 2 ? l(Object(b), !0).forEach(function(y) {
        p(c, y, b[y]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(c, Object.getOwnPropertyDescriptors(b)) : l(Object(b)).forEach(function(y) {
        Object.defineProperty(c, y, Object.getOwnPropertyDescriptor(b, y));
      });
    }
    return c;
  }
  function p(c, h, b) {
    return (h = m(h)) in c ? Object.defineProperty(c, h, { value: b, enumerable: !0, configurable: !0, writable: !0 }) : c[h] = b, c;
  }
  function m(c) {
    var h = g(c, "string");
    return typeof h == "symbol" ? h : h + "";
  }
  function g(c, h) {
    if (typeof c != "object" || !c) return c;
    var b = c[Symbol.toPrimitive];
    if (b !== void 0) {
      var y = b.call(c, h);
      if (typeof y != "object") return y;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (h === "string" ? String : Number)(c);
  }
  function C(c, h) {
    if (c == null) return {};
    var b = {};
    for (var y in c) if ({}.hasOwnProperty.call(c, y)) {
      if (h.indexOf(y) !== -1) continue;
      b[y] = c[y];
    }
    return b;
  }
  let v = class extends e.Component {
    constructor() {
      super(...arguments), this.state = {
        width: this.props.width,
        height: this.props.height,
        propsWidth: this.props.width,
        propsHeight: this.props.height
      }, this.onResize = (h, b) => {
        const y = b.size;
        this.props.onResize ? (h.persist == null || h.persist(), this.setState(y, () => this.props.onResize && this.props.onResize(h, b))) : this.setState(y);
      };
    }
    static getDerivedStateFromProps(h, b) {
      return b.propsWidth !== h.width || b.propsHeight !== h.height ? {
        width: h.width,
        height: h.height,
        propsWidth: h.width,
        propsHeight: h.height
      } : null;
    }
    render() {
      const h = this.props, b = h.handle, y = h.handleSize;
      h.onResize;
      const w = h.onResizeStart, A = h.onResizeStop, z = h.draggableOpts, R = h.minConstraints, j = h.maxConstraints, M = h.lockAspectRatio, L = h.axis;
      h.width, h.height;
      const F = h.resizeHandles, P = h.style, E = h.transformScale, S = C(h, r);
      return /* @__PURE__ */ e.createElement(n.default, {
        axis: L,
        draggableOpts: z,
        handle: b,
        handleSize: y,
        height: this.state.height,
        lockAspectRatio: M,
        maxConstraints: j,
        minConstraints: R,
        onResizeStart: w,
        onResize: this.onResize,
        onResizeStop: A,
        resizeHandles: F,
        transformScale: E,
        width: this.state.width
      }, /* @__PURE__ */ e.createElement("div", f({}, S, {
        style: x(x({}, P), {}, {
          width: this.state.width + "px",
          height: this.state.height + "px"
        })
      })));
    }
  };
  return _t.default = v, v.propTypes = x(x({}, s.resizableProps), {}, {
    children: t.default.element
  }), _t;
}
var cr;
function Zc() {
  return cr || (cr = 1, At.exports = function() {
    throw new Error("Don't instantiate Resizable directly! Use require('react-resizable').Resizable");
  }, At.exports.Resizable = Ta().default, At.exports.ResizableBox = Gc().default), At.exports;
}
var Jc = Zc();
function dr(e) {
  const {
    children: t,
    cols: n,
    containerWidth: s,
    margin: r,
    containerPadding: i,
    rowHeight: a,
    maxRows: f,
    isDraggable: l,
    isResizable: x,
    isBounded: p,
    static: m,
    useCSSTransforms: g = !0,
    usePercentages: C = !1,
    transformScale: v = 1,
    positionStrategy: c,
    dragThreshold: h = 0,
    droppingPosition: b,
    className: y = "",
    style: w,
    handle: A = "",
    cancel: z = "",
    x: R,
    y: j,
    w: M,
    h: L,
    minW: F = 1,
    maxW: P = 1 / 0,
    minH: E = 1,
    maxH: S = 1 / 0,
    i: O,
    resizeHandles: J,
    resizeHandle: k,
    constraints: T = va,
    layoutItem: V,
    layout: ne = [],
    onDragStart: q,
    onDrag: H,
    onDragStop: he,
    onResizeStart: _,
    onResize: Z,
    onResizeStop: we
  } = e, [ee, pe] = u.useState(!1), [Ce, de] = u.useState(!1), me = u.useRef(null), re = u.useRef({ left: 0, top: 0 }), Me = u.useRef({
    top: 0,
    left: 0,
    width: 0,
    height: 0
  }), Fe = u.useRef(
    void 0
  ), Ze = u.useRef(ne);
  Ze.current = ne;
  const Le = u.useRef(null), Ae = u.useRef(null), Ue = u.useRef(!1), Je = u.useRef({ x: 0, y: 0 }), fe = u.useRef(!1), Y = u.useMemo(
    () => ({
      cols: n,
      containerPadding: i,
      containerWidth: s,
      margin: r,
      maxRows: f,
      rowHeight: a
    }),
    [n, i, s, r, f, a]
  ), Ne = u.useMemo(
    () => ({
      cols: n,
      maxRows: f,
      containerWidth: s,
      containerHeight: 0,
      // Auto-height grids don't have a fixed container height
      rowHeight: a,
      margin: r,
      // Use empty layout here - the actual layout will be accessed via layoutRef when needed
      // This prevents the context from changing when layout changes, avoiding callback recreation
      layout: []
    }),
    [n, f, s, a, r]
  ), je = u.useCallback(
    () => ({
      ...Ne,
      layout: Ze.current
    }),
    [Ne]
  ), ye = u.useMemo(
    () => V ?? {
      i: O,
      x: R,
      y: j,
      w: M,
      h: L,
      minW: F,
      maxW: P,
      minH: E,
      maxH: S
    },
    [V, O, R, j, M, L, F, P, E, S]
  ), Oe = u.useCallback(
    (Q) => {
      if (c != null && c.calcStyle)
        return c.calcStyle(Q);
      if (g)
        return ps(Q);
      const te = _u(Q);
      return C ? {
        ...te,
        left: Ys(Q.left / s),
        width: Ys(Q.width / s)
      } : te;
    },
    [c, g, C, s]
  ), ke = u.useCallback(
    (Q, { node: te }) => {
      if (!q) return;
      const { offsetParent: ge } = te;
      if (!ge) return;
      const oe = ge.getBoundingClientRect(), Se = te.getBoundingClientRect(), Re = Se.left / v, Te = oe.left / v, ze = Se.top / v, Xe = oe.top / v;
      let qe;
      if (c != null && c.calcDragPosition) {
        const K = Q;
        qe = c.calcDragPosition(
          K.clientX,
          K.clientY,
          K.clientX - Se.left,
          K.clientY - Se.top
        );
      } else
        qe = {
          left: Re - Te + ge.scrollLeft,
          top: ze - Xe + ge.scrollTop
        };
      if (re.current = qe, h > 0) {
        const K = Q;
        Je.current = {
          x: K.clientX,
          y: K.clientY
        }, Ue.current = !0, fe.current = !1, pe(!0);
        return;
      }
      pe(!0);
      const it = an(
        Y,
        qe.top,
        qe.left
      ), { x: lt, y: I } = ln(
        T,
        ye,
        it.x,
        it.y,
        je()
      );
      q(O, lt, I, {
        e: Q,
        node: te,
        newPosition: qe
      });
    },
    [
      q,
      v,
      Y,
      c,
      h,
      T,
      ye,
      je,
      O
    ]
  ), He = u.useCallback(
    (Q, { node: te, deltaX: ge, deltaY: oe }) => {
      if (!H || !ee) return;
      const Se = Q;
      if (Ue.current && !fe.current) {
        const lt = Se.clientX - Je.current.x, I = Se.clientY - Je.current.y;
        if (Math.hypot(lt, I) < h)
          return;
        if (fe.current = !0, Ue.current = !1, q) {
          const W = an(
            Y,
            re.current.top,
            re.current.left
          ), { x: se, y: ce } = ln(
            T,
            ye,
            W.x,
            W.y,
            je()
          );
          q(O, se, ce, {
            e: Q,
            node: te,
            newPosition: re.current
          });
        }
      }
      let Re = re.current.top + oe, Te = re.current.left + ge;
      if (p) {
        const { offsetParent: lt } = te;
        if (lt) {
          const I = lt.clientHeight - et(L, a, r[1]);
          Re = bn(Re, 0, I);
          const K = wt(Y), W = s - et(M, K, r[0]);
          Te = bn(Te, 0, W);
        }
      }
      const ze = { top: Re, left: Te };
      re.current = ze;
      const Xe = an(Y, Re, Te), { x: qe, y: it } = ln(
        T,
        ye,
        Xe.x,
        Xe.y,
        je()
      );
      H(O, qe, it, {
        e: Q,
        node: te,
        newPosition: ze
      });
    },
    [
      H,
      q,
      ee,
      h,
      p,
      L,
      a,
      r,
      Y,
      s,
      M,
      O,
      T,
      ye,
      je
    ]
  ), Ve = u.useCallback(
    (Q, { node: te }) => {
      if (!he || !ee) return;
      const ge = Ue.current;
      if (Ue.current = !1, fe.current = !1, Je.current = { x: 0, y: 0 }, ge) {
        pe(!1), re.current = { left: 0, top: 0 };
        return;
      }
      const { left: oe, top: Se } = re.current, Re = { top: Se, left: oe };
      pe(!1), re.current = { left: 0, top: 0 };
      const Te = an(Y, Se, oe), { x: ze, y: Xe } = ln(
        T,
        ye,
        Te.x,
        Te.y,
        je()
      );
      he(O, ze, Xe, {
        e: Q,
        node: te,
        newPosition: Re
      });
    },
    [
      he,
      ee,
      Y,
      T,
      ye,
      je,
      O
    ]
  );
  Le.current = ke, Ae.current = He;
  const d = u.useCallback(
    (Q, { node: te, size: ge, handle: oe }, Se, Re) => {
      const Te = Re === "onResizeStart" ? _ : Re === "onResize" ? Z : we;
      if (!Te) return;
      let ze;
      te ? ze = qu(
        oe,
        Se,
        ge,
        s
      ) : ze = {
        ...ge,
        top: Se.top,
        left: Se.left
      }, Me.current = ze;
      const Xe = Nu(
        Y,
        ze.width,
        ze.height
      ), { w: qe, h: it } = Iu(
        T,
        ye,
        Xe.w,
        Xe.h,
        oe,
        je()
      );
      Te(O, qe, it, {
        // react-resizable forwards react-draggable's callback event, which is
        // already a native MouseEvent/TouchEvent and has no `nativeEvent`.
        // Reading it unconditionally handed consumers `undefined` (#2264).
        // The drag handlers above pass the raw event for the same reason.
        e: Q.nativeEvent ?? Q,
        node: te,
        size: ze,
        handle: oe
      });
    },
    [
      _,
      Z,
      we,
      s,
      Y,
      O,
      T,
      ye,
      je
    ]
  ), D = u.useCallback(
    (Q, te) => {
      de(!0);
      const ge = on(Y, R, j, M, L), oe = {
        ...te,
        handle: te.handle
      };
      d(Q, oe, ge, "onResizeStart");
    },
    [d, Y, R, j, M, L]
  ), $ = u.useCallback(
    (Q, te) => {
      const ge = on(Y, R, j, M, L), oe = {
        ...te,
        handle: te.handle
      };
      d(Q, oe, ge, "onResize");
    },
    [d, Y, R, j, M, L]
  ), B = u.useCallback(
    (Q, te) => {
      de(!1), Me.current = { top: 0, left: 0, width: 0, height: 0 };
      const ge = on(Y, R, j, M, L), oe = {
        ...te,
        handle: te.handle
      };
      d(Q, oe, ge, "onResizeStop");
    },
    [d, Y, R, j, M, L]
  );
  u.useEffect(() => {
    var oe, Se;
    if (!b) return;
    const Q = me.current;
    if (!Q) return;
    const te = Fe.current || {
      left: 0,
      top: 0
    }, ge = ee && (b.left !== te.left || b.top !== te.top);
    if (ee) {
      if (ge) {
        const Re = b.left - re.current.left, Te = b.top - re.current.top, ze = {
          node: Q,
          deltaX: Re,
          deltaY: Te,
          lastX: re.current.left,
          lastY: re.current.top,
          x: b.left,
          y: b.top
        };
        (Se = Ae.current) == null || Se.call(
          Ae,
          b.e,
          ze
        );
      }
    } else {
      const Re = {
        node: Q,
        deltaX: b.left,
        deltaY: b.top,
        lastX: 0,
        lastY: 0,
        x: b.left,
        y: b.top
      };
      (oe = Le.current) == null || oe.call(
        Le,
        b.e,
        Re
      );
    }
    Fe.current = b;
  }, [b, ee, O]);
  const N = on(
    Y,
    R,
    j,
    M,
    L,
    ee ? re.current : null,
    Ce ? Me.current : null
  ), le = Ee.Children.only(t), G = wt(Y), ue = [
    et(F, G, r[0]),
    et(E, a, r[1])
  ], Be = [
    et(P, G, r[0]),
    et(S, a, r[1])
  ], $e = le.props, Qe = $e.className, at = $e.style;
  let Ke = Ee.cloneElement(le, {
    ref: me,
    className: ns("react-grid-item", Qe, y, {
      static: m,
      resizing: Ce,
      "react-draggable": l,
      "react-draggable-dragging": ee,
      dropping: !!b,
      cssTransforms: g
    }),
    style: {
      ...w,
      ...at,
      ...Oe(N)
    }
  });
  const Rt = k;
  return Ke = /* @__PURE__ */ o.jsx(
    Jc.Resizable,
    {
      draggableOpts: { disabled: !x },
      className: x ? void 0 : "react-resizable-hide",
      width: N.width,
      height: N.height,
      minConstraints: ue,
      maxConstraints: Be,
      onResizeStart: D,
      onResize: $,
      onResizeStop: B,
      transformScale: v,
      resizeHandles: J,
      handle: Rt,
      children: Ke
    }
  ), Ke = /* @__PURE__ */ o.jsx(
    Ct,
    {
      disabled: !l,
      onStart: ke,
      onDrag: He,
      onStop: Ve,
      handle: A,
      cancel: ".react-resizable-handle" + (z ? "," + z : ""),
      scale: v,
      nodeRef: me,
      children: Ke
    }
  ), Ke;
}
var rt = () => {
}, fr = "react-grid-layout", Ia = !1;
try {
  Ia = /firefox/i.test(navigator.userAgent);
} catch {
}
function Qc(e, t) {
  const n = Ee.Children.toArray(e), s = Ee.Children.toArray(t);
  if (n.length !== s.length) return !1;
  for (let r = 0; r < n.length; r++) {
    const i = n[r], a = s[r];
    if ((i == null ? void 0 : i.key) !== (a == null ? void 0 : a.key)) return !1;
  }
  return !0;
}
function hr(e, t, n, s) {
  const r = [], i = /* @__PURE__ */ new Set();
  Ee.Children.forEach(t, (f) => {
    if (!Ee.isValidElement(f) || f.key === null) return;
    const l = String(f.key);
    i.add(l);
    const x = e.find((p) => p.i === l);
    if (x)
      r.push(Bt(x));
    else {
      const m = f.props["data-grid"];
      m ? r.push({
        i: l,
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
        i: l,
        x: 0,
        y: fs(r),
        w: 1,
        h: 1
      });
    }
  });
  const a = Tu(r, { cols: n });
  return s.compact(a, n);
}
function ed(e) {
  const {
    // Required
    children: t,
    width: n,
    // Composable config interfaces
    gridConfig: s,
    dragConfig: r,
    resizeConfig: i,
    dropConfig: a,
    positionStrategy: f = Gu,
    compactor: l,
    constraints: x = va,
    // Layout data
    layout: p = [],
    droppingItem: m,
    // Container props
    autoSize: g = !0,
    className: C = "",
    style: v = {},
    innerRef: c,
    // Callbacks
    onLayoutChange: h = rt,
    onDragStart: b = rt,
    onDrag: y = rt,
    onDragStop: w = rt,
    onResizeStart: A = rt,
    onResize: z = rt,
    onResizeStop: R = rt,
    onDrop: j = rt,
    onDropDragOver: M = rt
  } = e, L = u.useMemo(
    () => ({ ...Zu, ...s }),
    [s]
  ), F = u.useMemo(
    () => ({ ...Ju, ...r }),
    [r]
  ), P = u.useMemo(
    () => ({ ...Qu, ...i }),
    [i]
  ), E = u.useMemo(
    () => ({ ...ec, ...a }),
    [a]
  ), { cols: S, rowHeight: O, maxRows: J, margin: k, containerPadding: T } = L, {
    enabled: V,
    bounded: ne,
    handle: q,
    cancel: H,
    threshold: he
  } = F, {
    enabled: _,
    handles: Z,
    handleComponent: we
  } = P, {
    enabled: ee,
    defaultItem: pe,
    onDragOver: Ce
  } = E, de = l ?? sc(), me = de.type, re = de.allowOverlap, Me = de.preventCollision ?? !1, Fe = u.useMemo(
    () => m ?? {
      i: "__dropping-elem__",
      ...pe
    },
    [m, pe]
  ), Ze = f.type === "transform", Le = f.scale, Ae = T ?? k, [Ue, Je] = u.useState(!1), [fe, Y] = u.useState(
    () => hr(p, t, S, de)
  ), [Ne, je] = u.useState(null), [ye, Oe] = u.useState(!1), [ke, He] = u.useState(
    null
  ), [Ve, d] = u.useState(), D = u.useRef(null), $ = u.useRef(null), B = u.useRef(null), N = u.useRef(0), le = u.useRef(fe), G = u.useRef(p), ue = u.useRef(t), Be = u.useRef(me), $e = u.useRef(fe);
  $e.current = fe, u.useEffect(() => {
    Je(!0), $t(fe, p) || h(fe);
  }, []), u.useEffect(() => {
    if (Ne || ke) return;
    const I = !$t(p, G.current), K = !Qc(t, ue.current), W = me !== Be.current;
    if (I || K || W) {
      const ce = hr(
        I ? p : fe,
        t,
        S,
        de
      );
      $t(ce, fe) || Y(ce);
    }
    G.current = p, ue.current = t, Be.current = me;
  }, [
    p,
    t,
    S,
    me,
    de,
    Ne,
    ke,
    fe
  ]), u.useEffect(() => {
    if (!Ne && !$t(fe, le.current)) {
      le.current = fe;
      const I = fe.filter((K) => K.i !== Fe.i);
      h(I);
    }
  }, [fe, Ne, h, Fe.i]);
  const Qe = u.useMemo(() => {
    if (!g) return;
    const I = fs(fe), K = Ae[1];
    return I * O + (I - 1) * k[1] + K * 2 + "px";
  }, [g, fe, O, k, Ae]), at = u.useCallback(
    (I, K, W, se) => {
      const ce = $e.current, ae = xt(ce, I);
      if (!ae) return;
      const be = {
        w: ae.w,
        h: ae.h,
        x: ae.x,
        y: ae.y,
        i: I
      };
      D.current = Bt(ae), B.current = ce, je(be), b(ce, ae, ae, null, se.e, se.node);
    },
    [b]
  ), Ke = u.useCallback(
    (I, K, W, se) => {
      const ce = $e.current, ae = D.current, be = xt(ce, I);
      if (!be) return;
      const Pe = {
        w: be.w,
        h: be.h,
        x: be.x,
        y: be.y,
        i: I
      }, xe = yt(
        ce,
        be,
        K,
        W,
        !0,
        Me,
        me,
        S,
        re
      );
      y(xe, ae, be, Pe, se.e, se.node), Y(de.compact(xe, S)), je(Pe);
    },
    [Me, me, S, re, de, y]
  ), Rt = u.useCallback(
    (I, K, W, se) => {
      if (!Ne) return;
      const ce = $e.current, ae = D.current, be = xt(ce, I);
      if (!be) return;
      const Pe = yt(
        ce,
        be,
        K,
        W,
        !0,
        Me,
        me,
        S,
        re
      ), xe = de.compact(Pe, S);
      w(xe, ae, be, null, se.e, se.node);
      const Ie = B.current;
      D.current = null, B.current = null, je(null), Y(xe), Ie && !$t(Ie, xe) && h(xe);
    },
    [
      Ne,
      Me,
      me,
      S,
      re,
      de,
      w,
      h
    ]
  ), Q = u.useCallback(
    (I, K, W, se) => {
      const ce = $e.current, ae = xt(ce, I);
      ae && ($.current = Bt(ae), B.current = ce, Oe(!0), A(ce, ae, ae, null, se.e, se.node));
    },
    [A]
  ), te = u.useCallback(
    (I, K, W, se) => {
      const ce = $e.current, ae = $.current, { handle: be } = se;
      let Pe = !1, xe, Ie;
      const [Ut, st] = Ou(ce, I, (ve) => (xe = ve.x, Ie = ve.y, ["sw", "w", "nw", "n", "ne"].includes(be) && (["sw", "nw", "w"].includes(be) && (xe = ve.x + (ve.w - K), K = ve.x !== xe && xe < 0 ? ve.w : K, xe = xe < 0 ? 0 : xe), ["ne", "n", "nw"].includes(be) && (Ie = ve.y + (ve.h - W), W = ve.y !== Ie && Ie < 0 ? ve.h : W, Ie = Ie < 0 ? 0 : Ie), Pe = !0), Me && !re && ma(ce, {
        ...ve,
        w: K,
        h: W,
        x: xe ?? ve.x,
        y: Ie ?? ve.y
      }).filter((Gt) => Gt.i !== ve.i).length > 0 && (Ie = ve.y, W = ve.h, xe = ve.x, K = ve.w, Pe = !1), ve.w = K, ve.h = W, ve));
      if (!st) return;
      let zt = Ut;
      Pe && xe !== void 0 && Ie !== void 0 && (zt = yt(
        Ut,
        st,
        xe,
        Ie,
        !0,
        Me,
        me,
        S,
        re
      ));
      const Kt = {
        w: st.w,
        h: st.h,
        x: st.x,
        y: st.y,
        i: I,
        static: !0
      };
      z(
        zt,
        ae,
        st,
        Kt,
        se.e,
        se.node
      ), Y(de.compact(zt, S)), je(Kt);
    },
    [Me, me, S, re, de, z]
  ), ge = u.useCallback(
    (I, K, W, se) => {
      const ce = $e.current, ae = $.current, be = xt(ce, I), Pe = de.compact(ce, S);
      R(
        Pe,
        ae,
        be ?? null,
        null,
        se.e,
        se.node
      );
      const xe = B.current;
      $.current = null, B.current = null, je(null), Oe(!1), Y(Pe), xe && !$t(xe, Pe) && h(Pe);
    },
    [S, de, R, h]
  ), oe = u.useCallback(() => {
    const I = $e.current;
    if (!I.some((se) => se.i === Fe.i)) {
      He(null), je(null), d(void 0);
      return;
    }
    const W = de.compact(
      I.filter((se) => se.i !== Fe.i),
      S
    );
    Y(W), He(null), je(null), d(void 0);
  }, [Fe.i, S, de]), Se = u.useCallback(
    (I) => {
      var Ds;
      if (I.preventDefault(), I.stopPropagation(), Ia && !((Ds = I.nativeEvent.target) != null && Ds.classList.contains(
        fr
      )))
        return !1;
      const K = Ce ? Ce(I.nativeEvent) : M(I);
      if (K === !1)
        return ke && oe(), !1;
      const {
        dragOffsetX: W = 0,
        dragOffsetY: se = 0,
        ...ce
      } = K ?? {}, ae = { ...Fe, ...ce }, be = I.currentTarget.getBoundingClientRect(), Pe = {
        cols: S,
        margin: k,
        maxRows: J,
        rowHeight: O,
        containerWidth: n,
        containerPadding: Ae
      }, xe = wt(Pe), Ie = et(
        ae.w,
        xe,
        k[0]
      ), Ut = et(
        ae.h,
        O,
        k[1]
      ), st = Ie / 2, zt = Ut / 2, Kt = I.clientX - be.left + W - st, ve = I.clientY - be.top + se - zt, Sn = Math.max(0, Kt), Gt = Math.max(0, ve), Zt = {
        left: Sn / Le,
        top: Gt / Le,
        e: I.nativeEvent
      };
      if (ke)
        Ve && (Ve.left !== Zt.left || Ve.top !== Zt.top) && d(Zt);
      else {
        const En = Pu(
          Pe,
          Gt,
          Sn,
          ae.w,
          ae.h
        );
        He(/* @__PURE__ */ o.jsx("div", {}, ae.i)), d(Zt);
        const Fa = $e.current.filter(
          (Ha) => Ha.i !== ae.i
        );
        Y([
          ...Fa,
          {
            ...ae,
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
      Ce,
      M,
      oe,
      Le,
      S,
      k,
      J,
      O,
      n,
      Ae
    ]
  ), Re = u.useCallback(
    (I) => {
      I.preventDefault(), I.stopPropagation(), N.current--, N.current < 0 && (N.current = 0), N.current === 0 && oe();
    },
    [oe]
  ), Te = u.useCallback((I) => {
    I.preventDefault(), I.stopPropagation(), N.current++;
  }, []), ze = u.useCallback(
    (I) => {
      I.preventDefault(), I.stopPropagation();
      const K = $e.current, W = K.find((se) => se.i === Fe.i);
      N.current = 0, oe(), j(K, W, I.nativeEvent);
    },
    [Fe.i, oe, j]
  ), Xe = u.useCallback(
    (I, K) => {
      if (!I || !I.key) return null;
      const W = xt(fe, String(I.key));
      if (!W) return null;
      const se = typeof W.isDraggable == "boolean" ? W.isDraggable : !W.static && V, ce = typeof W.isResizable == "boolean" ? W.isResizable : !W.static && _, ae = W.resizeHandles || [...Z], be = se && ne && W.isBounded !== !1, Pe = we;
      return /* @__PURE__ */ o.jsx(
        dr,
        {
          containerWidth: n,
          cols: S,
          margin: k,
          containerPadding: Ae,
          maxRows: J,
          rowHeight: O,
          cancel: H,
          handle: q,
          onDragStart: at,
          onDrag: Ke,
          onDragStop: Rt,
          onResizeStart: Q,
          onResize: te,
          onResizeStop: ge,
          isDraggable: se,
          isResizable: ce,
          isBounded: be,
          useCSSTransforms: Ze && Ue,
          usePercentages: !Ue,
          transformScale: Le,
          positionStrategy: f,
          dragThreshold: he,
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
          droppingPosition: K ? Ve : void 0,
          resizeHandles: ae,
          resizeHandle: Pe,
          constraints: x,
          layoutItem: W,
          layout: fe,
          children: I
        },
        W.i
      );
    },
    [
      fe,
      n,
      S,
      k,
      Ae,
      J,
      O,
      H,
      q,
      at,
      Ke,
      Rt,
      Q,
      te,
      ge,
      V,
      _,
      ne,
      Ze,
      Ue,
      Le,
      f,
      he,
      Ve,
      Z,
      we,
      x
    ]
  ), qe = () => Ne ? /* @__PURE__ */ o.jsx(
    dr,
    {
      w: Ne.w,
      h: Ne.h,
      x: Ne.x,
      y: Ne.y,
      i: Ne.i,
      className: `react-grid-placeholder ${ye ? "placeholder-resizing" : ""}`,
      containerWidth: n,
      cols: S,
      margin: k,
      containerPadding: Ae,
      maxRows: J,
      rowHeight: O,
      isDraggable: !1,
      isResizable: !1,
      isBounded: !1,
      useCSSTransforms: Ze,
      transformScale: Le,
      constraints: x,
      layout: fe,
      children: /* @__PURE__ */ o.jsx("div", {})
    }
  ) : null, it = ns(fr, C), lt = {
    height: Qe,
    ...v
  };
  return /* @__PURE__ */ o.jsxs(
    "div",
    {
      ref: c,
      className: it,
      style: lt,
      onDrop: ee ? ze : void 0,
      onDragLeave: ee ? Re : void 0,
      onDragEnter: ee ? Te : void 0,
      onDragOver: ee ? Se : void 0,
      children: [
        Ee.Children.map(t, (I) => Ee.isValidElement(I) ? Xe(I) : null),
        ee && ke && Xe(ke, !0),
        qe()
      ]
    }
  );
}
function td({
  width: e,
  cols: t,
  rowHeight: n,
  margin: s = [10, 10],
  containerPadding: r,
  rows: i = 10,
  height: a,
  color: f = "#e0e0e0",
  borderRadius: l = 4,
  className: x,
  style: p
}) {
  const m = u.useMemo(
    () => Ru({
      width: e,
      cols: t,
      rowHeight: n,
      margin: s,
      containerPadding: r
    }),
    [e, t, n, s, r]
  ), g = u.useMemo(() => i !== "auto" ? i : a ? Math.ceil(
    (a - (r ?? s)[1] * 2 + s[1]) / (n + s[1])
  ) : 10, [i, a, n, s, r]), C = u.useMemo(() => (r ?? s)[1] * 2 + g * n + (g - 1) * s[1], [g, n, s, r]), v = u.useMemo(() => {
    const c = [], { cellWidth: h, cellHeight: b, offsetX: y, offsetY: w, gapX: A, gapY: z } = m;
    for (let R = 0; R < g; R++)
      for (let j = 0; j < t; j++) {
        const M = y + j * (h + A), L = w + R * (b + z);
        c.push(
          /* @__PURE__ */ o.jsx(
            "rect",
            {
              x: M,
              y: L,
              width: h,
              height: b,
              rx: l,
              ry: l,
              fill: f
            },
            `${R}-${j}`
          )
        );
      }
    return c;
  }, [m, g, t, l, f]);
  return /* @__PURE__ */ o.jsx(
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
function nd(e, t) {
  return {
    type: null,
    allowOverlap: !1,
    compact(n, s) {
      const r = e(), i = t(), a = n.map((f) => {
        const l = r && f.i !== r ? i.get(f.i) : void 0;
        return l ? { ...f, x: l.x, y: l.y } : { ...f };
      });
      return Ki(a, s, r ?? void 0);
    }
  };
}
const fn = 148, ft = 12, _a = (e, t) => e.reduce((n, s) => Math.max(n, s.y + Ht(s.size, t).h), 0);
function sd(e) {
  const { placements: t, cols: n, isEditing: s, renderCard: r } = e;
  if (s) return /* @__PURE__ */ o.jsx(rd, { ...e });
  const i = {
    gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
    gridTemplateRows: `repeat(${_a(t, n)}, ${fn}px)`,
    gap: ft
  };
  return /* @__PURE__ */ o.jsx("div", { className: "grid", style: i, children: Ar(t).map((a) => {
    const f = Ht(a.size, n);
    return /* @__PURE__ */ o.jsx("div", { className: "min-w-0", style: { gridColumn: `${a.x + 1} / span ${f.w}`, gridRow: `${a.y + 1} / span ${f.h}` }, children: r(a) }, a.i);
  }) });
}
function rd({ placements: e, cols: t, allowedSizes: n, onChange: s, renderCard: r }) {
  var z;
  const { setDragActive: i } = Nt(), a = zi("(pointer: fine)"), { width: f, containerRef: l, mounted: x } = Dc({ measureBeforeMount: !0 }), p = x && ((z = l.current) == null ? void 0 : z.currentCSSZoom) || 1, m = u.useMemo(() => p !== 1 ? Ku(p) : void 0, [p]), g = u.useRef(null), C = u.useRef(/* @__PURE__ */ new Map());
  C.current = new Map(e.map((R) => [R.i, { x: R.x, y: R.y }]));
  const v = u.useMemo(
    () => nd(
      () => g.current,
      () => C.current
    ),
    []
  );
  u.useEffect(() => () => i == null ? void 0 : i(!1), [i]);
  const c = (R, j, M) => {
    g.current = (M == null ? void 0 : M.i) ?? null;
  }, h = () => {
    g.current = null;
  }, b = u.useMemo(
    () => [
      ba,
      xa,
      {
        name: "snapToAllowedSize",
        constrainSize: (R, j, M, L, F) => Ht(js(j, M, n(R.i), F.cols), F.cols)
      }
    ],
    [n]
  ), y = u.useMemo(
    () => e.map((R) => ({ i: R.i, x: R.x, y: R.y, ...Ht(R.size, t), isResizable: n(R.i).length > 1 })),
    [e, t, n]
  ), w = (R) => {
    let j = R.length !== e.length, M = !1;
    const L = R.map((F) => {
      const P = n(F.i), E = Gi(F.w, F.h, P, t) ?? js(F.w, F.h, P, t), S = Ht(E, t);
      (S.w !== F.w || S.h !== F.h) && (M = !0);
      const O = e.find((J) => J.i === F.i);
      return (!O || O.x !== F.x || O.y !== F.y || O.size !== E) && (j = !0), { i: F.i, x: F.x, y: F.y, size: E };
    });
    if (M) {
      const F = L.reduce((P, E) => Or(P, E.i, E.size, t), L);
      s(F);
    } else j && s(L);
  }, A = _a(e, t) + 1;
  return (
    // One spare row of cells shows where a card can be dropped below the others.
    /* @__PURE__ */ o.jsx("div", { ref: l, className: "pro-rgl relative min-w-0", style: { minHeight: A * fn + (A - 1) * ft }, children: x ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsx(
        td,
        {
          width: f,
          cols: t,
          rowHeight: fn,
          margin: [ft, ft],
          containerPadding: [0, 0],
          rows: A,
          color: "color-mix(in oklab, var(--accent) 7%, transparent)",
          borderRadius: 20,
          className: "pointer-events-none absolute inset-0"
        }
      ),
      /* @__PURE__ */ o.jsx(
        ed,
        {
          width: f,
          layout: y,
          gridConfig: { cols: t, rowHeight: fn, margin: [ft, ft], containerPadding: [0, 0] },
          dragConfig: { enabled: !0, handle: ".pro-drag-handle", threshold: 4 },
          positionStrategy: m,
          resizeConfig: {
            enabled: a,
            handles: ["se"],
            handleComponent: (R, j) => /* @__PURE__ */ o.jsx("span", { ref: j, className: "pro-rgl-handle", "aria-hidden": "true" })
          },
          constraints: b,
          compactor: v,
          onDragStart: c,
          onDragStop: h,
          onResizeStart: c,
          onResizeStop: h,
          onLayoutChange: w,
          children: e.map((R) => /* @__PURE__ */ o.jsx("div", { children: r(R) }, R.i))
        }
      )
    ] }) : null })
  );
}
function od({ widgets: e, api: t, cols: n, onlySection: s, sideBySide: r = !0, onOpenSection: i, onRenameSection: a }) {
  var F, P;
  const f = Pr(), { currentUser: l } = Nt(), x = Ye(ts((E) => E.resolvedEntities)), p = Ye((E) => E.resolvedAreas), m = Yt((E) => E.byId), g = u.useMemo(() => new Map(e.map((E) => [E.id, E])), [e]), C = u.useCallback((E) => {
    var S;
    return ((S = g.get(E)) == null ? void 0 : S.sizes) ?? ["s", "w", "t", "l"];
  }, [g]), { layout: v, isEditing: c, update: h } = t, [b, y] = u.useState(null), w = u.useMemo(
    () => ({
      open: (E) => f(E),
      setSize: (E, S, O, J) => h((k) => kn(k, E, Or(k.items[E] ?? [], S, O, J))),
      move: (E, S, O, J) => h((k) => kn(k, E, Ji(k.items[E] ?? [], S, O, J))),
      hide: (E, S) => h((O) => ss(O, E, S)),
      setDesign: (E, S) => h((O) => Tr(O, E, S)),
      moveToSection: (E, S, O) => h((J) => Zi(J, E, S, O, n, e)),
      editVisibility: (E, S) => y({ scope: "card", id: E, label: S })
    }),
    [f, h, n, e]
  ), A = u.useCallback(
    (E, S) => h((O) => Qi(O, E, S, yn[t.device])),
    [h, t.device]
  ), z = u.useMemo(
    () => v.sectionOrder.filter((E) => (v.items[E] ?? []).some((S) => !v.hidden.includes(S.i)) || Et(v, E)).map((E) => ({ id: E, title: ht(v, E) })),
    [v]
  ), j = (c ? Ir(v) : _r(v)).map((E) => ({ ...E, items: E.items.filter((S) => g.has(S.i) || mn(S.i)) })).filter((E) => {
    if (!c && E.items.length === 0) return !1;
    const S = kt(v, E.section);
    return !c && (S === "hidden" || !s && S === "tab_only") ? !1 : !s || E.section === s;
  }), M = c ? j : Nr(
    j,
    { sectionRules: v.sectionRules, cardRules: v.cardRules },
    {
      entities: x,
      device: t.device,
      user: l ? { id: l.id, isAdmin: l.isAdmin } : null,
      widgetStatuses: m,
      resolvedAreas: p
    }
  ), L = (b == null ? void 0 : b.scope) === "section" ? ((F = v.sectionRules) == null ? void 0 : F[b.id]) ?? [] : (b == null ? void 0 : b.scope) === "card" ? ((P = v.cardRules) == null ? void 0 : P[b.id]) ?? [] : [];
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    /* @__PURE__ */ o.jsx("div", { className: "grid w-full", style: { gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, rowGap: ft * 2, columnGap: ft, gridAutoFlow: "row dense" }, children: M.map(({ section: E, items: S }, O) => {
      var ne, q;
      const J = c || !r || s ? n : el(S, n), k = Ar(S).map((H) => H.i), T = Et(v, E), V = ht(v, E);
      return /* @__PURE__ */ o.jsx(
        gu,
        {
          id: E,
          title: V,
          count: S.length,
          span: J,
          isEditing: c,
          isCollapsed: !s && v.collapsed.includes(E),
          isFirst: O === 0,
          isLast: O === M.length - 1,
          visibility: kt(v, E),
          isCustom: T,
          hasVisibilityRules: !!((q = (ne = v.sectionRules) == null ? void 0 : ne[E]) != null && q.length),
          onToggleCollapsed: () => t.toggleCollapsed(E),
          onMove: (H) => h((he) => tl(he, E, H)),
          onSetVisibility: (H) => h((he) => Fr(he, E, H)),
          onEditVisibility: () => y({ scope: "section", id: E, label: `${V} section` }),
          onRename: T && a ? () => a(E) : void 0,
          onDelete: T ? () => h((H) => Lr(H, E, e, n)) : void 0,
          onOpenTab: !c && !s && i ? () => i(E) : void 0,
          children: S.length === 0 && c ? /* @__PURE__ */ o.jsx("div", { className: "flex min-h-24 items-center justify-center rounded-2xl border border-dashed border-[color-mix(in_srgb,currentColor_18%,transparent)] p-4 text-center text-xs text-muted", children: "Empty section — use “Add widgets” or a card’s “⋯” menu to place cards here." }) : /* @__PURE__ */ o.jsx(
            sd,
            {
              placements: S,
              cols: J,
              isEditing: c,
              allowedSizes: C,
              onChange: (H) => h((he) => kn(he, E, H)),
              renderCard: (H) => {
                var we, ee, pe;
                const he = k.indexOf(H.i), _ = !!((ee = (we = v.cardRules) == null ? void 0 : we[H.i]) != null && ee.length);
                if (mn(H.i))
                  return /* @__PURE__ */ o.jsx(
                    Bu,
                    {
                      cardId: H.i,
                      section: E,
                      sections: z,
                      size: H.size,
                      span: J,
                      isEditing: c,
                      canMoveEarlier: he > 0,
                      canMoveLater: he < k.length - 1,
                      onSetSize: w.setSize,
                      onMove: w.move,
                      onMoveToSection: w.moveToSection,
                      onRemove: A,
                      hasVisibilityRules: _,
                      onEditVisibility: w.editVisibility
                    }
                  );
                const Z = g.get(H.i);
                return Z ? /* @__PURE__ */ o.jsx(
                  Du,
                  {
                    widget: Z,
                    section: E,
                    sections: z,
                    span: J,
                    size: H.size,
                    isEditing: c,
                    canMoveEarlier: he > 0,
                    canMoveLater: he < k.length - 1,
                    design: (pe = v.styles) == null ? void 0 : pe[Z.id],
                    hasVisibilityRules: _,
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
    /* @__PURE__ */ o.jsx(
      gl,
      {
        isOpen: !!b,
        onOpenChange: (E) => !E && y(null),
        page: "overview",
        targetLabel: (b == null ? void 0 : b.label) ?? "",
        rules: L,
        onSave: (E) => {
          b && (b.scope === "section" ? h((S) => ({ ...S, sectionRules: $s(S.sectionRules, b.id, E) })) : h((S) => ({ ...S, cardRules: $s(S.cardRules, b.id, E) })));
        }
      }
    )
  ] });
}
const ad = {
  danger: "bg-[hsl(0_100%_96%)] text-[hsl(0_70%_38%)] ring-[hsl(0_80%_85%)] dark:bg-[hsl(0_60%_18%)] dark:text-[hsl(0_100%_85%)] dark:ring-[hsl(0_60%_30%)]",
  warning: "bg-[hsl(42_100%_94%)] text-[hsl(30_80%_30%)] ring-[hsl(40_90%_80%)] dark:bg-[hsl(38_55%_18%)] dark:text-[hsl(42_100%_75%)] dark:ring-[hsl(38_50%_30%)]"
};
function id({ pills: e, byId: t, onActivate: n }) {
  return e.length === 0 ? null : /* @__PURE__ */ o.jsx(
    Ls,
    {
      "aria-label": "Needs attention",
      onAction: (s) => {
        const r = e.find((i) => i.widgetId === s);
        r && n(r);
      },
      children: /* @__PURE__ */ o.jsx(Ls.List, { className: "flex flex-wrap items-center gap-2", children: e.map((s) => {
        const r = t.get(s.widgetId);
        return /* @__PURE__ */ o.jsxs(
          ru,
          {
            id: s.widgetId,
            textValue: `${s.label}. ${r != null && r.Sheet ? "Open details" : "Show section"}`,
            className: nt("min-h-9 gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition-[filter] hover:brightness-95", ad[s.tone]),
            children: [
              /* @__PURE__ */ o.jsx(U, { icon: s.tone === "danger" ? Ss : (r == null ? void 0 : r.icon) ?? Ss, size: 15, className: "shrink-0" }),
              s.label
            ]
          },
          s.widgetId
        );
      }) })
    }
  );
}
const ld = {
  all: Wn,
  lights: Li,
  switches: _i,
  energy: Ii,
  security: Ti,
  cameras: Oi,
  climate: Ai,
  openings: Mi,
  media: Rl,
  vacuums: Nl
};
function ud(e) {
  if (e === "all") return Wn;
  if (e === "rooms") return Er;
  if (e === "people") return Fi;
  const t = nl(e);
  return ld[t] ?? Wn;
}
function cd({ tabs: e, value: t, onChange: n }) {
  const s = u.useMemo(
    () => e.map((r) => ({
      id: r.id,
      title: r.label,
      icon: ud(r.id),
      // A tab with something wrong but nothing to count still gets a dot of colour.
      badge: r.count > 0 ? String(r.count) : r.tone ? "!" : void 0,
      badgeTone: r.tone ?? "default",
      ariaLabel: [r.label, r.count > 0 ? String(r.count) : null, r.tone === "danger" ? "needs attention now" : r.tone === "warning" ? "needs attention" : null].filter(Boolean).join(", ")
    })),
    [e]
  );
  return /* @__PURE__ */ o.jsx(Pl, { items: s, value: t, onChange: (r) => n(r), label: "Overview sections", mobileIconOnlyInactive: !0, badges: "always", className: "w-full" });
}
const dd = u.memo(function({
  sections: t,
  sectionLabels: n,
  byId: s,
  isEditing: r,
  isDemo: i,
  watches: a,
  showAttentionPills: f = !0,
  showTabs: l = !0,
  toolbar: x,
  tab: p,
  onSelectTab: m,
  onActivate: g
}) {
  const C = Yt((y) => y.byId), v = u.useMemo(() => du(t, C, n), [t, C, n]), c = u.useMemo(() => fu(t, C), [t, C]);
  if (r) return null;
  const h = f && (c.length > 0 || a) || i, b = l && t.length > 1;
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    h ? /* @__PURE__ */ o.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-2", children: [
      f ? /* @__PURE__ */ o.jsx(id, { pills: c, byId: s, onActivate: g }) : null,
      f && c.length === 0 && a ? /* @__PURE__ */ o.jsxs("p", { className: "flex items-center gap-1.5 text-xs font-medium text-muted", children: [
        /* @__PURE__ */ o.jsx(U, { icon: hn, size: 15, className: "text-success" }),
        "Nothing needs attention"
      ] }) : null,
      i ? /* @__PURE__ */ o.jsxs("p", { className: "flex items-center gap-1.5 text-xs text-muted sm:ml-auto", children: [
        /* @__PURE__ */ o.jsx(U, { icon: Hi, size: 14 }),
        "Demo home: changes stay on this screen"
      ] }) : null
    ] }) : null,
    b || x ? /* @__PURE__ */ o.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ o.jsx("div", { className: "min-w-0 flex-1", children: b ? /* @__PURE__ */ o.jsx(cd, { tabs: v, value: p, onChange: m }) : null }),
      x ? /* @__PURE__ */ o.jsx("div", { className: "shrink-0", children: x }) : null
    ] }) : null
  ] });
});
function fd({ widget: e }) {
  return da(e, e.useModel()), null;
}
function hd({ widgets: e }) {
  return /* @__PURE__ */ o.jsx(o.Fragment, { children: e.filter((t) => t.count || t.attention).map((t) => /* @__PURE__ */ o.jsx(fd, { widget: t }, t.id)) });
}
function pd({ isEditing: e, onAdd: t, onRestore: n }) {
  return /* @__PURE__ */ o.jsxs("section", { "aria-label": "No widgets", className: "pro-surface flex flex-col items-center gap-3 px-6 py-12 text-center", children: [
    /* @__PURE__ */ o.jsx("span", { className: "pro-soft grid size-12 place-items-center rounded-2xl", children: /* @__PURE__ */ o.jsx(U, { icon: ou, size: 24 }) }),
    /* @__PURE__ */ o.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ o.jsx("h2", { className: "text-base font-semibold", children: "Nothing on your Overview" }),
      /* @__PURE__ */ o.jsx("p", { className: "max-w-sm text-sm text-muted", children: e ? "Add the widgets or entities you want here, then Save." : "Every widget is hidden. Add some back, or start again from the default layout." })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "primary", onPress: t, children: [
        /* @__PURE__ */ o.jsx(U, { icon: Dt, size: 15 }),
        "Add widgets"
      ] }),
      e ? null : /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "tertiary", onPress: n, children: [
        /* @__PURE__ */ o.jsx(U, { icon: sl, size: 15 }),
        "Restore default layout"
      ] })
    ] })
  ] });
}
function md({ widgets: e, api: t, cols: n, onAddWidgets: s, onRenameSection: r, toolbar: i }) {
  var S, O, J;
  const a = Pr(), [f, l] = uu(), { currentUser: x } = Nt(), p = Ye(ts((k) => k.resolvedEntities)), m = Ye((k) => k.resolvedAreas), g = Yt((k) => k.byId), C = u.useMemo(() => new Map(e.map((k) => [k.id, k])), [e]), v = Wi.isDemo(), c = u.useMemo(
    () => _r(t.layout).map((k) => ({ ...k, items: k.items.filter((T) => C.has(T.i) || mn(T.i)) })).filter((k) => k.items.length > 0 && kt(t.layout, k.section) !== "hidden"),
    [t.layout, C]
  ), h = u.useMemo(
    () => t.isEditing ? c : Nr(
      c,
      { sectionRules: t.layout.sectionRules, cardRules: t.layout.cardRules },
      {
        entities: p,
        device: t.device,
        user: x ? { id: x.id, isAdmin: x.isAdmin } : null,
        widgetStatuses: g,
        resolvedAreas: m
      }
    ),
    [t.isEditing, c, t.layout.sectionRules, t.layout.cardRules, p, t.device, x, g, m]
  ), b = u.useMemo(() => {
    const k = {};
    for (const T of t.layout.sectionOrder)
      k[T] = ht(t.layout, T);
    return k;
  }, [t.layout]), y = u.useMemo(
    () => Ir(t.layout).map((k) => ({
      ...k,
      items: k.items.filter((T) => C.has(T.i) || mn(T.i))
    })),
    [t.layout, C]
  ), w = u.useMemo(
    () => h.flatMap((k) => k.items.map((T) => C.get(T.i)).filter((T) => !!T)),
    [h, C]
  ), A = (S = t.layout.header) != null && S.defaultTab && t.layout.header.defaultTab !== "all" ? t.layout.header.defaultTab : null, z = t.isEditing ? "all" : hu(f ?? A, h), R = w.some((k) => k.attention), j = t.layout.collapsed, M = u.useMemo(() => {
    const k = /* @__PURE__ */ new Set();
    for (const ne of h) {
      const q = kt(t.layout, ne.section);
      if (!(z === "all" && q === "tab_only") && pu(ne.section, z, j))
        for (const H of ne.items)
          C.has(H.i) && k.add(H.i);
    }
    const T = [], V = /* @__PURE__ */ new Set();
    for (const ne of c)
      for (const q of ne.items) {
        if (k.has(q.i) || V.has(q.i)) continue;
        const H = C.get(q.i);
        H && (V.add(q.i), T.push(H));
      }
    return T;
  }, [c, h, t.layout, z, j, C]), L = u.useCallback(
    (k) => {
      var T;
      (T = C.get(k.widgetId)) != null && T.Sheet ? a(k.widgetId) : l(k.section);
    },
    [C, a, l]
  ), F = () => {
    t.isEditing || t.begin(), s();
  }, P = () => {
    t.begin(), t.resetToDefault();
  }, E = t.isEditing ? y.length > 0 : h.length > 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ o.jsx(hd, { widgets: M }),
    /* @__PURE__ */ o.jsx(
      dd,
      {
        sections: h,
        sectionLabels: b,
        byId: C,
        isEditing: t.isEditing,
        isDemo: v,
        watches: R,
        showAttentionPills: ((O = t.layout.header) == null ? void 0 : O.showAttentionPills) ?? !0,
        showTabs: ((J = t.layout.header) == null ? void 0 : J.showTabs) ?? !0,
        toolbar: i,
        tab: z,
        onSelectTab: l,
        onActivate: L
      }
    ),
    E ? /* @__PURE__ */ o.jsx(
      od,
      {
        widgets: e,
        api: t,
        cols: n,
        onlySection: z === "all" ? void 0 : z,
        onOpenSection: l,
        onRenameSection: r
      }
    ) : /* @__PURE__ */ o.jsx(pd, { isEditing: t.isEditing, onAdd: F, onRestore: P })
  ] });
}
function gd({ widget: e, itemId: t, onClose: n }) {
  const s = e.useModel(), r = e.Sheet;
  return r ? /* @__PURE__ */ o.jsx(u.Suspense, { fallback: null, children: /* @__PURE__ */ o.jsx(r, { model: s, itemId: t ?? void 0, onClose: n }) }) : null;
}
function bd() {
  const { sheet: e, itemId: t, close: n } = Rr(), s = e ? zl.get(e) : void 0;
  return s != null && s.Sheet ? /* @__PURE__ */ o.jsx(Dn, { variant: "silent", label: `${s.title} sheet`, resetKeys: [s.id, t], children: /* @__PURE__ */ o.jsx(gd, { widget: s, itemId: t, onClose: n }, s.id) }) : null;
}
const xd = [
  { id: "all_and_tab", label: "All + Tab" },
  { id: "tab_only", label: "Tab only" },
  { id: "hidden", label: "Hidden" }
];
function vd({
  isOpen: e,
  onOpenChange: t,
  layout: n,
  device: s,
  widgets: r,
  renameTargetId: i,
  onClearRenameTarget: a,
  onUpdateLayout: f
}) {
  var A, z, R;
  const [l, x] = u.useState(""), [p, m] = u.useState(""), g = yn[s];
  u.useEffect(() => {
    i && m(ht(n, i));
  }, [i, n]);
  const C = () => {
    const j = l.trim();
    j && (f((M) => ol(M, j).layout), x(""));
  }, v = () => {
    if (!i) return;
    const j = p.trim();
    j && f((M) => rl(M, i, j)), a == null || a();
  }, c = n.sectionOrder.filter(
    (j) => kt(n, j) !== "hidden" && ((n.items[j] ?? []).some((M) => !n.hidden.includes(M.i)) || Et(n, j))
  ), h = [
    { id: "all", label: "All" },
    ...c.map((j) => ({ id: j, label: ht(n, j) }))
  ], b = ((A = n.header) == null ? void 0 : A.showAttentionPills) ?? !0, y = ((z = n.header) == null ? void 0 : z.showTabs) ?? !0, w = (R = n.header) != null && R.defaultTab && h.some((j) => {
    var M;
    return j.id === ((M = n.header) == null ? void 0 : M.defaultTab);
  }) ? n.header.defaultTab : "all";
  return /* @__PURE__ */ o.jsx(
    Sr,
    {
      isOpen: e,
      onOpenChange: (j) => {
        j || a == null || a(), t(j);
      },
      title: "Sections & header",
      subtitle: "Applies to draft — tap Save to keep",
      icon: zr,
      page: "overview",
      size: "lg",
      children: /* @__PURE__ */ o.jsxs("div", { className: "flex flex-col gap-5", children: [
        i && Et(n, i) ? /* @__PURE__ */ o.jsxs("section", { "aria-label": "Rename section", className: "flex flex-col gap-2 rounded-2xl bg-default/40 p-3", children: [
          /* @__PURE__ */ o.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Rename custom section" }),
          /* @__PURE__ */ o.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ o.jsx(Fn, { "aria-label": "Section name", value: p, onChange: m, className: "min-w-0 flex-1", children: /* @__PURE__ */ o.jsx(vt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ o.jsx(
              vt.Input,
              {
                placeholder: "Section name",
                onKeyDown: (j) => {
                  j.key === "Enter" && v();
                }
              }
            ) }) }),
            /* @__PURE__ */ o.jsx(De, { size: "sm", variant: "primary", onPress: v, className: "h-10 px-3 text-xs", children: "Rename" })
          ] })
        ] }) : null,
        /* @__PURE__ */ o.jsxs("section", { "aria-label": "Create custom section", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ o.jsx("h3", { className: "text-xs font-semibold text-muted", children: "New custom section" }),
          /* @__PURE__ */ o.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ o.jsx(Fn, { "aria-label": "New section title", value: l, onChange: x, className: "min-w-0 flex-1", children: /* @__PURE__ */ o.jsx(vt, { fullWidth: !0, variant: "secondary", children: /* @__PURE__ */ o.jsx(
              vt.Input,
              {
                placeholder: "e.g. Quick Controls, Downstairs, Morning…",
                onKeyDown: (j) => {
                  j.key === "Enter" && C();
                }
              }
            ) }) }),
            /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "secondary", onPress: C, isDisabled: !l.trim(), className: "h-10 gap-1 px-3 text-xs", children: [
              /* @__PURE__ */ o.jsx(U, { icon: Dt, size: 14 }),
              "Add"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("section", { "aria-label": "Header & horizontal tabs", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ o.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Header & tabs" }),
          /* @__PURE__ */ o.jsxs("div", { className: "flex min-h-10 items-center justify-between gap-2", children: [
            /* @__PURE__ */ o.jsx("span", { className: "text-sm", children: "Show Attention Pills" }),
            /* @__PURE__ */ o.jsx(
              ct,
              {
                size: "sm",
                isSelected: b,
                onChange: () => f((j) => Bn(j, { showAttentionPills: !b })),
                "aria-label": "Show Attention Pills",
                children: /* @__PURE__ */ o.jsx(ct.Content, { children: /* @__PURE__ */ o.jsx(ct.Control, { children: /* @__PURE__ */ o.jsx(ct.Thumb, {}) }) })
              }
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "flex min-h-10 items-center justify-between gap-2", children: [
            /* @__PURE__ */ o.jsx("span", { className: "text-sm", children: "Show horizontal section tabs" }),
            /* @__PURE__ */ o.jsx(
              ct,
              {
                size: "sm",
                isSelected: y,
                onChange: () => f((j) => Bn(j, { showTabs: !y })),
                "aria-label": "Show horizontal section tabs",
                children: /* @__PURE__ */ o.jsx(ct.Content, { children: /* @__PURE__ */ o.jsx(ct.Control, { children: /* @__PURE__ */ o.jsx(ct.Thumb, {}) }) })
              }
            )
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "flex flex-col gap-1.5 pt-1", children: [
            /* @__PURE__ */ o.jsx("span", { className: "text-xs text-muted", children: "Default landing tab" }),
            /* @__PURE__ */ o.jsx(
              Ln,
              {
                label: "Default landing tab",
                value: w,
                onChange: (j) => f((M) => Bn(M, { defaultTab: j })),
                options: h
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("section", { "aria-label": "Section visibility", className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ o.jsx("h3", { className: "text-xs font-semibold text-muted", children: "Section visibility" }),
          n.sectionOrder.map((j) => {
            const M = Et(n, j), L = kt(n, j);
            if ((n.items[j] ?? []).filter((E) => !n.hidden.includes(E.i)).length === 0 && !M) return null;
            const P = ht(n, j);
            return /* @__PURE__ */ o.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 rounded-xl bg-default/40 px-3 py-2", children: [
              /* @__PURE__ */ o.jsxs("span", { className: "min-w-0 flex-1 truncate text-sm font-medium", children: [
                P,
                M ? /* @__PURE__ */ o.jsx("span", { className: "ml-1.5 text-xs font-normal text-muted", children: "(custom)" }) : null
              ] }),
              /* @__PURE__ */ o.jsx(
                Ln,
                {
                  label: `${P} visibility`,
                  value: L,
                  onChange: (E) => f((S) => Fr(S, j, E)),
                  options: xd
                }
              ),
              M ? /* @__PURE__ */ o.jsx(
                De,
                {
                  isIconOnly: !0,
                  size: "sm",
                  variant: "ghost",
                  "aria-label": `Delete ${P}`,
                  onPress: () => f((E) => Lr(E, j, r, g)),
                  className: "size-8 min-w-0 text-danger",
                  children: /* @__PURE__ */ o.jsx(U, { icon: Vr, size: 15 })
                }
              ) : null
            ] }, j);
          })
        ] })
      ] })
    }
  );
}
const pr = ["card", "chart", "list", "grid"];
function yd({ api: e, device: t, renameTargetId: n, onClearRenameTarget: s }) {
  const r = e.layout, i = yn[t], a = new Map(Vn.map((p) => [p.id, p])), f = r.sectionOrder.map((p) => ({ sec: p, title: ht(r, p), widgets: Wt.filter((m) => {
    var g;
    return (((g = r.sectionOverrides) == null ? void 0 : g[m.id]) ?? m.section) === p;
  }) })).filter((p) => p.widgets.length > 0), l = (p, m) => {
    const g = a.get(p);
    g && e.apply((C) => m ? rs(C, g, i) : ss(C, g, i));
  }, x = Wt.filter((p) => {
    var m;
    return (((m = p.designs) == null ? void 0 : m.length) ?? 0) > 1;
  });
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    e.isEditing ? null : /* @__PURE__ */ o.jsx(Cl, { onArrange: e.begin, label: "Arrange the Overview" }),
    /* @__PURE__ */ o.jsxs("section", { "aria-label": "Widgets", className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ o.jsxs("p", { className: "text-[13px] text-muted", children: [
        "Tap the eye to show or hide a widget on this ",
        t,
        ". Hidden widgets come back at the end of their section."
      ] }),
      f.map((p) => /* @__PURE__ */ o.jsxs("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ o.jsx("h3", { className: "px-1 text-xs font-semibold text-muted", children: p.title }),
        /* @__PURE__ */ o.jsx("div", { className: ks, children: p.widgets.map((m) => /* @__PURE__ */ o.jsx(Bs, { title: m.title, thumb: /* @__PURE__ */ o.jsx(Ps, { kind: "card", icon: m.icon, page: "overview" }), shown: !r.hidden.includes(m.id), onToggle: (g) => l(m.id, g) }, m.id)) })
      ] }, p.sec))
    ] }),
    x.map((p) => {
      var g, C;
      const m = (C = kr(p, (g = r.styles) == null ? void 0 : g[p.id])) == null ? void 0 : C.id;
      return /* @__PURE__ */ o.jsxs("section", { "aria-label": `${p.title} design`, className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ o.jsxs("h3", { className: "px-1 text-xs font-semibold text-muted", children: [
          p.title,
          " design"
        ] }),
        /* @__PURE__ */ o.jsx("div", { className: ks, children: p.designs.map((v, c) => /* @__PURE__ */ o.jsx(
          Bs,
          {
            title: v.name,
            sub: v.id === m ? "In use" : v.description,
            thumb: /* @__PURE__ */ o.jsx(Ps, { kind: pr[c % pr.length], icon: v.id === m ? hn : p.icon, page: "overview" }),
            onPress: () => e.apply((h) => Tr(h, p.id, v.id))
          },
          v.id
        )) })
      ] }, p.id);
    }),
    /* @__PURE__ */ o.jsx(
      vd,
      {
        isOpen: !0,
        onOpenChange: () => {
        },
        layout: r,
        device: t,
        widgets: Vn,
        renameTargetId: n,
        onClearRenameTarget: s,
        onUpdateLayout: e.apply
      }
    )
  ] });
}
const ot = jr((e) => ({
  device: null,
  draft: null,
  drafts: {},
  histories: {},
  begin: (t, n) => {
    const s = sn(n);
    e({
      device: t,
      draft: s.present,
      drafts: { [t]: s.present },
      histories: { [t]: s }
    });
  },
  switchDevice: (t, n) => e((s) => {
    if (!s.draft) return s;
    const i = s.histories[t] ?? sn(n);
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
    const s = n.histories[n.device] ?? sn(n.draft), r = Ms(s, t(n.draft));
    return r === s ? n : {
      draft: r.present,
      drafts: { ...n.drafts, [n.device]: r.present },
      histories: { ...n.histories, [n.device]: r }
    };
  }),
  replaceDrafts: (t) => e((n) => {
    if (!n.draft || !n.device) return n;
    const s = { ...n.histories }, r = { ...n.drafts };
    for (const [i, a] of Object.entries(t)) {
      if (!a) continue;
      const f = i, l = s[f] ?? sn(a), x = Ms(l, a);
      s[f] = x, r[f] = x.present;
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
    const s = xl(n);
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
    const s = bl(n);
    return s === n ? t : {
      draft: s.present,
      drafts: { ...t.drafts, [t.device]: s.present },
      histories: { ...t.histories, [t.device]: s }
    };
  }),
  end: () => e({ device: null, draft: null, drafts: {}, histories: {} })
})), La = (e) => `had.pro.overview.collapsed.${e}`;
function Dd(e) {
  try {
    const t = window.localStorage.getItem(La(e));
    if (!t) return null;
    const n = JSON.parse(t);
    return Array.isArray(n) ? n : null;
  } catch {
    return null;
  }
}
function wd(e, t) {
  try {
    window.localStorage.setItem(La(e), JSON.stringify(t));
  } catch {
  }
}
function Cd(e, t, n) {
  const { config: s } = Nt(), { effectivePrefs: r, saveScopedPrefs: i } = es(), [a, f] = u.useState(0), l = r.proOverviewLayout ?? {}, x = r.overviewMode === "auto" || r.overviewMode === "custom" ? r.overviewMode : l[t] ? "custom" : "auto", p = u.useCallback(
    (_) => (r.overviewMode === "auto" || r.overviewMode === "custom" ? r.overviewMode : l[_] ? "custom" : "auto") === "auto" && !l[_] ? Ns(e, _) : al({ ...s, preferences: r }, e, _, n),
    [s, r, l, e, n]
  ), m = u.useMemo(() => p(t), [p, t]), g = u.useMemo(() => {
    const _ = Dd(t);
    return _ ? { ...m, collapsed: _ } : m;
  }, [m, t, a]), C = ot((_) => _.device), v = ot((_) => _.draft), c = ot((_) => _.drafts), h = ot((_) => _.histories), { begin: b, switchDevice: y, update: w, replaceDrafts: A, undo: z, redo: R, end: j } = ot.getState(), M = v !== null && C === t, L = M ? v : g, F = M ? h[t] : void 0, P = vl(F), E = yl(F), S = u.useMemo(() => M ? Object.entries(c).some(([_, Z]) => Z ? JSON.stringify(Z) !== JSON.stringify(p(_)) : !1) : !1, [M, c, p]), O = u.useCallback(() => b(t, m), [b, t, m]), J = u.useCallback(
    (_) => {
      y(_, p(_));
    },
    [y, p]
  ), k = u.useCallback(
    (_) => {
      const Z = c[_] ?? p(_);
      w(() => il(Z, e, t));
    },
    [c, p, w, e, t]
  ), T = u.useCallback(() => {
    const _ = ot.getState().draft;
    if (!_) return;
    const Z = new Set(_.hidden), we = new Map(e.map((pe) => [pe.id, pe])), ee = { ...ot.getState().drafts, [t]: _ };
    for (const pe of ll) {
      if (pe === t) continue;
      let Ce = ee[pe] ? structuredClone(ee[pe]) : p(pe);
      const de = pe === "phone" ? 2 : pe === "tablet" ? 4 : 6;
      for (const me of e) {
        const re = Z.has(me.id), Me = Ce.hidden.includes(me.id);
        re && !Me ? Ce = ss(Ce, me, de) : !re && Me && (Ce = rs(Ce, me, de));
      }
      Ce = { ...Ce, hidden: Ce.hidden.filter((me) => we.has(me)) }, ee[pe] = Ce;
    }
    A(ee);
  }, [t, p, A, e]), V = u.useCallback(async () => {
    var ee;
    const _ = ot.getState(), Z = Object.keys(_.drafts).length > 0 ? _.drafts : _.draft && _.device ? { [_.device]: _.draft } : {}, we = { version: 1 };
    for (const [pe, Ce] of Object.entries(Z)) {
      if (!Ce) continue;
      const de = pe, me = Rs(Ce, e, de), re = zs(de, me);
      Object.assign(we, ((ee = re.preferences) == null ? void 0 : ee.proOverviewLayout) ?? {});
    }
    Object.keys(we).length > 1 && await i({ overviewMode: "custom", proOverviewLayout: we }, !0), j();
  }, [j, i, e]), ne = u.useCallback(
    (_) => {
      var we;
      if (M) return w(_);
      const Z = zs(t, Rs(_(m), e, t));
      i({ overviewMode: "custom", proOverviewLayout: { version: 1, ...((we = Z.preferences) == null ? void 0 : we.proOverviewLayout) ?? {} } }, !0);
    },
    [M, w, t, m, e, i]
  ), q = u.useCallback(
    () => w(() => Ns(e, t)),
    [t, w, e]
  ), H = u.useCallback(async () => {
    var Z;
    const _ = cl(t);
    await i(
      {
        overviewMode: "auto",
        proOverviewLayout: (Z = _.preferences) == null ? void 0 : Z.proOverviewLayout
      },
      !0
    ), j();
  }, [t, i, j]), he = u.useCallback(
    (_) => {
      if (M)
        w((Z) => ul(Z, _));
      else {
        const Z = g.collapsed, we = Z.includes(_) ? Z.filter((ee) => ee !== _) : [...Z, _];
        wd(t, we), f((ee) => ee + 1);
      }
    },
    [t, M, w, g.collapsed]
  );
  return {
    device: t,
    layout: L,
    mode: x,
    isEditing: M,
    isDirty: S,
    canUndo: P,
    canRedo: E,
    begin: O,
    switchEditingDevice: J,
    copyFromDevice: k,
    applyHiddenToAllDevices: T,
    update: w,
    apply: ne,
    undo: z,
    redo: R,
    cancel: j,
    save: V,
    resetToDefault: q,
    resetToAuto: H,
    toggleCollapsed: he
  };
}
function $d({ layout: e }) {
  const { sheet: t } = Rr();
  return Vi(e.items, t) ? /* @__PURE__ */ o.jsx(Al, {}) : null;
}
const Sd = { phone: 430, tablet: 1024, desktop: void 0 };
function Vd() {
  const { device: e, detected: t, pinned: n, setPinned: s } = Mr(), i = ot((y) => y.device) ?? e, a = Cd(Vn, i, Ml), { scope: f } = es(), l = Dl((y) => y.setEditingPage), x = yn[i], [p, m] = u.useState(!1), [g, C] = u.useState(null), v = u.useMemo(() => a.layout.hidden.filter((y) => Wt.some((w) => w.id === y)).length, [a.layout.hidden]), c = u.useMemo(() => dl(a.layout), [a.layout]), h = u.useMemo(
    () => a.layout.sectionOrder.filter((y) => (a.layout.items[y] ?? []).some((w) => !a.layout.hidden.includes(w.i)) || Et(a.layout, y)).map((y) => ({ id: y, title: ht(a.layout, y) })),
    [a.layout]
  );
  u.useEffect(() => {
    l(a.isEditing ? "overview" : null);
  }, [a.isEditing, l]), u.useEffect(() => () => l(null), [l]), u.useEffect(() => {
    if (!a.isDirty) return;
    const y = (w) => w.preventDefault();
    return window.addEventListener("beforeunload", y), () => window.removeEventListener("beforeunload", y);
  }, [a.isDirty]), u.useEffect(() => {
    if (!a.isEditing) return;
    const y = (w) => {
      w.key === "Escape" && !w.defaultPrevented && !document.querySelector('[role="dialog"]') && a.cancel();
    };
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, [a]);
  const b = /* @__PURE__ */ o.jsx(
    lu,
    {
      isEditing: a.isEditing,
      isDirty: a.isDirty,
      hiddenCount: v,
      onBegin: () => jn("here"),
      onAddWidgets: () => m(!0),
      onReset: a.resetToDefault,
      onCancel: a.cancel,
      onSave: () => void a.save()
    }
  );
  return /* @__PURE__ */ o.jsxs("div", { className: nt("pro flex flex-col gap-4", a.isEditing && "pb-24"), "data-page": "overview", children: [
    /* @__PURE__ */ o.jsx("div", { className: "mx-auto w-full", style: { maxWidth: Sd[i] }, children: /* @__PURE__ */ o.jsx(
      md,
      {
        widgets: Wt,
        api: a,
        cols: x,
        onAddWidgets: () => m(!0),
        onRenameSection: (y) => {
          C(y), jn("here");
        },
        toolbar: a.isEditing ? null : b
      }
    ) }),
    a.isEditing ? /* @__PURE__ */ o.jsx(
      wl,
      {
        pageLabel: "Overview",
        editingDevice: i,
        detectedDevice: t,
        pinnedDevice: n,
        scope: f,
        mode: a.mode,
        isDirty: a.isDirty,
        canUndo: a.canUndo,
        canRedo: a.canRedo,
        onUndo: a.undo,
        onRedo: a.redo,
        onCancel: a.cancel,
        onSave: () => void a.save(),
        onReset: a.resetToDefault,
        onSelectEditingDevice: (y) => a.switchEditingDevice(y),
        onSetPinnedDevice: s,
        onCopyFrom: (y) => a.copyFromDevice(y),
        onAdminTargetChange: (y) => {
          a.cancel();
        },
        onToggleShare: (y) => {
        },
        onForkToPersonal: () => {
          a.cancel();
        },
        onRevertToShared: () => {
          a.cancel();
        },
        onResetToAuto: () => void a.resetToAuto(),
        primaryAction: {
          label: "Add",
          icon: Dt,
          badge: v,
          onPress: () => m(!0)
        },
        extraActions: /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsxs(De, { size: "sm", variant: "ghost", onPress: () => jn("here"), className: "h-7 gap-1 text-xs", children: [
            /* @__PURE__ */ o.jsx(U, { icon: zr, size: 13 }),
            "Sections, widgets & header"
          ] }),
          v > 0 ? /* @__PURE__ */ o.jsx(De, { size: "sm", variant: "ghost", onPress: a.applyHiddenToAllDevices, className: "h-7 text-xs", children: "Sync hidden to all devices" }) : null
        ] })
      }
    ) : null,
    /* @__PURE__ */ o.jsx(
      iu,
      {
        isOpen: p,
        onOpenChange: m,
        widgets: Wt,
        hidden: a.layout.hidden,
        sections: h,
        pinnedIds: c,
        onAdd: (y) => a.update((w) => rs(w, y, x)),
        onPinCard: (y, w) => a.update((A) => fl(A, y, w, x))
      }
    ),
    /* @__PURE__ */ o.jsx($l, { children: /* @__PURE__ */ o.jsx(yd, { api: a, device: i, renameTargetId: g, onClearRenameTarget: () => C(null) }) }),
    /* @__PURE__ */ o.jsx(bd, {}),
    /* @__PURE__ */ o.jsx($d, { layout: a.layout })
  ] });
}
export {
  Vd as default
};
