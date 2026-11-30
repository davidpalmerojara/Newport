"""Portfolio art: a fragment of Mara Vey's world becomes an image surface.
Run with Blender 5: blender --background --python production/blender/build_scene.py
Original Mara Vey meshes are embedded in the saved .blend; research clones are
only needed for the first generation. The .blend can render independently.
"""
import bpy, math, random, sys
from pathlib import Path
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'production/blender/renders'
OUT.mkdir(parents=True, exist_ok=True)
MODELS = ROOT / '.research/plataformgame/public/assets/models'
random.seed(42)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 40
scene.cycles.use_denoising = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.film_transparent = True
scene.view_settings.view_transform = 'AgX'
scene.world.color = (0.28, 0.28, 0.28)

def material(name, color, metallic=0, rough=.4, texture=False):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    p = m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*color,1)
    p.inputs['Metallic'].default_value = metallic
    p.inputs['Roughness'].default_value = rough
    if texture:
        n = m.node_tree.nodes.new('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value = 18
        n.inputs['Detail'].default_value = 3
        b = m.node_tree.nodes.new('ShaderNodeBump')
        b.inputs['Strength'].default_value = .17
        b.inputs['Distance'].default_value = .06
        m.node_tree.links.new(n.outputs['Fac'], b.inputs['Height'])
        m.node_tree.links.new(b.outputs['Normal'], p.inputs['Normal'])
    return m

jade = material('Deep jade · glazed stone', (.055,.19,.13), .18,.26,True)
stone = material('Limestone · warm cut edge', (.48,.53,.42), .05,.5,True)
copper = material('Copper · transition into the image', (.58,.20,.085), .7,.25)
ink = material('Dark green · cut underside', (.018,.055,.04), .1,.45)
leaf = material('Botanical green', (.055,.22,.115), 0,.42)

def block(name, location, scale, mat, bevel=.035):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    ob = bpy.context.object
    ob.name = name
    ob.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.materials.append(mat)
    if bevel:
        mod = ob.modifiers.new('Soft cut edge', 'BEVEL')
        mod.width = bevel
        mod.segments = 3
        ob.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    return ob

def import_model(name, location, scale=1, rotation=0, mat=None):
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(MODELS / (name+'.glb')))
    obs = set(bpy.context.scene.objects)-before
    bpy.ops.object.empty_add(location=location)
    parent=bpy.context.object
    parent.name='Mara Vey · '+name
    for ob in obs:
        if ob.parent is None: ob.parent=parent
        if mat and ob.type=='MESH':
            ob.data.materials.clear()
            ob.data.materials.append(mat)
    parent.scale=(scale,)*3
    parent.rotation_euler.z=rotation
    return parent

# A cut section of a level. Each tile belongs to the same floor, not a cloud
# of unrelated particles. The right edge lifts away into a flat image plane.
tiles=[]
for row in range(11):
    for col in range(12):
        x=(col-5.5)*.68
        y=(row-5)*.68
        if (x/4.5)**2+(y/4.25)**2>1.25: continue
        spread=max(0,(col-7)/4)
        z=-.15 + .48*spread**1.5 + .055*math.sin(row*.8+col*.3)
        xx=x+spread**2*.7
        if col>8 and random.random()<.15: continue
        mat=copper if (col>8 and (row+col)%4==0) else (jade if (row+col)%5 else stone)
        ob=block('Image surface · %02d %02d'%(row,col),(xx,y,z),(.635,.635,.28+random.random()*.12),mat)
        ob.rotation_euler.y=-spread*.22
        if col>8: ob.rotation_euler.z=spread*.1*math.sin(row)
        tiles.append(ob)

# Genuine carved architecture from the game, lit and staged for this portfolio.
import_model('ruin_arch',(-.55,.7,.05),.72,0,jade)
import_model('temple_stepped',(-2,2.7,.05),.12,0,stone)
for loc,sc,rot in [((-3,-1,.1),1.25,.3),((-2.8,1.8,.1),1.6,1.1),((1.9,1.9,.1),1.4,-.3),((.8,-2.7,.1),.9,2.5)]:
    import_model('monstera',loc,sc,rot,leaf)
for i in range(10):
    x=random.uniform(-3,2.2); y=random.choice([-2.1,2.8])+random.uniform(-.35,.35)
    import_model('fern',(x,y,.15),random.uniform(.8,1.5),random.uniform(0,6.28),leaf)

# The portal's receding steps are copper, so the same material marks depth and
# the surface's fragmented edge. No emissive rings or neon borders.
for n in range(5):
    block('Copper threshold '+str(n),(-.35,-1.5+n*.42,.18+n*.10),(2.05,.4,.18),copper,.025)

def area(name, loc, energy, color, size, target):
    bpy.ops.object.light_add(type='AREA', location=loc)
    ob=bpy.context.object; ob.name=name
    ob.data.energy=energy; ob.data.color=color; ob.data.shape='DISK'; ob.data.size=size
    ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()

area('Key · large softbox',(-5,-7,12),1900,(1,.87,.69),7,(0,0,1))
area('Fill · cool daylight',(5,-1,7),1100,(.65,.88,.82),6,(0,0,1))
area('Rim · warm sun',(-2,7,8),2300,(1,.62,.32),4,(0,0,2))
bpy.ops.object.camera_add(location=(10,-16,12))
cam=bpy.context.object; cam.name='Portfolio · orthographic'
cam.rotation_euler=(Vector((0,.1,1.8))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO'; cam.data.ortho_scale=13.8
scene.camera=cam
scene.render.resolution_x=1500; scene.render.resolution_y=1500
scene.render.resolution_percentage=100
scene.render.filepath='//renders/world-to-image.png'
scene['art_direction']='A playable world unfolds into an image surface.'
scene['source']='Mara Vey meshes; user-authorized reuse. Staging and tile geometry generated for the portfolio.'
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'production/blender/world-to-image.blend'))
bpy.ops.render.render(write_still=True)
