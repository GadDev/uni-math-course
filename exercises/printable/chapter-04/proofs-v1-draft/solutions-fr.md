# Corrigé séparé — arbres et preuves (L50–L54)

Source finie, au moins deux symboles, probabilités strictement positives et normalisées sauf contre-exemple explicite ; logarithmes en base 2 pour les bits. Oui = 1, non = 0. Pour les blocs, tirages i.i.d., blocs complets, hors métadonnées. F/M/D : 1 point, 0,5 par critère ; N : 2 points, 1 par critère. Toute réponse mathématiquement équivalente et tout arbre de Huffman valide en cas d'ex æquo sont acceptés ; le maximum doit correspondre à l'arbre choisi. Travaux originaux non officiels. Les réciproques de Kraft, preuves du cas préfixe et bornes quantitatives de Shannon sont des compléments pédagogiques explicites.

## L50-P-F01

1. Chemins (oui=1, non=0) : A=1, B=01, C=00 ; profondeurs (1, 2, 2).
2. E(Q) = (5×1 + 2×2 + 1×2)/8 = 11/8 questions en moyenne ; maximum 2.
3. Chaque feuille identifie exactement un symbole.



```text
?
1 (oui) ─ A
0 (non) ─ ?
          1 (oui) ─ B
          0 (non) ─ C
```

Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L50-P-F02

1. Chemins (oui=1, non=0) : A=11, B=10, C=01, D=00 ; profondeurs (2, 2, 2, 2).
2. E(Q) = (3×2 + 2×2 + 1×2 + 2×2)/8 = 2 questions en moyenne ; maximum 2.
3. Toutes les profondeurs valent 2, donc toute distribution normalisée donne 2.



```text
?
1 (oui) ─ ?
          1 (oui) ─ A
          0 (non) ─ B
0 (non) ─ ?
          1 (oui) ─ C
          0 (non) ─ D
```

Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L50-P-F03

1. Chemins (oui=1, non=0) : A=1, B=01, C=001, D=000 ; profondeurs (1, 2, 3, 3).
2. E(Q) = (8×1 + 4×2 + 3×3 + 1×3)/16 = 7/4 questions en moyenne ; maximum 3.
3. C suit 0,0,1 : non, non, oui.



```text
?
1 (oui) ─ A
0 (non) ─ ?
          1 (oui) ─ B
          0 (non) ─ ?
                    1 (oui) ─ C
                    0 (non) ─ D
```

Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L50-P-F04

1. Chemins (oui=1, non=0) : A=11, B=10, C=011, D=010, E=00 ; profondeurs (2, 2, 3, 3, 2).
2. E(Q) = (3×2 + 3×2 + 2×3 + 1×3 + 3×2)/12 = 9/4 questions en moyenne ; maximum 3.
3. Chaque feuille identifie exactement un symbole.



```text
?
1 (oui) ─ ?
          1 (oui) ─ A
          0 (non) ─ B
0 (non) ─ ?
          1 (oui) ─ ?
                    1 (oui) ─ C
                    0 (non) ─ D
          0 (non) ─ E
```

Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L50-P-F05

1. Chemins (oui=1, non=0) : A=1, B=011, C=010, D=00 ; profondeurs (1, 3, 3, 2).
2. E(Q) = (7×1 + 2×3 + 1×3 + 6×2)/16 = 7/4 questions en moyenne ; maximum 3.
3. A (7/16) coûte 1 question ; C (1/16) en coûte 3.



```text
?
1 (oui) ─ A
0 (non) ─ ?
          1 (oui) ─ ?
                    1 (oui) ─ B
                    0 (non) ─ C
          0 (non) ─ D
```

Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L50-P-M01

1. Arbre A d'abord : A=1, B=01, C=00 ; profondeurs (1,2,2). E₁ = 7/5.
2. Arbre C d'abord : A=01, B=00, C=1 ; profondeurs (2,2,1). E₂ = 19/10.
3. Les deux maxima valent 2. A est plus probable que C, donc E₁ < E₂ : choisir A d'abord.

![A isolé à la racine](figures/L50-M1-A.svg)

![C isolé à la racine](figures/L50-M1-C.svg)

Barème : Deux arbres cohérents avec les réponses. / Deux moyennes et comparaison justifiée..

## L50-P-M02

1. Arbre A d'abord : A=1, B=01, C=00 ; profondeurs (1,2,2). E₁ = 23/16.
2. Arbre C d'abord : A=01, B=00, C=1 ; profondeurs (2,2,1). E₂ = 29/16.
3. Les deux maxima valent 2. A est plus probable que C, donc E₁ < E₂ : choisir A d'abord.

![A isolé à la racine](figures/L50-M2-A.svg)

![C isolé à la racine](figures/L50-M2-C.svg)

Barème : Deux arbres cohérents avec les réponses. / Deux moyennes et comparaison justifiée..

## L50-P-M03

1. Arbre A d'abord : A=1, B=01, C=00 ; profondeurs (1,2,2). E₁ = 25/16.
2. Arbre C d'abord : A=01, B=00, C=1 ; profondeurs (2,2,1). E₂ = 7/4.
3. Les deux maxima valent 2. A est plus probable que C, donc E₁ < E₂ : choisir A d'abord.

![A isolé à la racine](figures/L50-M3-A.svg)

![C isolé à la racine](figures/L50-M3-C.svg)

Barème : Deux arbres cohérents avec les réponses. / Deux moyennes et comparaison justifiée..

## L50-P-M04

1. Arbre A d'abord : A=1, B=01, C=00 ; profondeurs (1,2,2). E₁ = 7/5.
2. Arbre C d'abord : A=01, B=00, C=1 ; profondeurs (2,2,1). E₂ = 39/20.
3. Les deux maxima valent 2. A est plus probable que C, donc E₁ < E₂ : choisir A d'abord.

![A isolé à la racine](figures/L50-M4-A.svg)

![C isolé à la racine](figures/L50-M4-C.svg)

Barème : Deux arbres cohérents avec les réponses. / Deux moyennes et comparaison justifiée..

## L50-P-M05

1. Arbre A d'abord : A=1, B=01, C=00 ; profondeurs (1,2,2). E₁ = 19/12.
2. Arbre C d'abord : A=01, B=00, C=1 ; profondeurs (2,2,1). E₂ = 7/4.
3. Les deux maxima valent 2. A est plus probable que C, donc E₁ < E₂ : choisir A d'abord.

![A isolé à la racine](figures/L50-M5-A.svg)

![C isolé à la racine](figures/L50-M5-C.svg)

Barème : Deux arbres cohérents avec les réponses. / Deux moyennes et comparaison justifiée..

## L50-P-D01

1. Fusions des deux poids minimaux : 2+2=4 ; 4+4=8 ; 8+8=16. Une orientation possible donne A=0, B=10, C=110, D=111.
2. Pour chaque nœud, demander « le symbole appartient-il aux feuilles de la branche 1 ? ».
3. Coût total pondéré 28, moyenne 7/4 questions, maximum 3 pour cet arbre. Optimalité par Huffman ; autres choix de poids égaux et orientations acceptés (leur maximum peut différer).

![Un arbre optimal possible](figures/L50-D1.svg)

Barème : Fusions minimales et arbre/questionnement valides. / Coût pondéré, maximum de son arbre et justification..

## L50-P-D02

1. Fusions des deux poids minimaux : 3+3=6 ; 5+6=11 ; 9+11=20. Une orientation possible donne A=0, B=10, C=110, D=111.
2. Pour chaque nœud, demander « le symbole appartient-il aux feuilles de la branche 1 ? ».
3. Coût total pondéré 37, moyenne 37/20 questions, maximum 3 pour cet arbre. Optimalité par Huffman ; autres choix de poids égaux et orientations acceptés (leur maximum peut différer).

![Un arbre optimal possible](figures/L50-D2.svg)

Barème : Fusions minimales et arbre/questionnement valides. / Coût pondéré, maximum de son arbre et justification..

## L50-P-D03

1. Fusions des deux poids minimaux : 2+2=4 ; 4+4=8 ; 4+6=10 ; 8+10=18. Une orientation possible donne A=11, B=00, C=01, D=100, E=101.
2. Pour chaque nœud, demander « le symbole appartient-il aux feuilles de la branche 1 ? ».
3. Coût total pondéré 40, moyenne 20/9 questions, maximum 3 pour cet arbre. Optimalité par Huffman ; autres choix de poids égaux et orientations acceptés (leur maximum peut différer).

![Un arbre optimal possible](figures/L50-D3.svg)

Barème : Fusions minimales et arbre/questionnement valides. / Coût pondéré, maximum de son arbre et justification..

## L50-P-D04

1. Fusions des deux poids minimaux : 2+2=4 ; 3+4=7 ; 7+7=14 ; 10+14=24. Une orientation possible donne A=0, B=10, C=110, D=1110, E=1111.
2. Pour chaque nœud, demander « le symbole appartient-il aux feuilles de la branche 1 ? ».
3. Coût total pondéré 49, moyenne 49/24 questions, maximum 4 pour cet arbre. Optimalité par Huffman ; autres choix de poids égaux et orientations acceptés (leur maximum peut différer).

![Un arbre optimal possible](figures/L50-D4.svg)

Barème : Fusions minimales et arbre/questionnement valides. / Coût pondéré, maximum de son arbre et justification..

## L50-P-D05

1. Fusions des deux poids minimaux : 1+1=2 ; 1+1=2 ; 1+1=2 ; 1+2=3 ; 2+2=4 ; 3+4=7. Une orientation possible donne A=010, B=011, C=100, D=101, E=110, F=111, G=00.
2. Pour chaque nœud, demander « le symbole appartient-il aux feuilles de la branche 1 ? ».
3. Coût total pondéré 20, moyenne 20/7 questions, maximum 3 pour cet arbre. Optimalité par Huffman ; autres choix de poids égaux et orientations acceptés (leur maximum peut différer).

![Un arbre optimal possible](figures/L50-D5.svg)

Barème : Fusions minimales et arbre/questionnement valides. / Coût pondéré, maximum de son arbre et justification..

## L50-P-N01

1. Deux questions donnent au plus 4 feuilles ; il faut au moins 3 au pire.
2. Un arbre préfixe : 00, 010, 011, 100, 101, 110, 111. Fusions Huffman de sept poids 1 : 1+1=2 (trois fois), 1+2=3, 2+2=4, 3+4=7.
3. Coût (2+6×3)/7=20/7 ; stratégie séquentielle : (1+2+3+4+5+6+6)/7=27/7. Chaque trajet est entier, mais son espérance n'a pas à l'être.

![Sept feuilles](figures/L50-N1.svg)

Barème : 1 pt : borne et arbre optimal avec justification. / 1 pt : comparaison exacte et distinction moyenne/individuel..

## L50-P-N02

1. Si p>q et a>b, l'ancien coût p×a+q×b moins le coût échangé p×b+q×a vaut (p−q)(a−b)>0.
2. Donc D reçoit 1, C reçoit 2, A et B reçoivent 3. Un code possible D=1, C=01, A=001, B=000.
3. Moyenne optimale pour cette forme : (9+8+3+6)/16=26/16=13/8.

![Placement après échanges](figures/L50-N2.svg)

Barème : 1 pt : preuve d'échange et placement. / 1 pt : code et moyenne exacte..

## L50-P-N03

1. Arbre équilibré : A=00, B=01, C=10, D=110, E=111 ; coût (16+8+4+3+3)/16=17/8, maximum 3.
2. Huffman fusionne 1+1=2, 2+2=4, 4+4=8, 8+8=16 ; coût 30/16=15/8, maximum 4. Code A=1, B=01, C=001, D=0001, E=0000.
3. Les probabilités sont 1/2,1/4,1/8,1/16,1/16 : H=15/8 bits/symbole. Huffman minimise la moyenne, pas nécessairement le maximum.

![Arbre équilibré](figures/L50-N3-balanced.svg)

![Arbre optimal en moyenne](figures/L50-N3-huffman.svg)

Barème : 1 pt : deux arbres et coûts corrects. / 1 pt : entropie et compromis justifiés..

## L51-P-F01

1. M=2. K = (1+1+1)/4 = 3/4.
2. K≤1 : McMillan n'exclut pas ces longueurs ; par la réciproque de Kraft (complément), un code préfixe existe. Cela ne garantit pas une attribution quelconque.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L51-P-F02

1. M=3. K = (4+4+1)/8 = 9/8.
2. K>1 : aucun code à décodage unique de ces longueurs.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L51-P-F03

1. M=3. K = (2+1+1+1)/8 = 5/8.
2. K≤1 : McMillan n'exclut pas ces longueurs ; par la réciproque de Kraft (complément), un code préfixe existe. Cela ne garantit pas une attribution quelconque.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L51-P-F04

1. M=3. K = (4+1+1+1+1)/8 = 1.
2. K≤1 : McMillan n'exclut pas ces longueurs ; par la réciproque de Kraft (complément), un code préfixe existe. Cela ne garantit pas une attribution quelconque.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L51-P-F05

1. M=4. K = (4+4+2+1)/16 = 11/16.
2. K≤1 : McMillan n'exclut pas ces longueurs ; par la réciproque de Kraft (complément), un code préfixe existe. Cela ne garantit pas une attribution quelconque.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L51-P-M01

1. 00 → 00
2. 01 → 01
3. 10 → 10
4. Positions libres : 11. K=3/4=3/4 ; fraction libre 1/4.
5. Les groupes sont disjoints et aucun mot n'est préfixe d'un autre.

![Feuilles des mots réservés (branches non utilisées omises)](figures/L51-M1.svg)

Barème : Réservations disjointes correctement représentées. / Somme et justification préfixe..

## L51-P-M02

1. 0 → 000, 001, 010, 011
2. 100 → 100
3. 101 → 101
4. Positions libres : 110, 111. K=6/8=3/4 ; fraction libre 1/4.
5. Les groupes sont disjoints et aucun mot n'est préfixe d'un autre.

![Feuilles des mots réservés (branches non utilisées omises)](figures/L51-M2.svg)

Barème : Réservations disjointes correctement représentées. / Somme et justification préfixe..

## L51-P-M03

1. 00 → 000, 001
2. 01 → 010, 011
3. 110 → 110
4. 111 → 111
5. Positions libres : 100, 101. K=6/8=3/4 ; fraction libre 1/4.
6. Les groupes sont disjoints et aucun mot n'est préfixe d'un autre.

![Feuilles des mots réservés (branches non utilisées omises)](figures/L51-M3.svg)

Barème : Réservations disjointes correctement représentées. / Somme et justification préfixe..

## L51-P-M04

1. 01 → 010, 011
2. 10 → 100, 101
3. 110 → 110
4. Positions libres : 000, 001, 111. K=5/8=5/8 ; fraction libre 3/8.
5. Les groupes sont disjoints et aucun mot n'est préfixe d'un autre.

![Feuilles des mots réservés (branches non utilisées omises)](figures/L51-M4.svg)

Barème : Réservations disjointes correctement représentées. / Somme et justification préfixe..

## L51-P-M05

1. 000 → 000
2. 001 → 001
3. 01 → 010, 011
4. 1 → 100, 101, 110, 111
5. Positions libres : aucune. K=8/8=1 ; fraction libre 0.
6. Les groupes sont disjoints et aucun mot n'est préfixe d'un autre.

![Feuilles des mots réservés (branches non utilisées omises)](figures/L51-M5.svg)

Barème : Réservations disjointes correctement représentées. / Somme et justification préfixe..

## L51-P-D01

1. M=4, K=3/4≤1 ; les blocs occupent 12 positions sur 16.
2. En classant les longueurs, chaque début est multiple de la taille suivante. Un choix dans l'ordre demandé : A=0, B=100, C=1010, D=1011.
3. Les intervalles ne se recouvrent pas, donc le code est préfixe. Place libre 1/4. Autre attribution préfixe de mêmes longueurs acceptée.

![Construction préfixe possible](figures/L51-D1.svg)

Barème : Construction valide avec longueurs exactes. / Justification des réservations et place libre..

## L51-P-D02

1. M=3, K=7/8≤1 ; les blocs occupent 7 positions sur 8.
2. En classant les longueurs, chaque début est multiple de la taille suivante. Un choix dans l'ordre demandé : A=00, B=01, C=100, D=101, E=110.
3. Les intervalles ne se recouvrent pas, donc le code est préfixe. Place libre 1/8. Autre attribution préfixe de mêmes longueurs acceptée.

![Construction préfixe possible](figures/L51-D2.svg)

Barème : Construction valide avec longueurs exactes. / Justification des réservations et place libre..

## L51-P-D03

1. M=4, K=11/16≤1 ; les blocs occupent 11 positions sur 16.
2. En classant les longueurs, chaque début est multiple de la taille suivante. Un choix dans l'ordre demandé : A=00, B=010, C=011, D=1000, E=1001, F=1010.
3. Les intervalles ne se recouvrent pas, donc le code est préfixe. Place libre 5/16. Autre attribution préfixe de mêmes longueurs acceptée.

![Construction préfixe possible](figures/L51-D3.svg)

Barème : Construction valide avec longueurs exactes. / Justification des réservations et place libre..

## L51-P-D04

1. M=4, K=1≤1 ; les blocs occupent 16 positions sur 16.
2. En classant les longueurs, chaque début est multiple de la taille suivante. Un choix dans l'ordre demandé : A=0, B=10, C=1100, D=1101, E=1110, F=1111.
3. Les intervalles ne se recouvrent pas, donc le code est préfixe. Place libre 0. Autre attribution préfixe de mêmes longueurs acceptée.

![Construction préfixe possible](figures/L51-D4.svg)

Barème : Construction valide avec longueurs exactes. / Justification des réservations et place libre..

## L51-P-D05

1. M=3, K=3/4≤1 ; les blocs occupent 6 positions sur 8.
2. En classant les longueurs, chaque début est multiple de la taille suivante. Un choix dans l'ordre demandé : A=000, B=001, C=010, D=011, E=100, F=101.
3. Les intervalles ne se recouvrent pas, donc le code est préfixe. Place libre 1/4. Autre attribution préfixe de mêmes longueurs acceptée.

![Construction préfixe possible](figures/L51-D5.svg)

Barème : Construction valide avec longueurs exactes. / Justification des réservations et place libre..

## L51-P-N01

1. K=1/2+1/4+1/4=1.
2. AB donne 110, mais une collision plus directe est AC=101=BA : A puis C donne 1|01, B puis A donne 10|1.
3. Un code préfixe de mêmes longueurs : A=1, B=00, C=01. McMillan donne la nécessité pour le décodage unique ; Kraft garantit l'existence d'une attribution préfixe, pas l'attribution initiale.

![Attribution réparée](figures/L51-N1.svg)

Barème : 1 pt : somme et collision exacte. / 1 pt : code réparé et portée des théorèmes..

## L51-P-N02

1. Un mot de longueur ℓᵢ possède exactement 2^(M−ℓᵢ) prolongements de longueur M.
2. Si deux groupes se recouvrent, les deux mots sont préfixes d'un même mot : le plus court serait préfixe de l'autre. Contradiction.
3. Donc Σ 2^(M−ℓᵢ)≤2^M. Diviser par 2^M>0 donne K≤1.
4. Un code à décodage unique peut ne pas être préfixe : l'argument de disjonction ne s'applique pas à tous ces codes. McMillan général est admis dans le cours.



Barème : 1 pt : comptage et disjonction prouvés. / 1 pt : division et portée correcte..

## L51-P-N03

1. K=1/4+1/4+1/8+1/8=3/4. Reste 1/4, soit quatre positions de longueur 4.
2. Choix : 00,01,100,101 ; ajouter 1100,1101,1110,1111. Les huit mots sont préfixes.
3. Un cinquième mot de longueur 4 donne K=3/4+5/16=17/16>1, interdit par McMillan.

![Capacité entièrement utilisée](figures/L51-N3.svg)

Barème : 1 pt : capacité exacte et table préfixe. / 1 pt : preuve d'impossibilité par McMillan..

## L52-P-F01

1. g(1)=0. g'(x)=1−1/x=(x−1)/x.
2. x>0 : signe négatif avant 1, nul en 1, positif après. Minimum global 0 en 1.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L52-P-F02

1. ln 2<1 et ln(1/2)=−ln 2<−1/2, par le lemme logarithmique.
2. Les deux inégalités sont strictes car ni 2 ni 1/2 ne valent 1.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L52-P-F03

1. Ratios : 2 et 2/3, tous positifs.
2. Différences : 1/4 et −1/4 ; somme 0.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L52-P-F04

1. Chaque terme est strictement positif ; les deux sommes valent 1.
2. Les distributions diffèrent : la borne de Gibbs est stricte.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L52-P-F05

1. Développer : Σ pᵢ ln qᵢ−Σ pᵢ ln pᵢ≤0.
2. Multiplier par −1 inverse : −Σ pᵢ ln qᵢ≥−Σ pᵢ ln pᵢ. Diviser par ln 2>0 conserve le sens.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L52-P-M01

1. Les distributions sont positives et normalisées. H(p)=−(1/2×log₂(1/2) + 1/4×log₂(1/4) + 1/4×log₂(1/4)) ≈ 1,5 bits/symbole.
2. C(p,q)=−(1/2×log₂(1/4) + 1/4×log₂(1/4) + 1/4×log₂(1/2)) ≈ 1,75 bits/symbole.
3. Écart C−H ≈ 0,25>0 ; p≠q. Les poids restent p dans les deux sommes.



Barème : Deux sommes avec pondérations correctes. / Écart, unités et égalité/stricte justifiés..

## L52-P-M02

1. Les distributions sont positives et normalisées. H(p)=−(1/4×log₂(1/4) + 1/4×log₂(1/4) + 1/2×log₂(1/2)) ≈ 1,5 bits/symbole.
2. C(p,q)=−(1/4×log₂(1/4) + 1/4×log₂(1/2) + 1/2×log₂(1/4)) ≈ 1,75 bits/symbole.
3. Écart C−H ≈ 0,25>0 ; p≠q. Les poids restent p dans les deux sommes.



Barème : Deux sommes avec pondérations correctes. / Écart, unités et égalité/stricte justifiés..

## L52-P-M03

1. Les distributions sont positives et normalisées. H(p)=−(1/2×log₂(1/2) + 1/4×log₂(1/4) + 1/8×log₂(1/8) + 1/8×log₂(1/8)) ≈ 1,75 bits/symbole.
2. C(p,q)=−(1/2×log₂(1/4) + 1/4×log₂(1/2) + 1/8×log₂(1/8) + 1/8×log₂(1/8)) ≈ 2 bits/symbole.
3. Écart C−H ≈ 0,25>0 ; p≠q. Les poids restent p dans les deux sommes.



Barème : Deux sommes avec pondérations correctes. / Écart, unités et égalité/stricte justifiés..

## L52-P-M04

1. Les distributions sont positives et normalisées. H(p)=−(1/2×log₂(1/2) + 1/4×log₂(1/4) + 1/4×log₂(1/4)) ≈ 1,5 bits/symbole.
2. C(p,q)=−(1/2×log₂(1/3) + 1/4×log₂(1/3) + 1/4×log₂(1/3)) ≈ 1,58496 bits/symbole.
3. Écart C−H ≈ 0,08496>0 ; p≠q. Les poids restent p dans les deux sommes.



Barème : Deux sommes avec pondérations correctes. / Écart, unités et égalité/stricte justifiés..

## L52-P-M05

1. Les distributions sont positives et normalisées. H(p)=−(3/4×log₂(3/4) + 1/4×log₂(1/4)) ≈ 0,81128 bits/symbole.
2. C(p,q)=−(3/4×log₂(1/4) + 1/4×log₂(3/4)) ≈ 1,60376 bits/symbole.
3. Écart C−H ≈ 0,79248>0 ; p≠q. Les poids restent p dans les deux sommes.



Barème : Deux sommes avec pondérations correctes. / Écart, unités et égalité/stricte justifiés..

## L52-P-D01

1. Sur ]0,+∞[, g'(x)=(x−1)/x. Signe − sur ]0,1[, 0 en 1, + sur ]1,+∞[.
2. g décroît jusqu'à 0 puis croît. Donc g(x)≥0, égalité seulement en 1.
3. Réarranger donne ln x≤x−1.



Barème : Hypothèses et transformations correctement justifiées. / Conclusion, signe et condition d'égalité lorsque demandée..

## L52-P-D02

1. Poser t=qᵢ/pᵢ>0. ln(qᵢ/pᵢ)≤qᵢ/pᵢ−1.
2. Multiplier par pᵢ>0 : pᵢ ln(qᵢ/pᵢ)≤qᵢ−pᵢ.
3. Sommer : Σ pᵢ ln(qᵢ/pᵢ)≤1−1=0. Développer le quotient, changer de signe : −Σ pᵢ ln qᵢ≥−Σ pᵢ ln pᵢ.



Barème : Hypothèses et transformations correctement justifiées. / Conclusion, signe et condition d'égalité lorsque demandée..

## L52-P-D03

1. −pᵢ<0, donc −pᵢ ln(qᵢ/pᵢ)≥pᵢ−qᵢ.
2. Sommer : −Σ pᵢ ln(qᵢ/pᵢ)≥0.
3. Développer et diviser par ln 2>0 : C−H≥0.



Barème : Hypothèses et transformations correctement justifiées. / Conclusion, signe et condition d'égalité lorsque demandée..

## L52-P-D04

1. Les écarts eᵢ=pᵢ[(qᵢ/pᵢ−1)−ln(qᵢ/pᵢ)] sont non négatifs.
2. Σ eᵢ=0 implique eᵢ=0 pour tout i. pᵢ>0, donc qᵢ/pᵢ=1 par le lemme logarithmique.
3. Réciproquement p=q donne tous les écarts nuls.



Barème : Hypothèses et transformations correctement justifiées. / Conclusion, signe et condition d'égalité lorsque demandée..

## L52-P-D05

1. q somme à 1/4, pas à 1. q'=(1/2,1/2).
2. C(p,q')=1 et H(p)=1 bit/symbole.
3. Le modèle normalisé est p : égalité. Ne pas traiter les poids bruts comme une distribution.



Barème : Hypothèses et transformations correctement justifiées. / Conclusion, signe et condition d'égalité lorsque demandée..

## L52-P-N01

1. H(p)=H(q)=3/2. C(p,q)=2/2+1/4+2/4=7/4. C(q,p)=1/4+2/2+2/4=7/4.
2. Chaque écart vaut 1/4 bit/symbole. Ils coïncident ici, sans que la symétrie soit générale.
3. Gibbs est strict dès qu'au moins un ratio qᵢ/pᵢ diffère de 1 ; pondérations strictement positives.



Barème : 1 pt : deux calculs. / 1 pt : preuve de stricte inégalité..

## L52-P-N02

1. t=qᵢ/pᵢ>0 ; ln t≤t−1.
2. pᵢ>0 : pᵢ ln(qᵢ/pᵢ)≤qᵢ−pᵢ.
3. Σ(qᵢ−pᵢ)=0, donc Σ pᵢ ln(qᵢ/pᵢ)≤0.
4. Développer ln qᵢ−ln pᵢ. Multiplier par −1 (inverse le sens) puis diviser par ln 2>0.
5. −Σ pᵢ log₂ qᵢ≥−Σ pᵢ log₂ pᵢ. Égalité iff tous les écarts non négatifs sont nuls, donc p=q.



Barème : 1 pt : substitution, multiplication, somme. / 1 pt : signes, base et égalité..

## L52-P-N03

1. C(p,q)=log₂3≈1,58496 ; H(p)=3/2 ; écart log₂3−3/2≈0,08496 bit/symbole.
2. Le code 0,10,11 a L=3/2 et atteint H, donc optimal.
3. Les longueurs idéales −log₂qᵢ ne sont pas entières ici ; Gibbs compare des distributions, pas des mots binaires.



Barème : 1 pt : entropie croisée et écart. / 1 pt : code entier, optimalité et interprétation..

## L53-P-F01

1. Poids (1/2, 1/4) ; K=3/4. q=(2/3, 1/3) est positif et normalisé.
2. L=3/2 bits/symbole. Gibbs s'applique à p et q.



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-F02

1. Poids (1/4, 1/4, 1/8) ; K=5/8. q=(2/5, 2/5, 1/5) est positif et normalisé.
2. L=9/4 bits/symbole. Gibbs s'applique à p et q.



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-F03

1. Poids (1/4, 1/4, 1/2) ; K=1. q=(1/4, 1/4, 1/2) est positif et normalisé.
2. L=3/2 bits/symbole. Gibbs s'applique à p et q.



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-F04

1. Poids (1/8, 1/4, 1/8) ; K=1/2. q=(1/4, 1/2, 1/4) est positif et normalisé.
2. L=5/2 bits/symbole. Gibbs s'applique à p et q.



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-F05

1. Poids (1/2, 1/2) ; K=1. q=(1/2, 1/2) est positif et normalisé.
2. L=1 bits/symbole. Gibbs s'applique à p et q.



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-M01

1. Poids (1/2, 1/4, 1/8, 1/8) ; K=1. q=(1/2, 1/4, 1/8, 1/8) est positif et normalisé.
2. L=7/4 bits/symbole. Gibbs s'applique à p et q.
3. H≈1,75, L+log₂K≈1,75, L≈1,75 bits/symbole.
4. Première inégalité égale (p=q) ; seconde égale (K=1).



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-M02

1. Poids (1/2, 1/4, 1/4) ; K=1. q=(1/2, 1/4, 1/4) est positif et normalisé.
2. L=7/4 bits/symbole. Gibbs s'applique à p et q.
3. H≈1,5, L+log₂K≈1,75, L≈1,75 bits/symbole.
4. Première inégalité stricte (p≠q) ; seconde égale (K=1).



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-M03

1. Poids (1/8, 1/8, 1/8, 1/8) ; K=1/2. q=(1/4, 1/4, 1/4, 1/4) est positif et normalisé.
2. L=3 bits/symbole. Gibbs s'applique à p et q.
3. H≈2, L+log₂K≈2, L≈3 bits/symbole.
4. Première inégalité égale (p=q) ; seconde stricte (K<1).



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-M04

1. Poids (1/4, 1/4, 1/8, 1/8) ; K=3/4. q=(1/3, 1/3, 1/6, 1/6) est positif et normalisé.
2. L=5/2 bits/symbole. Gibbs s'applique à p et q.
3. H≈1,90564, L+log₂K≈2,08496, L≈2,5 bits/symbole.
4. Première inégalité stricte (p≠q) ; seconde stricte (K<1).



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-M05

1. Poids (1/8, 1/8, 1/4) ; K=1/2. q=(1/4, 1/4, 1/2) est positif et normalisé.
2. L=5/2 bits/symbole. Gibbs s'applique à p et q.
3. H≈1,5, L+log₂K≈1,5, L≈2,5 bits/symbole.
4. Première inégalité égale (p=q) ; seconde stricte (K<1).



Barème : Poids, normalisation et calculs corrects. / Hypothèses et conclusion de la comparaison demandée..

## L53-P-D01

1. Alphabet fini d'au moins deux symboles, pᵢ>0 et Σpᵢ=1 ; code binaire à décodage unique de mots non vides.
2. McMillan : 0<K=Σ2^(−ℓᵢ)≤1. Gibbs : p et q=2^(−ℓᵢ)/K sont des distributions positives normalisées.
3. Conclusion H(S)≤L(c), en bits par symbole.



Barème : Hypothèses et étapes correctes. / Conclusion ou contre-exemple justifiés..

## L53-P-D02

1. Les poids 2^(−ℓᵢ)>0 et K est leur somme positive.
2. Σqᵢ=(1/K)Σ2^(−ℓᵢ)=1, chaque qᵢ>0.
3. Un code préfixe incomplet peut laisser de la capacité (ex. 00,01 : K=1/2).



Barème : Hypothèses et étapes correctes. / Conclusion ou contre-exemple justifiés..

## L53-P-D03

1. log₂(2^(−ℓᵢ)/K)=−ℓᵢ−log₂K.
2. −Σpᵢ(−ℓᵢ−log₂K)=Σpᵢℓᵢ+log₂K Σpᵢ.
3. Σpᵢ=1 : L+log₂K. Le plus est indispensable.



Barème : Hypothèses et étapes correctes. / Conclusion ou contre-exemple justifiés..

## L53-P-D04

1. H≤L+log₂K≤L. L=H implique égalité des deux étapes.
2. Gibbs impose p=q ; log₂K=0 impose K=1. Alors pᵢ=2^(−ℓᵢ).
3. Réciproquement, si pᵢ=2^(−ℓᵢ), H=−Σpᵢ(−ℓᵢ)=L.



Barème : Hypothèses et étapes correctes. / Conclusion ou contre-exemple justifiés..

## L53-P-D05

1. Atteindre H imposerait 1/3=2^(−ℓ) pour un entier positif ℓ, impossible car 3 n'est pas une puissance de 2.
2. Huffman : 0,10,11 ; L=5/3 et H=log₂3≈1,58496. La moyenne est strictement plus grande.
3. Le code de Huffman est optimal par son théorème, pas parce qu'il atteint H.



Barème : Hypothèses et étapes correctes. / Conclusion ou contre-exemple justifiés..

## L53-P-N01

1. Hypothèses : pᵢ>0, Σpᵢ=1, code binaire à décodage unique, longueurs positives. McMillan : 0<K=Σ2^(−ℓᵢ)≤1.
2. Poser qᵢ=2^(−ℓᵢ)/K ; qᵢ>0 et Σqᵢ=1.
3. Gibbs : H≤−Σpᵢlog₂qᵢ.
4. Développer : −Σpᵢ(−ℓᵢ−log₂K)=L+log₂K car Σpᵢ=1.
5. K≤1 donne log₂K≤0, donc H≤L+log₂K≤L. Égalité iff p=q et K=1, c'est-à-dire pᵢ=2^(−ℓᵢ).



Barème : 1 pt : hypothèses, McMillan, normalisation et Gibbs. / 1 pt : développement, signe, conclusion et égalité..

## L53-P-N02

1. (a) p uniforme et code 000,001,010,011. K=1/2, q uniforme, H=2, L=3, L+log₂K=2. Chaîne 2=2<3.
2. (b) p=(1/2,1/4,1/8,1/8), code 00,01,10,11. K=1, q uniforme, H=7/4, L=2. Chaîne 7/4<2=2.
3. Les deux conditions d'égalité sont indépendantes.



Barème : 1 pt : exemple (a) et calculs. / 1 pt : exemple (b) et calculs..

## L53-P-N03

1. L=1, H=2 et K=4×1/2=2. A et B distincts donnent tous deux 0.
2. Le code n'est pas à décodage unique ; McMillan ne permet pas de déduire K≤1, donc le dernier maillon de la preuve échoue.
3. Réparation : 00,01,10,11 ; K=1, L=2=H, les mots sont préfixes.



Barème : 1 pt : calculs, collision et hypothèse. / 1 pt : réparation et égalité..

## L54-P-F01

1. 3²=9 blocs de 2 ; 3⁴=81 blocs de 4.
2. Chaque position a 3 choix. En général mⁿ mots de longueur n.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L54-P-F02

1. Indépendance : P(AAB)=4/5×4/5×1/5=16/125 ; P(BAA)=16/125.
2. P(BBB)=(1/5)³=1/125.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L54-P-F03

1. L₃/3=11/12 bit/symbole.
2. Gain moyen 1−11/12=1/12 bit/symbole, hors métadonnées et reste.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L54-P-F04

1. H(S⁴)=4H(S)=28/5 bits/bloc.
2. Chaque bloc représente quatre symboles.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L54-P-F05

1. 4³=64 entrées.
2. 3 blocs complets et 1 symbole restant ; convenir d'un traitement du reste et informer le décodeur. La formule moyenne ne compte pas ce coût.



Barème : Méthode : démarche et hypothèses correctes. / Résultat : calcul ou conclusion justifiés, avec unités si nécessaire..

## L54-P-M01

1. Grille AA,AB,BA,BB : (16/25, 4/25, 4/25, 1/25). Les produits sont indépendants et somment à 1.
2. Fusions : 1+4=5 ; 4+5=9 ; 9+16=25. Code possible AA=1, AB=011, BA=00, BB=010.
3. L₂=39/25 bits/bloc ; L₂/2=39/50 bits/symbole. Gain face à 1 bit/symbole. H(S)≈0,72193. Accepter les ex æquo et orientations valides.

![Huffman sur les quatre blocs](figures/L54-M1.svg)

Barème : Grille et arbre de Huffman corrects. / Moyennes avec unités, comparaison..

## L54-P-M02

1. Grille AA,AB,BA,BB : (25/64, 15/64, 15/64, 9/64). Les produits sont indépendants et somment à 1.
2. Fusions : 9+15=24 ; 15+24=39 ; 25+39=64. Code possible AA=0, AB=111, BA=10, BB=110.
3. L₂=127/64 bits/bloc ; L₂/2=127/128 bits/symbole. Gain face à 1 bit/symbole. H(S)≈0,95443. Accepter les ex æquo et orientations valides.

![Huffman sur les quatre blocs](figures/L54-M2.svg)

Barème : Grille et arbre de Huffman corrects. / Moyennes avec unités, comparaison..

## L54-P-M03

1. Grille AA,AB,BA,BB : (49/64, 7/64, 7/64, 1/64). Les produits sont indépendants et somment à 1.
2. Fusions : 1+7=8 ; 7+8=15 ; 15+49=64. Code possible AA=1, AB=011, BA=00, BB=010.
3. L₂=87/64 bits/bloc ; L₂/2=87/128 bits/symbole. Gain face à 1 bit/symbole. H(S)≈0,54356. Accepter les ex æquo et orientations valides.

![Huffman sur les quatre blocs](figures/L54-M3.svg)

Barème : Grille et arbre de Huffman corrects. / Moyennes avec unités, comparaison..

## L54-P-M04

1. Grille AA,AB,BA,BB : (9/64, 15/64, 15/64, 25/64). Les produits sont indépendants et somment à 1.
2. Fusions : 9+15=24 ; 15+24=39 ; 25+39=64. Code possible AA=110, AB=111, BA=10, BB=0.
3. L₂=127/64 bits/bloc ; L₂/2=127/128 bits/symbole. Gain face à 1 bit/symbole. H(S)≈0,95443. Accepter les ex æquo et orientations valides.

![Huffman sur les quatre blocs](figures/L54-M4.svg)

Barème : Grille et arbre de Huffman corrects. / Moyennes avec unités, comparaison..

## L54-P-M05

1. Grille AA,AB,BA,BB : (25/49, 10/49, 10/49, 4/49). Les produits sont indépendants et somment à 1.
2. Fusions : 4+10=14 ; 10+14=24 ; 24+25=49. Code possible AA=1, AB=011, BA=00, BB=010.
3. L₂=87/49 bits/bloc ; L₂/2=87/98 bits/symbole. Gain face à 1 bit/symbole. H(S)≈0,86312. Accepter les ex æquo et orientations valides.

![Huffman sur les quatre blocs](figures/L54-M5.svg)

Barème : Grille et arbre de Huffman corrects. / Moyennes avec unités, comparaison..

## L54-P-D01

1. Écrire −Σᵤ,ᵥ p(u)p(v)log₂[p(u)p(v)].
2. Le logarithme du produit est la somme des deux logarithmes. Regrouper le premier terme : −Σᵤ p(u)log₂p(u) Σᵥp(v)=H(S).
3. Même calcul pour le second : H(S²)=2H(S).



Barème : Hypothèses, développement ou calcul correct. / Conclusion justifiée et unités/portée..

## L54-P-D02

1. Pour un bloc w, P(w)=Πⱼp(wⱼ). H(Sⁿ)=−Σ_w P(w)Σⱼlog₂p(wⱼ).
2. Les sommes sont finies, donc échangeables. Pour j fixé, sommer toutes les autres positions donne Π_{k≠j}Σ_s p(s)=1.
3. Chaque position apporte H(S) ; n positions donnent nH(S).



Barème : Hypothèses, développement ou calcul correct. / Conclusion justifiée et unités/portée..

## L54-P-D03

1. AA et BB ont chacun 1/2 ; AB et BA sont impossibles.
2. Sur le support positif des paires, H=1 bit/bloc ; H(S)=1 bit/symbole donc 2H(S)=2.
3. Les tirages sont dépendants, donc la factorisation et l'additivité i.i.d. ne s'appliquent pas.



Barème : Hypothèses, développement ou calcul correct. / Conclusion justifiée et unités/portée..

## L54-P-D04

1. Pour chaque bloc positif, −log₂P(w)≤ℓ(w)<−log₂P(w)+1. Donc 2^(−ℓ(w))≤P(w).
2. Σ_w2^(−ℓ(w))≤1 ; par la réciproque de Kraft, un code préfixe existe avec ces longueurs.
3. Moyenner la borne stricte donne L< H(Sⁿ)+1. Huffman optimal ne coûte pas plus. Borne inférieure : H(Sⁿ)≤Lₙ.



Barème : Hypothèses, développement ou calcul correct. / Conclusion justifiée et unités/portée..

## L54-P-D05

1. H≤Lₙ/n<H+1/n. Pour garantir écart <0,02, il suffit de 1/n≤0,02, soit n≥50.
2. n=50 ; 3⁵⁰ entrées dans une table complète. Ce choix est une garantie, pas nécessairement le plus petit n qui fonctionne réellement.



Barème : Hypothèses, développement ou calcul correct. / Conclusion justifiée et unités/portée..

## L54-P-N01

1. Probabilités (49/64, 7/64, 7/64, 1/64). Fusions : 1+7=8 ; 7+8=15 ; 15+49=64 ; code AA=1, AB=011, BA=00, BB=010.
2. L₂=87/64 bits/bloc, L₂/2=87/128 bit/symbole. H(S)≈0,54356≤L₂/2<1.
3. AAAABAAB = AA|AA|BA|AB ; code 1|1|00|011, 7 bits pour cette attribution. Accepter une autre table de Huffman valide avec coût réel recalculé.

![Huffman des paires](figures/L54-N1.svg)

Barème : 1 pt : probabilités et arbre optimal, coûts moyens. / 1 pt : encodage réel, comparaison et unités..

## L54-P-N02

1. Par indépendance, P(w)=Πⱼp(wⱼ) ; log du produit = somme. Dans H(Sⁿ), sommer les autres positions donne 1 ; chaque position apporte H(S). Donc H(Sⁿ)=nH(S).
2. Pour un bloc, H(Sⁿ)≤Lₙ par McMillan/Gibbs. Pour la borne supérieure (complément pédagogique), prendre ℓ(w)=⌈−log₂P(w)⌉, d'où Σ2^(−ℓ)≤ΣP=1 et L d'un code préfixe <H(Sⁿ)+1 ; Huffman est optimal.
3. Diviser par n>0 : H(S)≤Lₙ/n<H(S)+1/n. Puis 1/n→0 ; par encadrement Lₙ/n→H(S). Table complète de mⁿ mots : coût de stockage croissant.



Barème : 1 pt : additivité et deux bornes justifiées. / 1 pt : division, convergence et compromis..

## L54-P-N03

1. H(S)=1/2+2/4+3/8+3/8=7/4. Code 0,10,110,111 : L=H.
2. Pour les blocs i.i.d., H(S⁵)=5H=35/4. Concaténer cinq mots du code préfixe donne un code préfixe des blocs (décoder les cinq symboles), coût moyen 35/4 bits/bloc.
3. La borne inférieure interdit de faire mieux ; Huffman atteint la même moyenne 7/4 bits/symbole. Table complète 4⁵=1024 entrées. Aucun gain moyen, hors coûts annexes.



Barème : 1 pt : entropie, code et borne. / 1 pt : construction de blocs, optimalité et coût de table..
