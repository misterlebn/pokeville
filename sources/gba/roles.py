# id -> (catégorie, famille, largeur au sol ou 0, profondeur au sol, service [prix, palier, genre, valeur, rayon] ou None = habitation)
R=dict(
dome=('bat','t',7,[9500,5,'loi',16,24]),usine=('bat','t',6,[5200,3,'com',190,16]),serpent=('bat','s',7,[4200,3,'loi',13,18]),accueil=('bat','s',2,[1700,2,'hot',2]),petitrouge=('bat','s',2,[420,0,'com',20,10]),longrouge=('bat','m',2,None),
pyramide=('bat','t',7,[9000,4,'rare',3]),palais=('bat','t',5,[8200,4,'rare',3]),dojoC=('bat','s',6,[2600,2,'dojo']),salle=('bat','s',3,[2400,2,'labo']),
museeN=('bat','s',5,[4200,3,'loi',13,18]),concours=('bat','s',4,[3200,3,'loi',12,17]),dresseurs=('bat','s',3,[1500,1,'edu',9,13]),embarc=('bat','s',3,[2600,2,'port']),
jeuxL=('bat','s',2,[2000,2,'loi',10,14]),rose=('bat','m',2,None),roseg=('bat','m',2,None),cabane=('bat','m',2,None),espace=('bat','t',6,[12000,5,'loi',17,26]),algatia=('bat','m',2,None),pierre=('bat','m',3,None),
tente=('bat','s',3,[1500,1,'loi',9,13]),fan=('bat','s',3,[1300,1,'loi',9,12]),museeO=('bat','s',3,[3600,3,'edu',13,18]),chantier=('bat','s',4,[3000,2,'com',120,13]),brune=('bat','m',2,None),
vermi=('bat','m',2,None),autequia=('bat','m',2,None),myokara=('bat','m',2,None),hutte=('bat','m',2,None),
ecoleR=('bat','t',5,[5000,3,'labo']),grisimm=('bat','t',4,None),beige=('bat','t',3,None),fin=('bat','t',3,None),grise=('bat','m',2,None),beigep=('bat','m',2,None),vergazon=('bat','m',2,None),
celadon=('bat','t',5,[7000,4,'com',260,18]),casinoC=('bat','s',3,[2800,3,'loi',12,16]),immC=('bat','t',4,None),immc=('bat','t',2,None),
safari=('bat','s',2,[1600,1,'hot',1]),parmanie=('bat','m',2,None),lavande=('bat','m',2,None),laboC=('bat','s',2,[2400,2,'labo']),carmin=('bat','m',2,None),fanP=('bat','s',2,[1200,1,'loi',8,13]),
reseau=('bat','s',3,[6000,3,'radio']),sevii=('bat','m',2,None),sylphe=('bat','t',6,[11000,5,'com',380,20]),immS=('bat','t',2,None),immJ=('bat','t',3,None),poste=('bat','s',2,[800,1,'poste']),
jeux2=('bat','s',2,[1200,1,'loi',8,12]),quai=('bat','s',3,[2000,2,'port']),museeA=('bat','s',4,[4400,3,'loi',13,19]),annexe=('bat','m',2,None),noire=('bat','m',2,None),cycles=('bat','s',3,[1000,1,'com',58,11]),azuria=('bat','m',2,None),seviir=('bat','m',2,None),
arche=('dec','j',2),portail=('dec','j',1),drapeau=('dec','j',1),massifl=('dec','j',3),massifv=('dec','j',4),velos=('dec','v',1),etalo=('dec','j',2),etalj=('dec','j',2),tentem=('dec','j',2),fruits=('dec','j',1),
source=('dec','e',5),fontR=('dec','e',2),fontC=('dec','e',2),lampR=('dec','j',1),balise=('dec','j',1),miniphare=('dec','t',2),enclos=('dec','j',4),enclosS=('dec','j',4),grosarbre=('nat','a',1),arbrepar=('nat','a',1))
ID=dict(massifl='massif_long',massifv='massif_droit',etalo='etal_orange',etalj='etal_jaune',tentem='etal_tente',fruits='etal_fruits',fontR='fontaine_merouville',fontC='fontaine_celadopole',lampR='lampe_merouville',grosarbre='arbre_algatia',arbrepar='arbre_parasol',voiliers='bateau_poivressel')
