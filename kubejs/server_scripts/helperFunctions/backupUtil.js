/**
 * Saves a backup of a json file. It will overwrite the first one then copy down a chain to the rest, discarding the oldest backup file.
 * @param {String} filePath - The file path from minecrafts root. E.g. "kubejs/packDataBackups/resetValueDataBackup"
 * @param {Object} writeData - The JS object to save to the newest file
 * @param {Number} maxBackups - How many max backup files can exist. E.g. 5 would have the oldest file be "updateValueDataBackup-bak5.json"
 */
function writeAndBackupJson(filePath, writeData, maxBackups) {
    let existingCount = 0
    for (let i = 1; i <= maxBackups; i++) {
        if (JsonIO.read(`${filePath}-bak${i}.json`) != null) {
            existingCount = i
        }
    }
    for (let i = existingCount; i >= 1; i--) {
        if (i === maxBackups) { continue }
        JsonIO.write(`${filePath}-bak${i + 1}.json`, JsonIO.read(`${filePath}-bak${i}.json`))
    }
    console.log(`backing up ${filePath} to ${filePath}-bak1.json`)
    JsonIO.write(`${filePath}-bak1.json`, writeData)
}
