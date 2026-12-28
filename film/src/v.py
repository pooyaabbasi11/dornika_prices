import sys,cv2,numpy as np,subprocess
S=int(sys.argv[1]);only=[int(x) for x in sys.argv[2].split(',')] if sys.argv[2]!='all' else None
W,H,SP=(int(x) for x in sys.argv[3].split('x')) if len(sys.argv)>3 else (1280,720,16);N=72
def cr(P):
    P=np.array(P,float)
    def f(u):
        n=len(P)-1;x=np.clip(np.asarray(u)*n,0,n-1e-6);i=x.astype(int);t=(x-i)[...,None];p=lambda j:P[np.clip(j,0,n)]
        a,b,c,d=p(i-1),p(i),p(i+1),p(i+2);return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)
    return f
def rb(path,head,length,n,gap,axis,tw=6.,ph=0.,pts=70):
    """دسته خطوط: برمی‌گرداند خطوط ظریف برای دید مستقیم و خط مرکزی برای نورپردازی"""
    a0,a1=max(0,head-length),min(1,head)
    if a1-a0<2e-3 or head<=0: return [],None
    u=np.linspace(a0,a1,pts);P=path(u);al=np.clip((u-(head-length))/length,0,1)**1.4*min(1,max(0,(1+length-head)/length))
    A=np.array(axis,float);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;B=np.cross(T,A);B/=np.linalg.norm(B,axis=1,keepdims=True)+1e-9
    L=[]
    for i in range(n):
        o=(i-(n-1)/2)*gap;c=np.cos(u*tw+ph)[:,None]*o;s=np.sin(u*tw+ph)[:,None]*o;L.append((P+A*c+B*s,al))
    k=np.linspace(0,pts-1,20).astype(int);return L,(P[k],al[k])
def paths(S,e):
    if S==0: return [rb(cr([[.52,.62,-5.2],[.52,.70,-2],[.50,.80,.6],[.62,1.0,2.4],[1.6,1.5,4.4],[3.2,2.0,6]]),(e+.04)*1.45,.42,7,.075,[0,1,0]),
                     rb(cr([[-4.5,1.3,2.4],[-2.6,2.5,1.0],[-.6,2.34,.2],[1.3,2.55,-.4],[3.4,3.0,-2],[6,3.2,-4]]),(e-.30)*1.75,.5,6,.055,[0,1,0],5,1.)]
    if S==1: return [rb(cr([[-1.18,1.0,-5.2],[-1.18,1.0,-2],[-1.1,1.0,.8],[-.55,1.05,2.4],[.6,1.25,3.9],[2.2,1.7,5.6]]),(e+.06)*1.5,.45,8,.085,[0,1,0],5),
                     rb(cr([[1.0,.82,-5],[1.0,.82,-1.5],[1.0,.82,1.4],[1.5,.95,2.6],[3.2,1.6,3.2],[5.5,2.6,2.6]]),(e-.30)*1.8,.45,6,.075,[0,1,0],5,.6)]
    if S==2:
        t=np.linspace(0,1,15);sp=np.stack([(1.55-.35*t)*np.cos(2.6+9.6*t),.35+3.0*t,-1+(1.55-.35*t)*np.sin(2.6+9.6*t)],1);sp=np.r_[[[-6,.25,1.5],[-3.4,.22,1.0]],sp,[[2.5,4.2,-3]]]
        return [rb(cr(sp),(e+.03)*1.35,.36,8,.060,[0,1,0],14)]
    return [rb(cr([[-7,.55,.8],[-4.6,.75,.95],[-2.6,.62,.55],[-.75,.95,.35],[.15,1.25,-.9],[1.1,.75,-.45],[2.1,.55,.35],[3.6,1.0,.1],[6.5,1.9,-1.5]]),(e+.05)*1.35,.42,8,.055,[0,1,0],9),
            rb(cr([[7,2.6,-4],[4.2,2.2,-1.2],[2.3,2.55,-2.4],[.4,3.4,-2.9],[-1.6,2.7,-2.6],[-4,3.0,-3.2],[-7,2.4,-2]]),(e-.28)*1.7,.45,7,.055,[0,1,0],7,1.)]
def draw(img,P,I,K,D,th,mir=False):
    E,X,Y,Z,FL=K;Q=P.copy()
    if mir: Q[:,1]*=-1
    d=Q-E;z=d@Z;zz=np.maximum(z,.2);x=d@X/zz*FL*H+W/2;y=H/2-d@Y/zz*FL*H;ok=(z>.2)&(np.abs(x)<4*W)&(np.abs(y)<4*H);xi=np.clip(x,0,W-1).astype(int);yi=np.clip(y,0,H-1).astype(int);dp=D[yi,xi];vis=ok&((np.abs(dp)>z-.03))
    q=np.round(np.stack([np.clip(x,-4e3,4e3),np.clip(y,-4e3,4e3)],1)*16).astype(int)
    for i in range(len(P)-1):
        v=(I[i]+I[i+1])/2
        if v>.02 and (vis[i] and vis[i+1]): cv2.line(img,tuple(int(k) for k in q[i]),tuple(int(k) for k in q[i+1]),float(255*v),max(1,int(round(th*H/720/zz[i]))),cv2.LINE_AA,4)
fr=only or range(N);p=subprocess.Popen(['./s',str(S),str(W),str(H),str(SP),*( [str(fr[0]),str(fr[-1]+1),str(fr[1]-fr[0]) if len(fr)>1 else '1'] if only else ['0',str(N),'1']),str(N)],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
out=None
if not only: out=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r 24 -i - -c:v libx264 -crf 13 -preset veryfast -pix_fmt yuv420p tmp{S}.mp4'.split(),stdin=subprocess.PIPE)
def aces(x): return np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1)
BL=np.array([1.0,.50,.10],np.float32);HT_=np.array([1.,.90,.72],np.float32);im=[]
for f in fr:
    c=np.frombuffer(p.stdout.read(52),np.float32);K=(c[:3],c[3:6],c[6:9],c[9:12],c[12]);R=paths(S,f/N);ln=[];cen=[]
    for L,C in R:
        ln+=L
        if C is not None: cen+=[(C[0],C[1])]
    q=[]
    for P,al in cen:
        if q: q.append([*P[0],0.])
        for j in range(len(P)): q.append([*P[j],al[j] if j not in(len(P)-1,) or True else 0])
        q[-1][3]*=1
        q.append([*P[-1],0.])
    # پیوند بین دو مسیر نباید نور بدهد
    a=np.array(q,np.float32) if q else np.zeros((0,4),np.float32);p.stdin.write(np.int32(len(a)).tobytes()+a.tobytes());p.stdin.flush()
    I=np.frombuffer(p.stdout.read(W*H*12),np.float32).reshape(H,W,3)[...,::-1].copy();D=np.frombuffer(p.stdout.read(W*H*4),np.float32).reshape(H,W)
    A=np.zeros((H,W),np.float32)
    for P,al in ln:
        b=np.zeros((H,W),np.uint8);draw(b,P,al,K,D,9.5);A+=b/255.
    A=np.minimum(A,1.6);g=lambda s:cv2.GaussianBlur(A,(0,0),s*H/720)
    I+=A[...,None]*(BL*.9+HT_*1.0)+(g(2.2)*.9)[...,None]*BL+(cv2.resize(cv2.GaussianBlur(cv2.resize(A,(W//4,H//4),interpolation=cv2.INTER_AREA),(0,0),4*H/720),(W,H))*.55)[...,None]*BL
    s=cv2.resize(np.maximum(I-.75,0),(W//4,H//4),interpolation=cv2.INTER_AREA);I+=cv2.resize(cv2.GaussianBlur(s,(0,0),5*H/720),(W,H))*.35+cv2.resize(cv2.GaussianBlur(s,(0,0),18*H/720),(W,H))*.25
    vx,vy=np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,H));I*=(1-.42*np.clip(vx**2*.75+vy**2*.55,0,1))[...,None]
    o=aces(I*1.12)**(1/2.2);o+=np.random.default_rng(f).normal(0,.0065,(H,W,1));o=(np.clip(o,0,1)*255).astype(np.uint8)
    if out: out.stdin.write(o.tobytes())
    else: im.append(o)
if out: out.stdin.close();assert out.wait()==0;import os;os.rename(f'tmp{S}.mp4',f's{S}.mp4')
else: cv2.imwrite(f'q{S}.png',np.hstack([cv2.resize(x,(800,450),interpolation=cv2.INTER_AREA) for x in im]) if len(im)>1 else im[0])
