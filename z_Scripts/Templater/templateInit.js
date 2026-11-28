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
 * a journal's campaign is its folder under locations.journals, and session numbers continue across
 * all of the party's campaigns.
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
        .sort(j => Number(j.session_number), 'desc').array()
    const partyLatest = journals[0] ?? null
    const campaignLatest = journals.find(j => j.file.path.startsWith(folder)) ?? null
    return { campaign, party, partyLatest, campaignLatest, nextNumber: partyLatest ? Number(partyLatest.session_number) + 1 : 0 }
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

module.exports = function() { return { getPlugins, openForm, moveFile, sessionContext, confirmIfFinished, campaignChoices } }
