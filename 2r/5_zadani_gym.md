# Databáze • E-R diagram — procvičení GYM

**Databáze • konceptuální návrh • samostatné procvičení**

Na databázi `library` jsme si prošli celý postup od zadání po E-R diagram. Dnes ho zopakujeme na novém zadání: na databázi **`gym`** pro evidenci skupinových lekcí a rezervací ve fitness centru. Postupuj ve stejných čtyřech krocích:

1. obdélníky,
2. čáry a symboly Crow's foot (případně rozklad M:N),
3. atributy a datové typy,
4. integritní omezení.

Výsledný E-R diagram nakresli na papír, v draw.io nebo v MySQL Workbench.

---

## 00 • ZADÁNÍ

### Co po nás chce fitness centrum

Fitness centrum chce evidovat své členy, trenéry, sály, skupinové lekce a rezervace na ně. Od provozovatele jsme sepsali tyto požadavky. **Každý prvek diagramu musí mít oporu v některém z nich.**

| Č. | Požadavek |
|----|-----------|
| **R1** | Centrum eviduje **členy**. Každý člen má jednoznačný identifikátor, číslo členské karty (**vždy 10 znaků**), jméno, příjmení, datum narození a telefon. Dva členové nemohou mít stejné číslo karty. **Telefon člen uvést nemusí.** |
| **R2** | Centrum eviduje **trenéry**. Každý trenér má jednoznačný identifikátor, jméno, příjmení a e-mail. Dva trenéři nemohou mít stejný e-mail. |
| **R3** | Centrum eviduje **sály**. Každý sál má jednoznačný identifikátor, název a kapacitu (počet osob, **alespoň 1**). Dva sály nemohou mít stejný název. |
| **R4** | Centrum eviduje **lekce**. Lekce je jeden konkrétní termín (např. *jóga v pondělí 7. 12. od 18:00*). Každou lekci vede **právě jeden trenér** a koná se v **právě jednom sále**. Trenér může vést libovolný počet lekcí, i žádnou (např. nově přijatý). V sále se může konat libovolný počet lekcí, i žádná. |
| **R5** | U lekce se eviduje název, datum a čas začátku, datum a čas konce a cena. **Konec musí být později než začátek.** **Cena nesmí být záporná**; lekce zdarma má cenu 0. |
| **R6** | Členové se na lekce **přihlašují**. Člen se může přihlásit na více lekcí, **nebo na žádnou**. Na jednu lekci se může přihlásit více členů a lekce **nemusí mít přihlášeného nikoho**. Na tutéž lekci se člen může přihlásit **nejvýše jednou**. U každé přihlášky se eviduje datum a čas přihlášení a to, zda člen na lekci skutečně přišel. **Účast není známa, dokud lekce neproběhne.** |
| **R7** | Na lekci nesmí být přihlášeno **více členů, než je kapacita sálu**, ve kterém se koná. |
| **R8** | Model má zachytit **pouze informace uvedené v zadání**. Co zadání neříká, to nebudeme bezdůvodně domýšlet. |

> **Jak zadání číst:** podstatná jména, o kterých se eviduje více údajů, jsou kandidáti na **entitní typy**. Slovesa a vazby mezi nimi („vede lekci“, „koná se v sále“, „přihlašuje se“) jsou **vztahové typy**. Vlastnosti (jméno, kapacita, začátek…) jsou **atributy**. Slova jako *jednoznačný*, *nemusí*, *nesmí*, *vždy*, *alespoň* nebo *nejvýše* prozrazují **integritní omezení**.

---

## Pravidla pojmenování

Všechny prvky diagramu pojmenuj **anglicky** a podle jedné konvence, stejně jako u `library`:

- **Entitní typ:** jednotné číslo, např. `member`, ne `members` ani `Clen`.
- **snake_case:** malá písmena a podtržítka, bez mezer, diakritiky a CamelCase.
- **Atributy:** data končí `_date`, datum s časem `_at`, odkaz na entitu `_id`.
- **Vztah:** sloveso. Z entity, slovesa a entity musí jít složit větu.

| Pojem ze zadání | Název v diagramu | Pojem ze zadání | Název v diagramu |
|---|---|---|---|
| člen | `member` | trenér | `trainer` |
| sál | `room` | lekce | `lesson` |
| číslo karty | `card_number` | datum narození | `birth_date` |
| kapacita | `capacity` | začátek / konec lekce | `start_at` / `end_at` |
| datum a čas přihlášení | `registered_at` | účast | `attended` |

Názvy dalších prvků (vztahů, asociační entity) vymysli sám podle konvence.

---

## Úkoly

### Krok 1 • Entitní typy

Nakresli obdélníky, zatím jen s názvy.

- Kolik entitních typů ze zadání vychází? U každého uveď požadavek, ze kterého vychází.
- Je lekce samostatná entita, nebo jen vztah mezi trenérem a sálem? Svou odpověď zdůvodni.
- Název lekce (např. *jóga*) se u různých termínů opakuje. Máme pro něj zakládat samostatnou entitu? Podívej se na R8.

### Krok 2 • Vztahové typy

Spoj obdélníky čarami, každou pojmenuj slovesem a na oba konce doplň symboly Crow's foot. U každého konce si polož dvě otázky: **„nejvýše kolik?“** a **„musí alespoň jeden?“**

- Ke každému vztahu napiš dvě kontrolní věty (např. *„Jeden trainer … 0 až N lekcí.“*).
- Který vztah je **M:N**? Rozlož ho na asociační entitu a urči symboly na obou nových čarách.
- Kam patří atributy **datum a čas přihlášení** a **účast**? Proč je nemůže mít ani člen, ani lekce?

### Krok 3 • Atributy a datové typy

Do každého obdélníku vepiš atributy a vyznač identifikátor (`PK`), povinné (`*`) a nepovinné (`o`) atributy.

- Které atributy jsou nepovinné a podle kterého požadavku?
- Jaký identifikátor má asociační entita? Jak souvisí s větou „nejvýše jednou“ v R6?
- Ke každému atributu urči datový typ a zdůvodni ho. Zamysli se hlavně nad:
  - `card_number`: má pevnou, nebo proměnnou délku? Budeš s ním počítat?
  - `capacity`: jaký nejmenší celočíselný typ stačí?
  - `start_at`, `end_at`: stačí `DATE`?
  - `price`: proč není vhodný `FLOAT`?
  - `attended`: kolik různých stavů musí atribut umět uložit?

> Pamatuj: do entit zatím nepiš cizí klíče. Vazbu vyjadřují čáry. Výjimkou je asociační entita, jejíž identifikátor se z odkazů přímo skládá.

### Krok 4 • Integritní omezení

Převeď slova ze zadání na omezení `PK`, `NN`, `UQ`, `UN`, `AI` a `CHK`.

- Sestav tabulku **Slova v zadání → Požadavek → Omezení** (jako u `library`).
- Zapiš všechny podmínky `CHECK` a pojmenuj je podle konvence `chk_<entita>_<co>`.
- Které pravidlo nejde zakreslit symbolem ani zapsat jako `CHECK`? Zapiš ho jako **textové omezení** a zdůvodni proč.
- Dopiš pod diagram legendu a seznam textových omezení.

### Kontrola

Než diagram odevzdáš, ověř:

- [ ] Každý obdélník, čára, symbol, atribut i omezení mají oporu v některém požadavku R1–R8.
- [ ] Nic jsi „pro jistotu“ nedomýšlel (permanentky, platby, adresa člena, typy cvičení…).
- [ ] Všechny názvy jsou anglicky, v jednotném čísle a v `snake_case`.
- [ ] Symboly jsou vždy těsně u obdélníku, na který se ptáš. Ověř si to kontrolní větou.
- [ ] V diagramu nezůstal žádný vztah M:N.

---

## Kontrolní otázky

1. Proč je `lesson` entitní typ, a ne vztah M:N mezi `trainer` a `room`?
2. Proč má přihláška složený identifikátor, kdežto výpůjčka v `library` vlastní `id`?
3. Proč nemá `attended` omezení `NOT NULL`? Co znamená hodnota `NULL`, `0` a `1`?
4. Proč smí `CHECK` porovnat `end_at` a `start_at`, ale nesmí porovnat počet přihlášených s kapacitou sálu?
5. Proč má `card_number` typ `CHAR(10)`, a ne `INT`?
6. **Na zamyšlení:** jak by se model změnil, kdyby jednu lekci mohlo vést **více trenérů současně**?
