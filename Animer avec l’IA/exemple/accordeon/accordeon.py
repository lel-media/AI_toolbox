# Réglages en cm et degrés. Caméra : azimut, hauteur, distance horizontale.
OUVERTURE=16.5
VUES={'face':(0,5,96),'clavier':(-39,24,94),'boutons':(42,13,94)}
TEINTE='EAAFB3'
OR='EDB95F'
CARTON='93152A'
import bpy as b, math as m, pathlib, sys, argparse
d=pathlib.Path(__file__).resolve().parent
ap=argparse.ArgumentParser()
ap.add_argument('--vue',choices=list(VUES)+['toutes'],default='toutes')
ap.add_argument('--ouverture',type=float,default=OUVERTURE)
ap.add_argument('--essai',action='store_true')
args=ap.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
dest=d/'essais' if args.essai else d
dest.mkdir(exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.unit_settings.system='METRIC'
s.unit_settings.scale_length=.01
s.render.engine='CYCLES'
s.cycles.samples=4 if args.essai else 24
s.cycles.use_denoising=True
s.render.film_transparent=True
s.render.resolution_x,s.render.resolution_y=(640,480) if args.essai else (1440,1080)
s.render.resolution_percentage=100
s.render.image_settings.color_mode='RGBA'
s.view_settings.look='AgX - Medium High Contrast'
def rgb(h): return tuple((v/255)**2.2 for v in bytes.fromhex(h))+(1,)
def mat(name,h,rough=.5,metal=0,paint=False):
    a=b.data.materials.new(name)
    a.use_nodes=True
    t=a.node_tree
    def node(k,*values):
        o=t.nodes.new('ShaderNode'+k)
        for i,v in enumerate(values):
            if isinstance(v,b.types.NodeSocket): t.links.new(v,o.inputs[i])
            elif v!=None:o.inputs[i].default_value=v
        return o
    p=t.nodes.get('Principled BSDF')
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    uv=node('TexCoord').outputs['Generated']
    def noise(scale):
        n=node('TexNoise',uv)
        n.inputs['Scale'].default_value=scale
        n.inputs['Detail'].default_value=5
        return n.outputs[0]
    def math(op,x,y):
        q=node('Math',x,y);q.operation=op
        return q.outputs[0]
    def mix(f,x,y,mode='MIX'):
        q=node('MixRGB',f,x,y);q.blend_type=mode
        return q.outputs[0]
    grain=noise(105)
    color=mix(noise(15),rgb(h),tuple(k*.45 for k in rgb(h)[:3])+(1,))
    bump=node('Bump',.48,.09,None,grain)
    if paint:
        tex=node('TexImage',uv)
        tex.image=b.data.images.load(str(d/'bois.png'),check_existing=True)
        tex.projection='BOX';tex.projection_blend=.28
        # Les normales obliques repèrent les chanfreins, le bruit brise la patine.
        norm=node('NewGeometry').outputs['Normal']
        v=node('VectorMath',norm,norm);v.operation='MULTIPLY'
        dot=node('VectorMath',v.outputs[0],v.outputs[0]);dot.operation='DOT_PRODUCT'
        wear=math('SUBTRACT',1,dot.outputs['Value'])
        wear=math('MULTIPLY',math('SUBTRACT',math('ADD',wear,noise(42)),0.975),6)
        color=mix(wear,mix(1,tex.outputs[0],rgb(h),'MULTIPLY'),rgb('D58B4B'))
        bump=node('Bump',.56,.38,None,tex.outputs[0],bump.outputs[0])
    t.links.new(color,p.inputs['Base Color'])
    t.links.new(bump.outputs[0],p.inputs['Normal'])
    return a
red=mat('Bois peint à la main',TEINTE,.55,0,True)
gold=mat('Laiton patiné',OR,.32,.68)
iv=mat('Os poli','FFE5BA',.39)
black=mat('Ébène','2B2021')
wine=mat('Carton teint',CARTON,.84)
edge=mat('Toile de renfort','DB3530',.7)
leather=mat('Cuir','6A3925')
def finish(o,a,r):
    o.data.materials.append(a);o.name=a.name
    q=o.modifiers.new('Arrondi','BEVEL');q.width=r;q.segments=5
    o.modifiers.new('Normales','WEIGHTED_NORMAL')
    return o
def box(x,y,z,w,l,h,a,r=.12):
    b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    o=b.context.object;o.dimensions=(w,l,h)
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(o,a,r)
def bead(x,y,z,r,a):
    b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14,radius=r,location=(x,y,z))
    o=b.context.object;o.scale.y=.68;o.data.materials.append(a);o.name=a.name
    b.ops.object.shade_smooth()
def line(pts,r,a,loop=False):
    c=b.data.curves.new('Bordure','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
    path=c.splines.new('POLY');path.points.add(len(pts)-1)
    for p,v in zip(path.points,pts):p.co=(*v,1)
    path.use_cyclic_u=loop
    o=b.data.objects.new(a.name,c);s.collection.objects.link(o);c.materials.append(a)
def ring(x,w,h,r):
    return [(x,y*(w-r)+r*m.cos(t),z*(h-r)+r*m.sin(t)) for k,(y,z) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]) for t in [(k+i/8)*m.pi/2 for i in range(9)]]
x=args.ouverture/2
for sign,width in [(-1,16),(1,11)]:
    centre=sign*(x+width/2)
    box(centre,0,0,width,14,30,red,1.3)
    box(sign*(x+1.6),0,0,3.2,14.4,30.4,red,.55)
    for t in (.5,2.95):
        line(ring(sign*(x+t),7.21,15.21,.6),.105,gold,True)
    for z in (-12,0,12):bead(sign*(x+1.65),-7.23,z,.32,gold)
    box(sign*(x+4.4),1,15,2.45,1.5,.55,gold,.24)
    box(sign*(x+4.4),3.7,15.28,1.65,5.6,.43,leather,.21)
    # Panneau de bois sur le flanc
    for end in (-1,1):
        for y in (-4.7,4.7): bead(sign*(x+width),y,end*12,.29,gold)
box(-x-10,-7,0,9.55,.5,27.1,black,.23)
box(-x-4.37,-7.05,0,.92,.18,25,gold,.08)
for i in range(11):box(-x-10,-7.35,12-i*2.4,9.24,.81,2.33,iv,.16)
for i in (1,2,4,5,6,8,9):box(-x-8.04,-8.1,13.2-i*2.4,5.24,1.05,1.25,black,.19)
for j in range(3):
    for i in range(9):
        z=9.4-i*2.56+j*.84
        bead(x+4.8+j*1.91,-7,z,.92,leather)
        bead(x+4.8+j*1.91,-7.32,z,.85,iv)
verts=[];faces=[]
for j in range(19):
    big=j%2
    pts=ring(-x+j*x/9,5.82+big*1.23,13.62+big*1.23,.58)
    if big:line(pts,.205,edge,True)
    size=len(pts)
    for i,pt in enumerate(pts):
        k=len(verts);n=j*size+(i+1)%size
        verts.append(pt)
        if j:faces.append((k-size,n-size,n,k))
mesh=b.data.meshes.new('Carton plié');mesh.from_pydata(verts,[],faces)
o=b.data.objects.new('Soufflet',mesh);s.collection.objects.link(o);finish(o,wine,.09)
def aim(o):o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
for pos,col,power,diam in [((18,23,34),(1,.49,.18),81000,24),((-32,-34,29),(.74,.84,1),43000,39),((13,-40,4),(1,.78,.58),8500,28)]:
    b.ops.object.light_add(type='AREA',location=pos)
    o=b.context.object;o.data.energy=power;o.data.color=col;o.data.size=diam;aim(o)
b.ops.object.camera_add()
s.camera=c=b.context.object;c.data.lens=54
b.ops.file.pack_all()
for name,(angle,z,dist) in VUES.items():
    if args.vue not in ('toutes',name):continue
    a=m.radians(angle)
    c.location=(dist*m.sin(a),-dist*m.cos(a),z);aim(c)
    s.render.filepath=str(dest/(name+'.png'))
    if name=='face' or args.vue!='toutes':b.ops.wm.save_as_mainfile(filepath=str(dest/'accordeon.blend'))
    b.ops.render.render(write_still=True)
