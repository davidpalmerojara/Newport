"""The actual Mara Vey character and ruins, lit for the portfolio."""
import math
import shutil
import sys
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
MODELS = ROOT / '.research/plataformgame/public/assets/models'
OUT = ROOT / 'production/blender/renders'
OUT.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def surface(name, color, roughness, texture=None, strength=.18):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color, 1)
    bsdf.inputs['Roughness'].default_value = roughness
    if texture:
        vertex = nodes.new('ShaderNodeVertexColor')
        vertex.layer_name = texture
        tint = nodes.new('ShaderNodeMixRGB')
        tint.blend_type = 'MULTIPLY'
        tint.inputs[0].default_value = 1
        tint.inputs[2].default_value = (*color, 1)
        links.new(vertex.outputs['Color'], tint.inputs[1])
        links.new(tint.outputs[0], bsdf.inputs['Base Color'])
    noise = nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 26
    noise.inputs['Detail'].default_value = 4
    bump = nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = strength
    bump.inputs['Distance'].default_value = .085
    links.new(noise.outputs['Fac'], bump.inputs['Height'])
    links.new(bump.outputs[0], bsdf.inputs['Normal'])
    return mat


def import_asset(name, position, scale, angle=0, tone=(1, 1, 1), roughness=.73):
    previous = set(scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(MODELS / (name + '.glb')))
    group = set(scene.objects) - previous
    root = bpy.data.objects.new(name, None)
    scene.collection.objects.link(root)
    for obj in group:
        if not obj.parent:
            obj.parent = root
        if obj.type != 'MESH':
            continue
        color = obj.data.color_attributes[0].name if obj.data.color_attributes else None
        if 'Glow' in obj.name:
            glow = surface('Glyph · traces of jade', (.076, .28, .17), .32)
            shader = glow.node_tree.nodes.get('Principled BSDF')
            shader.inputs['Emission Color'].default_value = (.15, .55, .26, 1)
            shader.inputs['Emission Strength'].default_value = .38
            material = glow
        else:
            material = surface(name + ' · ' + obj.name, tone, roughness, color,
                               .05 if name in ('fern', 'hero') else .22)
        obj.data.materials.clear()
        obj.data.materials.append(material)
    root.location = position
    root.scale = (scale,) * 3
    root.rotation_euler.z = angle
    return root, group


def tesela_glaze(group):
    def linear(hex_value):
        srgb = int(hex_value, 16) / 255
        return ((srgb + .055) / 1.055) ** 2.4

    # Strengthen both pigments before AgX and the softbox mute their chroma.
    peach = tuple(map(linear, ('ec', '96', '73')))
    lilac = tuple(map(linear, ('a0', '81', 'ef')))
    for obj in group:
        if obj.type != 'MESH':
            continue
        nodes = obj.active_material.node_tree.nodes
        links = obj.active_material.node_tree.links
        shader = nodes.get('Principled BSDF')
        base = shader.inputs['Base Color']
        glaze = nodes.new('ShaderNodeMixRGB')
        glaze.label = 'Tesela · glazed stone'
        glaze.inputs[1].default_value = base.default_value
        if base.is_linked:
            links.new(base.links[0].from_socket, glaze.inputs[1])
        links.new(glaze.outputs[0], base)
        coords = nodes.new('ShaderNodeNewGeometry')
        horizontal = nodes.new('ShaderNodeSeparateXYZ')
        span = nodes.new('ShaderNodeMapRange')
        span.inputs['From Min'].default_value = -2.1
        span.inputs['From Max'].default_value = 2.1
        colors = nodes.new('ShaderNodeValToRGB')
        colors.color_ramp.elements[0].color = (*peach, 1)
        colors.color_ramp.elements[1].color = (*lilac, 1)
        links.new(coords.outputs['Position'], horizontal.inputs[0])
        links.new(horizontal.outputs['X'], span.inputs['Value'])
        links.new(span.outputs[0], colors.inputs[0])
        links.new(colors.outputs[0], glaze.inputs[2])
        for frame, blend in ((1, 0), (45, 0), (90, 1)):
            glaze.inputs[0].default_value = blend
            glaze.inputs[0].keyframe_insert(data_path='default_value', frame=frame)
        if 'Glow' in obj.name:
            emission = shader.inputs['Emission Color']
            emission.keyframe_insert(data_path='default_value', frame=1)
            emission.keyframe_insert(data_path='default_value', frame=45)
            emission.default_value = (*lilac, 1)
            emission.keyframe_insert(data_path='default_value', frame=90)


# The meshes retain the game's carved ornament, vegetation and character rig.
_, arch = import_asset('ruin_arch', (0, .05, .05), .84, .08, (.393, .46, .38))
tesela_glaze(arch)
import_asset('ruin_pillar_a', (-3.65, 1.12, -.18), .60, .37, (.35, .42, .36))
import_asset('ruin_pillar_b', (3.85, 1.45, -.19), .65, .55, (.38, .43, .35))
import_asset('temple_stepped', (.45, 3.80, -.31), .22, -.18, (.205, .265, .21))
for x, y, s, a in [(-3.08,-.68,1.36,.65),(-2.7,1.2,1.1,1.4),(3.05,-.52,1.6,0),(3.65,1.1,1.53,1.9),(.9,1.45,.85,1.25)]:
    import_asset('fern', (x, y, -.15), s, a, (.30, .49, .31))

hero_root, mara = import_asset('hero', (-.78, -2.15, -.10), 1.24, -.14, (1, 1, 1), .55)
for obj in mara:
    if obj.type != 'ARMATURE':
        continue
    # The shipped model carries its rig. Rotate along the local axis that
    # lowers the extremity furthest toward the ground for a relaxed stance.
    for bone in obj.pose.bones:
        short = bone.name.casefold()
        if 'upperarm' not in short:
            continue
        from mathutils import Quaternion
        obj.rotation_mode = 'XYZ'
        bone.rotation_mode = 'QUATERNION'
        child = next(iter(bone.children), None)
        if child is None:
            continue
        options = [Quaternion(axis, math.radians(50) * side)
                   for axis in [(1, 0, 0), (0, 1, 0), (0, 0, 1)] for side in (-1, 1)]
        def endpoint(rotation):
            bone.rotation_quaternion = rotation
            bpy.context.view_layer.update()
            return (obj.matrix_world @ child.tail).z
        bone.rotation_quaternion = min(options, key=endpoint)
    bpy.context.view_layer.update()


rock = surface('Dark limestone', (.027, .039, .033), .85, strength=.28)
for x, y, width, depth in [(0, .45, 8.5, 4.3), (.3, -.85, 7.2, 2.95), (-.1, -1.58, 6.1, 2.40)]:
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x,y,-.26 - (.45-y)*.037))
    ob = bpy.context.object
    ob.name = 'Excavated bedrock'
    ob.scale = (width, depth, .29)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    mod = ob.modifiers.new('Chipped limestone edge','BEVEL')
    mod.width = .085
    mod.segments = 3
    ob.data.materials.append(rock)


def aim(obj, focus):
    obj.rotation_euler = (Vector(focus) - obj.location).to_track_quat('-Z', 'Y').to_euler()


def lamp(name, position, focus, size, color):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.size = size
    ld.color = color
    ob = bpy.data.objects.new(name, ld)
    scene.collection.objects.link(ob)
    ob.location = position
    aim(ob, focus)
    return ld


key = lamp('Window · warm', (-6, -5, 9), (0,0,2.7), 6, (1,.79,.56))
edge = lamp('Canopy · blue', (2.7,5,7.4), (0,-.8,2.5), 3.2, (.43,.66,1))
fill = lamp('Sky · soft', (6,-8,5.0), (0,0,2.5), 8, (.70,.89,.94))
scarf = lamp('Practical · floor', (-.5,-3,2.2), (-.6,-1.7,2), 1.5, (1,.75,.44))
world = bpy.data.worlds.new('Night canopy')
world.color = (.048,.052,.056)
scene.world = world
camera = bpy.data.objects.new('Plate camera', bpy.data.cameras.new('Plates'))
scene.collection.objects.link(camera)
scene.camera = camera
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 10.9
camera.location = (8.6,-20,7.5)
aim(camera, (0,.22,2.37))
for frame in (1,45,46):
    camera.keyframe_insert(data_path='location',frame=frame)
    camera.keyframe_insert(data_path='rotation_euler',frame=frame)
camera.location = (-5.1,-20.8,8.6)
aim(camera, (0,.22,2.37))
camera.keyframe_insert(data_path='location',frame=90)
camera.keyframe_insert(data_path='rotation_euler',frame=90)

scene.render.engine = 'CYCLES'
scene.cycles.samples = 24
scene.cycles.use_denoising = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.resolution_x = 1440
scene.render.resolution_y = 1200
scene.render.film_transparent = True
scene.view_settings.view_transform = 'AgX'

night = (980, 3500, 480, 70)
dusk = (3400, 900, 1800, 170)
clay = surface('Survey · chalk', (.47,.45,.40), .89, strength=.075)
for frame, energies in ((1,dusk),(45,night),(46,night),(90,(2200,1750,1650,140))):
    for light,power in zip((key,edge,fill,scarf),energies):
        light.energy = power
        light.keyframe_insert(data_path='energy',frame=frame)
for light, color in ((key, (1,.93,.88)), (edge, (.80,.80,1)), (fill, (.91,.90,1))):
    for frame in (1,45,46):
        light.keyframe_insert(data_path='color',frame=frame)
    light.color = color
    light.keyframe_insert(data_path='color',frame=90)
# The first pose of the web shot uses the same tread in Blender coordinates.
for frame in (1,45,90):
    hero_root.keyframe_insert(data_path='location',frame=frame)
    hero_root.keyframe_insert(data_path='rotation_euler',frame=frame)
hero_root.location = (.28, 2.18, .673)
hero_root.rotation_euler.z = -.24
hero_root.keyframe_insert(data_path='location',frame=46)
hero_root.keyframe_insert(data_path='rotation_euler',frame=46)
scene.frame_set(45)
scene.render.filepath = '//renders/mara-night.png'
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT / 'production/blender/mara-vey-plates.blend'))
stairs_only = '--stairs-only' in sys.argv
if not stairs_only:
    web = ROOT / 'assets/plates'
    bpy.ops.object.select_all(action='DESELECT')
    for obj in scene.objects:
        if obj.type in {'MESH', 'EMPTY'} and obj not in mara and obj != hero_root:
            obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(web / 'mara-ruins.glb'), export_format='GLB',
                              use_selection=True, export_animations=False, export_vertex_color='ACTIVE')
    shutil.copyfile(MODELS / 'hero.glb', web / 'mara-character.glb')

frames = (('night',45),('dusk',1),('tesela',90),('clay',1),('stairs',46))
if stairs_only:
    frames = (('stairs',46),)
elif '--orbit-only' in sys.argv:
    frames = (('tesela',90),)
for name, frame in frames:
    scene.frame_set(frame)
    if name == 'clay':
        scene.view_layers[0].material_override = clay
    if name == 'stairs':
        scene.view_layers[0].material_override = None
    scene.render.filepath = str(OUT / f'mara-{name}.png')
    bpy.ops.render.render(write_still=True)
