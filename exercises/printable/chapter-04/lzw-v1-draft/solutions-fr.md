# Corrigé séparé — LZW (L55–L57)

Dictionnaire initial explicite, indices positifs à partir de 1, ajouts consécutifs, ni saturation ni reset. Les codes sont des entiers, pas des mots binaires. À la fin de l'encodage, émettre le dernier morceau sans ajouter d'entrée. Au décodage, ne pas compter l'ultime attente comme une entrée complète. Coûts : largeur et métadonnées précisées dans l'énoncé. F/M/D : 1 point, 0,5 par critère ; N : 2 points, 1 par critère. Travail manuscrit ; aucun QCM. Exercices originaux non officiels.

## L55-P-F01

Codes : 1. Dictionnaire final : 1=A, 2=B. Dernière émission : 1 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-F02

Codes : 2 1. Dictionnaire final : 1=A, 2=B, 3=BA. Dernière émission : 1 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| B | A | non | 2 | 3=BA |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-F03

Codes : 1 1 2. Dictionnaire final : 1=A, 2=B, 3=AA, 4=AB. Dernière émission : 2 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | A | non | 1 | 3=AA |
| A | B | non | 1 | 4=AB |
| B | fin | — | 2 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-F04

Codes : 2 2 1. Dictionnaire final : 1=A, 2=B, 3=BB, 4=BA. Dernière émission : 1 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| B | B | non | 2 | 3=BB |
| B | A | non | 2 | 4=BA |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-F05

Codes : 1 2 1. Dictionnaire final : 1=A, 2=B, 3=AB, 4=BA. Dernière émission : 1 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | B | non | 1 | 3=AB |
| B | A | non | 2 | 4=BA |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-M01

Codes : 1 1 2 2 1. Dictionnaire final : 1=A, 2=B, 3=AA, 4=AB, 5=BB, 6=BA. Dernière émission : 1 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | A | non | 1 | 3=AA |
| A | B | non | 1 | 4=AB |
| B | B | non | 2 | 5=BB |
| B | A | non | 2 | 6=BA |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-M02

Codes : 1 2 2 3 1. Dictionnaire final : 1=A, 2=B, 3=AB, 4=BB, 5=BA, 6=ABA. Dernière émission : 1 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | B | non | 1 | 3=AB |
| B | B | non | 2 | 4=BB |
| B | A | non | 2 | 5=BA |
| A | B | oui | — | — |
| AB | A | non | 3 | 6=ABA |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-M03

Codes : 2 1 4 2 2. Dictionnaire final : 1=A, 2=B, 3=BA, 4=AA, 5=AAB, 6=BB. Dernière émission : 2 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| B | A | non | 2 | 3=BA |
| A | A | non | 1 | 4=AA |
| A | A | oui | — | — |
| AA | B | non | 4 | 5=AAB |
| B | B | non | 2 | 6=BB |
| B | fin | — | 2 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-M04

Codes : 1 2 3 4. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CA. Dernière émission : 4 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | B | non | 1 | 4=AB |
| B | C | non | 2 | 5=BC |
| C | A | non | 3 | 6=CA |
| A | B | oui | — | — |
| AB | fin | — | 4 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-M05

Codes : 1 3 3 2 4. Dictionnaire final : 1=A, 2=B, 3=C, 4=AC, 5=CC, 6=CB, 7=BA. Dernière émission : 4 ; aucun ajout final.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | C | non | 1 | 4=AC |
| C | C | non | 3 | 5=CC |
| C | B | non | 3 | 6=CB |
| B | A | non | 2 | 7=BA |
| A | C | oui | — | — |
| AC | fin | — | 4 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-D01

Codes : 2 2 1 3 1 5. Dictionnaire final : 1=A, 2=B, 3=BB, 4=BA, 5=AB, 6=BBA, 7=AA. Dernière émission : 5 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| B | B | non | 2 | 3=BB |
| B | A | non | 2 | 4=BA |
| A | B | non | 1 | 5=AB |
| B | B | oui | — | — |
| BB | A | non | 3 | 6=BBA |
| A | A | non | 1 | 7=AA |
| A | B | oui | — | — |
| AB | fin | — | 5 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-D02

Codes : 1 2 3 3 4 7. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CC, 7=CA, 8=ABC. Dernière émission : 7 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | B | non | 1 | 4=AB |
| B | C | non | 2 | 5=BC |
| C | C | non | 3 | 6=CC |
| C | A | non | 3 | 7=CA |
| A | B | oui | — | — |
| AB | C | non | 4 | 8=ABC |
| C | A | oui | — | — |
| CA | fin | — | 7 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-D03

Codes : 3 1 2 1 4 2 2. Dictionnaire final : 1=A, 2=B, 3=C, 4=CA, 5=AB, 6=BA, 7=AC, 8=CAB, 9=BB. Dernière émission : 2 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| C | A | non | 3 | 4=CA |
| A | B | non | 1 | 5=AB |
| B | A | non | 2 | 6=BA |
| A | C | non | 1 | 7=AC |
| C | A | oui | — | — |
| CA | B | non | 4 | 8=CAB |
| B | B | non | 2 | 9=BB |
| B | fin | — | 2 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-D04

Codes : 2 1 1 2 3 5 1. Dictionnaire final : 1=A, 2=B, 3=BA, 4=AA, 5=AB, 6=BB, 7=BAA, 8=ABA. Dernière émission : 1 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| B | A | non | 2 | 3=BA |
| A | A | non | 1 | 4=AA |
| A | B | non | 1 | 5=AB |
| B | B | non | 2 | 6=BB |
| B | A | oui | — | — |
| BA | A | non | 3 | 7=BAA |
| A | B | oui | — | — |
| AB | A | non | 5 | 8=ABA |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-D05

Codes : 1 3 1 2 4 6 3. Dictionnaire final : 1=A, 2=B, 3=C, 4=AC, 5=CA, 6=AB, 7=BA, 8=ACA, 9=ABC. Dernière émission : 3 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | C | non | 1 | 4=AC |
| C | A | non | 3 | 5=CA |
| A | B | non | 1 | 6=AB |
| B | A | non | 2 | 7=BA |
| A | C | oui | — | — |
| AC | A | non | 4 | 8=ACA |
| A | B | oui | — | — |
| AB | C | non | 6 | 9=ABC |
| C | fin | — | 3 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-N01

Codes : 2 1 3 4 4 3 3. Dictionnaire final : 1=A, 2=B, 3=BA, 4=AB, 5=BAA, 6=ABA, 7=ABB, 8=BAB. Dernière émission : 3 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w. Morceaux : B | A | BA | AB | AB | BA | BA ; sans le dernier code, il manque « BA ».

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| B | A | non | 2 | 3=BA |
| A | B | non | 1 | 4=AB |
| B | A | oui | — | — |
| BA | A | non | 3 | 5=BAA |
| A | B | oui | — | — |
| AB | A | non | 4 | 6=ABA |
| A | B | oui | — | — |
| AB | B | non | 4 | 7=ABB |
| B | A | oui | — | — |
| BA | B | non | 3 | 8=BAB |
| B | A | oui | — | — |
| BA | fin | — | 3 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-N02

Codes : 3 1 2 1 4 2 2 8 1. Dictionnaire final : 1=A, 2=B, 3=C, 4=CA, 5=AB, 6=BA, 7=AC, 8=CAB, 9=BB, 10=BC, 11=CABA. Dernière émission : 1 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w. Morceaux : C | A | B | A | CA | B | B | CAB | A ; sans le dernier code, il manque « A ».

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| C | A | non | 3 | 4=CA |
| A | B | non | 1 | 5=AB |
| B | A | non | 2 | 6=BA |
| A | C | non | 1 | 7=AC |
| C | A | oui | — | — |
| CA | B | non | 4 | 8=CAB |
| B | B | non | 2 | 9=BB |
| B | C | non | 2 | 10=BC |
| C | A | oui | — | — |
| CA | B | oui | — | — |
| CAB | A | non | 8 | 11=CABA |
| A | fin | — | 1 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L55-P-N03

Codes : 1 2 4 1 3 6 5 3. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BA, 6=ABA, 7=AC, 8=CA, 9=ABAB, 10=BAC. Dernière émission : 3 ; aucun ajout final. Un prolongement connu conserve w+c sans émission ni ajout ; la fin doit émettre w. Morceaux : A | B | AB | A | C | ABA | BA | C ; sans le dernier code, il manque « C ».

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | B | non | 1 | 4=AB |
| B | A | non | 2 | 5=BA |
| A | B | oui | — | — |
| AB | A | non | 4 | 6=ABA |
| A | C | non | 1 | 7=AC |
| C | A | non | 3 | 8=CA |
| A | B | oui | — | — |
| AB | A | oui | — | — |
| ABA | B | non | 6 | 9=ABAB |
| B | A | oui | — | — |
| BA | C | non | 5 | 10=BAC |
| C | fin | — | 3 | — |

Barème : Méthode : prolongements et ajouts au bon indice. / Résultat : sorties dans l'ordre, émission finale et justification demandée.

## L56-P-F01

Morceaux : A ; texte : A. Dictionnaire final : 1=A, 2=B. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-F02

Morceaux : A | B ; texte : AB. Dictionnaire final : 1=A, 2=B, 3=AB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 3=A? |
| 2 | 2 | B | 3=AB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-F03

Morceaux : B | A ; texte : BA. Dictionnaire final : 1=A, 2=B, 3=BA. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu | 3=B? |
| 2 | 1 | A | 3=BA | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-F04

Morceaux : A | A | B ; texte : AAB. Dictionnaire final : 1=A, 2=B, 3=AA, 4=AB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 3=A? |
| 2 | 1 | A | 3=AA | connu | 4=A? |
| 3 | 2 | B | 4=AB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-F05

Morceaux : B | B | A ; texte : BBA. Dictionnaire final : 1=A, 2=B, 3=BB, 4=BA. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu | 3=B? |
| 2 | 2 | B | 3=BB | connu | 4=B? |
| 3 | 1 | A | 4=BA | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-M01

Morceaux : B | A | A | B ; texte : BAAB. Dictionnaire final : 1=A, 2=B, 3=BA, 4=AA, 5=AB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu | 3=B? |
| 2 | 1 | A | 3=BA | connu | 4=A? |
| 3 | 1 | A | 4=AA | connu | 5=A? |
| 4 | 2 | B | 5=AB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-M02

Morceaux : A | A | B | B ; texte : AABB. Dictionnaire final : 1=A, 2=B, 3=AA, 4=AB, 5=BB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 3=A? |
| 2 | 1 | A | 3=AA | connu | 4=A? |
| 3 | 2 | B | 4=AB | connu | 5=B? |
| 4 | 2 | B | 5=BB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-M03

Morceaux : A | B | A | C ; texte : ABAC. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BA, 6=AC. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 4=A? |
| 2 | 2 | B | 4=AB | connu | 5=B? |
| 3 | 1 | A | 5=BA | connu | 6=A? |
| 4 | 3 | C | 6=AC | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-M04

Morceaux : C | B | A | C ; texte : CBAC. Dictionnaire final : 1=A, 2=B, 3=C, 4=CB, 5=BA, 6=AC. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | C | — | connu | 4=C? |
| 2 | 2 | B | 4=CB | connu | 5=B? |
| 3 | 1 | A | 5=BA | connu | 6=A? |
| 4 | 3 | C | 6=AC | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-M05

Morceaux : A | B | C | AB ; texte : ABCAB. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CA. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 4=A? |
| 2 | 2 | B | 4=AB | connu | 5=B? |
| 3 | 3 | C | 5=BC | connu | 6=C? |
| 4 | 4 | AB | 6=CA | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-D01

Morceaux : A | C | B | B | AC | A | B ; texte : ACBBACAB. Dictionnaire final : 1=A, 2=B, 3=C, 4=AC, 5=CB, 6=BB, 7=BA, 8=ACA, 9=AB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 4=A? |
| 2 | 3 | C | 4=AC | connu | 5=C? |
| 3 | 2 | B | 5=CB | connu | 6=B? |
| 4 | 2 | B | 6=BB | connu | 7=B? |
| 5 | 4 | AC | 7=BA | connu | 8=AC? |
| 6 | 1 | A | 8=ACA | connu | 9=A? |
| 7 | 2 | B | 9=AB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-D02

Morceaux : A | B | C | A | C | B | AC ; texte : ABCACBAC. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CA, 7=AC, 8=CB, 9=BA. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 4=A? |
| 2 | 2 | B | 4=AB | connu | 5=B? |
| 3 | 3 | C | 5=BC | connu | 6=C? |
| 4 | 1 | A | 6=CA | connu | 7=A? |
| 5 | 3 | C | 7=AC | connu | 8=C? |
| 6 | 2 | B | 8=CB | connu | 9=B? |
| 7 | 7 | AC | 9=BA | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-D03

Morceaux : B | A | C | A | B | CA | B ; texte : BACABCAB. Dictionnaire final : 1=A, 2=B, 3=C, 4=BA, 5=AC, 6=CA, 7=AB, 8=BC, 9=CAB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu | 4=B? |
| 2 | 1 | A | 4=BA | connu | 5=A? |
| 3 | 3 | C | 5=AC | connu | 6=C? |
| 4 | 1 | A | 6=CA | connu | 7=A? |
| 5 | 2 | B | 7=AB | connu | 8=B? |
| 6 | 6 | CA | 8=BC | connu | 9=CA? |
| 7 | 2 | B | 9=CAB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-D04

Morceaux : A | B | C | AB | C | B | A | C ; texte : ABCABCBAC. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CA, 7=ABC, 8=CB, 9=BA, 10=AC. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 4=A? |
| 2 | 2 | B | 4=AB | connu | 5=B? |
| 3 | 3 | C | 5=BC | connu | 6=C? |
| 4 | 4 | AB | 6=CA | connu | 7=AB? |
| 5 | 3 | C | 7=ABC | connu | 8=C? |
| 6 | 2 | B | 8=CB | connu | 9=B? |
| 7 | 1 | A | 9=BA | connu | 10=A? |
| 8 | 3 | C | 10=AC | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-D05

Morceaux : C | A | B | A | C | B | CA | B ; texte : CABACBCAB. Dictionnaire final : 1=A, 2=B, 3=C, 4=CA, 5=AB, 6=BA, 7=AC, 8=CB, 9=BC, 10=CAB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | C | — | connu | 4=C? |
| 2 | 1 | A | 4=CA | connu | 5=A? |
| 3 | 2 | B | 5=AB | connu | 6=B? |
| 4 | 1 | A | 6=BA | connu | 7=A? |
| 5 | 3 | C | 7=AC | connu | 8=C? |
| 6 | 2 | B | 8=CB | connu | 9=B? |
| 7 | 4 | CA | 9=BC | connu | 10=CA? |
| 8 | 2 | B | 10=CAB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-N01

Morceaux : A | B | C | C | AB | A | C | B ; texte : ABCCABACB. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CC, 7=CA, 8=ABA, 9=AC, 10=CB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin. Réencodage : 1 2 3 3 4 1 3 2.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 4=A? |
| 2 | 2 | B | 4=AB | connu | 5=B? |
| 3 | 3 | C | 5=BC | connu | 6=C? |
| 4 | 3 | C | 6=CC | connu | 7=C? |
| 5 | 4 | AB | 7=CA | connu | 8=AB? |
| 6 | 1 | A | 8=ABA | connu | 9=A? |
| 7 | 3 | C | 9=AC | connu | 10=C? |
| 8 | 2 | B | 10=CB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-N02

Morceaux : B | A | C | C | BA | C | A | BA ; texte : BACCBACABA. Dictionnaire final : 1=A, 2=B, 3=C, 4=BA, 5=AC, 6=CC, 7=CB, 8=BAC, 9=CA, 10=AB. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin. Réencodage : 2 1 3 3 4 3 1 4.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu | 4=B? |
| 2 | 1 | A | 4=BA | connu | 5=A? |
| 3 | 3 | C | 5=AC | connu | 6=C? |
| 4 | 3 | C | 6=CC | connu | 7=C? |
| 5 | 4 | BA | 7=CB | connu | 8=BA? |
| 6 | 3 | C | 8=BAC | connu | 9=C? |
| 7 | 1 | A | 9=CA | connu | 10=A? |
| 8 | 4 | BA | 10=AB | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L56-P-N03

Morceaux : A | B | C | A | C | B | BC | AB ; texte : ABCACBBCAB. Dictionnaire final : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CA, 7=AC, 8=CB, 9=BB, 10=BCA. Chaque ajout complète le morceau précédent avec la première lettre du morceau courant. Aucune entrée complète supplémentaire en fin. Réencodage : 1 2 3 1 3 2 5 4.

| étape | code | morceau | entrée complétée | cas | attente après lecture |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu | 4=A? |
| 2 | 2 | B | 4=AB | connu | 5=B? |
| 3 | 3 | C | 5=BC | connu | 6=C? |
| 4 | 1 | A | 6=CA | connu | 7=A? |
| 5 | 3 | C | 7=AC | connu | 8=C? |
| 6 | 2 | B | 8=CB | connu | 9=B? |
| 7 | 5 | BC | 9=BB | connu | 10=BC? |
| 8 | 4 | AB | 10=BCA | connu | — |

Barème : Méthode : morceau et entrée complétée à chaque étape. / Résultat : texte exact, dictionnaire et vérification demandée.

## L57-P-F01

Texte : AAA. 1 cas particulier(s) : étape 2, code 3 → AA. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=AA.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 3 | AA | 3=AA | cas particulier |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-F02

Texte : BBBB. 1 cas particulier(s) : étape 2, code 3 → BB. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=BB, 4=BBB.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu |
| 2 | 3 | BB | 3=BB | cas particulier |
| 3 | 2 | B | 4=BBB | connu |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-F03

Texte : AAAAAA. 2 cas particulier(s) : étape 2, code 3 → AA ; étape 3, code 4 → AAA. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=AA, 4=AAA.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 3 | AA | 3=AA | cas particulier |
| 3 | 4 | AAA | 4=AAA | cas particulier |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-F04

Texte : CCCC. 1 cas particulier(s) : étape 2, code 4 → CC. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=C, 4=CC, 5=CCC.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 3 | C | — | connu |
| 2 | 4 | CC | 4=CC | cas particulier |
| 3 | 3 | C | 5=CCC | connu |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-F05

Texte : CBCBCBC. 1 cas particulier : étape 4, code 6 → CBC. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=C, 4=CB, 5=BC, 6=CBC.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 3 | C | — | connu |
| 2 | 2 | B | 4=CB | connu |
| 3 | 4 | CB | 5=BC | connu |
| 4 | 6 | CBC | 6=CBC | cas particulier |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-M01

Texte : BABABABAB. 1 cas particulier(s) : étape 4, code 5 → BAB. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=BA, 4=AB, 5=BAB, 6=BABA.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu |
| 2 | 1 | A | 3=BA | connu |
| 3 | 3 | BA | 4=AB | connu |
| 4 | 5 | BAB | 5=BAB | cas particulier |
| 5 | 4 | AB | 6=BABA | connu |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-M02

Texte : AAAAAAAAB. 2 cas particulier(s) : étape 2, code 3 → AA ; étape 3, code 4 → AAA. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=AA, 4=AAA, 5=AAAA, 6=AAB.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 3 | AA | 3=AA | cas particulier |
| 3 | 4 | AAA | 4=AAA | cas particulier |
| 4 | 3 | AA | 5=AAAA | connu |
| 5 | 2 | B | 6=AAB | connu |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-M03

Texte : BCBCBCBCB. 1 cas particulier(s) : étape 4, code 6 → BCB. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=C, 4=BC, 5=CB, 6=BCB, 7=BCBC.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu |
| 2 | 3 | C | 4=BC | connu |
| 3 | 4 | BC | 5=CB | connu |
| 4 | 6 | BCB | 6=BCB | cas particulier |
| 5 | 5 | CB | 7=BCBC | connu |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-M04

Texte : ABABABABABA. 1 cas particulier(s) : étape 4, code 5 → ABA. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=AB, 4=BA, 5=ABA, 6=ABAB, 7=BAB.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 2 | B | 3=AB | connu |
| 3 | 3 | AB | 4=BA | connu |
| 4 | 5 | ABA | 5=ABA | cas particulier |
| 5 | 4 | BA | 6=ABAB | connu |
| 6 | 4 | BA | 7=BAB | connu |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-M05

Texte : ACACACACAC. 1 cas particulier(s) : étape 4, code 6 → ACA. L'indice est exactement le prochain libre ; le morceau précédent fournit aussi sa première lettre. Dictionnaire : 1=A, 2=B, 3=C, 4=AC, 5=CA, 6=ACA, 7=ACAC, 8=CAC.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 3 | C | 4=AC | connu |
| 3 | 4 | AC | 5=CA | connu |
| 4 | 6 | ACA | 6=ACA | cas particulier |
| 5 | 5 | CA | 7=ACAC | connu |
| 6 | 3 | C | 8=CAC | connu |

Barème : Méthode : identifier le prochain indice libre et reconstruire w + première lettre de w. / Résultat : texte et ajouts exacts.

## L57-P-D01

Erreur à l'étape 1, code 3. Prochain indice libre : 3. Le premier code doit désigner un symbole initial. Préfixe décodé : (vide).

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |


Barème : Méthode : trace valide jusqu'à l'erreur. / Résultat : premier indice invalide et justification précise.

## L57-P-D02

Erreur à l'étape 2, code 4. Prochain indice libre : 3. Un code absent strictement supérieur au prochain indice libre est impossible. Préfixe décodé : A.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |

Barème : Méthode : trace valide jusqu'à l'erreur. / Résultat : premier indice invalide et justification précise.

## L57-P-D03

Erreur à l'étape 3, code 6. Prochain indice libre : 5. Un code absent strictement supérieur au prochain indice libre est impossible. Préfixe décodé : BA.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 2 | B | — | connu |
| 2 | 1 | A | 4=BA | connu |

Barème : Méthode : trace valide jusqu'à l'erreur. / Résultat : premier indice invalide et justification précise.

## L57-P-D04

Erreur à l'étape 4, code 7. Prochain indice libre : 5. Un code absent strictement supérieur au prochain indice libre est impossible. Préfixe décodé : ABAB.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 2 | B | 3=AB | connu |
| 3 | 3 | AB | 4=BA | connu |

Barème : Méthode : trace valide jusqu'à l'erreur. / Résultat : premier indice invalide et justification précise.

## L57-P-D05

Erreur à l'étape 4, code 0. Prochain indice libre : 6. Les indices commencent à 1. Préfixe décodé : CBCB.

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 3 | C | — | connu |
| 2 | 2 | B | 4=CB | connu |
| 3 | 4 | CB | 5=BC | connu |

Barème : Méthode : trace valide jusqu'à l'erreur. / Résultat : premier indice invalide et justification précise.

## L57-P-N01

Codes : 1 3 4 5 3 ; morceaux : A | AA | AAA | AAAA | AA ; retour exact : AAAAAAAAAAAA. Dictionnaire : 1=A, 2=B, 3=AA, 4=AAA, 5=AAAA, 6=AAAAA. LZW : 5 × 3 = 15 bits, 15/12 bits/symbole. Fixe : 12 × 1 = 12 bits, 1 bits/symbole. Surcoût LZW sur cet exemple, hors métadonnées. LZW code des chaînes et exploite des dépendances ; la borne du code symbole par symbole ne s'applique pas directement à ce coût.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | A | non | 1 | 3=AA |
| A | A | oui | — | — |
| AA | A | non | 3 | 4=AAA |
| A | A | oui | — | — |
| AA | A | oui | — | — |
| AAA | A | non | 4 | 5=AAAA |
| A | A | oui | — | — |
| AA | A | oui | — | — |
| AAA | A | oui | — | — |
| AAAA | A | non | 5 | 6=AAAAA |
| A | A | oui | — | — |
| AA | fin | — | 3 | — |

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 3 | AA | 3=AA | cas particulier |
| 3 | 4 | AAA | 4=AAA | cas particulier |
| 4 | 5 | AAAA | 5=AAAA | cas particulier |
| 5 | 3 | AA | 6=AAAAA | connu |

Barème : 1 point : encodage, décodage et dictionnaire cohérents. / 1 point : deux coûts, unités et interprétation correcte.

## L57-P-N02

Codes : 1 2 3 5 4 7 6 ; morceaux : A | B | AB | ABA | BA | BAB | ABAB ; retour exact : ABABABABABABABAB. Dictionnaire : 1=A, 2=B, 3=AB, 4=BA, 5=ABA, 6=ABAB, 7=BAB, 8=BABA. LZW : 7 × 4 = 28 bits, 28/16 bits/symbole. Fixe : 16 × 1 = 16 bits, 1 bits/symbole. Surcoût LZW sur cet exemple, hors métadonnées. LZW code des chaînes et exploite des dépendances ; la borne du code symbole par symbole ne s'applique pas directement à ce coût.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | B | non | 1 | 3=AB |
| B | A | non | 2 | 4=BA |
| A | B | oui | — | — |
| AB | A | non | 3 | 5=ABA |
| A | B | oui | — | — |
| AB | A | oui | — | — |
| ABA | B | non | 5 | 6=ABAB |
| B | A | oui | — | — |
| BA | B | non | 4 | 7=BAB |
| B | A | oui | — | — |
| BA | B | oui | — | — |
| BAB | A | non | 7 | 8=BABA |
| A | B | oui | — | — |
| AB | A | oui | — | — |
| ABA | B | oui | — | — |
| ABAB | fin | — | 6 | — |

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 2 | B | 3=AB | connu |
| 3 | 3 | AB | 4=BA | connu |
| 4 | 5 | ABA | 5=ABA | cas particulier |
| 5 | 4 | BA | 6=ABAB | connu |
| 6 | 7 | BAB | 7=BAB | cas particulier |
| 7 | 6 | ABAB | 8=BABA | connu |

Barème : 1 point : encodage, décodage et dictionnaire cohérents. / 1 point : deux coûts, unités et interprétation correcte.

## L57-P-N03

Codes : 1 2 3 4 6 5 7 10 5 ; morceaux : A | B | C | AB | CA | BC | ABC | ABCA | BC ; retour exact : ABCABCABCABCABCABC. Dictionnaire : 1=A, 2=B, 3=C, 4=AB, 5=BC, 6=CA, 7=ABC, 8=CAB, 9=BCA, 10=ABCA, 11=ABCAB. LZW : 9 × 4 = 36 bits, 36/18 bits/symbole. Fixe : 18 × 2 = 36 bits, 2 bits/symbole. Égalité sur cet exemple, hors métadonnées. LZW code des chaînes et exploite des dépendances ; la borne du code symbole par symbole ne s'applique pas directement à ce coût.

| w | c | wc connu ? | sortie | ajout |
| --- | --- | --- | --- | --- |
| A | B | non | 1 | 4=AB |
| B | C | non | 2 | 5=BC |
| C | A | non | 3 | 6=CA |
| A | B | oui | — | — |
| AB | C | non | 4 | 7=ABC |
| C | A | oui | — | — |
| CA | B | non | 6 | 8=CAB |
| B | C | oui | — | — |
| BC | A | non | 5 | 9=BCA |
| A | B | oui | — | — |
| AB | C | oui | — | — |
| ABC | A | non | 7 | 10=ABCA |
| A | B | oui | — | — |
| AB | C | oui | — | — |
| ABC | A | oui | — | — |
| ABCA | B | non | 10 | 11=ABCAB |
| B | C | oui | — | — |
| BC | fin | — | 5 | — |

| étape | code | morceau | entrée complétée | cas |
| --- | --- | --- | --- | --- |
| 1 | 1 | A | — | connu |
| 2 | 2 | B | 4=AB | connu |
| 3 | 3 | C | 5=BC | connu |
| 4 | 4 | AB | 6=CA | connu |
| 5 | 6 | CA | 7=ABC | connu |
| 6 | 5 | BC | 8=CAB | connu |
| 7 | 7 | ABC | 9=BCA | connu |
| 8 | 10 | ABCA | 10=ABCA | cas particulier |
| 9 | 5 | BC | 11=ABCAB | connu |

Barème : 1 point : encodage, décodage et dictionnaire cohérents. / 1 point : deux coûts, unités et interprétation correcte.
