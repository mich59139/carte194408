// Accueil et parcours guidés. Ce fichier s'ajoute à la carte (index.html) et n'en modifie pas les données.
// Les textes des étapes résument les fiches de data/resistance_dauphine_1940_1944.csv ; les noms viennent de data/victimes.csv.
// Une étape : l = position, z = zoom, f = fiche à ouvrir (thème + début de la clé ou identifiant), v = [[commune, début du lieu-dit, dates]].
const PARCOURS={
 oisans:{titre:"L'Oisans en résistance",periode:"1940 à juillet 1944",themes:['mouvements'],
  resume:"Des premiers refus du Bourg-d'Oisans à la fête du 14 juillet 1944, alors que la vallée est tenue par le maquis.",
  etapes:[
   {q:"1940 à 1942",t:"Le Bourg-d'Oisans, le refus en terrasse",f:'mvt-01',
    x:"En 1940-1941, treize légionnaires de la Légion française des combattants défilent dans le bourg devant une trentaine d'habitants assis en terrasse, « silencieux et goguenards ». Le refus naît ici sans les mouvements. Combat s'implante ensuite le premier, grâce aux amitiés de Jean Pain."},
   {q:"1940 à 1945",t:"L'hôtel de Milan et les Polonais",f:'oi-20',z:15,
    x:"La Croix-Rouge polonaise accueille des réfugiés dès 1940 à l'hôtel de Milan, où fonctionne une école d'études commerciales. Plusieurs d'entre eux entrent dans la Résistance."},
   {q:"1941-1942",t:"Huez, les journaux de Berty Albrecht",f:'mvt-02',
    x:"Cofondatrice de Combat, Berty Albrecht est réfugiée à Huez. Avec l'aide de Clotaire Colomb et de Sauzière, elle fournit de nombreux exemplaires du journal pour Le Bourg-d'Oisans."},
   {q:"1942 à 1944",t:"Vizille, le Café du Château",memo:'PC du capitaine Lanvin',z:15,
    x:"M. Enrione et Mme Barbet, propriétaires du café, y accueillent au péril de leur vie les groupes francs de Combat et de l'Armée secrète de Vizille. Le capitaine « Lanvin », chef du maquis de l'Oisans, y a son poste de commandement."},
   {q:"1943",t:"Vaujany, les réfractaires",f:'oi-09',
    x:"Dès 1943, une dizaine de réfractaires de l'Armée secrète se déplacent sans armes autour de Vaujany avec « Paradis », responsable du sous-secteur."},
   {q:"17 février 1944",t:"La Glacière, à Vizille",z:15,themes:['resistants'],v:[['Vizille','La Glacière',['1944-02-17']]],
    x:"La Gestapo tire dans la maison des Bontoux : Jeanne Bontoux et Maurice Chauvin sont tués sur place. Paul Bontoux et Charles Rousset sont emmenés hors de la maison puis exécutés au bord de la route."},
   {q:"6 juin 1944",t:"Le Rivier d'Allemont, le rassemblement",f:'oi-06',
    x:"Le jour du débarquement de Normandie, les sections de Grenoble se regroupent au Rivier d'Allemont. En août, le hameau deviendra le réduit de la défense."},
   {q:"26 juin 1944",t:"Rochetaillée, la route coupée",f:'oi-05',
    x:"Le groupe mobile n° 1 tend une embuscade à deux camions allemands. La liaison de Grenoble à Turin par le Lautaret est coupée et l'Oisans est libéré."},
   {q:"14 juillet 1944",t:"Le Bourg-d'Oisans en fête",f:'oi-19',
    x:"La « pré-libération » est fêtée avec banderoles et défilé. Un fanion polonais pend au balcon de l'hôtel de Milan. Quatre semaines plus tard, l'armée allemande attaque l'Oisans."}
  ]},
 'aout-1944':{titre:"Août 1944, jour par jour",periode:"9 au 22 août 1944",themes:['combats','civils','resistants'],
  resume:"L'attaque allemande contre l'Oisans, la répression dans la vallée de la Romanche et la libération de Vizille. La carte se remplit au fil des jours.",
  etapes:[
   {j:9,q:"9 août",t:"Laffrey, le plan de bataille intercepté",f:'br-05',
    x:"Une patrouille du groupe mobile n° 1 arrête une voiture sanitaire allemande qui transporte tout le courrier de la 157e division. Le plan de bataille tombe entre les mains du maquis."},
   {j:10,q:"10 août",t:"Le col du Lautaret",f:'lib-03',v:[['Col du Lautaret','Tunnel du Rif Blanc',['1944-08-10']]],
    x:"Les maquisards attaquent un convoi au col. Une brochure de 1961 parle de 105 ennemis tués par 23 hommes. Selon le rapport de « Lanvin », l'attaque est stoppée et le tunnel ne saute pas. Les deux récits restent à confronter."},
   {j:11,q:"11 août",t:"Les fusillés de la route du Galibier",v:[['Col du Lautaret','Route du Galibier',['1944-08-11']]],
    x:"Dix-sept otages civils sont abattus près du col, au lendemain des combats. Une chapelle rappelle leur mémoire."},
   {j:12,q:"11 et 12 août",t:"Séchilienne, le village incendié",f:'oi-04',v:[['Séchilienne','Village',['1944-08-12']]],
    x:"Le 11 au soir, le groupe mobile n° 2 bloque les Allemands qui tentent de déboucher du village. Le lendemain, Séchilienne est incendiée et quatre personnes sont tuées."},
   {j:12,q:"11 et 12 août",t:"Le pont de l'Infernet",f:'oi-03',
    x:"Le groupe mobile n° 2 se replie au pont de l'Infernet pour éviter des représailles dans l'agglomération ouvrière de Gavet, Rioupéroux et Livet. Le 12, le pont de la Voudène saute et l'ennemi ne peut dépasser Livet."},
   {j:13,q:"13 août",t:"Le Poursollet",f:'as1-08',v:[['Livet-et-Gavet','Poursollet',['1944-08-13']]],
    x:"Une section du groupe mobile n° 3, accompagnée du poste de secours, est durement accrochée. Le médecin Émile Pardé figure parmi les morts. Les survivants rejoignent leur groupe dans le Taillefer."},
   {j:14,q:"13 et 14 août",t:"La Morte",v:[['La Morte','',['1944-08-13','1944-08-14']]],
    x:"Sept hommes sont exécutés aux Combaz le 13 août, un huitième à La Blache le lendemain."},
   {j:14,q:"14 août",t:"Le combat des Grandes Rousses",f:'oi-11',
    x:"Une forte colonne allemande venue de l'Alpe d'Huez débouche au col de Poutran. Le groupe mobile n° 4, dont c'est le premier combat, la tourne par les hauteurs et la rejette. L'hôpital du maquis, replié sur le plateau avec une soixantaine de blessés et de malades, est sauvé."},
   {j:14,q:"14 août",t:"Livet et Gavet",z:13,v:[['Livet-et-Gavet','Livet - La Chambre',['1944-08-14']],['Livet-et-Gavet','Gavet - L',['1944-08-14']]],
    x:"Cinq résistants sont exécutés à la Chambre d'eau, à Livet. À l'Adret, au-dessus de Gavet, quatre hommes sont abattus en fuyant."},
   {j:15,q:"15 août",t:"Les Ilats, au Bourg-d'Oisans",v:[["Le Bourg-d'Oisans",'Les Ilats',['1944-08-15']]],
    x:"Cinq hommes sont exécutés d'une balle dans la nuque."},
   {j:16,q:"16 août",t:"Les Granges d'Allemont",v:[['Allemont','Les Granges',['1944-08-16']]],
    x:"Cinq résistants, dont deux femmes, sont tués dans un chalet. Leurs corps sont retrouvés calcinés."},
   {j:17,q:"17 août",t:"Vaujany et La Villette incendiés",f:'oi-09',v:[['Vaujany','Village',['1944-08-17']]],
    x:"Attaqué par surprise, le groupe mobile n° 4 se replie. Vaujany et La Villette sont incendiés. Deux habitants sont massacrés en représailles et un maquisard est tué au combat."},
   {j:19,q:"16 au 19 août",t:"Fontfroide et Les Clots",z:13,v:[['Livet-et-Gavet','Gavet - Fontfroide',['1944-08-17','1944-08-19']],['Livet-et-Gavet','Rioupéroux - Les Clots',['1944-08-18']]],
    x:"Dans la commune de Livet-et-Gavet, dix-sept hommes sont exécutés à Fontfroide et dix autres aux Clots. Les corps de Fontfroide sont découverts le 19 et le 22 août."},
   {j:21,q:"20 et 21 août",t:"Grand'Maison, le dernier assaut",f:'oi-16',v:[['Vaujany','Grand Maison',['1944-08-21']]],
    x:"Attaqué par surprise à midi, le poste se replie puis est réoccupé vers 15 heures. Le rapport de « Lanvin » situe l'attaque le 20 août, les notices du Maitron datent les morts du 21."},
   {j:22,q:"22 août, 10 heures",t:"La Croix du Motet",f:'br-04',v:[['Vizille','Le Péage-de-Vizille',['1944-08-22']]],
    x:"Les Allemands qui refluent devant les Américains sont accrochés au Péage-de-Vizille. L'attaque générale est donnée à 17 heures avec un régiment de la 36e division d'infanterie américaine."},
   {j:22,q:"22 août, 19 heures",t:"Le château de Vizille",f:'br-03',z:15,v:[['Vizille','Place du château',['1944-08-22']]],
    x:"Les premiers éléments du maquis pénètrent dans le château, suivis des Américains. Près de 1 200 Allemands sont faits prisonniers. Trois civils ont été tués par des tirs sur la place du château."}
  ]}
};

// ---- Parcours par secteur et par mouvement ----
// Une étape écrite 'mvt-42' prend sa date, ses responsables, son texte et sa source dans la fiche du même identifiant :
// corriger la fiche dans data/resistance_dauphine_1940_1944.csv corrige le parcours. Une fiche supprimée disparaît du parcours.
const TITRES={
 'tr-03':"Tréminis, le clan Notre-Dame-des-Maquis",
 'vc-17':"Darbounouse, la réunion des chefs et les premières armes",'vc-18':"La Britière, le centre radio du Vercors",
 'vc-01':"La ferme d'Ambel, premier maquis",'vc-02':"Le Cru, la banderole de Méaudre",'vc-04':"La clairière de Carrette",'vc-05':"Saint-Ange, les jeunes ouvriers de Vizille",'vc-08':"Gros-Martel, le hameau des réfractaires",'vc-03':"Gève, le camp de « chef Robert »",'vc-13':"Le chalet Bélier, les camps se regroupent",'vc-14':"Les tirailleurs et les élèves du Prytanée",'vc-15':"Nève, les jeunes du Diois",
 'mvt-42':"Villard-de-Lans, le premier noyau",'mvt-43':"Méaudre et Autrans",'dp-06':"La ferme d'Ambel",'dp-05':"Méaudre, la réunion du Comité de Libération",
 'mvt-51':"La Tronche, Henri Battail",'mvt-35':"Allevard, La Marseillaise du 11 novembre",'mvt-33':"Lancey, les papeteries",'mvt-73':"Le Manival, premier camp FTP",'mvt-67':"La Louvière, un des premiers camps",'mvt-50':"La Terrasse, la rive droite",'mvt-58':"Le sanatorium de Saint-Hilaire",'mvt-69':"Le col du Merdaret et la mission « Cantinier »",'mvt-70':"Prabert, la compagnie Stéphane",'mvt-81':"L'assaut du fort Barraux",'mvt-82':"Le Cheylas, le hameau incendié",
 'mvt-03':"Le Comptoir lyonnais",'mvt-04':"Le café Glacier, sept participants",'mvt-06':"Marguerite Gonnet et Libération",'mvt-07':"Le café d'Aimé Pupin",'mvt-05':"Chez Marie Reynoard, la naissance de Combat",'mvt-88':"La biscuiterie Brun",'dp-01':"L'explosion du parc d'artillerie",'mvt-86':"La « Saint-Barthélemy grenobloise »",'dp-02':"La caserne de Bonne",'dp-04':"L'attentat du quai Claude-Bernard",'mvt-89':"L'infirmerie clandestine",'lib-01':"Le Pont-de-Claix, avant l'entrée dans Grenoble",
 'mvt-23':"Voiron, écouter Londres",'mvt-30':"Tullins, le docteur Valois",'mvt-31':"Saint-Marcellin, le docteur Carrier",'mvt-28':"Rives, les premiers tracts",'mvt-24':"Voiron, Jean Weber",'mvt-142':"Merlas, le château de Saint-Sixte",'mvt-91':"La Crue de Moirans",
 'mvt-38':"La Mure, l'arrivée de Combat",'mvt-40':"Valbonnais",'as5-01':"La Mure, siège du Secteur V",'ftp-01':"La Mure, le premier bataillon FTP",'ora-01':"Villard-Saint-Christophe, les anciens militaires",'ftp-16':"La ligne de La Mure sabotée",'m5-01':"La Vacherie, le rassemblement des jeunes",'m5-02':"L'embuscade de Saint-Michel-les-Portes",'br-10':"Le verrou de la Roizonne",
 'mvt-101':"La cartoucherie de Bourg-lès-Valence",'mvt-95':"Valence, l'instituteur révoqué",'mvt-102':"Romans, le recrutement des professeurs",'mvt-113':"Crest, 189 opérateurs radio",'mvt-96':"Valence, le rassemblement du parc Jouvet",'mvt-117':"Vesc, le refuge d'Aragon et d'Elsa Triolet",'mvt-105':"Saint-Jean-en-Royans, vivres et faux papiers",'mvt-109':"Combovin, la ferme de Mourras",'mvt-97':"Les fiches du STO jetées dans le Rhône",'mvt-100':"Bourg-lès-Valence, Claude Alphandéry",'mvt-107':"Saint-Donat, sept aviateurs recueillis",'mvt-124':"Izon-la-Bruisse, le maquis surpris",'mvt-119':"Condorcet, les fermes de Saint-Pons",'dp-14':"Le pont de Livron",'mvt-112':"Crest, trente-quatre locomotives",
 'mvt-125':"Gap, Edmond Pascal",'dp-12':"Le château de Montmaur",'mvt-126':"Gap, Paul Héraud",'mvt-131':"Prégentil, l'école de l'abbé Poutrain",'mvt-132':"Les maquis de Champoléon",'mvt-137':"L'Argentière, l'usine d'aluminium",'mvt-127':"Veynes, le dépôt des locomotives",'mvt-139':"Orpierre, le maquis Morvan",'mvt-135':"Béassac, le maquis des instituteurs",'mvt-140':"Les gorges de Montclus",'mvt-141':"Savournon, le dernier poste de Paul Héraud",'mvt-133':"Chorges, vers la libération de Gap",
 'mvt-21':"Beaurepaire, l'arrière-salle du café Genevey",
 'mvt-19':"Les armes de la tuilerie",'mvt-08':"Vienne, Auguste Vistel",'mvt-26':"Saint-Laurent-du-Pont, une croix de Lorraine en fleurs",'mvt-22':"Les lycéens de La Côte-Saint-André",
 'mvt-02':"Huez, les journaux de Berty Albrecht",'mvt-11':"Vienne, Pierre Balme",'mvt-14':"Bourgoin, Joseph Fracassetty",'mvt-41':"Jarrie, Lucien Prunier",'mvt-114':"L'école de Chabrillan",
 'mvt-104':"Saint-Jean-en-Royans, la feuille clandestine",'mvt-10':"Vienne, le passage à Libération",'mvt-13':"Bourgoin, un comité commun",
 'mvt-09':"Le Péage-de-Roussillon, les premiers feuillets",'mvt-45':"Pont-en-Royans, deux groupes réunis",
 'mvt-27':"Le Fontanil, chez les Monval",'mvt-29':"Saint-Égrève, le premier « triangle »",'mvt-123':"Buis-les-Baronnies, Lucienne Tagnard",'mvt-115':"Die, les ouvriers",'mvt-34':"Brignoud, les diffuseurs des Allobroges",'mvt-121':"Nyons, le comité des six",
 'mvt-103':"Romans, le renseignement du Vercors",
 'br-01':"Jarrie, les tirailleurs indochinois",'as1-01':"Grenoble, « Lanvin » chef du Secteur I",'as1-05':"Le lac Achard, l'école des cadres",'oi-06':"Le Rivier d'Allemont",'br-13':"Le Pont-de-Claix, les maquisards deviennent soldats",
 'mvt-120':"La montagne de la Lance",'mvt-74':"Les chalets de Gleysin",'mvt-76':"Le Pré de l'Arc",'br-06':"Le lac Luitel",
 'dp-16':"Valence, les véhicules cachés",'dp-09':"Le Grand-Serre, le drapeau du régiment",'mvt-108':"Lapeyrouse-Mornay",'mvt-118':"Taulignan",'mvt-98':"Valence, le capitaine Arnaud",'mvt-64':"Theys, le groupe Bernard",'mvt-66':"Les Sept Laux, le camp d'altitude"
};
PARCOURS.oisans.groupe='s';PARCOURS.oisans.secteur="Oisans et Romanche";PARCOURS['aout-1944'].une=true;PARCOURS['aout-1944'].groupe='s';
PARCOURS.oisans.titre="Oisans et Romanche";PARCOURS['aout-1944'].titre="L'Oisans, août 1944 jour par jour";
Object.assign(PARCOURS,{
 vercors:{groupe:'s',secteur:"Vercors",titre:"Vercors, les camps du maquis",periode:"1942 à avril 1944",etapes:['mvt-42','mvt-43','vc-01','vc-02','vc-04','vc-05','vc-08','vc-03',
  {q:"Février à novembre 1943",t:"Vassieux, le camp C6",f:'vc-09',v:[['Vassieux','Hameau de Jossaud',['1943-09-14']]],z:13,x:"Des réfractaires de Saint-Jean-en-Royans, d'abord employés comme bûcherons, logent à la grange de Vauneyre. Le 14 septembre 1943, deux d'entre eux sont mortellement blessés au hameau de Jossaud, face à des soldats italiens qui refusaient de céder leurs armes."},
  'vc-17','dp-05',
  {q:"29 janvier 1944",t:"Malleval, l'assaut du 29 janvier",z:13,f:'vc-16',v:[['Malleval','',['1944-01-29']]],x:"Plusieurs groupes se côtoient à Malleval : un camp FTP à la Lia, d'anciens chasseurs alpins liés au commandant Albert Seguin de Reyniès et des réfractaires regroupés par l'abbé Pierre. Un conflit entre chefs vient de les diviser quand les Allemands donnent l'assaut, le 29 janvier. Des combattants sont tués aux Belles, au Moulin et au pas de Pré-Coquet. Au Fangeat, des prisonniers sont exécutés dans une grange incendiée."},
  {q:"3 février 1944",t:"Esparron, l'attaque du camp C11",f:'vc-12',v:[['Le Percy','Ermitage',['1944-02-03']]],z:13},
  'vc-13']},
 'vercors-ete':{groupe:'s',titre:"Vercors, l'été 1944",periode:"juin à août 1944",etapes:[
  {q:"13 au 15 juin 1944",t:"Les combats de Saint-Nizier",f:'dp-08',v:[['Saint-Nizier','',['1944-06-13','1944-06-14','1944-06-15']]],x:"Deux batailles se succèdent, le 13 et le 15 juin, notamment aux Guillets et à Charvet, dans le secteur de la nécropole."},
  'vc-18','vc-14','vc-15',
  {q:"21 juillet 1944",t:"Vassieux, l'assaut des planeurs",f:'dp-07',z:13,v:[['Vassieux','',['1944-07-21']]],x:"Des troupes allemandes aéroportées se posent sur Vassieux. Des combattants sont tués dans l'assaut. Des habitants de tous âges, dont de très jeunes enfants, sont tués. La commune est Compagnon de la Libération."},
  {q:"23 juillet 1944",t:"Valchevrière",v:[['Villard-de-Lans','Valchevrière',['1944-07-23']]],x:"Des résistants sont tués au combat dans le hameau de Valchevrière."},
  {q:"Nuit du 25 au 26 juillet 1944",t:"La Chapelle, la cour des Fusillés",v:[['La Chapelle-en-Vercors','Cour de la ferme',['1944-07-26']]],x:"Des otages pris au village sont fusillés dans la cour de la ferme Albert."},
  {q:"26 juillet 1944",t:"Beauvoir-en-Royans, Les Chaussères",v:[['Beauvoir','Les Chauss',['1944-07-26']]],x:"Des résistants faits prisonniers sont remis à la Milice puis exécutés."},
  {q:"27 et 28 juillet 1944",t:"La grotte de la Luire",z:13,v:[['Saint-Agnan','Grotte',['1944-07-24','1944-07-25','1944-07-27']],['Saint-Agnan','Pont des Oules',['1944-07-28']]],x:"L'hôpital du maquis s'était réfugié dans la grotte. Des blessés y sont pris et exécutés. D'autres sont emmenés au pont des Oules, contraints de creuser leur tombe puis fusillés le 28 juillet."},
  {q:"14 août 1944",t:"Grenoble, les fusillés du cours Berriat",z:15,f:'dp-03',v:[['Grenoble','Angle cours Berriat et rue Amp',['1944-08-14']]],x:"Vingt résistants sont fusillés en représailles à l'angle du cours Berriat et de la rue Ampère. Plusieurs venaient de Villard-de-Lans."}]},
 'nord-isere':{groupe:'s',secteur:"Nord-Isère",titre:"Nord-Isère, 1940 à juin 1944",periode:"1940 à juin 1944",etapes:['mvt-19','mvt-08','mvt-09','mvt-11','mvt-14','mvt-13',
  {q:"15 février 1944",t:"Salagnon, les sept de La Croix-Sicard",v:[['Salagnon','La Croix-Sicard',['1944-02-15']]],x:"Sept jeunes gens se cachent dans une maison à l'orée d'un bois. Dénoncés, ils sont exécutés à l'aube."},
  {q:"30 mai et 9 juin 1944",t:"Communay, le bois de Cornavent",v:[['Communay','Bois de Cornavent',['1944-05-30','1944-06-09']]],x:"Joseph Muray et Jean Tardy, de Vienne, sont exécutés le 30 mai, quelques jours après la rafle du 25 mai dans leur ville. Le 9 juin, dix-neuf prisonniers sortis de Montluc, à Lyon, sont exécutés au même endroit."},
  {q:"8 juin 1944",t:"Chanas, l'attaque du garage Rolland",f:'mvt-146',v:[['Chanas','Garage Rolland',['1944-06-08']]]},
  {q:"11 juin 1944",t:"La Folatière, les gendarmes de La Tour-du-Pin",f:'mvt-147',v:[['Le Pont-de-Beauvoisin','Reculfort',['1944-06-11']]]},
  {q:"18 juin 1944",t:"Vernioz, la ferme attaquée au petit matin",f:'mvt-149',v:[['Vernioz','Buis-Brot',['1944-06-18']]]},
  {q:"18 juin 1944",t:"Roche, La Croix-Châtain",v:[['Roche','La Croix-Ch',['1944-06-18']]],x:"Vingt prisonniers sortis de Montluc, à Lyon, sont exécutés. Parmi eux se trouvent Eugène Arnaud, industriel de Vienne, et son fils Georges, arrêtés dans la rafle du 25 mai."}]},
 'nord-isere-ete':{groupe:'s',titre:"Nord-Isère, l'été 1944",periode:"juillet à septembre 1944",etapes:[
  {q:"7 et 8 juillet 1944",t:"Saint-André-le-Gaz, le nœud ferroviaire",f:'mvt-150',v:[['Saint-André-le-Gaz','',['1944-07-08']]]},
  {q:"12 juillet 1944",t:"Toussieu et Genas, les prisonniers de Montluc",z:12,v:[['Toussieu','La Perri',['1944-07-12']],['Genas','Bouvaret',['1944-07-12']]],x:"Le même jour, vingt-huit prisonniers sont exécutés à Toussieu et vingt-deux à Genas. Ils sortent de la prison de Montluc, à Lyon. Onze victimes de Toussieu n'ont pas de statut établi."},
  {q:"1er août 1944",t:"Montalieu, un convoi dans le bourg",f:'mvt-151',v:[['Montalieu-Vercieu','',['1944-08-01']],['Porcieu','',['1944-08-01']]]},
  {q:"22 août 1944",t:"L'Isle-d'Abeau, face au train blindé",f:'mvt-153',v:[["L'Isle-d'Abeau",'Le Lombard',['1944-08-22']]]},
  {q:"23 août 1944",t:"La libération de Bourgoin et de Jallieu",f:'mvt-154',z:14,v:[['Bourgoin-Jallieu','',['1944-08-23']]]},
  {q:"28 août 1944",t:"Saint-Bonnet-de-Mure, face aux blindés",f:'mvt-157',v:[['Saint-Bonnet-de-Mure','',['1944-08-28']],['Saint-Laurent-de-Mure','',['1944-08-28']]]},
  {q:"29 août 1944",t:"Chanas, les représailles",f:'mvt-158',v:[['Chanas','Les Guyots',['1944-08-29']]]},
  {q:"31 août 1944",t:"Le combat de Pusignan",f:'mvt-160',v:[['Pusignan','Plaine',['1944-08-31']]]},
  {q:"4 septembre 1944",t:"Jonage, les derniers combats",f:'mvt-161',v:[['Jonage','Bois des Peisses',['1944-09-04']]]}]},
 gresivaudan:{groupe:'s',secteur:"Grésivaudan",titre:"Grésivaudan",periode:"1942 à août 1944",etapes:['mvt-51','mvt-33','mvt-35','mvt-73','mvt-67','mvt-50','mvt-58','mvt-69','mvt-70',
  {q:"4 juin 1944",t:"Pontcharra, le maquis surpris",f:'mvt-85',v:[['Pontcharra','Canal',['1944-06-04']]]},'mvt-81','mvt-82',
  {q:"Nuit du 20 au 21 août 1944",t:"Villard-Bonnot, l'embuscade",f:'mvt-83',v:[['Villard-Bonnot','Route nationale',['1944-08-21']]]}]},
 grenoble:{groupe:'s',secteur:"Grenoble et environs",titre:"Grenoble et environs",periode:"1940 à août 1944",etapes:['mvt-03','mvt-04','mvt-06','mvt-07','mvt-05','mvt-88','dp-01','mvt-86','dp-02','dp-04','mvt-89',
  {q:"13 juillet et nuit du 10 au 11 août 1944",t:"Le Polygone d'artillerie",f:'mvt-87',v:[['Grenoble','Polygone',['1944-07-13','1944-08-11']]]},
  {q:"14 août 1944",t:"Les vingt fusillés du cours Berriat",f:'dp-03',v:[['Grenoble','Angle cours Berriat et rue Amp',['1944-08-14']]],x:"Vingt résistants sont fusillés en représailles à l'angle du cours Berriat et de la rue Ampère, aujourd'hui square des Fusillés."},'lib-01']},
 voironnais:{groupe:'s',secteur:"Voironnais et Saint-Marcellin",titre:"Voironnais et Saint-Marcellin",periode:"1940 à août 1944",etapes:['mvt-23','mvt-28','mvt-24','mvt-30','mvt-31',
  {q:"21 et 22 avril 1944",t:"Les représailles de la Milice",z:13,v:[['Voiron','Ville',['1944-04-21']],['La Sure','Gorges',['1944-04-21']],['La Buisse','Le Gay',['1944-04-22']]],x:"Après l'exécution du chef de la Milice de Voiron et de sa famille par des résistants, plusieurs hommes, dont des réfugiés juifs polonais, sont arrêtés et abattus à Voiron et dans les environs."},
  'mvt-142','mvt-91',
  {q:"30 juillet 1944, 7 heures",t:"Voreppe, le hameau de la Poste",f:'mvt-93',v:[['Voreppe','Hameau de la Poste',['1944-07-30']]]},
  {q:"30 juillet 1944",t:"Le Perron, à Charnècles",v:[['Charnècles','Le Perron',['1944-07-30','1944-07-31']]],x:"Des prisonniers du convoi attaqué le matin à Voreppe sont abattus d'une balle dans la nuque au bord de la route."},
  {q:"22 août 1944",t:"Saint-Marcellin, le jour de la libération",v:[['Saint-Marcellin','1 boulevard',['1944-08-22']]],x:"Un bombardement allemand frappe la ville le jour même de sa libération et tue des habitants boulevard Gambetta."}]},
 bievre:{groupe:'s',secteur:"Bièvre et Beaurepaire",titre:"Bièvre et Beaurepaire",periode:"1942 à août 1944",etapes:['mvt-22','mvt-21',
  {q:"16 mai 1944",t:"Nantoin et Champier",z:13,v:[['Porte-des-Bonnevaux','Bois du Grand',['1944-05-16']],['Champier','Les Effeuillers',['1944-05-16']]],x:"Philippe Goy, qui cachait des réfractaires et ravitaillait les maquis, est tué par des Allemands et des miliciens. Son ami Joseph Buenerd, seul témoin, est emmené puis abattu en chemin. Léon Fischer, un homme juif de 81 ans, est arrêté à Champier et abattu."},
  {q:"12 et 13 juillet 1944",t:"L'embuscade du col du Banchet",z:13,f:'mvt-143',v:[['Saint-Hilaire-de-la-C','Col du Banchet',['1944-07-12','1944-07-13']],['Saint-Hilaire-de-la-C','Le Banchet',['1944-07-13']],['La Frette','Le Goubet',['1944-07-13']]]},
  {q:"5 août 1944",t:"Beaurepaire, les quatre fusillés",v:[['Beaurepaire','Place Yves',['1944-08-05']]],x:"Quatre résistants sont fusillés devant les hommes de la ville, rassemblés de force. Le gendarme Robert Offner commande lui-même le feu."},
  {q:"18 août 1944",t:"La seconde embuscade du Banchet",f:'mvt-144',v:[['Saint-Hilaire-de-la-C','Café Laurencin',['1944-08-18']]]},
  {q:"19 août 1944",t:"L'embuscade de Champier",f:'mvt-145',v:[['Champier','Route nationale 85',['1944-08-19']]]},
  {q:"28 et 29 août 1944",t:"Les derniers jours",z:12,v:[['Marcilloles','',['1944-08-28']],['Saint-Barth','',['1944-08-28','1944-08-29']],['Pajay','',['1944-08-29']],['Beaurepaire','Ville',['1944-08-29']]],x:"Des troupes allemandes en retraite traversent la région de Beaurepaire. Un résistant est tué à Pajay et cinq habitants trouvent la mort à Marcilloles, à Saint-Barthélemy et à Beaurepaire."}]},
 matheysine:{groupe:'s',secteur:"Matheysine et Trièves",titre:"Matheysine et Trièves",periode:"1942 à août 1944",etapes:['mvt-38','mvt-40','as5-01','tr-03','ftp-01',
  {q:"19 octobre 1943",t:"Tréminis, le camp de la Bonce",f:'tr-01',v:[['Tréminis','',['1943-10-19']]]},'ftp-16','ora-01','m5-01','m5-02',
  {q:"8 et 9 août 1944",t:"Le pont du Prêtre",f:'m5-03',v:[['Valbonnais','Pont-du-Pr',['1944-08-09']]]},'br-10']},
 drome:{groupe:'s',secteur:"Drôme",titre:"Drôme",periode:"1941 à août 1944",etapes:['mvt-101','mvt-95','mvt-102','mvt-113','mvt-117','mvt-96','mvt-105','mvt-97','mvt-109','mvt-112','mvt-100','mvt-107','mvt-124','mvt-119','dp-14']},
 'hautes-alpes':{groupe:'s',secteur:"Hautes-Alpes",titre:"Hautes-Alpes",periode:"1942 à août 1944",etapes:['mvt-125','dp-12','mvt-126','mvt-131','mvt-127','mvt-139','mvt-132','mvt-137','mvt-133','mvt-141','mvt-135','mvt-140']},
 'premiers-groupes':{groupe:'m',fam:'Premiers groupes',titre:"Les premiers groupes",periode:"1940 à 1943",resume:"Des amis, des ouvriers et des lycéens agissent avant ou en dehors des mouvements.",etapes:['mvt-03','mvt-23','mvt-19','mvt-08','mvt-26','mvt-101','mvt-96','mvt-22','mvt-131']},
 combat:{groupe:'m',fam:'Combat',titre:"Combat",periode:"1941 à 1944",resume:"Le mouvement est né à Grenoble, chez Marie Reynoard.",etapes:['mvt-04','mvt-05','mvt-102','mvt-114','mvt-02','mvt-11','mvt-33','mvt-125','mvt-38','mvt-14','mvt-41','vc-05']},
 'liberation-sud':{groupe:'m',fam:'Libération-Sud',titre:"Libération-Sud",periode:"1941 à 1942",resume:"De Marguerite Gonnet à Grenoble jusqu'aux relais du Viennois et du Grésivaudan.",etapes:['mvt-06','mvt-104','mvt-10','mvt-13','mvt-24','mvt-30','mvt-35','mvt-51']},
 'franc-tireur':{groupe:'m',fam:'Franc-Tireur',titre:"Franc-Tireur",periode:"1941 à 1944",resume:"Du café d'Aimé Pupin aux camps du Vercors.",etapes:['mvt-09','mvt-07','mvt-42','mvt-43','mvt-45','mvt-105','vc-01','vc-02','vc-08','vc-03']},
 'front-national':{groupe:'m',fam:'Front national',titre:"Front national",periode:"1941 à 1944",resume:"Le mouvement créé à l'initiative du Parti communiste clandestin, sans lien avec le parti fondé en 1972.",etapes:['mvt-123','mvt-27','mvt-29','mvt-115','mvt-34','mvt-117','mvt-121','mvt-127']},
 mur:{groupe:'m',fam:'MUR',titre:"Mouvements unis et réseaux",periode:"1941 à 1944",resume:"Radio, renseignement, faux papiers et parachutages.",etapes:['mvt-113','mvt-97','mvt-112','mvt-103','mvt-100','mvt-107']},
 as:{groupe:'m',fam:'AS',titre:"Armée secrète",periode:"1942 à août 1944",resume:"Des premiers camps de réfractaires aux groupes mobiles de la Libération.",etapes:['mvt-126','dp-06','br-01','mvt-67','as5-01','mvt-50','mvt-70','dp-01','as1-01','mvt-124','as1-05','oi-06','br-13']},
 ftp:{groupe:'m',fam:'FTP',titre:"Francs-tireurs et partisans",periode:"1943 à août 1944",resume:"Camps, sabotages et guérilla.",etapes:['mvt-73','mvt-120','ftp-01','mvt-139','mvt-74','mvt-88','br-06','dp-04','mvt-76','mvt-135','mvt-140']},
 ora:{groupe:'m',fam:'ORA',titre:"Organisation de résistance de l'armée",periode:"1940 à août 1944",resume:"Des militaires cachent des armes puis forment et encadrent des maquis.",etapes:['dp-16','dp-12','dp-09','mvt-98','mvt-108','mvt-109','mvt-118','mvt-119','mvt-132','mvt-64','ora-01','mvt-133','mvt-66']}
});
// Texte d'une fiche, sans les notes de travail ni les abréviations
const lisible=s=>s.replace(/(Point déjà présent|Coordonnées|Voir aussi|Exposition)[^.]*\.\s*/g,'').replace(/\bGM (\d)/g,'groupe mobile n° $1').trim();

const $=id=>document.getElementById(id);
const norme=s=>nkey(s).replace(/‑/g,'-').toLowerCase();
const parId=id=>ITEMS.find(i=>i.evts.some(e=>e.id===id));
// Lieux et noms d'une étape, lus dans les données de la carte
function preparer(e){
  const lieux=[], noms=[];
  (e.v||[]).forEach(([c,l,d])=>ITEMS.filter(i=>(i.t==='civils'||i.t==='resistants'||i.t==='autres')&&norme(i.commune).startsWith(norme(c))&&norme(i.lieu||'').startsWith(norme(l)))
    .forEach(i=>{const x=i.vict.filter(v=>d.includes(v.date));if(x.length){lieux.push(i);noms.push(...x);}}));
  let fiche=e.memo?ITEMS.find(i=>i.memo&&i.memo.titre===e.memo):e.f?parId(e.f):null;
  const evt=e.f&&fiche?fiche.evts.find(x=>x.id===e.f):null;
  const pts=fiche?(evt?[[+evt.lat,+evt.lon]]:[[fiche.lat,fiche.lng]]):[...new Map(lieux.map(i=>[i.lat+','+i.lng,[i.lat,i.lng]])).values()];
  const src=[...new Set([evt&&evt.source,fiche&&fiche.memo&&fiche.memo.source,...noms.map(v=>/Maitron/.test(v.source)?'Le Maitron':v.source)].filter(Boolean).join(' ; ').split(' ; ')
    .map(s=>/^Maitron/.test(s)?'Le Maitron':s.trim()))];
  return {fiche:fiche||lieux[0],pts,noms,src,evt,lieux};
}

let PG=null, PI=0, ICI=[];
const etapeDe=e=>typeof e==='string'?{f:e,t:TITRES[e]}:e;
function familles(f){FAM_ORDER.forEach(x=>famOn[x]=!f||x===f);document.querySelectorAll('#regles [data-fam]').forEach(c=>c.classList.toggle('off',!famOn[c.dataset.fam]));}
function lancer(k,n){
  fermerAccueil();map.closePopup();PG=PARCOURS[k];PI=0;familles(PG.fam);document.body.classList.add('en-parcours');$('sidebar').classList.remove('open');
  history.replaceState(null,'','#parcours='+k);map.invalidateSize();$('pg-invite').hidden=true;etape(n||0);
}
function quitter(){
  if(!PG)return;PG=null;document.body.classList.remove('en-parcours');ICI.forEach(m=>m.remove());ICI=[];
  history.replaceState(null,'',location.pathname+location.search);
  familles();SEL='';ACTIFS=new Set(['mouvements']);MULTI=false;$('multi').checked=false;periode(VUES[0]);changer();toutVoir();inviter();
}
const majuscule=s=>s.charAt(0).toUpperCase()+s.slice(1);
function etape(n){
  const e=etapeDe(PG.etapes[PI=n]), p=preparer(e), N=PG.etapes.length, der=n===N-1, ev=p.evt;map.closePopup();
  SEL='';ACTIFS=new Set(e.themes||PG.themes||[p.fiche.t,...p.lieux.map(i=>i.t)]);
  periode(e.j?VUES[VUES.length-1]:VUES[0]);
  if(e.j){iB=e.j;majFrise();}                       // la carte se remplit jusqu'au jour de l'étape
  changer();
  const noms=p.noms.map(v=>esc(v.nom)).sort((a,b)=>a.localeCompare(b,'fr'));
  const inc=p.noms.filter(v=>/^(inconnu|victime non|homme non|non identifi)/i.test(v.nom)).length, connus=p.noms.filter(v=>!/^(inconnu|victime non|homme non|non identifi)/i.test(v.nom)).map(v=>esc(v.nom)).sort((a,b)=>a.localeCompare(b,'fr'));
  const texte=connus.join(', ')+(inc?(connus.length?' et ':'')+pl(inc,'victime non identifiée','victimes non identifiées'):'');
  const liste=noms.length>30?`<details><summary>Afficher les noms</summary>${texte}</details>`:texte;
  $('parcours').innerHTML=`<div class="pg-t"><span>${esc(PG.titre)} · étape ${n+1} sur ${N}</span><button id="pg-q">Quitter</button></div><div class="pg-j"><i style="width:${(n+1)*100/N}%"></i></div>
   <div class="pg-c" aria-live="polite"><p class="quand">${esc(majuscule(e.q||ev.periode))}</p><h2>${esc(e.t||ev.commune)}</h2>${!e.x&&ev.responsable?`<p class="qui">${esc(ev.responsable)}</p>`:''}<p>${esc(e.x||lisible(ev.description))}</p>
   ${noms.length?`<div class="pg-noms"><b>${noms.length>1?'Leurs noms ('+noms.length+')':'Son nom'}</b>${liste}</div>`:''}<p class="src">Sources : ${p.src.map(esc).join(' ; ')}</p></div>
   <div class="pg-p"><button id="pg-a" ${n?'':'disabled'}>Précédent</button><button id="pg-f">La fiche</button><button id="pg-s" class="fort">${der?'Terminer':'Suivant'}</button></div>`;
  $('pg-q').onclick=quitter;$('pg-a').onclick=()=>etape(PI-1);
  $('pg-s').onclick=()=>{if(!der)return etape(PI+1);quitter();ouvrirAccueil('parcours');};
  $('pg-f').onclick=()=>{const i=p.fiche;if(!i)return;if(!ACTIFS.has(i.t)){ACTIFS.add(i.t);changer();}
    if(!VISIBLES.includes(i)){periode(VUES[0]);refresh();}
    if(map.getZoom()<14)map.setView([i.lat,i.lng],14,{animate:false});setTimeout(()=>i.marker.openPopup(),200);};
  ICI.forEach(m=>m.remove());
  ICI=p.pts.map(c=>L.marker(c,{interactive:false,keyboard:false,zIndexOffset:-500,icon:L.divIcon({className:'',iconSize:[64,64],html:'<div class="pg-ici"></div>'})}).addTo(map));
  const tel=window.innerWidth<=760, z=e.z||14, b=L.latLngBounds(p.pts);
  const o={paddingTopLeft:tel?[30,40]:[440,50],paddingBottomRight:tel?[30,$('parcours').offsetHeight+30]:[50,160],maxZoom:z};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)map.fitBounds(b,{...o,animate:false});else map.flyToBounds(b,{...o,duration:1.3});
}

function onglet(k){
  document.querySelectorAll('.ac-onglets button').forEach(b=>b.setAttribute('aria-selected',b.dataset.o===k));
  document.querySelectorAll('.ac-corps section').forEach(s=>s.classList.toggle('on',s.dataset.o===k));
  document.querySelector('.ac-corps').scrollTop=0;$('ac-guide').hidden=k==='parcours';
}
function ouvrirAccueil(k){onglet(k||'parcours');$('accueil').classList.add('ouvert');$('ac-x').focus();}
function fermerAccueil(){$('accueil').classList.remove('ouvert');}

// Petite carte des secteurs, dessinée avec leurs contours
function carteSecteurs(){
  const X=l=>(l-4.6)*70.8*4, Y=l=>(45.65-l)*100*4, NOM={'Oisans et Romanche':['Oisans'],'Matheysine et Trièves':['Matheysine','et Trièves'],'Grenoble et environs':['Grenoble'],'Voironnais et Saint-Marcellin':['Voironnais'],'Bièvre et Beaurepaire':['Bièvre']};
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  const g=Object.entries(PARCOURS).filter(([,p])=>p.secteur).map(([k,p])=>{const S=SECTEURS.find(x=>x.l===p.secteur);if(!S)return '';
    const pol=S.p.map(a=>a.map(([la,lo])=>{const x=X(lo),y=Y(la);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);return [x,y];}));
    // Nom placé au point le plus à l'intérieur du contour
    const G=pol.slice().sort((a,b)=>b.length-a.length)[0], xs=G.map(q=>q[0]), ys=G.map(q=>q[1]), a0=Math.min(...xs), a1=Math.max(...xs), b0=Math.min(...ys), b1=Math.max(...ys);let m=-1,cx=0,cy=0;
    for(let i=1;i<24;i++)for(let j=1;j<24;j++){const x=a0+(a1-a0)*i/24,y=b0+(b1-b0)*j/24;if(!dansContour(x,y,G))continue;
      const d=Math.min(...G.map(([u,v])=>Math.hypot((u-x)*.6,v-y)));if(d>m){m=d;cx=x;cy=y;}}
    const n=NOM[p.secteur]||[p.secteur];
    return {k,h:`<path d="${pol.map(a=>'M'+a.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z').join('')}"/>`,t:`<text x="${cx.toFixed(0)}" y="${(cy+6-(n.length-1)*10).toFixed(0)}">${n.map((w,i)=>`<tspan x="${cx.toFixed(0)}" dy="${i?20:0}">${esc(w)}</tspan>`).join('')}</text>`,n:p.titre,s:pol.reduce((q,a)=>q+Math.abs(a.reduce((A,[x,y],i)=>{const [u,v]=a[(i+1)%a.length];return A+x*v-u*y;},0)),0)};}).filter(Boolean).sort((a,b)=>b.s-a.s);   // les petits secteurs par-dessus les grands
  return `<svg class="pc-carte" viewBox="${x0-6} ${y0-6} ${x1-x0+12} ${y1-y0+12}" aria-hidden="true">${g.map(z=>`<g data-k="${z.k}"><title>${esc(z.n)}</title>${z.h}</g>`).join('')}${g.map(z=>z.t.replace('<text','<text data-t="'+z.k+'"')).join('')}</svg>`;
}
// Chaque fiche annonce les parcours qui passent par ce lieu
const PASSAGES=new Map();
function relierFiches(){
  Object.entries(PARCOURS).forEach(([k,p])=>p.etapes.forEach((e,n)=>{const x=preparer(etapeDe(e));
    new Set([x.fiche,...x.lieux].filter(Boolean)).forEach(i=>{const cle=i.cle||i;if(!PASSAGES.has(cle))PASSAGES.set(cle,[]);const l=PASSAGES.get(cle);if(!l.some(q=>q.k===k))l.push({k,n});});}));
  map.on('popupopen',ev=>{
    const it=ev.popup._source&&ev.popup._source.options.it, el=ev.popup.getContent instanceof Function?ev.popup._contentNode:null;if(!it||!el||PG||el.querySelector('.pp-parcours'))return;
    const l=PASSAGES.get(it.cle||it);if(!l)return;
    const d=document.createElement('div');d.className='pp-parcours';d.innerHTML='<b>Sur un parcours guidé</b>';
    l.slice(0,3).forEach(({k,n})=>{const b=document.createElement('button');b.textContent=`${PARCOURS[k].titre}, étape ${n+1}`;b.onclick=()=>lancer(k,n);d.appendChild(b);});
    const gm=el.querySelector('.pp-gm');gm?gm.before(d):el.appendChild(d);ev.popup._updateLayout();ev.popup._updatePosition();ev.popup._adjustPan();
  });
  // Un secteur choisi dans « Aller à… » propose son parcours
  const b=document.createElement('button');b.id='pg-invite';b.hidden=true;$('mapwrap').appendChild(b);
  const avant=selectionner;selectionner=v=>{avant(v);inviter();};inviter();
  map.on('popupopen',()=>{b.hidden=true;});map.on('popupclose moveend',()=>{if(!document.querySelector('#map .leaflet-popup'))inviter();});
}
function inviter(){
  const b=$('pg-invite'), e=SEL[0]==='s'&&Object.entries(PARCOURS).find(([,p])=>p.secteur===nomSel());b.hidden=!e||!!PG;
  if(e){b.textContent='Suivre le parcours « '+e[1].titre+' »';b.onclick=()=>lancer(e[0]);}
}

function demarrerAccueil(){   // appelé par la carte quand les données sont lues
  const f=n=>n.toLocaleString('fr-FR'), l=t=>ITEMS.filter(i=>i.t===t).length, q=t=>VICTIMES.filter(v=>v.t===t).length;
  $('ac-nb').innerHTML=[['mouvements',l('mouvements'),'lieux de mouvements et de maquis'],['combats',l('combats'),'lieux de combats'],['civils',q('civils'),'victimes civiles'],['resistants',q('resistants'),'victimes résistantes'],['deportes',THEMES.deportes.minimum,'morts en déportation au moins, dont '+f(q('deportes'))+' seulement sont nommés']]
    .map(([t,n,x])=>`<div style="--c:${THEMES[t].color}"><b>${f(n)}</b>${x}</div>`).join('');
  Object.values(PARCOURS).forEach(p=>{p.etapes=p.etapes.filter(e=>{const x=etapeDe(e);return !x.f||parId(x.f);});});   // une fiche retirée des données ne bloque pas le parcours
  const tuile=(k,p)=>`<button data-k="${k}"${p.une?' class="une"':''} style="--c:${p.fam?FAM[p.fam].color:'#3a322b'}"><strong>${esc(p.titre)}</strong>${p.fam||p.une?`<span>${esc(p.resume)}</span>`:''}<small>${esc(p.periode)} · ${p.etapes.length} étapes</small></button>`;
  const RANGS=['oisans','gresivaudan','vercors','vercors-ete','nord-isere','nord-isere-ete'], rang=k=>{const i=RANGS.indexOf(k);return i<0?99:i;};
  const tuiles=(g,une)=>Object.entries(PARCOURS).sort((a,b)=>rang(a[0])-rang(b[0])).filter(([,p])=>p.groupe===g&&!!p.une===!!une).map(([k,p])=>tuile(k,p)).join('');
  // Les parcours passent en premier : onglet de tête, bouton principal du panneau
  const o=document.querySelector('.ac-onglets');o.prepend(o.querySelector('[data-o=parcours]'));
  const act=document.querySelector('.side-actions');act.querySelector('.fort').textContent='Choisir un parcours guidé';
  $('ac-parcours').className='';
  $('ac-parcours').innerHTML=`<div class="pc-haut"><p class="pc-intro">Suivez l'histoire étape par étape, sur la carte.</p><div class="pc-bascule" role="tablist"><button role="tab" data-g="s">Par secteur</button><button role="tab" data-g="m">Par mouvement</button></div></div>
   <div class="pc-t pc-s" data-g="s">${carteSecteurs()}<div class="pc-l">${tuiles('s',true)}${tuiles('s')}</div></div><div class="pc-t pc-m" data-g="m">${tuiles('m')}</div>`;
  document.querySelectorAll('.pc-carte g').forEach(g=>{const b=document.querySelector(`.pc-l [data-k="${g.dataset.k}"]`);
    const t=document.querySelector(`.pc-carte [data-t="${g.dataset.k}"]`);
    g.onclick=()=>lancer(g.dataset.k);
    [[g,b],[b,g]].forEach(([x,y])=>{x.addEventListener('mouseenter',()=>{[x,y,t].forEach(z=>z.classList.add('vif'));});x.addEventListener('mouseleave',()=>{[x,y,t].forEach(z=>z.classList.remove('vif'));});});});
  relierFiches();
  const groupe=g=>{document.querySelectorAll('.pc-bascule button').forEach(b=>b.setAttribute('aria-selected',b.dataset.g===g));document.querySelectorAll('.pc-t').forEach(d=>d.hidden=d.dataset.g!==g);};
  document.querySelectorAll('.pc-bascule button').forEach(b=>b.onclick=()=>groupe(b.dataset.g));groupe('s');
  document.querySelectorAll('.pc-t button').forEach(b=>b.onclick=()=>lancer(b.dataset.k));
  document.querySelectorAll('.ac-onglets button').forEach(b=>b.onclick=()=>onglet(b.dataset.o));
  document.querySelectorAll('[data-ouvre]').forEach(b=>b.onclick=()=>ouvrirAccueil(b.dataset.ouvre));
  $('ac-x').onclick=$('ac-libre').onclick=fermerAccueil;$('ac-guide').onclick=()=>onglet('parcours');
  $('accueil').onclick=e=>{if(e.target===$('accueil'))fermerAccueil();};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('accueil').classList.contains('ouvert'))fermerAccueil();return;}
    if(PG&&!$('accueil').classList.contains('ouvert')&&!/^(INPUT|SELECT)$/.test(e.target.tagName)&&!e.target.closest('#map')){if(e.key==='ArrowRight'&&PI<PG.etapes.length-1)etape(PI+1);if(e.key==='ArrowLeft'&&PI>0)etape(PI-1);}});
  const m=location.hash.match(/^#parcours=(.+)$/);
  const th=location.hash.match(/^#theme=(\w+)$/);   // lien direct vers un thème, par exemple #theme=deportes
  if(m&&PARCOURS[m[1]])lancer(m[1]);else if(th&&THEMES[th[1]])choisir(th[1]);else ouvrirAccueil();   // la page s'ouvre toujours sur les parcours, sauf lien direct vers l'un d'eux
}
