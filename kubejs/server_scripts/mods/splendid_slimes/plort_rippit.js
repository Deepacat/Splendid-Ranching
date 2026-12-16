const rippitOutputs = JsonIO.read("kubejs/server_scripts/mods/splendid_slimes/rippitOutputs.jsonc")

ServerEvents.recipes(e => {
    e.remove({ type: 'splendid_slimes:plort_ripping' })

    // loop over all slimes
    for (const [slimeType, slimeData] of Object.entries(slimeBaseDefinitions)) {
        if (disabledSlimes.includes(slimeType)) continue
        let recipeData = rippitOutputs[slimeType]

        // put "none" in recipe entries in rippitOutputs.jsonc to skip them without logging warning below
        if (recipeData[0] == "none") continue

        // skip and log if slime type has no recipe data
        if (recipeData === undefined || recipeData.length === 0) {
            console.warn(`no rippit data for - "${slimeType}"`)
            continue
        }

        e.custom({
            "type": "splendid_slimes:plort_ripping",
            "ingredient": {
                "item": "splendid_slimes:plort",
                "nbt": { "plort": { "id": `splendid_slimes:${slimeType}` } }
            },
            "results": recipeData
        }).id(`kubejs:mods/splendid_slimes/rippit/generated/${slimeType}`)
    }

    // Manual recipes
    e.custom({
        "type": "splendid_slimes:plort_ripping",
        "ingredient": { "item": "splendid_slimes:plort", "nbt": { "plort": { id: "splendid_slimes:time" } } },
        "results": [
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:sharpness",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:knockback",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:fire_aspect",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:looting",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:sweeping",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:efficiency",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:unbreaking",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:fortune",lvl:1s}]}' },
            { "item": 'quark:ancient_tome', "count": 1, "weight": 10, "nbt": '{StoredEnchantments:[{id:"minecraft:power",lvl:1s}]}' }
        ]
    }).id(`kubejs:mods/splendid_slimes/rippit/time`)
})
