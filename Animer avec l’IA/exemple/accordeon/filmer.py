# Blender depuis accordeon.blend. Distances en cm et angles en degrés.
OUVERTURE_MIN,OUVERTURE_MAX=10,24
ANGLE_DEBUT,ANGLE_FIN=-26,38
RECUL=107
# 1 : l’accordéon finit à droite, avec la place d’un titre à gauche. 0 : il reste au centre.
PLACE_TITRE=0
ECHANTILLONS=6
import bpy as b, math as m, time, sys, pathlib
from mathutils import Vector
d=pathlib.Path(__file__).resolve().parent
s=b.context.scene
c=s.camera
s.render.fps=30
s.render.resolution_x,s.render.resolution_y=1920,1080
s.render.film_transparent=True
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGBA'
s.render.image_settings.compression=15
s.render.use_persistent_data=True
s.cycles.samples=ECHANTILLONS
s.cycles.max_bounces=3
s.cycles.use_denoising=True
s.cycles.use_adaptive_sampling=True
s.cycles.adaptive_min_samples=2
s.cycles.adaptive_threshold=.09
s.cycles.seed=11
half=16.5/2
cases=[];folds=[]
for o in s.objects:
    if o.type=='MESH' and o.data.name=='Carton plié':bellows=o
    elif o.type=='CURVE' and o.name.startswith('Toile'):
        folds.append((o,o.data.splines[0].points[0].co.x))
    elif o.type in ('CURVE','MESH'):
        coord=o.data.splines[0].points[0].co.x if o.type=='CURVE' else o.location.x
        cases.append((o,o.location.x,1 if coord>0 else -1))
lights=sorted([o for o in s.objects if o.type=='LIGHT'],key=lambda o:o.data.energy)
def ease(t):
    t=min(1,max(0,t))
    return t*t*(3-2*t)
focale,origine_x=c.data.lens,c.data.shift_x
def nom(n):return f'png-{n:02}'+('-titre' if n==1 and PLACE_TITRE else '')
def shot(n,i):
    u=i/(155 if n==1 else 35)
    if n==1:
        pull=ease((i-24)/54)
        width=OUVERTURE_MIN+4*min(i/36,1)+(OUVERTURE_MAX-14)*ease((i-35)/65)-5*ease((i-100)/55)
        angle=ANGLE_DEBUT+(ANGLE_FIN-ANGLE_DEBUT)*u
        dist=26+12*u+pull*(RECUL-38)
        z=3+23*u
        target=Vector((-8+8*pull, -6+6*pull,4-4*u))
    else:
        width=22-6*u
        angle=18-31*u
        dist=32-6*u
        z=17+4*u
        target=Vector((-7+18*u,-6,11+2*u))
        warm=lights[2]
        warm.location=(28-40*u,10-28*u,25)
        warm.rotation_euler=(-warm.location).to_track_quat('-Z','Y').to_euler()
        warm.data.color=(1,.35,.055)
        warm.data.energy=9000+70000*u**2
        lights[1].data.energy=11500
        lights[1].data.color=(.28,.45,1)
        lights[0].data.energy=2000
    bellows.scale.x=width/(2*half)
    for o,x0 in folds:o.location.x=x0*(bellows.scale.x-1)
    for o,x0,sign in cases:o.location.x=x0+sign*(width/2-half)
    a=m.radians(angle)
    c.location=Vector((target.x+dist*m.sin(a),target.y-dist*m.cos(a),z))
    c.rotation_euler=(target-c.location).to_track_quat('-Z','Y').to_euler()
    if n==1 and PLACE_TITRE:
        # On recule dans Blender : réduire l’image au montage la couperait net sur les bords.
        recul=ease((i-36)/34)
        c.data.lens=focale*(1-(584/1920)*recul)
        c.data.shift_x=origine_x-364/1920*recul
    folder=d/nom(n)
    folder.mkdir(exist_ok=True)
    s.render.filepath=str(folder/f'{i:04}.png')
    start=time.monotonic()
    b.ops.render.render(write_still=True)
    print('TEMPS',n,i,round(time.monotonic()-start,3),flush=True)
if "--solo" in sys.argv:
    for i in [0,18,35]+[j for j in range(36) if j not in (0,18,35)]:shot(7,i)
elif "--test" in sys.argv:shot(1,63)
else:
    original_lights=[(o,o.location.copy(),o.rotation_euler.copy(),o.data.energy,tuple(o.data.color)) for o in lights]
    for n,count in [(7,36),(1,156)]:
        for obj,pos,rot,power,color in original_lights:obj.location=pos;obj.rotation_euler=rot;obj.data.energy=power;obj.data.color=color
        for i in ([0,18,35]+[j for j in range(count) if j not in (0,18,35)] if n==7 else range(count)):
            if not (d/nom(n)/f'{i:04}.png').exists():shot(n,i)
