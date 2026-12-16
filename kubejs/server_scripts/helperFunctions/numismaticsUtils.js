/**
 * Returns the numismatics bank account attached to the given bankcard item.
 * @param {Internal.ItemStack} itemStack
 * @returns {Internal.BankAccount}
 */
function getAccountOfCardItem(itemStack) {
    if (!itemStack.nbt || itemStack.nbt['AccountID'] == null) return

    let accountUUID = $NbtUtils.loadUUID(itemStack.nbt['AccountID'])
    let account = global.GLOBAL_BANK.getAccount(accountUUID)
    return account
}

/**
 * Returns the bank account for the given player.
 * 
 * If the player has a bank card equipped, it will instead get that account.
 * 
 * ONLY works for online players.
 * @param {Internal.Player} player - A players reference
 * @returns {Internal.BankAccount}
 */
function getNumismaticAccount(player) {
    // Get the bank account for the players reference
    let account = global.GLOBAL_BANK["getAccount(net.minecraft.world.entity.player.Player)"](player)

    // Check if the player has a bank card equipped in curios slots, if they do, use that account instead of theirs.
    $CuriosApi.getCuriosInventory(player).ifPresent(inventory => {
        for (let curio of inventory.getEquippedCurios().allItems) {
            if (new RegExp(/numismatics:.*card$/).test(curio.id)) {
                account = getAccountOfCardItem(curio)
                break
            }
        }
    })
    return account
}