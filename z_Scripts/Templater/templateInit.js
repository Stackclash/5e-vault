/**
 * Shared template initialization module for Templater templates.
 * Extracts common boilerplate: plugin validation, config loading, modal form handling.
 *
 * Usage in a Templater template:
 *   const init = tp.user.templateInit()
 *   const { dataview, modalForm, config, path } = init.getPlugins(tp, ['preps', 'parties'])
 *   const data = await init.openForm(modalForm, { title: "Setup", fields: [...] })
 *   await init.moveFile(tp, config.locations.preps, data.name)
 */

/**
 * Validates that required Obsidian plugins are loaded and returns them.
 * @param {object} tp - Templater object
 * @param {string[]} requiredConfigPaths - Config location keys to validate (e.g., ['preps', 'parties'])
 * @param {object} [options] - Options
 * @param {boolean} [options.requireModalForms=true] - Whether to require Modal Forms plugin
 * @returns {{ dataview: object, modalForm: object|null, config: object, path: object }}
 */
function getPlugins(tp, requiredConfigPaths = [], options = {}) {
    const { requireModalForms = true } = options
    const path = require('path')

    if (tp.config.run_mode !== 0) {
        throw new Error('This template can only be used to create new files.')
    }

    const dataview = app.plugins.getPlugin("dataview")
    if (!dataview || !dataview.api) {
        throw new Error('Dataview plugin is not available')
    }

    let modalForm = null
    if (requireModalForms) {
        modalForm = app.plugins.getPlugin('modalforms')
        if (!modalForm || !modalForm.api) {
            throw new Error('Modal Forms plugin is not available')
        }
    }

    const config = dataview.api.page('Configuration')
    if (!config || !config.locations) {
        throw new Error('Configuration for file locations is not set up correctly')
    }

    for (const key of requiredConfigPaths) {
        if (!config.locations[key]) {
            throw new Error(`Configuration for file locations is not set up correctly (missing: ${key})`)
        }
    }

    return {
        dataview: dataview.api,
        modalForm: modalForm ? modalForm.api : null,
        config,
        path
    }
}

/**
 * Opens a modal form and returns the submitted data. Throws if cancelled.
 * @param {object} modalFormApi - The Modal Forms API object
 * @param {object} formConfig - Form configuration (title, fields, etc.)
 * @returns {Promise<object>} - The form data
 */
async function openForm(modalFormApi, formConfig, options) {
    const result = await modalFormApi.openForm(formConfig, options)

    if (result.status === 'cancelled') {
        throw new Error('Modal was Cancelled')
    }

    return result.getData()
}

/**
 * Moves the current template file to the target location.
 * @param {object} tp - Templater object
 * @param {string} basePath - Base directory path
 * @param {string} fileName - Target file name
 */
async function moveFile(tp, basePath, fileName) {
    const path = require('path')
    // Folders approved in Configuration may not exist yet (git does not track empty folders).
    if (!app.vault.getAbstractFileByPath(basePath)) await app.vault.createFolder(basePath)
    await tp.file.move(
        path.posix.join(basePath, fileName),
        tp.file.find_tfile(tp.file.title)
    )
}

/**
 * Session context for the journal and prep templates. A party can run through several campaigns;
 * a journal's campaign is its folder under locations.journals, and session numbers restart per campaign.
 * partyLatest is the party's newest journal by play date in any campaign (in-world date and level carry
 * over from it); campaignLatest is the campaign's highest-numbered journal, and the next number follows it.
 * @param {object} dataview - Dataview API
 * @param {object} config - Configuration page
 * @param {string} campaignPath - Path of the chosen campaign note
 * @returns {{ campaign: object, party: object, partyLatest: object|null, campaignLatest: object|null, nextNumber: number }}
 */
function sessionContext(dataview, config, campaignPath) {
    const campaign = dataview.page(campaignPath)
    if (!campaign) throw new Error(`Campaign not found: ${campaignPath}`)
    const party = dataview.page(campaign.party?.path ?? '')
    if (!party) throw new Error(`Campaign ${campaign.file.name} has no party`)
    const folder = `${String(config.locations.journals).replace(/\/+$/, '')}/${campaign.file.name}/`
    const journals = dataview.pages('#session-journal')
        .where(j => j.party?.path === party.file.path && j.session_number != null)
        .array()
    const playedAt = j => j.date?.toMillis?.() ?? (Date.parse(String(j.date ?? '')) || 0)
    const partyLatest = [...journals].sort((a, b) => playedAt(b) - playedAt(a) || Number(b.session_number) - Number(a.session_number))[0] ?? null
    const campaignLatest = journals.filter(j => j.file.path.startsWith(folder))
        .sort((a, b) => Number(b.session_number) - Number(a.session_number))[0] ?? null
    return { campaign, party, partyLatest, campaignLatest, nextNumber: campaignLatest ? Number(campaignLatest.session_number) + 1 : 0 }
}

/**
 * Asks before filing into a campaign whose status is finished. Throws if the DM cancels.
 * @param {object} tp - Templater object
 * @param {object} campaign - Campaign page
 */
async function confirmIfFinished(tp, campaign) {
    if (campaign.status !== 'finished') return
    const ok = await tp.system.suggester([`File it in ${campaign.file.name} anyway`, 'Cancel'], [true, false], false, `${campaign.file.name} is finished`)
    if (!ok) throw new Error('Cancelled: campaign is finished')
}

/** Campaign notes for a select field, and the active campaign's path as its default. */
function campaignChoices(dataview, config) {
    const pages = dataview.pages(`"${config.locations.campaigns}"`).where(p => p.file.tags?.includes('#campaign'))
        .sort(p => p.file.name, 'asc').array()
    return { pages, active: dataview.page(config.active_campaign?.path ?? '')?.file.path ?? '' }
}

/**
 * Rolls an NPC's appearance, voice, personality, and bond from the NPC Generator tables
 * (5. Mechanics/Tables/Npc *) with the Dice Roller API (T7 passed 2026-11-28). Returns the fields to
 * merge into the form data, or {} with a notice when Dice Roller is unavailable.
 * @param {string} sourcePath - Path of the note being created (Dice Roller's source)
 */
async function rollNpcTraits(sourcePath) {
    const api = window.DiceRoller
    if (!api) {
        const { Notice } = require("obsidian")
        new Notice("Dice Roller is not available; NPC traits were not rolled.", 5000)
        return {}
    }
    const roll = async table => {
        const roller = await api.getRoller(table, sourcePath)
        await roller.roll()
        return String(roller.result ?? "").trim()
    }
    const [appearance, voice, talent, high, low, bond] = await Promise.all([
        "[[Npc Appearance#^npc-appearance]]", "[[Npc Mannerisms#^npc-mannerisms]]", "[[Npc Talents#^npc-talents]]",
        "[[Npc Abilities#^npc-abilities]]", "[[Npc Low Abilities#^npc-low-abilities]]", "[[Npc Bonds#^npc-bonds]]"
    ].map(roll))
    // The Bonds table's "Roll twice, ignoring result of 10" row: roll two bonds that aren't that row.
    let bonds = [bond]
    if (/^roll twice/i.test(bond)) {
        bonds = []
        while (bonds.length < 2) {
            const b = await roll("[[Npc Bonds#^npc-bonds]]")
            if (!/^roll twice/i.test(b) && !bonds.includes(b)) bonds.push(b)
        }
    }
    return { appearance, voice, personality: `${talent}. Strong: ${high}. Weak: ${low}.`, bond: bonds.join("; ") }
}

module.exports = function() { return { getPlugins, openForm, moveFile, sessionContext, confirmIfFinished, campaignChoices, rollNpcTraits } }
