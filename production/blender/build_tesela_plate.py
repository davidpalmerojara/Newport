"""Build an image relief from actual samples of the Mara Vey lighting plate."""
import json
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'production/blender/renders'
samples = json.loads((OUT / 'mara-samples.json').read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def linear(srgb):
    return ((srgb / 255 + .055) / 1.055) ** 2.4 if srgb > 10 else srgb / 3294.6


def material(name, rgb, metal=.12):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    shader = material.node_tree.nodes.get('Principled BSDF')
    color = tuple(linear(channel) * .85 for channel in rgb)
    shader.inputs['Base Color'].default_value = (*color,1)
    material.diffuse_color = (*color,1)
    shader.inputs['Metallic'].default_value = metal
    shader.inputs['Roughness'].default_value = .54
    noise = material.node_tree.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 57
    bump = material.node_tree.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .12
    bump.inputs['Distance'].default_value = .023
    material.node_tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
    material.node_tree.links.new(bump.outputs[0],shader.inputs['Normal'])
    return material


def mesh(name, bevel):
    bpy.ops.mesh.primitive_cube_add(size=1)
    ob = bpy.context.object
    mod = ob.modifiers.new('Machined edge', 'BEVEL')
    mod.width = bevel
    mod.segments = 2
    bpy.ops.object.modifier_apply(modifier=mod.name)
    data = ob.data
    data.name = name
    bpy.data.objects.remove(ob,do_unlink=True)
    return data


frame = mesh('Punched plate support', .009)
frame.materials.append(material('Graphite backing', (38, 35, 45)))
trim = frame.copy()
trim.materials.clear()
trim.materials.append(material('Peach edge', (198,146,130), .58))


def block(geometry, name, location, dimensions):
    obj = bpy.data.objects.new(name, geometry)
    scene.collection.objects.link(obj)
    obj.location = location
    obj.scale = dimensions
    return obj


cols, rows = samples['cols'], samples['rows']
pitch = .245
width, height = cols*pitch, rows*pitch
block(frame, 'Matte mounting plate', (0,.32,0), (width+.64,.36,height+.64))
block(trim, 'Edge band', (0,.07,0), (width+.36,.105,height+.36))
block(frame, 'Image bed', (0,-.003,0), (width+.30,.085,height+.30))
tile = mesh('Ceramic sample', .045)
tiles = {}
for index, (r,g,b,coverage) in enumerate(samples['cells']):
    rgb = (r,g,b)
    if rgb not in tiles:
        geom = tile.copy()
        geom.materials.clear()
        geom.materials.append(material('Sample ' + str(rgb),rgb))
        tiles[rgb] = geom
    x, row = index % cols, index // cols
    depth = .070 + coverage * .205
    x = (x - (cols-1)/2) * pitch
    z = ((rows-1)/2 - row) * pitch
    block(tiles[rgb],f'Image cell {index+1:03d}',(x,-.045-depth/2,z),(.228,depth,.228))


def look(obj, point):
    obj.rotation_euler = (Vector(point)-obj.location).to_track_quat('-Z', 'Y').to_euler()


for name, position, power, size, c in [
    ('Softbox',(-5,-8,10),2900,8,(1,.96,.93)),
    ('Panel fill',(6,-6,1),1250,6,(.88,.87,1)),
    ('Edge', (1,5,7),2400,4,(1,.86,.80)),
]:
    data=bpy.data.lights.new(name,'AREA')
    data.energy=power
    data.size=size
    data.color=c
    ob=bpy.data.objects.new(name,data)
    scene.collection.objects.link(ob)
    ob.location=position
    look(ob, (0,0,0))
cam=bpy.data.objects.new('Archive camera',bpy.data.cameras.new('Archive camera'))
scene.collection.objects.link(cam)
scene.camera=cam
cam.data.type='ORTHO'
cam.data.ortho_scale=11
cam.location=(3,-20,4.0)
look(cam,(0,0,0))
scene.world=bpy.data.worlds.new('Gallery light')
scene.world.color=(.18,.18,.18)
scene.render.engine='CYCLES'
scene.cycles.samples=16
scene.cycles.use_denoising=True
scene.render.resolution_x=1440
scene.render.resolution_y=1200
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.render.film_transparent=True
scene.view_settings.view_transform='AgX'
scene.render.filepath='//renders/tesela-plate.png'
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'production/blender/tesela-image-plate.blend'))
bpy.ops.render.render(write_still=True)
