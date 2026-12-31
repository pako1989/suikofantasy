"""Disegna la versione a occhi chiusi di un ritratto che non ce l'ha: python3 tools/ciglia.py [id...]
Toglie gli occhi riempiendo con la pelle intorno, poi traccia la palpebra abbassata; tutto il resto del volto resta identico.
Per un volto nuovo: una voce in O con i riquadri dei due occhi (ciglia comprese) sul ritratto 600x700, poi
python3 tools/ciglia.py <id>, python3 tools/ritratti.py, python3 tools/palpebre.py foglio.png, e guardare il foglio."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

R = Path(__file__).resolve().parent.parent
O={ # x0,x1,alto,basso per occhio
'tore':((317,370,276,314),(390,416,281,316)),'bruna':((303,346,292,320),(381,408,292,320)),'ademaro':((309,358,279,300),(394,418,278,300)),
'ragazzaX':((287,352,257,298),(408,449,259,301)),'ginepraSp':((300,349,273,304),(389,412,275,303)),'tessaCu':((301,359,263,299),(396,426,281,314)),
'daliaTe':((299,357,275,303),(390,412,274,302)),'ambraCv':((306,354,271,303),(393,415,275,305)),'elviraFa':((283,331,200,219),(373,408,202,221)),
'toscaMu':((285,344,236,259),(390,425,237,260)),'gelsaDr':((279,332,194,218),(372,404,196,219)),'marziaCb':((288,343,241,271),(386,424,246,275)),
'orsolaLz':((295,345,235,271),(398,438,235,272)),'erminiaVu':((279,343,225,257),(392,431,228,261)),'tulliaFl':((297,351,215,239),(393,434,220,242)),
'eddaAs':((277,336,255,288),(383,438,259,290)),'nillaTc':((315,365,261,293),(403,438,264,295)),'vandaTr':((292,347,251,283),(398,444,254,284)),
'bertaVq':((302,352,264,289),(399,435,267,290)),'zelmiraKc':((277,357,264,302),(400,456,266,306)),'bimba':((323,379,274,326),(408,421,275,317)),
'nellaBu':((277,332,259,300),(383,423,263,303)),'bimbo':((312,362,274,326),(403,423,276,324)),'giudiceX':((316, 365, 245, 262),(404, 437, 245, 263)),
'arenX2':((309, 356, 273, 303),(398, 417, 273, 303)),
'donna':((307, 361, 269, 301),(393, 415, 271, 303)),
'fabbro':((302, 341, 291, 320),(380, 409, 292, 321)),
'contadino':((315, 361, 249, 278),(399, 420, 256, 282)),
'doraUf':((278, 335, 225, 256),(377, 411, 232, 261)),
'mercante':((326, 374, 272, 300),(407, 432, 282, 309)),
'oste':((310, 354, 252, 288),(397, 425, 264, 298)),
'registroX':((310, 368, 201, 222),(414, 446, 203, 224)),
'barcaiolaX':((300, 352, 239, 265),(397, 438, 241, 267)),
'isauraTc':((307, 357, 246, 270),(395, 427, 250, 272)),
'teseoCv':((317, 362, 274, 301),(396, 418, 274, 299)),
'sirioCv':((293, 345, 235, 270),(389, 416, 237, 273)),
'vesna':((286, 352, 255, 298),(406, 447, 260, 300)),
'nilde':((299, 352, 273, 303),(389, 409, 273, 304)),
'corradoCu':((293, 349, 282, 320),(403, 441, 284, 322)),
'santeDr':((303, 343, 245, 264),(395, 422, 248, 266)),
'luciettaP':((304, 353, 239, 265),(399, 438, 241, 268)),
'nicoFa':((270, 324, 248, 287),(377, 417, 250, 290)),
'violaTe':((299, 354, 273, 303),(390, 412, 274, 305)),
'minatore':((312, 354, 253, 282),(393, 424, 255, 284)),
'nelaGf':((266, 335, 231, 274),(390, 435, 238, 279)),
'orologiaiaX':((290, 339, 196, 218),(368, 396, 199, 221)),
'pesatriceX':((325, 372, 272, 302),(408, 432, 281, 310)),
'egisto':((301, 357, 234, 260),(394, 428, 238, 264)),
'folcoFl':((291, 333, 225, 244),(381, 413, 229, 247)),
'marfa':((304, 354, 280, 317),(397, 428, 281, 317)),
'adeleAo':((268, 351, 275, 317),(411, 463, 280, 322)),
'taddeoSp':((307, 363, 226, 261),(400, 434, 233, 266)),
'cuoco':((319, 363, 264, 297),(393, 411, 273, 305)),
'primoTn':((313, 362, 277, 325),(402, 422, 277, 322)),
'uldFa':((295, 331, 197, 214),(379, 412, 200, 218)),
'bettina':((303, 354, 279, 317),(397, 429, 281, 317)),
'zanobiTc':((299, 336, 194, 212),(372, 397, 196, 213)),
'cosimoTe':((308,357,273,303),(394,426,277,304)),
'abelardoOc':((278,333,232,260),(392,430,236,262)),
'aldinaNc':((302,355,212,240),(391,431,215,240)),
'amnerisSg':((285,361,265,306),(417,459,270,310)),
'arduinoSg':((294,335,226,250),(393,420,230,252)),
'bimboSg':((260,319,274,333),(385,425,275,334)),
'breraQr':((290,348,288,313),(402,436,291,314)),
'carmineNc':((280,334,250,274),(384,424,252,276)),
'conteOc':((276,345,272,299),(406,453,276,301)),
'delmoNc':((284,340,214,238),(394,431,217,239)),
'eleonoraQr':((290,353,222,251),(396,440,225,253)),
'eligioQr':((280,333,236,261),(381,424,240,262)),
'ernestaOc':((284,355,241,275),(406,454,245,277)),
'ernestaVOc':((289,344,214,242),(390,429,217,243)),
'ginestraNc':((267,344,256,312),(404,448,260,313)),
'guardiaSg':((267,330,280,315),(395,443,281,318)),
'gusmanoQr':((289,345,216,239),(399,435,220,239)),
'ildeNc':((294,345,219,254),(397,431,222,255)),
'ildebrandoOc':((271,332,242,270),(392,435,246,271)),
'isottaNc':((271,346,295,331),(404,453,302,336)),
'leandraOc':((272,348,267,311),(404,443,272,314)),
'leandraVOc':((281,345,220,258),(399,436,224,260)),
'levaNc':((271,341,267,311),(402,444,270,310)),
'morenoSg':((270,330,300,330),(391,435,304,334)),
'morganteQr':((296,353,255,278),(400,441,257,281)),
'nibbiaQr':((269,348,306,358),(411,459,311,360)),
'odiliaSg':((263,333,245,287),(391,434,248,289)),
'ombrettaQr':((294,354,243,267),(399,439,245,269)),
'orsolanSg':((277,332,207,239),(390,429,211,240)),
'osvaldaNc':((287,356,246,283),(410,454,251,285)),
'renierSg':((286,355,297,326),(407,450,304,331)),
'rovoNc':((284,349,279,311),(400,445,282,312)),
'sestilioQr':((282,345,260,287),(396,436,265,289)),
'settimiaOc':((255,330,275,345),(402,463,280,345)),
'tibaldoOc':((261,328,281,322),(388,436,283,325)),
'vespinaSg':((281,342,272,313),(396,439,277,314)),
'vetturinoNc':((292,350,249,275),(402,443,252,278)),
'zannettoSg':((256,328,334,376),(391,434,338,378)),
'zannoneSg':((272,330,250,279),(387,429,253,281)),
'zeffirinoQr':((286,334,220,244),(389,425,222,245)),
'zelindaOc':((287,348,239,269),(405,445,241,272)),
'adalgisaPs':((285, 340, 203, 233),(383, 425, 205, 235)),
'argiaESz':((280, 353, 270, 309),(400, 448, 274, 312)),
'argiaSz':((294, 355, 222, 262),(400, 440, 225, 263)),
'artemisiaCn':((278, 349, 270, 304),(398, 438, 274, 307)),
'attilioPs':((278, 345, 272, 301),(404, 448, 274, 305)),
'brigidaGg':((296, 345, 203, 230),(385, 418, 205, 231)),
'brugoSz':((283, 345, 216, 246),(400, 443, 220, 250)),
'brunettoCn':((273, 339, 281, 314),(399, 440, 286, 317)),
'cardoneCn':((282, 343, 247, 278),(401, 444, 250, 280)),
'cesarinaSz':((278, 348, 225, 266),(399, 441, 229, 268)),
'corinnaGg':((277, 353, 286, 328),(404, 452, 291, 331)),
'corvaraSz':((293, 363, 277, 313),(421, 464, 283, 320)),
'cosmoPn':((269, 346, 269, 316),(398, 447, 274, 318)),
'doraCn':((281, 353, 240, 284),(402, 448, 246, 287)),
'dornVt':((297, 356, 256, 286),(406, 450, 259, 290)),
'egleGg':((283, 355, 244, 276),(398, 449, 245, 279)),
'eufemiaCn':((283, 353, 222, 257),(395, 440, 227, 262)),
'eustachioSz':((293, 348, 210, 234),(389, 423, 214, 235)),
'gaudenzioESz':((282, 345, 311, 341),(401, 448, 314, 344)),
'gaudenzioSz':((283, 340, 329, 360),(388, 429, 333, 363)),
'ghinoPn':((268, 330, 252, 287),(392, 439, 257, 293)),
'hankeVt':((287, 355, 236, 273),(404, 446, 239, 276)),
'holtPn':((268, 338, 274, 310),(395, 446, 278, 313)),
'ildaPs':((282, 358, 251, 294),(411, 460, 254, 297)),
'lorisPn':((288, 361, 230, 265),(405, 451, 238, 271)),
'lucillaCn':((275, 346, 243, 284),(396, 448, 247, 287)),
'mafaldaPs':((276, 345, 226, 268),(395, 438, 227, 270)),
'menicoSz':((260, 345, 311, 371),(405, 453, 314, 371)),
'mirettaPn':((257, 353, 294, 359),(422, 483, 299, 362)),
'neddaPs':((304, 363, 245, 288),(415, 460, 249, 292)),
'olivaGg':((300, 362, 254, 287),(413, 455, 256, 289)),
'onorinaCn':((286, 353, 248, 290),(403, 450, 252, 292)),
'padreVt':((297, 356, 193, 212),(385, 417, 196, 216)),
'palmiraPs':((297, 354, 228, 264),(398, 438, 230, 265)),
'piladeGg':((277, 355, 302, 357),(410, 457, 307, 359)),
'pippoCn':((288, 356, 268, 309),(402, 439, 270, 315)),
'sabinaSz':((296, 368, 268, 303),(415, 466, 273, 306)),
'scarsiPn':((280, 345, 358, 388),(401, 445, 362, 391)),
'serafinoCn':((277, 351, 261, 293),(397, 451, 266, 297)),
'settimioESz':((290, 353, 221, 251),(394, 434, 225, 253)),
'settimioSz':((273, 349, 315, 352),(404, 457, 321, 356)),
'teobaldoGg':((296, 357, 262, 297),(409, 455, 263, 298)),
'tesioPn':((270, 346, 295, 337),(399, 446, 302, 340)),
'tolomeoESz':((293, 356, 334, 377),(394, 433, 338, 378)),
'tolomeoSz':((273, 344, 274, 315),(399, 446, 277, 318)),
'trudeVt':((282, 350, 223, 260),(396, 442, 225, 262)),
'vieriCn':((295, 352, 262, 298),(402, 441, 265, 300)),
'zampaCn':((283, 356, 272, 303),(404, 452, 274, 306)),
}
def sfoca(a,r):
    z=a[150:410,220:490]; n=int(r*3)+1; g=np.exp(-np.arange(-n,n+1)**2/(2*r*r)); g/=g.sum(); o=np.zeros(a.shape,'float32')
    for ax in (0,1):
        P=np.pad(z,[(n,n) if ax==0 else (0,0),(n,n) if ax==1 else (0,0)],mode='edge'); L=z.shape[ax]
        z=sum(w*(P[i:i+L] if ax==0 else P[:,i:i+L]) for i,w in enumerate(g))
    o[150:410,220:490]=z; return o
# capelli o occhiali vicini all'occhio: si cancella di meno; DX: quanto si va oltre l'angolo destro; SENZA: niente ciglia disegnate
STRETTI={'dornVt','neddaPs','olivaGg','onorinaCn','palmiraPs','teobaldoGg','vieriCn','arduinoSg','ildeNc','zelindaOc','ombrettaQr','isottaNc','ambraCv','ginepraSp','tore','orsolaLz','vandaTr','zelmiraKc','ademaro','mercante','pesatriceX','uldFa','registroX','corradoCu','arenX2','contadino','teseoCv','minatore'}
SENZA={'attilioPs','brugoSz','cardoneCn','dornVt','eustachioSz','gaudenzioESz','gaudenzioSz','ghinoPn','holtPn','padreVt','scarsiPn','serafinoCn','settimioESz','settimioSz','teobaldoGg','vieriCn','zampaCn','brunettoCn','tesioPn','tolomeoSz','tolomeoESz','cosmoPn','abelardoOc','arduinoSg','breraQr','carmineNc','conteOc','delmoNc','eligioQr','gusmanoQr','ildebrandoOc','morenoSg','morganteQr','orsolanSg','renierSg','sestilioQr','vetturinoNc','zannoneSg','zeffirinoQr','giudiceX','santeDr','folcoFl','zanobiTc','uldFa','registroX','cosimoTe','egisto','taddeoSp','minatore','oste','arenX2'}
DX={'settimiaOc':5,'orsolaLz':-3,'vandaTr':-3,'zelmiraKc':-4,'eddaAs':1,'bertaVq':1}
def chiudi(n, occhi):
    im=Image.open(R / f'ritratti/{n}.webp').convert('RGBA'); A=np.asarray(im).astype('float32').copy(); H,W=A.shape[:2]; Y,X=np.mgrid[0:H,0:W]
    curve=[]
    for k,(x0,x1,t,b) in enumerate(occhi):
        cx,cy=(x0+x1)/2,(t+b)/2; rx,ry=(x1-x0)/2,(b-t)/2
        # la pelle: il colore più chiaro e frequente sotto l'occhio
        z=A[b+3:b+12,int(x0+rx*.4):int(x1-rx*.4),:3].reshape(-1,3); pelle=np.median(z,0)
        d=np.sqrt(((A[...,:3]-pelle)**2).sum(-1))
        ps=(3 if n in STRETTI else 8) if k==0 else 3; pd=3 if k==0 else DX.get(n,-1)
        lx=np.where(X<cx,rx+ps,rx+pd); forma=((abs(X-cx)/lx)**(3.4 if n not in STRETTI else 2.6)+(abs(Y-cy)/(ry+3))**2.6)<1
        netta=d<46
        m=forma&(A[...,3]>200)
        if n in ('tore','mercante','pesatriceX'):
            o=((A[...,0]-A[...,2]>75)&(A[...,0]>140)).astype('float32'); m&=~(sfoca(o,1.4)>.22)
        if n=='tore':
            q=np.hypot((X-350)/29.,(Y-307)/35.); m&=~(abs(q-1)*31<2.6)
        # si riempie solo con la pelle intorno
        w=(netta&~m&(X>x0-14)&(X<x1+14)&(Y>t-12)&(Y<b+14)&(A[...,3]>250)).astype('float32')
        nuovo=np.zeros((H,W,3),'float32'); peso=np.zeros((H,W),'float32')
        for r,q in ((3,1),(7,.05),(16,.002)):
            s=sfoca(w,r)
            for c in range(3): nuovo[...,c]+=q*sfoca(A[...,c]*w,r)
            peso+=q*s
        nuovo/=np.maximum(peso,1e-9)[...,None]
        scuro=A[t:b,x0:x1,:3].reshape(-1,3); scuro=scuro[np.argsort(scuro.sum(1))[:max(20,len(scuro)//25)]].mean(0)
        orlo=sfoca(m.astype('float32')*1.0,.8)*m
        for c in range(3): A[...,c]=np.where(m,A[...,c]*(1-orlo)+nuovo[...,c]*orlo,A[...,c])
        curve.append((k,x0,x1,t,b,scuro,pelle))
    out=Image.fromarray(A.clip(0,255).astype('uint8'),'RGBA')
    S=6; L=Image.new('RGBA',(W*S,H*S),(0,0,0,0)); D=ImageDraw.Draw(L)
    for k,x0,x1,t,b,scuro,pelle in curve:
        rx=(x1-x0)/2; h=b-t; est=x0+1 if k==0 else x1-1-(2 if DX.get(n,-1)<0 else 0); ine=x1-2 if k==0 else x0+2
        ye=t+h*.60; yi=t+h*.66; giu=max(4,min(9,h*.24)); col=tuple(int(v) for v in scuro)+(255,)
        P=[]
        for i in range(61):
            u=i/60; x=est+(ine-est)*u; y=ye+(yi-ye)*u+giu*4*u*(1-u)*(.92+.16*u); P.append((x,y,u))
        sp=max(1.5,min(2.7,h*.075))
        for x,y,u in P:
            g=sp*(.55+.75*np.sin(np.pi*min(1,u*.9+.12))**.8)*(1 if u<.75 else 1-(u-.75)*2.2); r=max(.35,g/2)*S; D.ellipse((x*S-r,y*S-r,x*S+r,y*S+r),fill=col)
        v=-1 if k==0 else 1   # ciglia, verso l'esterno
        for u,l in () if n in SENZA else ((.0,4.2),(.1,3.6),(.21,2.8)):
            x,y,_=P[int(u*60)]; l*=min(1,rx/22); D.line((x*S,y*S,(x+v*l*(1-u*2))*S,(y+l*(.35+u*2.6))*S),fill=col,width=int(1.1*S))
        # la piega della palpebra
        piega=tuple(int(p*.62+s*.38) for p,s in zip(pelle,scuro))+(190,)
        Q=[(est+(ine-est)*(u:=.12+.7*i/30), t+h*.20+giu*.0-4*u*(1-u)*h*.10) for i in range(31)]
        for x,y in Q: r=.5*S; D.ellipse((x*S-r,y*S-r,x*S+r,y*S+r),fill=piega)
    L=L.resize((W,H),Image.LANCZOS); al=out.getchannel('A'); 
    out.alpha_composite(L); out.putalpha(al); return out
if __name__=='__main__':
    for n in sys.argv[1:] or O:
        chiudi(n,O[n]).save(R / f'ritratti/{n}_chiusi.webp',quality=86,method=6)
