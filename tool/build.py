"""python3 build.py EPISODE audio | stills 0.3,0.92 [Zeilen] | video"""
import sys,os,json,base64,io,subprocess,time
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));os.chdir(HERE);EP,CMD=sys.argv[1:3]
if CMD=='audio':sys.exit(subprocess.call([sys.executable,'audio.py',EP]))
TM=json.load(open(f'work/{EP}.timing.json'))
open(f'work/{EP}.entry.js','w').write(f"import '../main.js';import S from '../episodes/{EP}/shots.js';window.VID=S;" if EP!='first_five' else "import '../main.js';import {FIRST} from '../scenes.js';window.VID=FIRST;")
subprocess.check_call(['npx','esbuild',f'work/{EP}.entry.js','--bundle','--minify','--log-level=error',f'--outfile=work/{EP}.js'])
F=base64.b64encode(open('font.woff2','rb').read()).decode()
open(f'work/{EP}.html','w').write(f"<meta charset=utf8><style>@font-face{{font-family:LG;src:url(data:font/woff2;base64,{F})}}body{{margin:0}}</style><script src={EP}.js></script>")
A=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A) if os.path.exists('/usr/bin/google-chrome') else p.chromium.launch(args=A)
    ONLY=os.environ.get('NUR')
    for v in TM:
        if ONLY and v not in ONLY.split(','):continue
        g=b.new_page();g.on('pageerror',lambda e:print('FEHLER',e));g.goto(f'file://{HERE}/work/{EP}.html');g.evaluate('t=>init(t)',TM)
        J="([v,t])=>frame(v,t)"
        if CMD=='stills':
            from PIL import Image
            pts=[float(x) for x in sys.argv[3].split(',')];only=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else None
            ims=[Image.open(io.BytesIO(base64.b64decode(g.evaluate(J,[v,l['s']+q*(l['e']-l['s'])-.001])))).resize((270,480)) for i,l in enumerate(TM[v]['lines']) if not only or i in only for q in pts]
            n=min(8,len(ims));W=Image.new('RGB',(n*270,-(-len(ims)//n)*480))
            for k,im in enumerate(ims):W.paste(im,(k%n*270,k//n*480))
            W.save(f'work/{v}.jpg',quality=88);print(f'work/{v}.jpg')
        else:
            n=int(TM[v]['dur']*30);t0=time.time();tmp=f'work/{v}.tmp.mp4'
            f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','18','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],stdin=subprocess.PIPE)
            for i in range(n):f.stdin.write(base64.b64decode(g.evaluate(J,[v,i/30])))
            f.stdin.close();assert f.wait()==0
            subprocess.check_call(['ffmpeg','-y','-v','error','-i',tmp,'-i',f'work/{v}.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=11,aresample=44100','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',f'work/{v}.mp4'])
            print(f'work/{v}.mp4',n,'Bilder',round(time.time()-t0),'s',flush=True)
        g.close()
    b.close()
