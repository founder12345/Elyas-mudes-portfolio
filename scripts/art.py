from PIL import Image,ImageDraw
import numpy as np,random,math
from scipy.ndimage import gaussian_filter
np.random.seed(31)
def field():
 h,w=1200,1900
 a=np.zeros((h,w))
 def add(x,y,l):
  i=x.astype(int);j=y.astype(int)
  m=(i>=0)&(i<w)&(j>=0)&(j<h)
  np.add.at(a,(j[m],i[m]),l[m])
 u,v=np.meshgrid(np.linspace(-.1,1.15,320),np.linspace(-1,1,140))
 x=u+.095*v+.028*np.cos(v*3+u*7)
 y=.62+.24*v-.31*np.exp(-((u-.59-.13*v)/.19)**2-((v+.3)/.65)**2)+.087*np.sin(10*u-3*v+.7)+.045*np.sin(14*u+4*v)+.016*np.cos(23*u-v*8)
 l=(.18+np.random.rand(*u.shape)**2)*np.clip((1-abs(v))*3,0,1)*np.clip((x-.04)*3,0,1)
 for n in range(3):
  add(x*w+np.random.randn(*u.shape)*n*2,y*h+np.random.randn(*u.shape)*n*8,l*(1 if not n else .14))
 for n in range(2):
  b=np.random.rand(4400)
  add(b*w,np.random.rand(len(b))*h,np.random.rand(len(b))**5*b*.9)
 b=gaussian_filter(a,1.2)*12+gaussian_filter(a,5)*10+gaussian_filter(a,25)*14
 b*=np.clip(np.minimum(np.arange(h),np.arange(h)[::-1])[:,None]/240,0,1)*np.clip(np.arange(w)/600,0,1)
 img=np.stack([9+246*(1-np.exp(-b*.38))**1.8,9+246*(1-np.exp(-b*.6)),11+244*(1-np.exp(-b*2.7))],2)
 Image.fromarray(img.astype('uint8')).save('public/terrain.webp',quality=92)
field()
random.seed(4)
S=2
im=Image.new('RGB',(1400*S,800*S),'#080e1a');d=ImageDraw.Draw(im)
def p(x,y,z=0):return (S*(700+36*(x-y)),S*(425+17*(x+y)-z))
def line(points,c,width=1):d.line(points,c,width)
for i in range(-32,33):
 for j in [-1,1]:
  line([p(i*j,-40*j),p(i*j,40*j)],'#192e50',2)
  line([p(-40*j,i*j),p(40*j,i*j)],'#192e50',2)
for k in range(-33,34):
 for i in range(-28,29):
  j=k-i
  if i%5==0 or j%5==0 or random.random()<.29:continue
  h=int((random.random()**3*155+15)*(1.55 if abs(i)+abs(j)<9 else .72))
  x=i+.12;y=j+.12;t=.76
  c=random.choice(['#2c5087','#1b3866','#3862a3','#305086'])
  for dx,dy,col in [(t,0,'#0c182b'),(0,t,'#111f37')]:
   def side(z):return [p(x+dx,y+dy,z),p(x+t,y+t,z)]
   d.polygon(side(0)+side(h)[::-1],col,c,1)
   for z in range(5,h,7):
    line(side(z),c)
    if random.random()<.19:line([p(x+dx,y+dy,z),p(x+dx+(t-dx)*.35,y+dy+(t-dy)*.35,z)],'#70adfc',3)
  d.polygon([p(x,y,h),p(x+t,y,h),p(x+t,y+t,h),p(x,y+t,h)],random.choice([c,'#1c355c','#132643']),'#5585c9',2)
for i,j in [(0,0),(-5,1),(3,-5),(5,0),(0,6),(-1,-6),(5,-4),(-5,6)]:
 a,b=p(i,j);b-=random.randint(30,170)*S
 line([(a,b),p(i,j)],'#5197ff',3)
 for r,col in [(16,'#1744ac'),(10,'#2875fe'),(5,'#cbeaff')]:d.ellipse((a-r*S,b-r*S,a+r*S,b+r*S),col)
im.resize((1400,800),Image.Resampling.LANCZOS).save('public/city.webp',quality=91)
for name,width in [('terrain',840),('city',760)]:
 a=Image.open('public/'+name+'.webp')
 a.thumbnail((width,width))
 a.save('public/'+name+'-sm.webp',quality=84)
