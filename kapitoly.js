// Vygenerováno skriptem aktualizuj_kapitoly.py – lze upravit i ručně.
// Pořadí kapitol = číslo na začátku názvu souboru.
window.ROCNIKY = [
  {
    "id": "2r",
    "nazev": "2. ročník",
    "podtitul": "Úvod do databází, konceptuální návrh a SQL DML",
    "kapitoly": [
      {
        "cislo": 1,
        "soubor": "2r/1_databaze.html",
        "nazev": "Databáze jednoduše",
        "popis": "Výuková one-page prezentace o databázích, databázových modelech, DBMS a nejběžnějších databázových systémech."
      },
      {
        "cislo": 2,
        "soubor": "2r/2_databaze_II_konceptualni_navrh.html",
        "nazev": "Konceptuální návrh databáze",
        "popis": "Výuková prezentace o konceptuálním návrhu databáze, entitách, vztazích, kardinalitě, parcialitě a integritních omezeních."
      },
      {
        "cislo": 3,
        "soubor": "2r/3_databaze_III_konceptualni_navrh_pripadova_studie.html",
        "nazev": "Konceptuální návrh databáze — případová studie SCHOOL",
        "popis": "Výuková webová prezentace: krok za krokem konceptuální návrh databáze school pomocí ER modelu."
      },
      {
        "cislo": 4,
        "soubor": "2r/4_databaze_IV_er_diagram.html",
        "nazev": "E-R diagram — případová studie SCHOOL",
        "popis": "Výuková webová prezentace: vyjádření konceptuálního návrhu databáze school pomocí E-R diagramu (entity jako obdélník s atributy, vztahy v notaci Crow's foot), datové typy a integritní omezení."
      },
      {
        "cislo": 5,
        "soubor": "2r/5_databaze_V_er_diagram_vzorovy_priklad.html",
        "nazev": "E-R diagram — vzorový příklad LIBRARY",
        "popis": "Vzorový příklad: konceptuální návrh databáze výpůjček knih v knihovně (kniha, autor, čtenář, výpůjčka) jako E-R diagram ve čtyřech krocích – entitní typy, vztahové typy s rozkladem vazby M:N, atributy s datovými typy a integritní omezení."
      }
    ]
  },
  {
    "id": "3r",
    "nazev": "3. ročník",
    "podtitul": "Pokročilá práce s databází",
    "kapitoly": [
      {
        "cislo": 1,
        "soubor": "3r/1_transakce-mysql-mariadb.html",
        "nazev": "Transakce v MySQL / MariaDB",
        "popis": "Výuková one-page prezentace o transakcích v MySQL a MariaDB, COMMIT, ROLLBACK, ACID a transakcích v PHP."
      },
      {
        "cislo": 2,
        "soubor": "3r/2_sql-seskupovani-agregacni-funkce.html",
        "nazev": "SQL – seskupování a agregační funkce",
        "popis": "Výuková one-page prezentace: agregační funkce COUNT, SUM, AVG, MIN, MAX, seskupování GROUP BY, filtrování skupin HAVING, GROUP_CONCAT a WITH ROLLUP v MySQL / MariaDB."
      },
      {
        "cislo": 3,
        "soubor": "3r/3_sql-spojovani-relaci-join.html",
        "nazev": "SQL – spojování relací (JOIN)",
        "popis": "Výuková one-page prezentace: spojování tabulek v MySQL / MariaDB – INNER, LEFT, RIGHT, CROSS JOIN, emulace FULL OUTER JOIN, self join, spojení více tabulek, hledání chybějících záznamů a časté chyby."
      },
      {
        "cislo": 4,
        "soubor": "3r/4_sql-poddotazy-in-any-all-exists.html",
        "nazev": "SQL – operátory IN, ANY/SOME, ALL a EXISTS",
        "popis": "Výuková one-page prezentace: poddotazy a operátory IN, NOT IN, ANY/SOME, ALL, EXISTS a NOT EXISTS v MySQL / MariaDB – princip, praktické ukázky, chování s NULL a prázdnou množinou, časté chyby a úlohy."
      },
      {
        "cislo": 5,
        "soubor": "3r/5_sql-regularni-vyrazy-regexp-rlike.html",
        "nazev": "SQL – regulární výrazy (REGEXP / RLIKE)",
        "popis": "Výuková one-page prezentace: regulární výrazy v MySQL / MariaDB – operátory REGEXP a RLIKE, znakové třídy, kotvy, kvantifikátory, skupiny, funkce REGEXP_REPLACE / REGEXP_SUBSTR a vzorové masky pro e-mail, telefon, PSČ, rodné číslo a další, včetně interaktivního testeru."
      },
      {
        "cislo": 6,
        "soubor": "3r/6_sql-mnozinove-operace-union-intersect-except.html",
        "nazev": "SQL – množinové operace (UNION, INTERSECT, EXCEPT)",
        "popis": "Výuková one-page prezentace: množinové operace v MySQL / MariaDB – UNION, UNION ALL, INTERSECT a EXCEPT, pravidla kompatibility, řazení výsledku, priorita operátorů, chování s NULL a duplicitami, náhrada pomocí IN / EXISTS a praktické použití (sestavy, emulace FULL OUTER JOIN)."
      },
      {
        "cislo": 7,
        "soubor": "3r/7_sql-vnorene-dotazy-poddotazy-v-praxi.html",
        "nazev": "SQL – vnořené dotazy v praxi",
        "popis": "Výuková one-page prezentace: vnořené dotazy (poddotazy) v MySQL / MariaDB – kde všude mohou být (SELECT, FROM, JOIN, WHERE, HAVING, ORDER BY), skalární, řádkové a tabulkové poddotazy, korelované poddotazy, odvozené tabulky, CTE (WITH), poddotazy v INSERT / UPDATE / DELETE a galerie praktických vzorů."
      }
    ]
  }
];
