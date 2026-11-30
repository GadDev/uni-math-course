#!/usr/bin/env python3
"""Regenerate the two 30 November revisions from the original project PDFs."""

import argparse
import hashlib
from html import escape
from pathlib import Path

import fitz

AIDE = "aide_memoire_maths_fr.pdf"
COMPANION = "compagnon_examen_maths_fr.pdf"
BASELINES = {
    AIDE: (22, "8d1f66a626f38f09de210d82b62736be27d25c8d7341a8659b27c6bf53bdec5d"),
    COMPANION: (43, "48c44327e97d5cd404da4fb0b417dd701965d3081200c8b1ecafb8c4ee3529f1"),
}
COURSE = "https://uni-math-course.vercel.app/fr/"
CSS = """
body { margin: 0; font-family: sans-serif; color: #202020; font-size: 10pt; }
h1 { font-size: 20pt; margin: 0 0 9pt; }
h2 { font-size: 12pt; margin: 12pt 0 3pt; }
p { margin: 0 0 6pt; }
table { width: 100%; border-collapse: collapse; margin: 4pt 0 8pt; }
th, td { text-align: left; padding: 4pt 6pt; border: 0.6pt solid #707070; }
th { background: #e8e8e8; }
a { color: #222; text-decoration: underline; }
.source { font-size: 9pt; }
.check { border: 0.8pt solid #707070; padding: 7pt; margin-top: 6pt; }
"""


def write(page, bounds, html, css=CSS):
    spare, scale = page.insert_htmlbox(fitz.Rect(bounds), html, css=css, scale_low=1)
    if spare < 0 or scale != 1:
        raise ValueError(f"Page {page.number + 1}: text does not fit at {bounds}")


def replace(page, bounds, html, css=CSS):
    page.add_redact_annot(fitz.Rect(bounds), fill=False, cross_out=False)
    page.apply_redactions(images=0, graphics=0)
    write(page, bounds, html, css)


def line(page, bounds, text, size=9, align="left"):
    write(
        page, bounds, escape(text),
        CSS + f"body {{ font-size: {size}pt; text-align: {align}; }}",
    )


def jump(page, bounds, target):
    page.insert_link(
        {"kind": fitz.LINK_GOTO, "from": fitz.Rect(bounds), "page": target - 1, "to": fitz.Point(0, 0)}
    )


def restore_navigation(document, name):
    # Printed page numbers in reading order, one per original annotation.
    # Legacy hyperref labels often jump to a preceding list item.
    targets = {
        AIDE: {
            1: list(range(2, 23)),
            9: [19],
            12: [4],
            16: [17],
        },
        COMPANION: {
            1: list(range(9, 40)),
            2: [40, 41, 9, 14, 15, 24, 25, 31, 32, 39, 40, 41, 42, 43],
            3: [9, 10, 11, 12],
            4: [13, 15, 16, 17, 18],
            5: [19, 20, 21, 22, 23, 24],
            6: [25, 26, 27, 27, 29, 30],
            7: [32, 33, 34, 35],
            8: [36, 38, 37, 39, 31],
            42: [9, 10, 11, 14, 12, 14, 15, 18, 19, 21, 22, 23, 26, 29, 30, 31, 32, 38],
        },
    }
    for page in document:
        links = [
            link for link in page.get_links()
            if link.get("nameddest") and link["from"].y0 < 790
        ]
        for link, target in zip(links, targets[name].get(page.number + 1, []), strict=True):
            page.delete_link(link)
            jump(page, link["from"], target)

    if name == COMPANION:
        # The first contents entry had no link in the 12 November PDF.
        jump(document[1], (506, 263, 544, 277), 3)


def index_entry(page, y, task, target, fiche=None):
    line(page, (56, y, 446, y + 15), task, 10)
    if fiche:
        line(page, (461, y, 507, y + 15), fiche, 10)
    line(page, (507, y, 542, y + 15), str(target), 10, "right")
    jump(page, (51, y, 544, y + 15), target)


def footer(page, total):
    bounds = (49, 807, 546, 824)
    page.add_redact_annot(fitz.Rect(bounds), fill=False, cross_out=False)
    page.apply_redactions(images=0, graphics=0)
    line(page, bounds, "Mathématiques générales · Révision du 30 novembre 2026", 8)
    line(page, bounds, f"{page.number + 1} / {total}", 8, "right")


def add_sheet(document, label, html):
    page = document.new_page(width=document[0].rect.width, height=document[0].rect.height)
    line(page, (51, 26, 544, 43), "Mathématiques générales · Théorie de l’information", 9)
    line(page, (51, 26, 544, 43), label, 9, "right")
    page.draw_line((51, 46), (544, 46), color=(0.35, 0.35, 0.35), width=0.5)
    write(page, (51, 60, 544, 752), html, CSS + "body { font-size: 11pt; }")
    line(page, (51, 779, 544, 797), "Retour à l’index", 9)
    jump(page, (51, 779, 141, 797), 1)


def revise_aide(document):
    add_sheet(document, "L55–L57", f"""
        <h1>LZW : une phrase devient un numéro</h1>
        <p class="source">Repères : coding.pdf, pages physiques 61–93 ; Revision.pdf, p. 36.</p>
        <p>L’encodeur et le décodeur partagent les mêmes premiers numéros. Ici A = 1, B = 2.
        Le prochain indice libre est 3. Un mot comme AA est une phrase du dictionnaire.</p>
        <h2>1. Encoder AAAAAA</h2>
        <p>Gardez la phrase courante <i>w</i> aussi longtemps qu’elle est connue. Si <i>w</i> suivi de
        la lettre suivante donne une phrase inconnue, émettez le numéro de <i>w</i>, ajoutez
        la nouvelle phrase et repartez de cette lettre. À la fin, émettez le dernier numéro.</p>
        <table>
        <tr><th>Phrase connue</th><th>Déclencheur</th><th>Émettre</th><th>Ajouter</th></tr>
        <tr><td>A</td><td>AA manque</td><td>1</td><td>AA = 3</td></tr>
        <tr><td>AA</td><td>AAA manque</td><td>3</td><td>AAA = 4</td></tr>
        <tr><td>AAA</td><td>Fin du message</td><td>4</td><td>—</td></tr>
        </table>
        <h2>2. Décoder 1, 3, 4</h2>
        <p><b>1</b> donne A. <b>3</b> est le prochain indice libre : écrivez A suivi de sa première
        lettre, soit AA. Ajoutez AA = 3. <b>4</b> est à son tour le prochain indice libre :
        écrivez AA suivi de sa première lettre, soit AAA. Ajoutez AAA = 4.</p>
        <p>On retrouve A + AA + AAA = <b>AAAAAA</b>. Dans ce format de cours, tout indice
        supérieur au prochain indice libre est invalide.</p>
        <h2>3. Compter les bits</h2>
        <p>Si chaque indice occupe 3 bits, les trois indices coûtent 3 × 3 = 9 bits hors
        frais. Avec deux lettres et un code fixe à 1 bit par lettre, les six lettres
        coûtent 6 bits. Il faut comparer les deux coûts en bits.</p>
        <p class="check"><b>À vous.</b> Encodez AAA avec les mêmes lettres. Vérification :
        indices 1, 3 ; seul AA = 3 est ajouté. Les blocs décodés sont A et AA.</p>
        <p>Trace détaillée : compagnon pp. 44–45.
        <a href="{COURSE}chapters/C04/lzw/">Atelier LZW en ligne</a>.</p>
    """)
    contents = document[0]
    contents.add_redact_annot(fitz.Rect(50, 548, 546, 649), fill=False, cross_out=False)
    contents.apply_redactions(images=0, graphics=2)
    index_entry(contents, 547, "Encoder et décoder un premier message LZW", 23)
    write(
        contents, (51, 571, 544, 662),
        "<p class='check'><b>Votre routine.</b> 1. Dire ce que la question demande. "
        "2. Nommer les données. 3. Lire chaque symbole. 4. Remplacer les lettres. "
        "5. Calculer une ligne à la fois. 6. Vérifier dans l’énoncé.</p>"
        "<p>Tous les exemples sont utilisables sur papier. Le compagnon détaille "
        "les démonstrations et propose d’autres exercices. Ses fiches LZW sont aux pages 44–45.</p>",
    )
    replace(
        document[21], (50, 752, 546, 794),
        "<p>Sources : Logique (96 p.), Droites (87 p.), Fonctions (19 p.), coding.pdf (93 p.) "
        "et Revision.pdf (37 p.). Le compagnon, pp. 42–43, détaille les sources et les "
        "nuances du cours. Impression A4 à 100 %.</p>",
        CSS + "body { font-size: 8pt; }",
    )


def revise_companion(document):
    add_sheet(document, "F32 · L55", f"""
        <h1>F32 — Encoder en LZW</h1>
        <p class="source">Repères : coding.pdf, pp. 61–68 et 88–89 ; Revision.pdf, p. 36 ;
        <a href="{COURSE}lessons/L55/">L55</a>.</p>
        <h2>Conditions</h2>
        <p>Convention du cours : dictionnaire initial connu des deux côtés, indices entiers
        consécutifs à partir de 1. On étudie le dictionnaire sans saturation ou remise à zéro.
        Fixez les indices initiaux avant la lecture.</p>
        <h2>Suivre « connu / inconnu » jusqu’à la fin</h2>
        <p>Partez de la première lettre dans <i>w</i>. Lisez la suivante <i>c</i>. Si <i>wc</i> est
        connu, prolongez <i>w</i>. Sinon émettez l’indice de <i>w</i>, ajoutez <i>wc</i> au prochain
        indice libre, et repartez de <i>c</i>. À la fin, émettez l’indice de <i>w</i> sans ajouter
        d’entrée.</p>
        <h2>Exemple corrigé : BABABABB, A = 1 et B = 2</h2>
        <table>
        <tr><th>w</th><th>c</th><th>wc connu ?</th><th>Émis</th><th>Ajout</th><th>Nouveau w</th></tr>
        <tr><td>B</td><td>A</td><td>Non</td><td>2</td><td>BA = 3</td><td>A</td></tr>
        <tr><td>A</td><td>B</td><td>Non</td><td>1</td><td>AB = 4</td><td>B</td></tr>
        <tr><td>B</td><td>A</td><td>Oui</td><td>—</td><td>—</td><td>BA</td></tr>
        <tr><td>BA</td><td>B</td><td>Non</td><td>3</td><td>BAB = 5</td><td>B</td></tr>
        <tr><td>B</td><td>A</td><td>Oui</td><td>—</td><td>—</td><td>BA</td></tr>
        <tr><td>BA</td><td>B</td><td>Oui</td><td>—</td><td>—</td><td>BAB</td></tr>
        <tr><td>BAB</td><td>B</td><td>Non</td><td>5</td><td>BABB = 6</td><td>B</td></tr>
        <tr><td>B</td><td>Fin</td><td>—</td><td>2</td><td>—</td><td>—</td></tr>
        </table>
        <p>Résultat : <b>2, 1, 3, 5, 2</b>. La concaténation B + A + BA + BAB + B redonne
        BABABABB. Vérifiez la reconstruction du dictionnaire à la page 45.</p>
        <p class="check"><b>À vous.</b> Encodez ABAAB avec le même dictionnaire.
        Contrôle après essai : 1, 2, 1, 3. Les entrées sont AB = 3, BA = 4, AA = 5.
        Le dernier 3 termine la lecture sans ajout.</p>
    """)
    add_sheet(document, "F33 · L56–L57", f"""
        <h1>F33 — Décoder LZW et comparer les coûts</h1>
        <p class="source">Repères : coding.pdf, pp. 69–93 ; Revision.pdf, p. 36 ;
        <a href="{COURSE}lessons/L56/">L56</a> et <a href="{COURSE}lessons/L57/">L57</a>.</p>
        <h2>Lire le code, compléter une entrée</h2>
        <p>Le premier indice doit être dans le dictionnaire initial. Pour chaque indice
        suivant, lisez sa phrase ou, si l’indice est exactement le prochain libre, formez la
        phrase précédente suivie de sa propre première lettre. Tout autre indice inconnu
        est invalide. Ajoutez ensuite la phrase précédente suivie de la première lettre
        de la phrase courante.</p>
        <table>
        <tr><th>Indice</th><th>Phrase</th><th>Entrée ajoutée</th><th>Pourquoi ?</th></tr>
        <tr><td>2</td><td>B</td><td>—</td><td>Indice initial</td></tr>
        <tr><td>1</td><td>A</td><td>BA = 3</td><td>B suivi du A courant</td></tr>
        <tr><td>3</td><td>BA</td><td>AB = 4</td><td>A suivi du premier B de BA</td></tr>
        <tr><td>5</td><td>BAB</td><td>BAB = 5</td><td>5 est libre : BA suivi de son B</td></tr>
        <tr><td>2</td><td>B</td><td>BABB = 6</td><td>BAB suivi du B courant</td></tr>
        </table>
        <p>Sortie : <b>BABABABB</b>. À l’étape du 5, un 6 serait invalide. En fin de lecture,
        la prochaine entrée hypothétique ne sera jamais complétée (coding.pdf, p. 81).</p>
        <h2>Compter en bits, puis en bits par symbole</h2>
        <p>Si q indices tiennent tous sur b bits chacun, le coût fixe de la suite est q × b
        bits hors en-tête, dictionnaire et autres frais. Divisez par n pour obtenir le coût
        par symbole original. Ici, 5 × 3 = 15 bits pour 8 lettres, soit 15/8 bits par lettre.
        Une largeur fixe de 1 bit par lettre donne 8 bits.</p>
        <p>Pour un autre texte, un codage par phrases peut descendre sous l’entropie marginale
        des lettres (coding.pdf, pp. 91–93). F30 borne les codes qui codent les symboles
        séparément pour la distribution donnée.</p>
        <p class="check"><b>À vous.</b> Six indices de 3 bits pour 24 lettres à 1 bit par lettre,
        hors frais : le gain vaut 24 − 18 = 6 bits, soit 25 % du coût initial.</p>
        <p><a href="{COURSE}chapters/C04/lzw/">Atelier LZW : refaire la trace</a> ·
        <a href="{COURSE}cheat-sheet/#information">Fiche mémo de l’information</a></p>
    """)
    index_entry(document[0], 684, "Encoder avec le dictionnaire LZW", 44, "F32")
    index_entry(document[0], 700, "Décoder LZW et comparer les coûts en bits", 45, "F33")
    index_entry(document[1], 698, "Complément du chapitre 4 : encodage et décodage LZW", 44, "F32–33")

    references = {
        10: "Logique pp. 17–19 et 32–35 ; application L04, L07–L08.",
        21: "Droites pp. 44–51 ; application L30–L31.",
        22: "Droites pp. 63–76 ; application L34–L35.",
        23: "Droites pp. 77–87 ; application L35–L36.",
        24: "Droites pp. 53–59 ; application L32–L33.",
        26: "Fonctions pp. 5–12 ; application L38.",
        27: "Fonctions p. 13 ; application L39.",
        28: "Fonctions p. 13 ; application L39.",
        29: "Fonctions p. 13 ; application L39, puis L40–L42.",
        30: "Fonctions pp. 14–18 ; application L40–L42.",
        35: "Information pp. 33–44 ; application L50.",
    }
    for number, reference in references.items():
        replace(
            document[number - 1], (50, 106, 545, 120),
            "Repères : " + escape(reference), CSS + "body { font-size: 9pt; }",
        )

    replace(
        document[9], (50, 574, 545, 589),
        "ment nulle donne une contradiction : ¬(A ∨ ¬A) utilise seulement OU et NON.",
    )
    regression = document[21]
    for phrase in ("La formule est admise", "dans les slides."):
        boxes = regression.search_for(phrase)
        if len(boxes) != 1:
            raise ValueError(f"Expected original F14 text: {phrase}")
        regression.add_redact_annot(boxes[0], fill=False, cross_out=False)
    regression.apply_redactions(images=0, graphics=0)
    line(regression, (51, 225, 545, 241), "La preuve figure aux pages 69–72 des slides.", 10)

    page = document[23]
    for block in page.get_text("dict")["blocks"]:
        for item in block.get("lines", []):
            if "".join(span["text"] for span in item["spans"]) == "cours choisit E.":
                bounds = fitz.Rect(item["bbox"])
                bounds.x1 = 545
                bounds.y1 += 3
                replace(page, bounds, "projet choisit E (L33). La diapositive 59 ne fixe pas le départage.")
                break
        else:
            continue
        break
    else:
        raise ValueError("Expected original F16 line is missing")

    index_entry(document[7], 720, "LZW : encodage, décodage et coût en bits", 44, "F32–33")
    index_entry(document[41], 710, "Encoder, décoder et mesurer le coût de LZW", 44, "F32–33")
    replace(
        document[41], (50, 386, 546, 551),
        """
        <p>Bruno Teheux, Logique et ensembles · Logique_01.pdf · 96 pages.<br>
        Bruno Teheux, Droites : du papier à l’écran, puis au machine learning · Droites_01.pdf · 87 pages.<br>
        Fonctions d’une variable réelle · Fonctions_01.pdf · 19 pages.<br>
        Théorie de l’information · coding.pdf · 93 pages. Les fiches F24–F31 s’appuyaient sur la
        version de 60 pages. F32–F33 utilisent les pages 61–93 de cette édition.<br>
        Exercices de révision · Revision.pdf · 37 pages, dont Huffman, entropie et LZW
        aux pages 34–36.</p>
        <p>La couverture compte comme page 1. Les fiches regroupent les diapositives successives
        par méthode. Les références ont été vérifiées sur les PDF de cours fournis.</p>
        """,
    )
    replace(
        document[41], (50, 575, 546, 616),
        "<p>Révision du 30 novembre 2026 : version 0.24.1 de l’application (5aeefde). "
        "Les repères autour de Bresenham et de la dérivée ont été alignés avec les leçons."
        "</p>",
    )
    write(
        document[42], (51, 625, 544, 673),
        "<p><b>Calculatrice.</b> Revision.pdf p. 2 indique qu’elle peut être utile pour "
        "certains exercices de révision. Les modalités de l’épreuve restent à confirmer.</p>",
    )


def generate(name, baseline_dir, output_dir):
    expected_pages, expected_hash = BASELINES[name]
    source = baseline_dir / name
    if hashlib.sha256(source.read_bytes()).hexdigest() != expected_hash:
        raise ValueError(f"{source}: expected the 12 November version")
    with fitz.open(source) as document:
        if len(document) != expected_pages:
            raise ValueError(f"{source}: unexpected page count")
        restore_navigation(document, name)
        if name == AIDE:
            revise_aide(document)
        else:
            revise_companion(document)
        for page in document:
            footer(page, len(document))
        metadata = document.metadata
        metadata.update(
            subject="Révision personnelle · Édition du 30 novembre 2026",
            modDate="D:20261130000000Z",
        )
        document.set_metadata(metadata)
        document.save(output_dir / name, garbage=4, deflate=True, no_new_id=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("baseline", type=Path, help="Directory with the original 12 November PDFs")
    parser.add_argument("output", type=Path, help="Directory for the revised PDFs")
    args = parser.parse_args()
    if args.baseline.resolve() == args.output.resolve():
        parser.error("use separate baseline and output directories")
    args.output.mkdir(parents=True, exist_ok=True)
    for name in BASELINES:
        generate(name, args.baseline, args.output)


if __name__ == "__main__":
    main()
