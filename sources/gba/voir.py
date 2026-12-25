from carte import *;from PIL import ImageDraw
import sys
def grille(v,p):
    im=v.rendu().convert('RGB');W=Image.new('RGB',(im.width+16,im.height+12),'white');W.paste(im,(16,12));d=ImageDraw.Draw(W)
    for x in range(0,v.w,2):d.text((16+x*16,0),str(x),fill='black')
    for y in range(0,v.h,2):d.text((0,12+y*16),str(y),fill='black')
    for x in range(0,v.w,4):d.line((16+x*16,12,16+x*16,W.height),fill=(255,0,255))
    for y in range(0,v.h,4):d.line((16,12+y*16,W.width,12+y*16),fill=(255,0,255))
    W.save(p);print(p,W.size)
E='pokeemerald';F='pokefirered'
if __name__=='__main__':
  for g,L in((E,['SlateportCity','MauvilleCity','FortreeCity','LilycoveCity','MossdeepCity','LavaridgeTown','FallarborTown','PacifidlogTown','EverGrandeCity','RustboroCity','DewfordTown','PetalburgCity','VerdanturfTown','SootopolisCity','BattleFrontier_OutsideWest','BattleFrontier_OutsideEast']),(F,['LavenderTown','CeladonCity','SaffronCity','CinnabarIsland','FuchsiaCity','OneIsland','TwoIsland','ThreeIsland','FourIsland','FiveIsland','SixIsland','SevenIsland','VermilionCity','CeruleanCity','PewterCity','ViridianCity'])):
    for n in L:
      try:grille(Ville(g,n),f'/tmp/v_{n}.png')
      except Exception as e:print('ERR',n,repr(e))
