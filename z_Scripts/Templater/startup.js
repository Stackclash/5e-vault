// Pin the Rules & Spells lookup in the right sidebar once per vault open (J1); never a second copy.
function pinRulesLookup() {
  const notePath = '1. DM Toolkit/Tools/At the Table/Rules & Spells.md'
  app.workspace.onLayoutReady(async () => {
    try {
      const file = app.vault.getAbstractFileByPath(notePath)
      if (!file) return
      if (app.workspace.getLeavesOfType('markdown').some(l => l.view?.file?.path === notePath)) return
      const leaf = app.workspace.getRightLeaf(false)
      await leaf.setViewState({ type: 'markdown', state: { file: file.path, mode: 'preview' }, pinned: true })
    } catch (e) {
      console.error(`Rules lookup pin failed: ${e.message}`)
    }
  })
}

// Keep Properties collapsed whenever a pane shows a note, unless the DM expanded them there.
// A click by the DM on the Properties heading counts for that pane until it shows another note
// or mode. Programmatic clicks (ours) are not trusted events, so they never count.
function collapsePropertiesOnOpen() {
  const userToggled = new WeakMap()
  let queued = false
  const keyOf = view => `${view.file.path}|${view.getMode()}`
  const visible = el => el.offsetParent !== null
  const run = () => {
    queued = false
    for (const leaf of app.workspace.getLeavesOfType('markdown')) {
      const view = leaf.view
      if (!view?.file || userToggled.get(leaf) === keyOf(view)) continue
      const box = [...view.containerEl.querySelectorAll('.metadata-container')].find(visible)
      if (box && !box.classList.contains('is-collapsed')) box.querySelector('.metadata-properties-heading')?.click()
    }
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(run) } }
  document.addEventListener('click', ev => {
    if (!ev.isTrusted || !ev.target.closest?.('.metadata-properties-heading')) return
    const leaf = app.workspace.getLeavesOfType('markdown').find(l => l.view?.containerEl.contains(ev.target))
    if (leaf?.view?.file) userToggled.set(leaf, keyOf(leaf.view))
  }, true)
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true })
  app.workspace.on('layout-change', queue)
  app.workspace.on('file-open', queue)
}

function startup() {
  pinRulesLookup()
  collapsePropertiesOnOpen()
  try {
    const path = require('path')
    const fs = require('fs')

    const config = [
      {
        description: 'Custom CSS',
        destination: '.obsidian/snippets',
        urls: [
          'https://rawcdn.githack.com/ebullient/ttrpg-convert-cli/refs/heads/main/examples/css-snippets/dnd5e-compendium.css',
          'https://rawcdn.githack.com/SlRvb/Obsidian--ITS-Theme/refs/heads/main/Snippets/S%20-%20Encoded%20Fonts.css',
          'https://rawcdn.githack.com/SlRvb/Obsidian--ITS-Theme/refs/heads/main/Snippets/S%20-%20Encoded%20Icons.css',
          'https://rawcdn.githack.com/sailKiteV/Obsidian-Snippets-and-Demos/refs/heads/main/TabsInObsidian/TabsInObsidian.css'
        ]
      },
      {
        description: 'ttrpg-convert-cli Homebrew',
        destination: 'z_Extra/ttrpg-convert/homebrew',
        urls: [
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Griffin%20Macaulay;%20The%20Griffon\'s%20Saddlebag,%20Book%201.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Griffin%20Macaulay;%20The%20Griffon\'s%20Saddlebag,%20Book%202.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Griffin%20Macaulay;%20The%20Griffon\'s%20Saddlebag,%20Book%203.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Griffin%20Macaulay;%20The%20Griffon\'s%20Saddlebag,%20Book%204.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Jasmine%20Yang;%20Hamund\'s%20Harvesting%20Handbook%20I.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Jasmine%20Yang;%20Hamund\'s%20Harvesting%20Handbook%20II.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Jasmine%20Yang;%20Hamund\'s%20Harvesting%20Handbook%20III.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Jasmine%20Yang;%20Hamund\'s%20Herbalism%20Handbook.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/book/Justice%20Arman;%20Devil\'s%20Advocate%20A%20Guide%20to%20Infernal%20Contracts.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/Kobold%20Press;%20Deep%20Magic.json',
          'https://rawcdn.githack.com/TheGiddyLimit/homebrew/refs/tags/release/2014/collection/MCDM%20Productions;%20Strongholds%20and%20Followers.json'
        ]
      }
    ]

    let promises = []

    config.forEach(item => {
      promises.push(Promise.all(item.urls.map(url => request(url))))
    })

    Promise.all(promises)
      .then(responses => {
        return responses.forEach((data, index) => {
          data.forEach((item, i) => {
            fs.writeFileSync(path.join(app.vault.adapter.getBasePath(), config[index].destination, decodeURI(path.basename(new URL(config[index].urls[i]).pathname))), item)
          })
        })
      })
      .then(() => {
        console.log('External files downloaded successfully')
        new tp.obsidian.Notice('External files downloaded successfully')
      })
      .catch((error) => {
        throw new Error(error.message)
      })
  } catch (e) {
    console.error(`Error running Template Startup: ${e.message}`)
    new tp.obsidian.Notice(`Error running Template Startup: ${e.message}`)
  }
}

module.exports = startup