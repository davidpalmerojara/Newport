"""Build the two portfolio sculptures and their shared transformation in Blender."""

import math
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
RENDERS = ROOT / 'production/blender/renders'
ASSETS = ROOT / 'assets/cinema'
RENDERS.mkdir(parents=True, exist_ok=True)
ASSETS.mkdir(parents=True, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.frame_start = 1
scene.frame_end = 81
scene.render.fps = 24


def material(name, color, metal, roughness):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Metallic'].default_value = metal
    shader.inputs['Roughness'].default_value = roughness
    return mat


def give_stone_grain(mat):
    nodes = mat.node_tree.nodes
    shader = nodes.get('Principled BSDF')
    texture = nodes.new('ShaderNodeTexNoise')
    texture.inputs['Scale'].default_value = 23
    texture.inputs['Detail'].default_value = 3
    bump = nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = .22
    bump.inputs['Distance'].default_value = .075
    mat.node_tree.links.new(texture.outputs['Fac'], bump.inputs['Height'])
    mat.node_tree.links.new(bump.outputs['Normal'], shader.inputs['Normal'])


materials = [
    material('Basalt', (0.086, 0.100, 0.092), .12, .58),
    material('Slate', (.155, .173, .149), .16, .47),
    material('Limestone', (.44, .422, .349), .06, .51),
    material('Bronze', (.395, .207, .095), .47, .37),
    material('Warm limestone', (.63, .54, .39), .08, .42),
]

# Reuse one bevel mesh per finish. Each block is a separate object so it travels
# from its position in the arch to a known cell in the final image.
bpy.ops.mesh.primitive_cube_add(size=1)
prototype = bpy.context.object
bevel = prototype.modifiers.new('Cut edges', 'BEVEL')
bevel.width = .047
bevel.segments = 3
bpy.ops.object.modifier_apply(modifier=bevel.name)
mesh = prototype.data
bpy.ops.object.modifier_add(type='WEIGHTED_NORMAL')
bpy.ops.object.modifier_apply(modifier='WeightedNormal')
blanks = []
for finish in materials:
    tile_mesh = mesh.copy()
    tile_mesh.name = finish.name + ' tile'
    tile_mesh.materials.append(finish)
    blanks.append(tile_mesh)
bpy.data.objects.remove(prototype, do_unlink=True)

starts = []
# The ring is cut into voussoirs. The sides and steps are separate blocks.
for segment in range(15):
    angle = math.pi * (segment + .5) / 15
    starts.append(((2.12 * math.cos(angle), 0, .80 + 2.12 * math.sin(angle)),
                   (.43, .72, .59), (0, math.pi / 2 - angle, 0)))
for side in (-1, 1):
    for row in range(5):
        starts.append(((side * (2.13 + .025 * (4 - row)), 0, -1.76 + .568 * row),
                       (.64 + .025 * (4 - row), .78, .53), (0, side * .02 * math.sin(row), 0)))
    for row in range(3):
        starts.append(((side * 2.61, .64, -1.77 + .52 * row), (.55, .65, .48), (0, side * .06, 0)))
for row in range(3):
    for column in range(8):
        starts.append((((column - 3.5) * .65, -.88 + row * .52, -2.01 + row * .065),
                       (.635, .50, .24), (0, 0, .014 * math.sin(column + row))))
starts.append(((0, .20, -1.68), (2.8, .45, .30), (0, 0, 0)))

# The panel is a relief image, with the bronze arc crossing eight columns.
pattern = (
    '00001100',
    '00012210',
    '00123321',
    '01234431',
    '12343320',
    '23432100',
    '33210000',
)
destinations = []
for row, line in enumerate(pattern):
    for column, ink in enumerate(line):
        destinations.append((column, row, int(ink)))
# Send blocks across the gap in overlapping bands. This permutation brings
# the crown down across the center and sends the stone steps out to the edges.
destinations.sort(key=lambda item: (item[1] + math.sin(item[0] * 1.26) * 1.42, item[0]))

for index, ((start, size, rotation), (col, row, ink)) in enumerate(zip(starts, destinations, strict=True)):
    tile = bpy.data.objects.new(f'Tile {index + 1:02d}', blanks[ink])
    scene.collection.objects.link(tile)
    target_x = (col - 3.5) * .66
    target_z = (3 - row) * .66 + .36
    target_y = .12 - ink * .078
    exit_side = -1 if target_x < 0 else 1
    release = 8 + (index % 7) * 2
    land = 61 + (row + col) % 6 * 2
    frames = (
        (1, start, size, rotation),
        (release, start, size, rotation),
        (31 + index % 5, (start[0] * 1.22 + exit_side * .18, start[1] - .7,
                         start[2] + .28 + .48 * math.cos(index)),
         tuple(value * .94 for value in size), (.16 * math.sin(index), rotation[1] - .35, .34 * exit_side)),
        (45 + index % 6, (target_x * 1.24, target_y - .83, target_z + .25),
         (.61, .33, .61), (.1 * exit_side, .21 * exit_side, .22 * exit_side)),
        (land, (target_x, target_y, target_z), (.628, .27 + ink * .045, .628), (0, 0, 0)),
        (81, (target_x, target_y, target_z), (.628, .27 + ink * .045, .628), (0, 0, 0)),
    )
    for frame, location, scale, euler in frames:
        tile.location = location
        tile.scale = scale
        tile.rotation_euler = euler
        for channel in ('location', 'scale', 'rotation_euler'):
            tile.keyframe_insert(data_path=channel, frame=frame)
    bpy.context.view_layer.objects.active = tile
    tile.select_set(True)

scene.frame_set(1)
bpy.ops.export_scene.gltf(
    filepath=str(ASSETS / 'arch-to-tesela.glb'), export_format='GLB', use_selection=True,
    export_animation_mode='SCENE', export_frame_range=True, export_anim_single_armature=False,
)
for finish in materials:
    give_stone_grain(finish)

def point_at(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat('-Z', 'Y').to_euler()


def area(name, color, power, size, position):
    data = bpy.data.lights.new(name, 'AREA')
    data.color = color
    data.energy = power
    data.shape = 'DISK'
    data.size = size
    light = bpy.data.objects.new(name, data)
    scene.collection.objects.link(light)
    light.location = position
    point_at(light, (0, 0, .4))


area('Warm key', (1, .86, .69), 1450, 4, (-4, -5, 7))
area('Soft fill', (.67, .77, .80), 470, 7, (3, -4, 3))
area('Bronze rim', (1, .65, .38), 2250, 3.2, (3, 2, 5))
scene.world = bpy.data.worlds.new('Gallery')
scene.world.color = (.20, .20, .20)
camera = bpy.data.objects.new('Orthographic camera', bpy.data.cameras.new('Gallery'))
scene.collection.objects.link(camera)
scene.camera = camera
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 8.1
camera.location = (5, -18, 6)
point_at(camera, (0, 0, .48))
camera.keyframe_insert(data_path='location', frame=1)
camera.keyframe_insert(data_path='rotation_euler', frame=1)
camera.location = (3.2, -18, 4.0)
point_at(camera, (0, 0, .38))
camera.keyframe_insert(data_path='location', frame=81)
camera.keyframe_insert(data_path='rotation_euler', frame=81)

scene.render.engine = 'CYCLES'
scene.cycles.samples = 20
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = 1250
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.film_transparent = True
scene.view_settings.view_transform = 'AgX'
scene.render.filepath = '//renders/arch-to-tesela.png'
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT / 'production/blender/arch-to-tesela.blend'))
for frame, name in ((1, 'arch'), (81, 'tesela')):
    scene.frame_set(frame)
    scene.render.filepath = str(RENDERS / f'{name}.png')
    bpy.ops.render.render(write_still=True)
