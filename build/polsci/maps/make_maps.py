"""Generates simplified SVG path data for Political Science maps.
Sources: DataMeet India States (Survey of India boundaries, MIT);
Natural Earth 10m (public domain) admin-0 India point-of-view and admin-1.
Run: python3 make_maps.py  (expects data in /tmp/mapdata). Writes out/*.json"""
import json,math,os,shapefile
from shapely.geometry import shape,box
from shapely.ops import unary_union
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out');os.makedirs(OUT,exist_ok=True)
NE0=json.load(open('/tmp/mapdata/ne_10m_admin_0_countries_ind.geojson'))['features']
NE1=None
def ne1():
    global NE1
    if NE1 is None:NE1=json.load(open('/tmp/mapdata/ne_10m_admin_1_states_provinces.geojson'))['features']
    return NE1
def proj(bb,W,lat0):
    x0,y0,x1,y1=bb;k=math.cos(math.radians(lat0));s=W/((x1-x0)*k);H=round((y1-y0)*s)
    f=lambda x,y:((x-x0)*k*s,(y1-y)*s);f.p=[x0,y1,round(k*s,4),round(s,4)];return f,H
def path(g,P,minarea=0):
    polys=[g] if g.geom_type=='Polygon' else [q for q in getattr(g,'geoms',[]) if q.geom_type=='Polygon']
    d=''
    for p in polys:
        if p.area<minarea:continue
        d+='M'+'L'.join('%.1f,%.1f'%P(*xy) for xy in p.exterior.coords)+'Z'
    return d
def pack(name,W,H,shapes,P,tol,minarea=0,keep=()):
    s={}
    for n,g in shapes:
        if g.is_empty:continue
        gs=g.simplify(tol,preserve_topology=True)
        d=path(gs,P,0 if n in keep else minarea)
        if not d:continue
        cx,cy=P(*g.representative_point().coords[0])
        s[n]=[d,round(cx,1),round(cy,1)]
    json.dump({'w':W,'h':H,'p':P.p,'s':s},open(os.path.join(OUT,name+'.json'),'w'),separators=(',',':'))
    print(name,W,H,len(s),os.path.getsize(os.path.join(OUT,name+'.json'))//1024,'KB')
# 1. India states (Survey of India boundary)
r=shapefile.Reader('/tmp/mapdata/dm/States/Admin2.shp')
bb=(68.0,6.5,97.5,37.2);P,H=proj(bb,600,22)
pack('india',600,H,[(rec[0],shape(sr.__geo_interface__)) for sr,rec in zip(r.shapes(),r.records())],P,0.03,0.003,
     keep=('Lakshadweep','Puducherry','Andaman & Nicobar','Chandigarh','Delhi','Goa','Dadra and Nagar Haveli and Daman and Diu'))
# 2. World (India's point of view)
bb=(-128,-46,156,62);P,H=proj(bb,1000,0);clipw=box(*bb)
pack('world',1000,H,[(f['properties']['NAME'],shape(f['geometry']).intersection(clipw)) for f in NE0 if f['properties']['NAME']!='Antarctica'],P,0.35,1.0,keep=('Switzerland','Belgium'))
# 2b. Western Europe inset
bb=(-10,35.5,17,56);P,H=proj(bb,600,46);clipe=box(*bb)
pack('europe',600,H,[(f['properties']['NAME'],shape(f['geometry']).intersection(clipe)) for f in NE0],P,0.03,0.02,keep=('Switzerland','Belgium','Luxembourg'))
# 3. Belgium regions + neighbours
bb=(2.3,49.35,6.6,51.6);P,H=proj(bb,600,50.5);clip=box(*bb)
reg={'Flemish Region':[],'Walloon Region':[],'Brussels':[]}
for f in ne1():
    p=f['properties']
    if p['admin']=='Belgium':
        k='Brussels' if p['region']=='Capital Region' else ('Flemish Region' if p['region']=='Flemish' else 'Walloon Region')
        reg[k].append(shape(f['geometry']))
sh=[(n,shape(f['geometry']).intersection(clip)) for f in NE0 for n in [f['properties']['NAME']] if n in('France','Netherlands','Germany','Luxembourg')]
sh+=[(k,unary_union(v)) for k,v in reg.items()]
pack('belgium',600,H,sh,P,0.004)
# 4. Sri Lanka provinces + India tip
bb=(78.6,5.7,82.2,10.2);P,H=proj(bb,460,8);clip=box(*bb)
prov={}
for f in ne1():
    p=f['properties']
    if p['admin']=='Sri Lanka':prov.setdefault(p['region'],[]).append(shape(f['geometry']))
names={'Uturu paḷāta':'Northern','Næ̆gĕnahira paḷāta':'Eastern','Madhyama paḷāta':'Central','Basnāhira paḷāta':'Western','Dakuṇu paḷāta':'Southern','Sabaragamuva paḷāta':'Sabaragamuwa','Ūva paḷāta':'Uva','Uturumæ̆da paḷāta':'North Central','Vayamba paḷāta':'North Western'}
sh=[(n,shape(f['geometry']).intersection(clip)) for f in NE0 for n in [f['properties']['NAME']] if n=='India']
sh+=[(names[k],unary_union(v)) for k,v in prov.items()]
pack('srilanka',460,H,sh,P,0.006,0.0005)
# embed into chapter labs files: /*MAP name*/ ... /*END*/
import glob,re
for f in glob.glob(os.path.join(os.path.dirname(OUT),'..','chapters','*','pages','*-labs.js')):
    s=open(f).read()
    def rep(m):
        n=m.group(1);return '/*MAP %s*/var M_%s=%s;/*END*/'%(n,n,open(os.path.join(OUT,n+'.json')).read())
    t=re.sub(r'/\*MAP (\w+)\*/.*?/\*END\*/',rep,s,flags=re.S)
    if t!=s:open(f,'w').write(t);print('embedded',os.path.basename(f))
