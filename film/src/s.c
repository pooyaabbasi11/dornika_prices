// استودیوی فولاد: مقاطع با گوشه‌های گرد واقعی، سطح برس‌خورده، نور نرم، کف آب تیره، خطوط نور آبی با بازتاب واقعی
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <pthread.h>
typedef struct{float x,y,z;}V;
#define v(a,b,c) ((V){a,b,c})
#define F static inline
F V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}F V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}F V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);}F V had(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
F float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}F V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}F V nor(V a){return mul(a,1/sqrtf(dot(a,a)+1e-20f));}
F float sat(float x){return x<0?0:x>1?1:x;}F float ss(float a,float b,float x){x=sat((x-a)/(b-a));return x*x*(3-2*x);}F float mx(float a,float b){return a>b?a:b;}F float mn(float a,float b){return a<b?a:b;}
F float h1(int a,int b,int c){unsigned x=a*374761393u+b*668265263u+c*1610612741u;x=(x^(x>>13))*1274126177u;x^=x>>16;return (x&0xffffff)/16777216.f;}
static float vn(float x,float y,int s){int i=floorf(x),j=floorf(y);x-=i;y-=j;x=x*x*(3-2*x);y=y*y*(3-2*y);return (h1(i,j,s)*(1-x)+h1(i+1,j,s)*x)*(1-y)+(h1(i,j+1,s)*(1-x)+h1(i+1,j+1,s)*x)*y;}
static float fb(float x,float y,int s){return vn(x,y,s)*.53f+vn(x*2.07f,y*2.07f,s+1)*.27f+vn(x*4.3f,y*4.3f,s+2)*.13f+vn(x*8.9f,y*8.9f,s+3)*.07f;}
// ---- مقاطع دوبعدی: 0 تیرآهن 1 قوطی 2 لوله 3 نبشی 4 ناودانی 5 میله گرد 6 مستطیل 7 رول
typedef struct{int t;V c,ax,ay,az;float L,a,b,th,tw,r;int m;float R;}O;static O ob[64];static int no;
F float rb(float x,float y,float a,float b,float r){x=fabsf(x)-a+r;y=fabsf(y)-b+r;return sqrtf(mx(x,0)*mx(x,0)+mx(y,0)*mx(y,0))+mn(mx(x,y),0)-r;}
F float smn(float a,float b,float k){float h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}
static float s2(const O*o,float x,float y){switch(o->t){
 case 0:{float f=rb(x,fabsf(y)-o->b+o->th,o->a,o->th,o->th*.35f),w=rb(x,y,o->tw,o->b-o->th,.001f);return smn(f,w,o->r);}
 case 1:{float q=rb(x,y,o->a,o->b,o->r);return mx(q,-(rb(x,y,o->a-o->th,o->b-o->th,mx(o->r-o->th,.01f))));}
 case 2:case 7:{float r=sqrtf(x*x+y*y);return mx(r-o->a,o->a-o->th-r);}
 case 3:{float p=rb(x,y+o->b-o->th,o->a,o->th,o->th*.4f),q=rb(x+o->a-o->th,y,o->th,o->b,o->th*.4f);return smn(p,q,o->r);}
 case 4:{float p=rb(x,fabsf(y)-o->b+o->th,o->a,o->th,o->th*.4f),q=rb(x+o->a-o->tw,y,o->tw,o->b,.004f);return smn(p,q,o->r);}
 case 5:return sqrtf(x*x+y*y)-o->a;}
 return rb(x,y,o->a,o->b,o->r);}
F float sd(const O*o,float x,float y,float z){float d=s2(o,x,y)+o->R,w=fabsf(z)-o->L+o->R;return sqrtf(mx(d,0)*mx(d,0)+mx(w,0)*mx(w,0))+mn(mx(d,w),0)-o->R;}
typedef struct{float t;V n,l;int id;}H;
static int isect(const O*o,V O_,V D,H*h,int id){V p=sub(O_,o->c);V q=v(dot(p,o->ax),dot(p,o->ay),dot(p,o->az)),d=v(dot(D,o->ax),dot(D,o->ay),dot(D,o->az));float hx=o->a+.002f,hy=(o->t==2||o->t==7||o->t==5?o->a:o->b)+.002f,hz=o->L+.002f,t0=1e-3f,t1=h->t;
 for(int k=0;k<3;k++){float A=(&q.x)[k],B=(&d.x)[k],E=k==0?hx:k==1?hy:hz,i=1/(fabsf(B)<1e-9f?1e-9f:B),u=(-E-A)*i,w=(E-A)*i;if(u>w){float s=u;u=w;w=s;}t0=mx(t0,u);t1=mn(t1,w);if(t0>t1)return 0;}
 float t=t0,e=.00035f;for(int i=0;i<80&&t<t1;i++){float s=sd(o,q.x+t*d.x,q.y+t*d.y,q.z+t*d.z);if(s<e*(1+t*.25f)){V x=v(q.x+t*d.x,q.y+t*d.y,q.z+t*d.z);float g=.0006f,b=sd(o,x.x,x.y,x.z);(void)b;V n=nor(v(sd(o,x.x+g,x.y,x.z)-sd(o,x.x-g,x.y,x.z),sd(o,x.x,x.y+g,x.z)-sd(o,x.x,x.y-g,x.z),sd(o,x.x,x.y,x.z+g)-sd(o,x.x,x.y,x.z-g)));if(dot(n,d)>0){t+=.002f;continue;}h->t=t;h->l=x;h->id=id;h->n=add(add(mul(o->ax,n.x),mul(o->ay,n.y)),mul(o->az,n.z));return 1;}t+=mx(s,.0003f);}
 return 0;}
static int hit(V o,V d,H*h){int ok=0;int ix[16];float ky[16];int m=0;for(int i=0;i<no;i++){const O*q=ob+i;float R=sqrtf(q->a*q->a+(q->t==2||q->t==5||q->t==7?q->a*q->a:q->b*q->b)+q->L*q->L)+.01f;V w=sub(q->c,o);float b=dot(w,d),c=dot(w,w)-b*b;if(c>R*R||b<-R)continue;float k=b-R;int j=m++;while(j>0&&ky[j-1]>k){ky[j]=ky[j-1];ix[j]=ix[j-1];j--;}ky[j]=k;ix[j]=i;}
 if(d.y<-1e-5f){float t=-o.y/d.y;if(t>1e-3f&&t<h->t){h->t=t;h->n=v(0,1,0);h->id=-2;ok=1;}}
 for(int i=0;i<m;i++){if(ky[i]>h->t)break;ok|=isect(ob+ix[i],o,d,h,ix[i]);}return ok;}
static int hit_old(V o,V d,H*h){int ok=0;for(int i=0;i<no;i++)ok|=isect(ob+i,o,d,h,i);if(d.y<-1e-5f){float t=-o.y/d.y;if(t>1e-3f&&t<h->t){h->t=t;h->n=v(0,1,0);h->id=-2;ok=1;}}return ok;}
// ---- نورها
static int shot;static float U,T;static int nl;static V LP[400];static float LI[400];static float LR;static V KEY;
F float bx(float x,float c,float w,float s){return ss(-w-s,-w+s*.0f,x-c)*(1-ss(w,w+s,x-c));}
static V env(V o,V d){float g=.5f+.5f*d.y;V L=v(.010f+.010f*g,.012f+.013f*g,.017f+.020f*g);
 if(d.y>.03f){float t=(7.5f-o.y)/d.y;if(t<70){float x=o.x+t*d.x,z=o.z+t*d.z;float f=1-ss(9,26,sqrtf(x*x+z*z));
   L=add(L,mul(v(.92f,1.0f,1.12f),f*2.5f*bx(x,KEY.x,1.3f,2.0f)*bx(z,KEY.y,3.2f,2.6f)));      /* نرم‌نور اصلی */
   L=add(L,mul(v(1.0f,.96f,.90f),f*2.6f*bx(x*.94f+z*.34f,KEY.z,.22f,.75f)*bx(z,0,6,3)));}}     /* نوار باریک متحرک */
 if(d.x>.05f){float t=(10-o.x)/d.x,y=o.y+t*d.y,z=o.z+t*d.z;L=add(L,mul(v(.40f,.62f,1.0f),.62f*bx(y,3.0f,1.6f,2.4f)*bx(z,0,5,4)));}
 if(d.x<-.05f){float t=(-10-o.x)/d.x,y=o.y+t*d.y,z=o.z+t*d.z;L=add(L,mul(v(1.0f,.93f,.86f),.46f*bx(y,2.6f,1.2f,2.6f)*bx(z,1,4,4)));}
 if(d.z>.05f){float t=(14-o.z)/d.z,x=o.x+t*d.x,y=o.y+t*d.y;L=add(L,mul(v(.86f,.95f,1.08f),1.05f*bx(y,5.0f,1.0f,3.4f)*bx(x,KEY.x*1.2f,1.6f,4.2f)));}
 return L;}
/* درخشش خطوط آبی: کمترین فاصله پرتو تا مسیر نور (بدون نویز) */
static float bpx[400],bpy[400],bpz[400],bux[400],buy[400],buz[400],bcc[400],bI[400],bl[400];static int nb;
static void prep(void){nb=0;for(int i=0;i+1<nl;i++){float I=.5f*(LI[i]+LI[i+1]);if(I<=.004f)continue;V u=sub(LP[i+1],LP[i]);float c=dot(u,u);if(c<1e-9f||c>9)continue;bpx[nb]=LP[i].x;bpy[nb]=LP[i].y;bpz[nb]=LP[i].z;bux[nb]=u.x;buy[nb]=u.y;buz[nb]=u.z;bcc[nb]=c;bl[nb]=sqrtf(c);bI[nb++]=I;}}
static V blue(V o,V d,float tm,int prim){float co=0,ha=0,r2=LR*LR;
 for(int i=0;i<nb;i++){float wx=o.x-bpx[i],wy=o.y-bpy[i],wz=o.z-bpz[i],b=d.x*bux[i]+d.y*buy[i]+d.z*buz[i],e=bux[i]*wx+buy[i]*wy+buz[i]*wz,D=d.x*wx+d.y*wy+d.z*wz,q=bcc[i]-b*b+1e-7f,sv=(e-b*D)/q;sv=sv<0?0:sv>1?1:sv;float t=b*sv-D;t=t<0?0:t>tm?tm:t;float kx=wx+d.x*t-bux[i]*sv,ky=wy+d.y*t-buy[i]*sv,kz=wz+d.z*t-buz[i]*sv,k2=kx*kx+ky*ky+kz*kz,g=1/(1+k2/r2),a=bI[i]*g*g;co=a>co?a:co;ha+=bI[i]*bl[i]*LR/(k2+.02f+r2);}
 return add(mul(v(.10f,.42f,1.0f),(prim?0:4.2f*co)+(prim?.10f:.34f)*ha),mul(v(.75f,.92f,1.f),prim?0:2.2f*co*co));}
F float rn(unsigned*s){*s^=*s<<13;*s^=*s>>17;*s^=*s<<5;return (*s&0xffffff)/16777216.f;}
typedef struct{V n;float t,k;int id;}AX;
static V trace(V o,V d,unsigned*s,AX*A){V L=v(0,0,0),W=v(1,1,1);float fl=1;A->id=-1;A->t=60;A->n=v(0,0,0);A->k=1;
 for(int b=0;b<4;b++){H h={.t=60};int ok=hit(o,d,&h);if(nb>0)L=add(L,had(W,blue(o,d,ok?h.t:60,b==0)));
  if(!ok){if(b==0){float y=d.y,g=ss(-.02f,.55f,y);L=add(L,v(.030f-.022f*g,.035f-.025f*g,.045f-.031f*g));}else L=add(L,mul(had(W,env(o,d)),fl));break;}
  V x=add(o,mul(d,h.t)),G=h.n,N=G,B,C;V Fk;float ra,rb_;
  fl=h.id==-2?.30f:1;if(h.id==-2){float q=1/(1+h.t*.05f);float e=.35f,k1=vn(x.x*1.1f+T*.10f,x.z*2.3f-T*.16f,3),k2=vn(x.x*1.1f+e+T*.10f,x.z*2.3f-T*.16f,3),k3=vn(x.x*1.1f+T*.10f,x.z*2.3f+e-T*.16f,3),m1=vn(x.x*5-T*.35f,x.z*9+T*.22f,5),m2=vn(x.x*5+e-T*.35f,x.z*9+T*.22f,5),m3=vn(x.x*5-T*.35f,x.z*9+e+T*.22f,5);
   N=nor(v((k1-k2)*.10f*q+(m1-m2)*.035f*q,1,(k1-k3)*.20f*q+(m1-m3)*.075f*q));if(dot(N,d)>-.01f)N=G;float c=sat(1+dot(d,N)),f=.045f+.955f*c*c*c*c*c;f=.13f+f*.80f;Fk=v(f*.92f,f*.97f,f*1.06f);ra=rb_=.012f;B=v(1,0,0);if(b==0){A->n=N;A->t=h.t;A->id=1000;A->k=.5f;}}
  else{const O*q=ob+h.id;V l=h.l;V nl_=v(dot(G,q->ax),dot(G,q->ay),dot(G,q->az));float cap=ss(.80f,.96f,fabsf(nl_.z));int id=h.id*37+11;float k;V tint=v(.955f,.985f,1.03f);
   if(cap>.5f){/* مقطع اره‌خورده: خط‌های قوسی بسیار ریز */float X=l.x+q->a*2.3f,Y=l.y-q->a*3.1f,R=sqrtf(X*X+Y*Y),a=atan2f(Y,X);float w=(vn(R*150,a*2.2f,id)-.5f)*.85f+(vn(R*46,a*1.3f,id+1)-.5f)*.7f+(vn(R*420,a*5,id+2)-.5f)*.5f;
     if(q->t==7){float r=sqrtf(l.x*l.x+l.y*l.y),a2=atan2f(l.y,l.x);w=(vn(r*170+a2*.3f,a2*1.5f,id)-.5f)*2.2f+(vn(r*60,a2*2,id+4)-.5f)*1.1f;X=l.x;Y=l.y;R=r;}
     V rd=nor(add(mul(q->ax,X/R),mul(q->ay,Y/R)));B=nor(cross(rd,G));N=nor(add(G,mul(rd,w*(q->t==7?.20f:.15f))));k=.54f+.15f*w+.10f*(fb(l.x*5,l.y*5,id+7)-.5f);ra=.17f;rb_=.045f;if(q->t==7)k*=.72f;}
   else{float u=fabsf(nl_.x)>fabsf(nl_.y)?l.y:l.x;if(q->t==2||q->t==5||q->t==7)u=atan2f(l.y,l.x)*q->a;B=q->az;C=nor(cross(G,B));
     float w=(vn(u*210,l.z*1.3f,id)-.5f)*.9f+(vn(u*70,l.z*.6f,id+1)-.5f)*.8f+(vn(u*640,l.z*3.f,id+2)-.5f)*.5f,sm=fb(u*2.3f+id,l.z*1.1f,id+5);
     N=nor(add(G,add(mul(C,w*.050f),mul(B,(vn(u*9,l.z*14,id+9)-.5f)*.006f))));k=.56f+.07f*w+.13f*(sm-.5f);ra=.135f+.06f*(sm-.5f);rb_=.030f+.035f*ss(.45f,.7f,sm);
     if(q->m==1){k*=.62f;ra*=1.5f;rb_*=2.6f;tint=v(.90f,.96f,1.06f);}}
   float ew=1-mx(fabsf(nl_.z),mx(fabsf(nl_.x),fabsf(nl_.y)));if(q->t!=2&&q->t!=5&&q->t!=7)k+=.12f*ss(.05f,.25f,ew);else if(cap>.02f&&cap<.9f)k+=.10f;
   if(dot(N,d)>-.02f)N=nor(sub(N,mul(d,dot(N,d)+.03f)));float c=sat(1+dot(d,N)),f=c*c*c*c*c;Fk=add(mul(tint,k*(1-f)),v(f*.92f,f*.95f,f));if(b==0){A->n=N;A->t=h.t;A->id=h.id*4+(cap>.5f);A->k=k;}}
  C=nor(cross(N,B));B=cross(C,N);float g1=sqrtf(-2*logf(rn(s)*.985f+.0149f)),g2=6.2831853f*rn(s);V M=nor(add(N,add(mul(C,ra*g1*cosf(g2)),mul(B,rb_*g1*sinf(g2)))));V r=sub(d,mul(M,2*dot(d,M)));float gg=dot(r,G);if(gg<.004f)r=nor(sub(r,mul(G,1.3f*gg-.01f)));d=nor(r);if(dot(d,G)<=0)break;o=add(x,mul(G,1.2e-3f));W=had(W,Fk);if(mx(W.x,W.z)<.012f)break;}
 return L;}
// ---- صحنه‌ها
static O*put(int t,float x,float y,float z,int ax,float rot,float L,float a,float b,float th,float tw,float r,int m){O*o=ob+no++;o->t=t;o->c=v(x,y,z);o->L=L;o->a=a;o->b=b;o->th=th;o->tw=tw;o->r=r;o->m=m;o->R=.006f;float c=cosf(rot),s=sinf(rot);
 if(ax==1){o->az=v(0,1,0);o->ax=v(c,0,s);o->ay=v(s,0,-c);o->ay=cross(o->az,o->ax);}else{/* محور افقی: چرخش حول قائم */o->az=v(s,0,c);o->ay=v(0,1,0);o->ax=cross(o->ay,o->az);}return o;}
static void scene(void){no=0;
 if(shot==0){O*o=put(0,0,1.02f,-1.6f,2,.0f,3.4f,.92f,1.0f,.085f,.055f,.16f,0);o->R=.010f;o=put(0,2.25f,1.02f,-2.6f,2,0,3.4f,.92f,1.0f,.085f,.055f,.16f,0);o->R=.010f;o=put(0,-2.25f,1.02f,-2.9f,2,0,3.4f,.92f,1.0f,.085f,.055f,.16f,0);o->R=.010f;}
 if(shot==1){put(2,-1.18f,1.03f,-2.f,2,0,3.f,1.0f,0,.13f,0,0,0)->R=.014f;put(2,1.0f,.83f,-1.35f,2,0,3.f,.80f,0,.105f,0,0,0)->R=.014f;put(5,2.52f,.60f,-1.75f,2,0,3.f,.57f,0,0,0,0,0)->R=.016f;put(2,-3.35f,1.03f,-2.9f,2,0,3.f,1.0f,0,.13f,0,0,0)->R=.014f;}
 if(shot==2){O*o=put(0,.0f,1.75f,-1.0f,1,.62f,1.85f,.62f,.68f,.065f,.042f,.13f,0);o->R=.009f;}
 if(shot==3){float y0=-.02f;struct{int t;float x,z,r,L,a,b,th,tw,rr;}q[]={{0,-2.75f,-1.9f,.5f,1.30f,.46f,.50f,.050f,.032f,.09f},{2,-1.55f,-.55f,0,.92f,.36f,0,.055f,0,0},{1,-.25f,-1.75f,.72f,1.62f,.43f,.43f,.040f,0,.085f},{5,.62f,-.35f,0,.62f,.29f,0,0,0,0},{4,1.62f,-1.55f,-.55f,1.18f,.27f,.50f,.042f,.030f,.08f},{3,2.75f,-.75f,2.45f,.80f,.40f,.40f,.038f,0,.08f},{6,-3.75f,-.4f,.35f,.42f,.42f,.42f,0,0,.02f},{2,3.75f,-2.3f,0,1.75f,.50f,0,.06f,0,0},{0,.75f,-3.9f,-.3f,2.1f,.6f,.62f,.06f,.04f,.1f}};
  for(int i=0;i<9;i++)put(q[i].t,q[i].x,q[i].L+y0,q[i].z,1,q[i].r,q[i].L,q[i].a,q[i].b,q[i].th,q[i].tw,q[i].rr,0)->R=.009f;}
 }
static int WD,HT,SP,fr;static float*img,*aN,*aT,*aK,*aD;static int*aI;static V E,X,Y,Z;static float FL,AP,FD;static int next;static pthread_mutex_t mx_=PTHREAD_MUTEX_INITIALIZER;
static void*work(void*u){(void)u;for(;;){pthread_mutex_lock(&mx_);int y=next++;pthread_mutex_unlock(&mx_);if(y>=HT)return 0;for(int x=0;x<WD;x++){unsigned s=(y*WD+x)*2654435761u^(fr*40503u+shot*977u+1)*2246822519u;if(!s)s=1;rn(&s);rn(&s);rn(&s);V c=v(0,0,0),n=c;float t=0,k=0;int id=0;for(int i=0;i<SP;i++){float a=(x+(i%4+rn(&s))/4-WD*.5f)/HT,w=(HT*.5f-y-((i/4)%4+rn(&s))/4)/HT;V d=nor(add(add(mul(X,a),mul(Y,w)),mul(Z,FL)));float q=6.2831853f*rn(&s),r=AP*sqrtf(rn(&s));V l=add(mul(X,r*cosf(q)),mul(Y,r*sinf(q))),f=add(E,mul(d,FD/dot(d,Z))),o=add(E,l);AX A;V q_=trace(o,nor(sub(f,o)),&s,&A);float m=mx(q_.x,mx(q_.y,q_.z));if(m>4)q_=mul(q_,4/m);c=add(c,q_);n=add(n,A.n);t+=A.t;k+=A.k;if(!i)id=A.id;}
  int i=y*WD+x;float g=1.f/SP;img[3*i]=c.x*g;img[3*i+1]=c.y*g;img[3*i+2]=c.z*g;aN[3*i]=n.x*g;aN[3*i+1]=n.y*g;aN[3*i+2]=n.z*g;aT[i]=t*g;aK[i]=k*g;aI[i]=id;
  V d=nor(add(add(mul(X,(x+.5f-WD*.5f)/HT),mul(Y,(HT*.5f-y-.5f)/HT)),mul(Z,FL)));H h={.t=60};float D=60;if(hit(E,d,&h)){D=h.t*dot(d,Z);if(h.id==-2)D=-D;}aD[i]=D;}}}
static float*tm,*src;static int stp;static float sc;
static void*dn(void*u){(void)u;for(;;){pthread_mutex_lock(&mx_);int y=next++;pthread_mutex_unlock(&mx_);if(y>=HT)return 0;static const float K[5]={.0625f,.25f,.375f,.25f,.0625f};for(int x=0;x<WD;x++){int i=y*WD+x;float w0=0,r=0,g=0,b=0,l0=src[3*i]+src[3*i+1]+src[3*i+2];for(int dy=-2;dy<=2;dy++)for(int dx=-2;dx<=2;dx++){int a=x+dx*stp,c=y+dy*stp;if(a<0||c<0||a>=WD||c>=HT)continue;int j=c*WD+a;float n=0;for(int k=0;k<3;k++){float q=aN[3*i+k]-aN[3*j+k];n+=q*q;}float dt=(aT[i]-aT[j])/(aT[i]*.025f*stp+.01f),dk=aK[i]-aK[j],l1=src[3*j]+src[3*j+1]+src[3*j+2],dl=(l0-l1)/(sc*(sqrtf(l0*.35f+.004f)));float w=K[dx+2]*K[dy+2]*expf(-n*260-dt*dt-dk*dk*300-dl*dl-(aI[i]!=aI[j]?2.f:0));w0+=w;r+=w*src[3*j];g+=w*src[3*j+1];b+=w*src[3*j+2];}tm[3*i]=r/w0;tm[3*i+1]=g/w0;tm[3*i+2]=b/w0;}}}
static void run(void*(*f)(void*)){next=0;pthread_t t[2];for(int i=0;i<2;i++)pthread_create(t+i,0,f,0);for(int i=0;i<2;i++)pthread_join(t[i],0);}
int main(int c,char**a){(void)c;shot=atoi(a[1]);WD=atoi(a[2]);HT=atoi(a[3]);SP=atoi(a[4]);int f0=atoi(a[5]),f1=atoi(a[6]),st=atoi(a[7]);float N=atof(a[8]);int n=WD*HT;float*A=malloc(n*12),*B=malloc(n*12);aN=malloc(n*12);aT=malloc(n*4);aK=malloc(n*4);aD=malloc(n*4);aI=malloc(n*4);
 for(fr=f0;fr<f1;fr+=st){U=fr/N;T=fr/24.f;float e=U;scene();V at=v(0,1,0);AP=.03f;LR=.045f;
  if(shot==0){E=v(2.75f-1.0f*e,2.05f+.12f*e,4.5f-.45f*e);at=v(.30f-.25f*e,1.02f,.4f);FL=1.48f;FD=3.55f-.15f*e;AP=.045f;KEY=v(-3.2f+1.6f*e,-.5f,-5.5f+9.5f*e);}
  if(shot==1){E=v(-1.9f+1.15f*e,1.45f+.12f*e,5.1f-.35f*e);at=v(.05f+.15f*e,.92f,-.2f);FL=1.50f;FD=4.55f-.3f*e;AP=.05f;KEY=v(2.6f-1.6f*e,-.5f,-6+10*e);}
  if(shot==2){float q=.55f-.42f*e;E=v(6.6f*sinf(q),1.35f+.65f*e,6.6f*cosf(q)-1);at=v(-.25f,1.42f,-1);FL=1.30f;FD=5.9f;AP=.035f;KEY=v(-2.5f+1.4f*e,-1,-5+8*e);}
  if(shot==3){E=v(-1.5f+2.0f*e,1.75f+.25f*e,5.6f-.3f*e);at=v(.0f+.25f*e,1.02f,-1.2f);FL=1.55f;FD=6.0f-.3f*e;AP=.055f;KEY=v(-2.8f+2.2f*e,-1,-6+10*e);}
  Z=nor(sub(at,E));X=nor(cross(Z,v(0,1,0)));Y=cross(X,Z);
  float cam[13]={E.x,E.y,E.z,X.x,X.y,X.z,Y.x,Y.y,Y.z,Z.x,Z.y,Z.z,FL};fwrite(cam,4,13,stdout);fflush(stdout);int m=0;if(fread(&m,4,1,stdin)==1){nl=m;for(int i=0;i<m;i++){float q[4];if(fread(q,4,4,stdin)!=4)return 1;LP[i]=v(q[0],q[1],q[2]);LI[i]=q[3];}}
  prep();img=A;run(work);float*P=A,*Q=B;stp=1;sc=.55f;if(!getenv("RAW"))for(int l=0;l<4;l++){src=P;tm=Q;run(dn);float*q=P;P=Q;Q=q;stp*=2;sc*=.6f;}
  fwrite(P,4,n*3,stdout);fwrite(aD,4,n,stdout);fflush(stdout);}
}
