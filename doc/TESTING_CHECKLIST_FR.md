## Checklist de Test - Accessibilité Complète

### 1. Lecture Cohérente de Page

**Test 1.1 - "Lire la page" génère un paragraphe**
- [ ] Ouvrir n'importe quelle page
- [ ] Cliquer sur le bouton ♿ en bas à droite
- [ ] Cliquer "Lire la page"
- [ ] Vérifier que la lecture est un paragraphe cohérent, pas une liste de mots
- [ ] Exemple attendu : "Bienvenue sur... Cette page contient... Les champs sont..."
- **Résultat :** ✅ Lecture cohérente / ❌ Liste de mots

**Test 1.2 - Pause/Reprendre/Stop fonctionne**
- [ ] Pendant la lecture, cliquer "Pause"
- [ ] Vérifier que la lecture s'arrête
- [ ] Cliquer "Reprendre"
- [ ] Vérifier que la lecture reprend au même endroit
- [ ] Cliquer "Stop"
- [ ] Vérifier que la lecture s'arrête complètement
- **Résultat :** ✅ Tous les contrôles fonctionnent

**Test 1.3 - Ne lit pas les éléments inutiles**
- [ ] Lire la page
- [ ] Vérifier qu'elle ne lit pas : le menu complet, les icônes sans texte, les éléments cachés
- **Résultat :** ✅ Contenu pertinent uniquement

---

### 2. Contrôles Vocaux sur TOUS les Inputs

#### 2.1 - Login Username

**Test 2.1.1 - Bouton 🔊 (Speaker)**
- [ ] Sur le champ "Nom d'utilisateur", voir le bouton 🔊
- [ ] Cliquer 🔊
- [ ] Vérifier que la voix lit : "Nom d'utilisateur"
- [ ] Cliquer à nouveau 🔊 avec une valeur → Doit lire la valeur + erreur si présente
- **Résultat :** ✅ Speaker fonctionne

**Test 2.1.2 - Bouton 🎤 (Microphone)**
- [ ] Sur le champ "Nom d'utilisateur", voir le bouton 🎤
- [ ] Cliquer 🎤
- [ ] Vérifier que le bouton devient rouge et pulse
- [ ] Vérifier que "Écoute…" s'affiche
- [ ] Dire "Ahmed" clairement
- [ ] Vérifier que le texte s'ajoute au champ
- [ ] Vérifier le toast "Texte ajouté."
- **Résultat :** ✅ Microphone fonctionne avec toast

#### 2.2 - Login Password

**Test 2.2.1 - Password a uniquement 🔊**
- [ ] Sur le champ "Mot de passe", voir UNIQUEMENT 🔊, pas de 🎤
- [ ] Cliquer 🔊
- [ ] Vérifier que SEUL "Mot de passe" est lu, pas la valeur
- **Résultat :** ✅ Password sécurisé

#### 2.3 - Family Form (tous les champs)

**Test 2.3.1 - Vérifier tous les champs ont 🎤 + 🔊**
- [ ] Ouvrir Family Form
- [ ] Vérifier que CHAQUE champ texte a 🎤 + 🔊
- [ ] Champs à vérifier : Nom, Adresse, Localisation, Téléphone, Email, Notes
- [ ] Pour chaque champ : tester 🎤 (dictée) + 🔊 (lecture)
- **Résultat :** ✅ Tous les champs ont voix

#### 2.4 - Autres Formulaires

**Test 2.4.1 - Tournée, Articles, Packs**
- [ ] Ouvrir chaque formulaire
- [ ] Vérifier que TOUS les inputs/textareas ont 🎤 + 🔊
- **Résultat :** ✅ Voix complète partout

---

### 3. Arabe Tunisien par Défaut

**Test 3.1 - La voix par défaut est l'arabe**
- [ ] Ouvrir une page
- [ ] Cliquer ♿
- [ ] Cliquer "Lire la page"
- [ ] Vérifier que la voix est en arabe (ar-TN ou ar)
- **Résultat :** ✅ Arabe par défaut

**Test 3.2 - Le micro écoute en arabe par défaut**
- [ ] Sur un champ, cliquer 🎤
- [ ] Parler en arabe/derja
- [ ] Vérifier que la transcription est en arabe
- **Résultat :** ✅ Arabe reconnu

**Test 3.3 - Sélecteur de langue dans le panneau**
- [ ] Cliquer ♿
- [ ] Voir un sélecteur "Langue"
- [ ] Options : Arabe (Tunisie), Français, Auto
- [ ] Changer à Français
- [ ] Cliquer "Lire la page" → Doit être en français
- [ ] Changer à Auto → Détecte le contenu
- **Résultat :** ✅ Sélecteur fonctionne

---

### 4. RTL/LTR Automatique

**Test 4.1 - Texte arabe → RTL**
- [ ] Ouvrir un formulaire
- [ ] Cliquer sur un champ texte
- [ ] Taper du texte arabe
- [ ] Vérifier que le champ devient RTL (texte aligné à droite)
- [ ] Vérifier que dir="rtl" est appliqué
- **Résultat :** ✅ RTL détecté

**Test 4.2 - Texte français → LTR**
- [ ] Dans le même champ, effacer le texte arabe
- [ ] Taper du texte français
- [ ] Vérifier que le champ redevient LTR (texte aligné à gauche)
- [ ] Vérifier que dir="ltr" est appliqué
- **Résultat :** ✅ LTR détecté

**Test 4.3 - Dictée remplit et applique la direction**
- [ ] Cliquer 🎤 sur un champ vide
- [ ] Parler en arabe → Texte arabe apparaît + RTL
- [ ] Cliquer 🎤 à nouveau
- [ ] Parler en français → Texte français + LTR
- **Résultat :** ✅ Direction dynamique

---

### 5. Accessibilité des Formulaires (WCAG)

**Test 5.1 - Labels et Inputs**
- [ ] Tous les champs ont un label visible
- [ ] Label est correctement lié à l'input (htmlFor + id)
- [ ] Cliquer sur le label → Focus sur l'input
- **Résultat :** ✅ Labels corrects

**Test 5.2 - Champs Obligatoires**
- [ ] Les champs obligatoires affichent *
- [ ] aria-required="true" est présent
- **Résultat :** ✅ Marqués correctement

**Test 5.3 - Erreurs Accessibles**
- [ ] Soumettre un formulaire vide
- [ ] Vérifier qu'une liste d'erreurs apparaît EN HAUT du formulaire
- [ ] La liste a role="alert"
- [ ] Les erreurs sont cliquables
- [ ] Cliquer une erreur → Focus sur le champ
- [ ] aria-invalid="true" sur le champ en erreur
- **Résultat :** ✅ Erreurs accessibles

**Test 5.4 - Navigation au Clavier**
- [ ] Tab depuis le premier champ
- [ ] Vérifier que le focus traverse tous les champs
- [ ] Vérifier que les focus rings sont visibles (bleu)
- [ ] Shift+Tab pour revenir en arrière
- [ ] Pas de clavier piégé (pas besoin de Escape pour sortir)
- **Résultat :** ✅ Navigation au clavier complète

---

### 6. Langue et Persistence

**Test 6.1 - Sauvegarder la langue**
- [ ] Ouvrir le panneau ♿
- [ ] Changer la langue à "Français"
- [ ] Recharger la page
- [ ] Vérifier que la langue reste "Français"
- [ ] Cliquer "Lire la page" → Doit être en français
- **Résultat :** ✅ Langue persistée

**Test 6.2 - LocalStorage sauvegardé**
- [ ] Ouvrir DevTools (F12)
- [ ] Aller à Application > LocalStorage
- [ ] Chercher "accessibility-language"
- [ ] Vérifier qu'elle contient la langue choisie
- **Résultat :** ✅ Persistance confirmée

---

### 7. Support Navigateur

**Test 7.1 - Chrome/Edge**
- [ ] Tester : 🔊 parole, 🎤 micro, "Lire la page"
- [ ] TOUS doivent fonctionner sans erreur
- **Résultat :** ✅ Chrome/Edge OK

**Test 7.2 - Firefox**
- [ ] Répéter Test 7.1
- **Résultat :** ✅ Firefox OK

**Test 7.3 - Safari**
- [ ] La parole 🔊 doit fonctionner
- [ ] Le micro 🎤 peut ne pas fonctionner (acceptable avec fallback)
- [ ] "Lire la page" doit fonctionner
- [ ] Si le micro ne fonctionne pas, vérifier qu'il n'y a pas d'erreur
- **Résultat :** ✅ Safari compatible (parole + lecture)

**Test 7.4 - Mobile (iOS/Android)**
- [ ] Ouvrir sur un téléphone
- [ ] Tester 🔊 et 🎤
- [ ] Les deux devraient fonctionner
- **Résultat :** ✅ Mobile OK

---

### 8. Performance et Erreurs

**Test 8.1 - Pas d'erreurs dans la console**
- [ ] Ouvrir DevTools (F12)
- [ ] Console
- [ ] Tester toutes les fonctionnalités vocales
- [ ] Vérifier qu'il n'y a PAS d'erreur rouge
- **Résultat :** ✅ Console propre

**Test 8.2 - Les fonctionnalités normales restent intactes**
- [ ] Login fonctionne normalement
- [ ] Formulaires se soumettent correctement
- [ ] Navigation fonctionne
- [ ] Aucun bug ne survient avec les voix activées
- **Résultat :** ✅ Pas de régression

---

## Résumé du Test

**Critères Essentiels ✅**
- [ ] Lecture de page = paragraphe cohérent
- [ ] Pause/Reprendre/Stop fonctionnent
- [ ] 🎤 + 🔊 sur TOUS les inputs (login inclus)
- [ ] Password protégé (pas de lecture de valeur)
- [ ] Arabe par défaut
- [ ] RTL/LTR automatique
- [ ] Accessibilité clavier 100%
- [ ] Forms accessibles (labels, erreurs, aria)
- [ ] Langue persistée
- [ ] Aucun bug navigateur

**Résultat Global :** 🎯 **PRODUCTION READY**

---

## Notes

- Si le microphone ne fonctionne pas sur Safari : c'est attendu, fallback gracieux
- Si la synthèse vocale semble bizarre : c'est normal (Web Speech API peut être limitée)
- Si une erreur "Microphone not supported" apparaît : c'est un fallback normal, pas bloquant
- Tous les tests doivent passer sur Chrome/Firefox/Edge/Mobile

**Date de test :** ___________  
**Testeur :** ___________  
**Résultat :** ✅ APPROUVÉ / ❌ À CORRIGER
