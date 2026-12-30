import sys,json,os
SR=44100
HERE=os.path.dirname(os.path.abspath(__file__));os.chdir(HERE);EP=sys.argv[1]
J=json.load(open(f'episodes/{EP}/script.json'));DE=any(v.get('lang')=='de' for v in J.values())
if DE:sys.path.insert(0,os.path.join(HERE,'tts/py_de'))
import numpy as np,sherpa_onnx,glob,soundfile as sf
if DE:
    d='tts/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
    tts=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=2)))
else:
    d='tts/kokoro-multi-lang-v1_0/'
    tts=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=d+'model.onnx',voices=d+'voices.bin',tokens=d+'tokens.txt',data_dir=d+'espeak-ng-data',lexicon=d+'lexicon-us-en.txt'),num_threads=2)))
PUCK,FENRIR,MICHAEL,HEART,BELLA,FABLE=18,14,16,3,2,25
# Figur: (Stimme, Tempo, Tonhoehe). Feste Besetzung, nicht wechseln.
V={'bonk':(PUCK,1.02,1),'bonk2':(PUCK,1.02,1.1),'narrator':(MICHAEL,1.05,1),'pro':(FENRIR,1.0,1),'baker':(MICHAEL,1.0,1),'blue':(MICHAEL,1.05,1.04),'green':(FABLE,1.12,1.03),'mayor':(BELLA,1.0,1),'pink':(BELLA,1.05,1.05),'grandma':(HEART,.88,.95),'hen':(HEART,.95,1),'kid':(BELLA,1.0,1.14),'frog':(FABLE,.95,.84)}
# Deutsche Besetzung (Supertonic 3), nur wenn in script.json "lang":"de" steht
V_DE={'bonk':(5,1.2,1.06),'narrator':(8,1.2,1),'pro':(9,1.12,1),'baker':(8,1.15,.97),'blue':(7,1.2,1.03),'green':(6,1.25,1.08),'mayor':(4,1.15,1),'pink':(3,1.2,1.04),'grandma':(0,1.05,.94),'hen':(1,1.12,1),'kid':(3,1.15,1.12),'frog':(6,1.1,.84)}
def gen(t,sid,sp):
    if not DE:return tts.generate(t,sid=sid,speed=sp)
    g=sherpa_onnx.GenerationConfig();g.sid=sid;g.speed=sp;g.num_steps=8;g.extra={'lang':'de'};return tts.generate(t,g)
def say(t,v):
    sid,sp,pitch=(V_DE if DE else V)[v]; a=gen(t,sid,sp); x=np.array(a.samples,dtype=np.float32)
    n=int(len(x)*SR/a.sample_rate/pitch); x=np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x)
    k=np.where(np.abs(x)>0.012)[0]; x=x[max(0,k[0]-400):k[-1]+2200]
    x[-800:]*=np.linspace(1,0,800); r=np.sqrt(np.mean(x**2)); return np.tanh(x*0.15/r*1.1)*0.85
rng=np.random.default_rng(3)
T=lambda s:np.arange(int(s*SR))/SR
def sw(f0,f1,s,dec=5,h=0):
    t=T(s);f=f0*(f1/f0)**(t/s);p=2*np.pi*np.cumsum(f)/SR
    return (np.sin(p)+h*np.sin(2*p))*np.exp(-dec*t/s)*np.minimum(1,t/.004)
def noise(s,lo,hi,env):
    n=int(s*SR);F=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR)
    F*=np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*2)**2);x=np.fft.irfft(F,n);x/=np.abs(x).max();return x*env(np.linspace(0,1,n))
def seq(*a):
    L=max(int(o*SR)+len(x) for o,x in a);y=np.zeros(L)
    for o,x in a:i=int(o*SR);y[i:i+len(x)]+=x
    return y
bell=lambda f,s=.6:sw(f,f,s,6,.3)
t=T(.55);boing=np.sin(2*np.pi*np.cumsum(180+260*t/.55+60*np.sin(2*np.pi*14*t))/SR)*np.exp(-4*t)*np.minimum(1,t/.005)
S={'pop':sw(420,950,.09,3)*.6,'step':sw(170,90,.08,4)*.5,'tick':sw(900,700,.05,4)*.3,'boing':boing*.6,
'land':seq((0,sw(150,60,.2,4)*.7),(0,noise(.12,300,2000,lambda u:(1-u)**2)*.25)),
'thud':seq((0,sw(130,45,.3,5)*.8),(0,noise(.1,200,1200,lambda u:(1-u)**2)*.2)),
'bonk':seq((0,sw(520,300,.18,5,.5)*.45),(0,sw(140,70,.15,4)*.5)),
'crunch':noise(.13,900,5000,lambda u:(1-u)**2*(np.sin(u*90)>0))*.4,
'crack':noise(.12,1200,6000,lambda u:(1-u)**3)*.45,
'chop':seq((0,noise(.09,600,3000,lambda u:(1-u)**3)*.45),(0,sw(260,140,.1,4)*.45)),
'whoosh':noise(.5,400,2500,lambda u:np.sin(np.pi*u)**2)*.35,
'wind':noise(2.2,250,1100,lambda u:np.sin(np.pi*u)**.8*(.7+.3*np.sin(u*20)))*.35,
'thunder':noise(1.5,50,300,lambda u:np.minimum(1,u*12)*(1-u)**2)*.55,
'splash':noise(.5,800,5000,lambda u:np.minimum(1,u*20)*(1-u)**2)*.4,
'bubble':seq(*[(i*.13,sw(220+60*(i%3),480+90*(i%3),.11,2)*.35) for i in range(6)]),
'fall':sw(1100,280,.6,1.2)*.25,
'ding':seq((0,bell(1047)*.3),(.09,bell(1568)*.3)),
'sad':seq((0,bell(392,.35)*.35),(.22,bell(330,.6)*.35)),
'cheep':seq((0,sw(2300,3100,.07,2)*.22),(.11,sw(2500,3300,.08,2)*.22)),
'cluck':seq(*[(i*.12,sw(620,420,.09,3,.6)*.35) for i in range(3)],(.38,sw(560,1000,.28,2,.6)*.35)),
'tada':seq(*[(i*.09,bell(f,.9)*.26) for i,f in enumerate((523,659,784,1047))])}
S['click']=seq((0,sw(300,120,.06,3)*.7),(.12,sw(500,300,.05,3)*.4))
S['sneeze']=seq((0,noise(.5,900,3000,lambda u:u**2*.35)),(.55,noise(.35,600,5000,lambda u:(1-u)**2)*.6))
_t=T(.7);S['croak']=np.sin(2*np.pi*(95+25*np.sin(2*np.pi*1.4*_t))*_t)*(.5+.5*np.sign(np.sin(2*np.pi*24*_t)))*np.sin(np.pi*_t/.7)*.7
def music(L,bpm,key,seed):
    r=np.random.default_rng(seed);b=60/bpm;y=np.zeros(int((L+3)*SR));N=lambda n:220*2**((n+key-(12 if key>6 else 0))/12)
    ch=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]] if seed%2 else [[0,4,7],[5,9,12],[9,12,16],[7,11,14]]
    pat=r.integers(0,3,8);octv=r.integers(0,2,8);mask=r.random(8)<.8;mask[0]=True
    def add(o,x):
        i=int(o*SR)
        if i<len(y):y[i:i+len(x)]+=x[:len(y)-i]
    hat=noise(.04,5000,12000,lambda u:(1-u)**2)*.05;cl=noise(.1,900,4000,lambda u:(1-u)**3)*.12;kick=sw(130,45,.16,4)*.35
    for q in range(int(L/b)+1):
        c=ch[(q//4)%4];add(q*b,kick if q%2==0 else cl)
        bs=N(c[0]-12);add(q*b,sw(bs,bs,.28,4,.4)*.22)
        for e in range(2):
            k=(q*2+e)%8;add((q+e/2)*b,hat)
            if mask[k]:f=N(c[pat[k]]+12*octv[k]+12);add((q+e/2)*b,sw(f,f,.3,6,.25)*.12)
    y=y[:int(L*SR)];y[-SR:]*=np.linspace(1,0,SR);return y
out={}
for vi,(k,v) in enumerate(J.items()):
    cur=.12;voc=[];sfx=[];lines=[]
    for l in v['lines']:
        parts=l.get('segs') or [['bonk' if n==0 else l['v2'],x] for n,x in enumerate(l.get('split',[l['t']]))];s=cur;segs=[]
        for i,(w,p) in enumerate(parts):
            x=say(p,w);segs.append(dict(t=p,s=cur,e=cur+len(x)/SR,who=w));voc.append((cur,x));cur+=len(x)/SR+(.18 if i<len(parts)-1 else 0)
        cur+=l['pause'];lines.append(dict(s=s if lines else 0,e=cur,segs=segs))
        a=lines[-1]
        for n,p in l['sfx']:sfx.append((a['s']+p*(a['e']-a['s']),S[n]))
    L=cur;N=int(L*SR);vv=np.zeros(N+SR*3);ss=vv.copy()
    for o,x in voc:i=int(o*SR);vv[i:i+len(x)]+=x
    for o,x in sfx:i=int(o*SR);ss[i:i+len(x)]+=x
    env=np.convolve(np.abs(vv)>.02,np.ones(8000)/8000,'same');mu=music(L,v['bpm'],v['key'],vi+1)
    y=vv[:N]*.9+ss[:N]*.6*(1-.3*env[:N])+mu*.55*(1-.5*env[:N]);y=np.tanh(y*1.05)*.93
    sf.write(f'work/{k}.wav',np.stack([y,y],1),SR);out[k]=dict(title=v['title'],badge=v.get('badge'),outro=v.get('outro'),dur=L,lines=lines);print(k,round(L,1),'peak',round(abs(y).max(),2),[round(a['e']-a['s'],1) for a in lines])
json.dump(out,open(f'work/{EP}.timing.json','w'))
