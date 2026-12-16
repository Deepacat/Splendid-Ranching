/**
 * Gets every completed slime quest of a player
 *
 * Used by "discordPresenceServer.js" to show a players slime collection on their status
 * @param {Internal.SimplePlayerEventJS} player
 */
function getSlimeCollectionData(player) {
    let collectedSlimes = []
    for (let [slime, slimeData] of Object.entries(slimeBaseDefinitions)) {
        let questId = slimeData.ftb_quests_completion_id

        let questObj = FTBQuests.getObject(player.level, questId)
        if (!questObj) { continue }

        let isCompleted = FTBQuests.getData(player).isCompleted(questObj)
        if (isCompleted) { collectedSlimes.push(slime) }
    }

    return {
        collectedSlimeList: collectedSlimes,
        collectedTotal: collectedSlimes.length,
        allTotal: Object.keys(slimeBaseDefinitions).length
    }
}
