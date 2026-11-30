# Cahier complémentaire — LZW (L55–L57)

Dictionnaire initial explicite, indices positifs à partir de 1, ajouts consécutifs, ni saturation ni reset. Les codes sont des entiers, pas des mots binaires. À la fin de l'encodage, émettre le dernier morceau sans ajouter d'entrée. Au décodage, ne pas compter l'ultime attente comme une entrée complète. Coûts : largeur et métadonnées précisées dans l'énoncé. F/M/D : 1 point, 0,5 par critère ; N : 2 points, 1 par critère. Travail manuscrit ; aucun QCM. Exercices originaux non officiels.

## L55-P-F01 · 1 pt

Encodez « A » avec A=1, B=2. Tracez w, le caractère suivant, la sortie et les ajouts. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-F02 · 1 pt

Encodez « BA » avec A=1, B=2. Tracez w, le caractère suivant, la sortie et les ajouts. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-F03 · 1 pt

Encodez « AAB » avec A=1, B=2. Tracez w, le caractère suivant, la sortie et les ajouts. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-F04 · 1 pt

Encodez « BBA » avec A=1, B=2. Tracez w, le caractère suivant, la sortie et les ajouts. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-F05 · 1 pt

Encodez « ABA » avec A=1, B=2. Tracez w, le caractère suivant, la sortie et les ajouts. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-M01 · 1 pt

Encodez « AABBA » avec A=1, B=2. Tracez chaque lecture, y compris les prolongements sans émission. Donnez le dictionnaire final. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-M02 · 1 pt

Encodez « ABBABA » avec A=1, B=2. Tracez chaque lecture, y compris les prolongements sans émission. Donnez le dictionnaire final. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-M03 · 1 pt

Encodez « BAAABB » avec A=1, B=2. Tracez chaque lecture, y compris les prolongements sans émission. Donnez le dictionnaire final. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-M04 · 1 pt

Encodez « ABCAB » avec A=1, B=2, C=3. Tracez chaque lecture, y compris les prolongements sans émission. Donnez le dictionnaire final. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-M05 · 1 pt

Encodez « ACCBAC » avec A=1, B=2, C=3. Tracez chaque lecture, y compris les prolongements sans émission. Donnez le dictionnaire final. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-D01 · 1 pt

Encodez « BBABBAAB » avec A=1, B=2. Tracez chaque lecture. Expliquez pourquoi une chaîne connue ne provoque ni émission ni ajout et pourquoi le dernier morceau doit être émis. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-D02 · 1 pt

Encodez « ABCCABCA » avec A=1, B=2, C=3. Tracez chaque lecture. Expliquez pourquoi une chaîne connue ne provoque ni émission ni ajout et pourquoi le dernier morceau doit être émis. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-D03 · 1 pt

Encodez « CABACABB » avec A=1, B=2, C=3. Tracez chaque lecture. Expliquez pourquoi une chaîne connue ne provoque ni émission ni ajout et pourquoi le dernier morceau doit être émis. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-D04 · 1 pt

Encodez « BAABBAABA » avec A=1, B=2. Tracez chaque lecture. Expliquez pourquoi une chaîne connue ne provoque ni émission ni ajout et pourquoi le dernier morceau doit être émis. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-D05 · 1 pt

Encodez « ACABACABC » avec A=1, B=2, C=3. Tracez chaque lecture. Expliquez pourquoi une chaîne connue ne provoque ni émission ni ajout et pourquoi le dernier morceau doit être émis. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-N01 · 2 pt

Encodez « BABAABABBABA » avec A=1, B=2. Tracez chaque lecture et le dictionnaire final. Vérifiez le découpage en morceaux et comparez la sortie avec une copie où la dernière émission serait oubliée. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-N02 · 2 pt

Encodez « CABACABBCABA » avec A=1, B=2, C=3. Tracez chaque lecture et le dictionnaire final. Vérifiez le découpage en morceaux et comparez la sortie avec une copie où la dernière émission serait oubliée. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L55-P-N03 · 2 pt

Encodez « ABABACABABAC » avec A=1, B=2, C=3. Tracez chaque lecture et le dictionnaire final. Vérifiez le découpage en morceaux et comparez la sortie avec une copie où la dernière émission serait oubliée. Donnez les codes dans l'ordre.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-F01 · 1 pt

Décodez 1 avec A=1, B=2. Écrivez les morceaux décodés et les ajouts complets. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-F02 · 1 pt

Décodez 1 2 avec A=1, B=2. Écrivez les morceaux décodés et les ajouts complets. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-F03 · 1 pt

Décodez 2 1 avec A=1, B=2. Écrivez les morceaux décodés et les ajouts complets. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-F04 · 1 pt

Décodez 1 1 2 avec A=1, B=2. Écrivez les morceaux décodés et les ajouts complets. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-F05 · 1 pt

Décodez 2 2 1 avec A=1, B=2. Écrivez les morceaux décodés et les ajouts complets. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-M01 · 1 pt

Décodez 2 1 1 2 avec A=1, B=2. Tracez les morceaux et les entrées en attente, puis complétez-les avec une seule lettre. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-M02 · 1 pt

Décodez 1 1 2 2 avec A=1, B=2. Tracez les morceaux et les entrées en attente, puis complétez-les avec une seule lettre. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-M03 · 1 pt

Décodez 1 2 1 3 avec A=1, B=2, C=3. Tracez les morceaux et les entrées en attente, puis complétez-les avec une seule lettre. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-M04 · 1 pt

Décodez 3 2 1 3 avec A=1, B=2, C=3. Tracez les morceaux et les entrées en attente, puis complétez-les avec une seule lettre. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-M05 · 1 pt

Décodez 1 2 3 4 avec A=1, B=2, C=3. Tracez les morceaux et les entrées en attente, puis complétez-les avec une seule lettre. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-D01 · 1 pt

Décodez 1 3 2 2 4 1 2 avec A=1, B=2, C=3. Tracez le dictionnaire. Justifiez chaque ajout par le morceau précédent et la première lettre du suivant. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-D02 · 1 pt

Décodez 1 2 3 1 3 2 7 avec A=1, B=2, C=3. Tracez le dictionnaire. Justifiez chaque ajout par le morceau précédent et la première lettre du suivant. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-D03 · 1 pt

Décodez 2 1 3 1 2 6 2 avec A=1, B=2, C=3. Tracez le dictionnaire. Justifiez chaque ajout par le morceau précédent et la première lettre du suivant. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-D04 · 1 pt

Décodez 1 2 3 4 3 2 1 3 avec A=1, B=2, C=3. Tracez le dictionnaire. Justifiez chaque ajout par le morceau précédent et la première lettre du suivant. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-D05 · 1 pt

Décodez 3 1 2 1 3 2 4 2 avec A=1, B=2, C=3. Tracez le dictionnaire. Justifiez chaque ajout par le morceau précédent et la première lettre du suivant. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-N01 · 2 pt

Décodez 1 2 3 3 4 1 3 2 avec A=1, B=2, C=3. Tracez le dictionnaire, expliquez le rôle de l'entrée en attente et réencodez le texte obtenu pour vérifier l'aller-retour. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-N02 · 2 pt

Décodez 2 1 3 3 4 3 1 4 avec A=1, B=2, C=3. Tracez le dictionnaire, expliquez le rôle de l'entrée en attente et réencodez le texte obtenu pour vérifier l'aller-retour. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L56-P-N03 · 2 pt

Décodez 1 2 3 1 3 2 5 4 avec A=1, B=2, C=3. Tracez le dictionnaire, expliquez le rôle de l'entrée en attente et réencodez le texte obtenu pour vérifier l'aller-retour. Donnez le texte reconstruit.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-F01 · 1 pt

Décodez 1 3 avec A=1, B=2. Identifiez l'indice absent autorisé et expliquez sa reconstruction. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-F02 · 1 pt

Décodez 2 3 2 avec A=1, B=2. Identifiez l'indice absent autorisé et expliquez sa reconstruction. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-F03 · 1 pt

Décodez 1 3 4 avec A=1, B=2. Identifiez l'indice absent autorisé et expliquez sa reconstruction. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-F04 · 1 pt

Décodez 3 4 3 avec A=1, B=2, C=3. Identifiez l'indice absent autorisé et expliquez sa reconstruction. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-F05 · 1 pt

Décodez 3 2 4 6 avec A=1, B=2, C=3. Identifiez l'indice absent autorisé et expliquez sa reconstruction. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-M01 · 1 pt

Décodez 2 1 3 5 4 avec A=1, B=2. Tracez toutes les entrées, repérez chaque cas particulier et justifiez la règle w + première lettre de w. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-M02 · 1 pt

Décodez 1 3 4 3 2 avec A=1, B=2. Tracez toutes les entrées, repérez chaque cas particulier et justifiez la règle w + première lettre de w. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-M03 · 1 pt

Décodez 2 3 4 6 5 avec A=1, B=2, C=3. Tracez toutes les entrées, repérez chaque cas particulier et justifiez la règle w + première lettre de w. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-M04 · 1 pt

Décodez 1 2 3 5 4 4 avec A=1, B=2. Tracez toutes les entrées, repérez chaque cas particulier et justifiez la règle w + première lettre de w. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-M05 · 1 pt

Décodez 1 3 4 6 5 3 avec A=1, B=2, C=3. Tracez toutes les entrées, repérez chaque cas particulier et justifiez la règle w + première lettre de w. Donnez le texte final.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-D01 · 1 pt

Avec A=1, B=2, examinez les codes 3. Tracez le préfixe valide, indiquez la première erreur et justifiez pourquoi le cas particulier ne permet pas de continuer.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-D02 · 1 pt

Avec A=1, B=2, examinez les codes 1 4. Tracez le préfixe valide, indiquez la première erreur et justifiez pourquoi le cas particulier ne permet pas de continuer.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-D03 · 1 pt

Avec A=1, B=2, C=3, examinez les codes 2 1 6. Tracez le préfixe valide, indiquez la première erreur et justifiez pourquoi le cas particulier ne permet pas de continuer.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-D04 · 1 pt

Avec A=1, B=2, examinez les codes 1 2 3 7. Tracez le préfixe valide, indiquez la première erreur et justifiez pourquoi le cas particulier ne permet pas de continuer.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-D05 · 1 pt

Avec A=1, B=2, C=3, examinez les codes 3 2 4 0. Tracez le préfixe valide, indiquez la première erreur et justifiez pourquoi le cas particulier ne permet pas de continuer.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-N01 · 2 pt

Encodez puis décodez « AAAAAAAAAAAA » avec A=1, B=2. Utilisez une largeur fixe de 3 bits par indice LZW (y compris les petits indices), sans métadonnées ni reset. Comparez au codage fixe des symboles de l'alphabet. Calculez les coûts totaux et par symbole ; expliquez pourquoi la comparaison ne prouve pas une violation de la borne d'entropie symbole par symbole.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-N02 · 2 pt

Encodez puis décodez « ABABABABABABABAB » avec A=1, B=2. Utilisez une largeur fixe de 4 bits par indice LZW (y compris les petits indices), sans métadonnées ni reset. Comparez au codage fixe des symboles de l'alphabet. Calculez les coûts totaux et par symbole ; expliquez pourquoi la comparaison ne prouve pas une violation de la borne d'entropie symbole par symbole.

Démarche :

................................................................................................

................................................................................................

................................................................................................

## L57-P-N03 · 2 pt

Encodez puis décodez « ABCABCABCABCABCABC » avec A=1, B=2, C=3. Utilisez une largeur fixe de 4 bits par indice LZW (y compris les petits indices), sans métadonnées ni reset. Comparez au codage fixe des symboles de l'alphabet. Calculez les coûts totaux et par symbole ; expliquez pourquoi la comparaison ne prouve pas une violation de la borne d'entropie symbole par symbole.

Démarche :

................................................................................................

................................................................................................

................................................................................................
