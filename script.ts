import * as rm from "https://deno.land/x/remapper@4.1.0/src/mod.ts"
import * as bundleInfo from './bundleinfo.json' with { type: 'json' }

const pipeline = await rm.createPipeline({ bundleInfo })

const bundle = rm.loadBundle(bundleInfo)
const materials = bundle.materials
const prefabs = bundle.prefabs

// ----------- { SCRIPT } -----------

async function doMap(file: rm.DIFFICULTY_NAME) {
    const map = await rm.readDifficultyV3(pipeline, file)
//Requirements
map.require(rm.MODS.CHROMA)
map.require(rm.MODS.NOODLE_EXTENSIONS)
map.require(rm.MODS.VIVIFY)

//Vivify
prefabs['sphere'].instantiate(map, {
    track: 'Shrek',
    position: [3, 2, 8]
})
prefabs['sphere'].instantiate(map, {
    track: 'Shrek',
    position: [-3, 2, 8]
})
rm.animateTrack(map, {
    beat: 0,
    duration: 50,
    track: 'Shrek',
    animation: {
        rotation: [
            [0, 0, 0, 0],
            [0, 180, 0, 0.2],
            [0, 360, 0, 0.4],
            [0, 0, 0, 0.4],
            [0, 180, 0, 0.6],
            [0, 360, 0, 0.8],
            [0, 0, 0, 0.8],
            [0, 180, 0, 1]
        ]
    }
})
prefabs['a345'].instantiate(map, {
    scale: [0.1, 0.1, 0.1],
    rotation: [0, 180, 0],
    track: 'Plane',
    beat: 9,
    position: [0, 4, -100]
})
rm.animateTrack(map, {
    beat:9,
    duration: 40,
    track: 'Plane',
    animation: {
        position: [
            [0, 4, -100, 0],
            [0, -2, 200, 1]
        ]
    }
})
prefabs['city'].instantiate(map, {
    scale: [400, 400, 400],
    track: 'City',
    beat: 15,
    position: [10.5, -50, 9,],
    rotation: [-90, 180, 0]
})
rm.animateTrack(map, {
    beat: 15,
    duration: 20,
    track: 'City',
    animation: {
        position: [
            [10.5, -50, 9, 0],
            [10.5, -1, 9, 1]
        ]
    }
})

}

await Promise.all([
    doMap('ExpertPlusStandard'),
    doMap('ExpertStandard'),
    doMap('HardStandard'),
    doMap('NormalStandard'),
    doMap('EasyStandard'),
    doMap('ExpertPlusOneSaber'),
    doMap('ExpertOneSaber'),
    doMap('HardOneSaber'),
    doMap('NormalOneSaber'),
    doMap('EasyOneSaber'),
    doMap('ExpertPlusLegacy'),
    doMap('ExpertLegacy'),
    doMap('HardLegacy'),
    doMap('NormalLegacy'),
    doMap('EasyLegacy'),
    doMap('ExpertPlusNoArrows'),
    doMap('ExpertNoArrows'),
    doMap('HardNoArrows'),
    doMap('NormalNoArrows'),
    doMap('EasyNoArrows'),
    doMap('ExpertPlus360Degree'),
    doMap('Expert360Degree'),
    doMap('Hard360Degree'),
    doMap('Normal360Degree'),
    doMap('Easy360Degree'),
    doMap('ExpertPlus90Degree'),
    doMap('Expert90Degree'),
    doMap('Hard90Degree'),
    doMap('Normal90Degree'),
    doMap('Easy90Degree'),
    doMap('ExpertPlusLightshow'),
    doMap('ExpertLightshow'),
    doMap('HardLightshow'),
    doMap('NormalLightshow'),
    doMap('EasyLightshow'),
    doMap('ExpertPlusLawless'),
    doMap('ExpertLawless'),
    doMap('HardLawless'),
    doMap('NormalLawless'),
    doMap('EasyLawless')
])

// ----------- { OUTPUT } -----------

pipeline.export({
    outputDirectory: '../OutputMaps'
})
