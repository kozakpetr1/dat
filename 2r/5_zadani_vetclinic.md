# Databáze • E-R diagram — procvičení VETCLINIC

**Databáze • konceptuální návrh • samostatné procvičení**

Na databázi `library` jsme si prošli celý postup od zadání po E-R diagram. Dnes ho zopakujeme na novém zadání: na databázi **`vetclinic`** pro evidenci návštěv ve veterinární klinice. Postupuj ve stejných čtyřech krocích:

1. obdélníky,
2. čáry a symboly Crow's foot (případně rozklad M:N),
3. atributy a datové typy,
4. integritní omezení.

Výsledný E-R diagram nakresli na papír, v draw.io nebo v MySQL Workbench.

---

## 00 • ZADÁNÍ

### Co po nás chce veterinární klinika

Veterinární klinika chce evidovat majitele zvířat, jejich zvířata, veterináře, návštěvy a předepsané léky. Od vedoucí kliniky jsme sepsali tyto požadavky. **Každý prvek diagramu musí mít oporu v některém z nich.**

| Č. | Požadavek |
|----|-----------|
| **R1** | Klinika eviduje **majitele**. Každý majitel má jednoznačný identifikátor, jméno, příjmení, telefon a e-mail. Dva majitelé nemohou mít stejný telefon. **E-mail majitel uvést nemusí.** |
| **R2** | Klinika eviduje **zvířata**. Každé zvíře má jednoznačný identifikátor, číslo čipu (**vždy 15 číslic**), jméno, druh (např. pes, kočka, králík) a datum narození. Dvě zvířata nemohou mít stejné číslo čipu. **U některých zvířat z útulku datum narození není známo.** |
| **R3** | Každé zvíře patří **právě jednomu majiteli**. Majitel se eviduje jen tehdy, když má v klinice **alespoň jedno zvíře**, a může jich mít i více. |
| **R4** | Klinika eviduje **veterináře**. Každý veterinář má jednoznačný identifikátor, jméno, příjmení a číslo licence (**vždy 6 znaků**, může obsahovat písmena). Dva veterináři nemohou mít stejné číslo licence. |
| **R5** | Klinika eviduje **návštěvy**. Každá návštěva se týká **právě jednoho zvířete** a ošetřuje při ní **právě jeden veterinář**. Zvíře může mít libovolný počet návštěv, i žádnou (např. hned po registraci). Veterinář může mít libovolný počet návštěv, i žádnou (např. nově přijatý). |
| **R6** | U návštěvy se eviduje datum a čas začátku, diagnóza, cena a datum kontrolní návštěvy. **Diagnóza nemusí být vyplněna**, pokud ji veterinář při návštěvě neurčil. **Kontrola se nemusí naplánovat**; pokud se naplánuje, nesmí být dřív než návštěva. **Cena nesmí být záporná.** |
| **R7** | Klinika eviduje **léky**. Každý lék má jednoznačný identifikátor a název; dva léky nemohou mít stejný název. Při jedné návštěvě může veterinář předepsat **více léků, nebo žádný**. Jeden lék může být předepsán při více návštěvách a v evidenci může být i lék, který zatím **nikdy předepsán nebyl**. U každého předepsání se eviduje **počet balení** (alespoň 1). |
| **R8** | Jeden veterinář **nemůže mít dvě návštěvy začínající ve stejný okamžik**. Model má zachytit **pouze informace uvedené v zadání**. Co zadání neříká, to nebudeme bezdůvodně domýšlet. |

> **Jak zadání číst:** podstatná jména, o kterých se eviduje více údajů, jsou kandidáti na **entitní typy**. Slovesa a vazby mezi nimi („patří majiteli“, „týká se zvířete“) jsou **vztahové typy**. Vlastnosti (jméno, číslo čipu, datum…) jsou **atributy**. Slova jako *jednoznačný*, *nemusí*, *nesmí*, *vždy* nebo *alespoň* prozrazují **integritní omezení**.

---

## Pravidla pojmenování

Všechny prvky diagramu pojmenuj **anglicky** a podle jedné konvence, stejně jako u `library`:

- **Entitní typ:** jednotné číslo, např. `animal`, ne `animals` ani `Zvire`.
- **snake_case:** malá písmena a podtržítka, bez mezer, diakritiky a CamelCase.
- **Atributy:** data končí `_date`, datum s časem `_at`, odkaz na entitu `_id`.
- **Vztah:** sloveso. Z entity, slovesa a entity musí jít složit větu.

| Pojem ze zadání | Název v diagramu | Pojem ze zadání | Název v diagramu |
|---|---|---|---|
| majitel | `owner` | zvíře | `animal` |
| veterinář | `vet` | návštěva | `visit` |
| lék | `medication` | číslo čipu | `chip_number` |
| druh zvířete | `species` | datum narození | `birth_date` |
| číslo licence | `license_number` | začátek návštěvy | `visit_at` |
| datum kontroly | `follow_up_date` | počet balení | `quantity` |

Názvy dalších prvků (vztahů, asociační entity) vymysli sám podle konvence.

---

## Úkoly

### Krok 1 • Entitní typy

Nakresli obdélníky, zatím jen s názvy.

- Kolik entitních typů ze zadání vychází? U každého uveď požadavek, ze kterého vychází.
- Je návštěva samostatná entita, nebo jen vztah mezi zvířetem a veterinářem? Svou odpověď zdůvodni.

### Krok 2 • Vztahové typy

Spoj obdélníky čarami, každou pojmenuj slovesem a na oba konce doplň symboly Crow's foot. U každého konce si polož dvě otázky: **„nejvýše kolik?“** a **„musí alespoň jeden?“**

- Ke každému vztahu napiš dvě kontrolní věty (např. *„Jeden owner … 1 až N zvířat.“*).
- Který vztah je **M:N**? Rozlož ho na asociační entitu a urči symboly na obou nových čarách.
- Kam patří atribut **počet balení**? Proč ho nemůže mít ani návštěva, ani lék?

### Krok 3 • Atributy a datové typy

Do každého obdélníku vepiš atributy a vyznač identifikátor (`PK`), povinné (`*`) a nepovinné (`o`) atributy.

- Které atributy jsou nepovinné a podle kterého požadavku?
- Jaký identifikátor má asociační entita?
- Ke každému atributu urči datový typ a zdůvodni ho. Zamysli se hlavně nad:
  - `chip_number`: obsahuje jen číslice. Je to tedy číslo?
  - `license_number`: má pevnou, nebo proměnnou délku?
  - `visit_at`: stačí `DATE`?
  - `price`: proč není vhodný `FLOAT`?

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
- [ ] Nic jsi „pro jistotu“ nedomýšlel (adresa majitele, plemeno, hmotnost, sklad léků…).
- [ ] Všechny názvy jsou anglicky, v jednotném čísle a v `snake_case`.
- [ ] Symboly jsou vždy těsně u obdélníku, na který se ptáš. Ověř si to kontrolní větou.
- [ ] V diagramu nezůstal žádný vztah M:N.

---

## Kontrolní otázky

1. Proč je `visit` entitní typ, a ne vztah M:N mezi `animal` a `vet`?
2. Proč je u `owner` na vztahu se zvířetem jiné minimum než u `vet` na vztahu s návštěvou?
3. Proč má `chip_number` typ text, i když obsahuje jen číslice?
4. Proč nemá `follow_up_date` omezení `NOT NULL`, a přesto může mít `CHECK`? Co udělá `CHECK` s hodnotou `NULL`?
5. Proč pravidlo z R8 („dvě návštěvy ve stejný okamžik“) nepatří do `CHECK`? Jak by ho šlo v databázi přesto vynutit?
6. **Na zamyšlení:** jak by se model změnil, kdyby při jedné návštěvě mohlo zvíře ošetřovat **více veterinářů**?
