// Données du guide : ères de la chronologie et catalogue des titres.
// Champs d'un titre :
//   id   identifiant stable (sert de clé pour le suivi enregistré)
//   k    1 si c'est un film, absent pour une série
//   t    titre affiché, en  titre anglais (recherche)
//   yr   années de diffusion, y  première année de sortie
//   e    clé de l'ère, w  date dans l'univers, o  ordre chronologique
//   ty   'live' ou 'anim', c  1 si canon
//   ep   format / nombre d'épisodes
//   rt   notes critiques Rotten Tomatoes [libellé, score %]
//   im   note IMDb quand elle est connue
//   s    résumé, h  deux couleurs pour l'affiche générée

export const ERAS = [
 {k:'hr',n:'Haute République',d:'vers 232 av. BY'},
 {k:'fj',n:'Chute des Jedi',d:'132 à 19 av. BY'},
 {k:'em',n:"Règne de l'Empire",d:'19 à 5 av. BY'},
 {k:'rb',n:'Rébellion',d:'5 av. BY à 4 ap. BY'},
 {k:'nr',n:'Nouvelle République',d:'5 à 34 ap. BY'},
 {k:'fo',n:'Premier Ordre',d:'34 ap. BY'},
 {k:'nc',n:'Hors timeline',d:'anthologies et hors canon'}
];

export const TITLES = [
 {id:'tpm',k:1,t:'La Menace fantôme',en:'Episode I The Phantom Menace',yr:'1999',y:1999,e:'fj',w:'32 av. BY',o:3.5,ty:'live',c:1,ep:'Épisode I',rt:[['Film',54]],s:"Deux Jedi découvrent un jeune esclave très doué avec la Force, pendant qu'un sénateur avance ses pions dans l'ombre. Le début de la prélogie.",h:['#3a2a12','#e0b25a']},
 {id:'aotc',k:1,t:"L'Attaque des clones",en:'Episode II Attack of the Clones',yr:'2002',y:2002,e:'fj',w:'22 av. BY',o:3.6,ty:'live',c:1,ep:'Épisode II',rt:[['Film',62]],s:"Dix ans plus tard, Anakin protège Padmé pendant qu'Obi-Wan découvre une armée de clones commandée en secret. La guerre éclate.",h:['#2a3550','#c9a46a']},
 {id:'cwf',k:1,t:'The Clone Wars (film)',en:'The Clone Wars movie 2008',yr:'2008',y:2008,e:'fj',w:'22 av. BY',o:3.7,ty:'anim',c:1,ep:'Film d\u2019animation',rt:[['Film',18]],s:"Le film qui lance la série animée : ce sont en fait ses premiers épisodes montés ensemble. Facultatif si tu regardes la série.",h:['#14284a','#5a8fd6']},
 {id:'rots',k:1,t:'La Revanche des Sith',en:'Episode III Revenge of the Sith',yr:'2005',y:2005,e:'fj',w:'19 av. BY',o:4.5,ty:'live',c:1,ep:'Épisode III',rt:[['Film',79]],s:"La chute d'Anakin, l'Ordre 66 et la naissance de l'Empire. Le plus réussi de la prélogie.",h:['#3a0e08','#ff6a2a']},
 {id:'solo',k:1,t:'Solo',en:'Solo A Star Wars Story',yr:'2018',y:2018,e:'em',w:'13 à 10 av. BY',o:9.5,ty:'live',c:1,ep:'Film dérivé',rt:[['Film',69]],s:"Les débuts de Han Solo : sa rencontre avec Chewbacca et Lando, et le casse qui le mène au Faucon Millenium.",h:['#2e2a26','#b88a5a']},
 {id:'r1',k:1,t:'Rogue One',en:'Rogue One A Star Wars Story',yr:'2016',y:2016,e:'rb',w:'0 av. BY',o:12.5,ty:'live',c:1,ep:'Film dérivé',rt:[['Film',84]],s:"Un commando rebelle tente de voler les plans de l'Étoile de la mort. Mène directement à Un nouvel espoir, idéal juste après Andor.",h:['#10303a','#5ab8c9']},
 {id:'anh',k:1,t:'Un nouvel espoir',en:'Episode IV A New Hope',yr:'1977',y:1977,e:'rb',w:'0 BY',o:12.6,ty:'live',c:1,ep:'Épisode IV',rt:[['Film',93]],s:"Luke quitte Tatooine, croise Obi-Wan et Han Solo, et rejoint l'attaque contre l'Étoile de la mort. Le film qui a tout lancé.",h:['#4a3418','#f0c27a']},
 {id:'esb',k:1,t:"L'Empire contre-attaque",en:'Episode V The Empire Strikes Back',yr:'1980',y:1980,e:'rb',w:'3 ap. BY',o:12.7,ty:'live',c:1,ep:'Épisode V',rt:[['Film',93]],s:"La Rébellion est en fuite, Luke s'entraîne auprès de Yoda, et Vador lâche un secret. Souvent considéré comme le meilleur.",h:['#1c2f4a','#cfe6ff']},
 {id:'rotj',k:1,t:'Le Retour du Jedi',en:'Episode VI Return of the Jedi',yr:'1983',y:1983,e:'rb',w:'4 ap. BY',o:12.8,ty:'live',c:1,ep:'Épisode VI',rt:[['Film',83]],s:"La bataille d'Endor et l'affrontement final entre Luke, Vador et l'Empereur.",h:['#1e3a1e','#8fc46a']},
 {id:'mg',k:1,t:'The Mandalorian and Grogu',en:'The Mandalorian and Grogu movie',yr:'2026',y:2026,e:'nr',w:'vers 9 ap. BY, après la saison 3',o:14.5,ty:'live',c:1,ep:'Film',rt:[['Film',60]],s:"Le Mandalorien et Grogu passent au cinéma, en mission pour la Nouvelle République. À voir après la saison 3 de la série.",h:['#3a3530','#d9b27a']},
 {id:'tfa',k:1,t:'Le Réveil de la Force',en:'Episode VII The Force Awakens',yr:'2015',y:2015,e:'fo',w:'34 ap. BY',o:17.5,ty:'live',c:1,ep:'Épisode VII',rt:[['Film',93]],s:"Trente ans après, une pilleuse d'épaves et un stormtrooper déserteur se retrouvent face au Premier Ordre.",h:['#3a2a1a','#e8a35a']},
 {id:'tlj',k:1,t:'Les Derniers Jedi',en:'Episode VIII The Last Jedi',yr:'2017',y:2017,e:'fo',w:'34 ap. BY',o:17.6,ty:'live',c:1,ep:'Épisode VIII',rt:[['Film',91]],s:"Rey part trouver Luke en exil pendant que la Résistance est traquée. Bien noté par la critique, très débattu chez les fans.",h:['#3a0a10','#f0f0f0']},
 {id:'tros',k:1,t:"L'Ascension de Skywalker",en:'Episode IX The Rise of Skywalker',yr:'2019',y:2019,e:'fo',w:'35 ap. BY',o:17.7,ty:'live',c:1,ep:'Épisode IX',rt:[['Film',51]],s:"La conclusion de la saga Skywalker, avec le retour de l'Empereur.",h:['#20102e','#b07cff']},
 {id:'ywa',t:'Young Jedi Adventures',yr:'2023 à 2025',y:2023,e:'hr',w:'vers 232 av. BY',o:1,ty:'anim',c:1,ep:'2 saisons',rt:[],s:"De jeunes padawans apprennent la voie Jedi à l'époque de la Haute République. Pensée pour les tout-petits.",h:['#f2c14e','#f59a5b']},
 {id:'aco',t:'The Acolyte',yr:'2024',y:2024,e:'fj',w:'132 av. BY',o:2,ty:'live',c:1,ep:'8 épisodes',rt:[['Saison 1',79]],im:4.3,s:"Un siècle avant la chute des Jedi, une enquête sur des meurtres de Jedi fait remonter un secret et un ennemi venu du côté obscur. Annulée après une saison.",h:['#5b2a6e','#c34a4a']},
 {id:'totj',t:'Tales of the Jedi',yr:'2022',y:2022,e:'fj',w:'vers 68 à 19 av. BY',o:3,ty:'anim',c:1,ep:'6 courts épisodes',rt:[['Saison 1',100]],s:"Deux fils en six courts épisodes : l'enfance d'Ahsoka et la lente bascule du comte Dooku. Rapide à voir, très soigné.",h:['#2a4d8f','#7bb6ff']},
 {id:'tcw',t:'The Clone Wars',yr:'2008 à 2020',y:2008,e:'fj',w:'22 à 19 av. BY',o:4,ty:'anim',c:1,ep:'7 saisons, 133 épisodes',rt:[['Saison 1',69],['Saison 3',100],['Saison 5',100],['Saison 6',100],['Saison 7',100]],s:"La guerre des clones arc par arc, avec Anakin, Obi-Wan, Ahsoka et les soldats clones. Début inégal, puis le cœur de l'animation Star Wars, avec un final marquant.",h:['#16325f','#4da3ff']},
 {id:'cw03',t:'Clone Wars (2003)',yr:'2003 à 2005',y:2003,e:'nc',w:'22 à 19 av. BY (hors canon)',o:5,ty:'anim',c:0,ep:'25 épisodes courts',rt:[['Saison 1',80]],s:"La micro-série très stylisée de Genndy Tartakovsky. Plus canon aujourd'hui, mais culte pour ses combats.",h:['#3b2a20','#e08a4a']},
 {id:'totu',t:'Tales of the Underworld',yr:'2025',y:2025,e:'em',w:'fin de la guerre des clones et après',o:6,ty:'anim',c:1,ep:'6 courts épisodes',rt:[['Saison 1',100]],s:"Deux portraits du milieu criminel : Asajj Ventress d'un côté, Cad Bane de l'autre.",h:['#2b1430','#b8435d']},
 {id:'tote',t:'Tales of the Empire',yr:'2024',y:2024,e:'em',w:"débuts de l'Empire",o:7,ty:'anim',c:1,ep:'6 courts épisodes',rt:[['Série',88]],s:"Morgan Elsbeth et Barriss Offee, deux destins pris dans la montée de l'Empire.",h:['#1c1a24','#ef4b4b']},
 {id:'tbb',t:'The Bad Batch',yr:'2021 à 2024',y:2021,e:'em',w:'19 à 18 av. BY',o:8,ty:'anim',c:1,ep:'3 saisons, 47 épisodes',rt:[['Saison 1',86],['Saison 2',90],['Saison 3',88]],s:"Après l'Ordre 66, une escouade de clones défectueux refuse d'obéir et protège une jeune fille, Omega. La transition entre la République et l'Empire.",h:['#1f3a3a','#6fb39a']},
 {id:'maul',t:'Maul : Shadow Lord',yr:'2026',y:2026,e:'em',w:'vers 18 av. BY',o:9,ty:'anim',c:1,ep:'10 épisodes',rt:[['Saison 1',98]],im:8.7,s:"Peu après La Revanche des Sith, Maul tente de rebâtir son empire criminel sur une planète tenue par l'Empire. Ambiance néo-noir, animation superbe. Saison 2 confirmée.",h:['#2a0608','#d13a2c']},
 {id:'obi',t:'Obi-Wan Kenobi',yr:'2022',y:2022,e:'em',w:'9 av. BY',o:10,ty:'live',c:1,ep:'6 épisodes',rt:[['Mini-série',82]],s:"Dix ans après la chute de la République, Obi-Wan quitte son exil sur Tatooine pour une mission de sauvetage qui le remet face à son passé.",h:['#6b4a2b','#e6b27a']},
 {id:'and',t:'Andor',yr:'2022 à 2025',y:2022,e:'rb',w:'5 à 0 av. BY',o:11,ty:'live',c:1,ep:'2 saisons, 24 épisodes',rt:[['Saison 1',96],['Saison 2',97]],im:8.6,s:"Comment un petit voleur devient l'espion de Rogue One. Politique, espionnage, peu de Jedi. Souvent citée comme la meilleure série live.",h:['#2a2f38','#a9b3c2']},
 {id:'reb',t:'Rebels',yr:'2014 à 2018',y:2014,e:'rb',w:'5 à 1 av. BY',o:12,ty:'anim',c:1,ep:'4 saisons, 75 épisodes',rt:[['Saison 1',92],['Saison 2',100],['Saison 3',100],['Saison 4',100]],s:"L'équipage du Ghost harcèle l'Empire et participe à la naissance de la Rébellion. Démarrage jeunesse, puis ça monte fort dès la saison 2. Indispensable avant Ahsoka.",h:['#5a2a14','#ff8a3d']},
 {id:'man',t:'The Mandalorian',yr:'2019 à 2023',y:2019,e:'nr',w:'vers 9 ap. BY',o:13,ty:'live',c:1,ep:'3 saisons, 24 épisodes',rt:[['Saison 1',93],['Saison 2',93],['Saison 3',85]],im:8.6,s:"Un chasseur de primes mandalorien protège un enfant mystérieux. Western spatial, épisodes courts, deux premières saisons excellentes.",h:['#3a3a44','#c9a36a']},
 {id:'bob',t:'The Book of Boba Fett',yr:'2021 à 2022',y:2021,e:'nr',w:'vers 9 ap. BY',o:14,ty:'live',c:1,ep:'7 épisodes',rt:[['Saison 1',66]],im:7.1,s:"Boba Fett prend la tête du crime organisé de Tatooine. Inégal, mais deux épisodes au milieu font la suite directe du Mandalorian : à voir avant sa saison 3.",h:['#6e4422','#e7c38a']},
 {id:'skc',t:'Skeleton Crew',yr:'2024 à 2025',y:2024,e:'nr',w:'vers 9 ap. BY',o:15,ty:'live',c:1,ep:'8 épisodes',rt:[['Saison 1',92]],s:"Quatre enfants trouvent un vieux vaisseau et se perdent dans la galaxie. Esprit film d'aventure des années 80.",h:['#173b52','#5fc0c9']},
 {id:'ahs',t:'Ahsoka',yr:'2023',y:2023,e:'nr',w:'vers 11 ap. BY',o:16,ty:'live',c:1,ep:'8 épisodes',rt:[['Saison 1',85]],s:"Ahsoka enquête sur le retour du grand amiral Thrawn. Suite directe de Rebels. Saison 2 attendue en 2027.",h:['#1d2f4a','#7ad1c2']},
 {id:'res',t:'Resistance',yr:'2018 à 2020',y:2018,e:'fo',w:'34 ap. BY',o:17,ty:'anim',c:1,ep:'2 saisons, 40 épisodes',rt:[['Saison 1',93]],s:"Un jeune pilote espionne le Premier Ordre depuis une station de ravitaillement, juste avant Le Réveil de la Force. Ton plutôt jeunesse.",h:['#2a1d4a','#b07cff']},
 {id:'vis',t:'Visions',yr:'2021 à aujourd\u2019hui',y:2021,e:'nc',w:'anthologie hors canon',o:18,ty:'anim',c:0,ep:'courts métrages par volume',rt:[['Volume 1',96],['Volume 2',100]],s:"Des studios d'animation du monde entier réinventent Star Wars en courts métrages indépendants. Chaque épisode se regarde seul.",h:['#3a1430','#f07aa0']},
 {id:'dro',t:'Droids',yr:'1985 à 1986',y:1985,e:'nc',w:'avant A New Hope (hors canon)',o:19,ty:'anim',c:0,ep:'1 saison',rt:[],s:"Dessin animé des années 80 avec R2-D2 et C-3PO. Pour la curiosité.",h:['#3a3a1a','#d6c25a']},
 {id:'ewo',t:'Ewoks',yr:'1985 à 1986',y:1985,e:'nc',w:'avant Le Retour du Jedi (hors canon)',o:20,ty:'anim',c:0,ep:'2 saisons',rt:[],s:"Dessin animé des années 80 sur la vie des Ewoks d'Endor. Pour les plus jeunes.",h:['#1e3a1e','#8fc46a']}
];
