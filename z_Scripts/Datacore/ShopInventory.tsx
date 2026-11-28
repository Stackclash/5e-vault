// Reusable Datacore view: renders a shop note's `pinned_items` and `items` as
// one inventory table with buy and sell prices, pin and remove buttons per row,
// and a haggle input that is not saved.
//
// Buy price: item price × world economic_scale × settlement wealth multiplier
// (Configuration.settlement_wealth, found by walking up `location`) × shop
// cost_modifier. Sell price: buy price × buy_rate (shop, else
// Configuration.shop_defaults.buy_rate). Haggle N% lowers buy and raises sell
// by N% for the scene.
//
// Load from a shop note's `datacorejsx` block:
//   const { ShopInventory } = await dc.require("z_Scripts/Datacore/shopInventory.tsx")
//   return function View() { return <ShopInventory /> }
//
// Pricing/formatting come from the shared ESM helpers. dc.require() can't load
// those (its modules must `return` their exports — `export` doesn't work), but
// the Modules plugin's global `self.require.import()` handles ESM, and Datacore
// wraps any script containing `await` in an async IIFE, so a top-level await
// works here even inside a required module.
const { calculateItemPrice, formatCurrency, capitalize } =
  await self.require.import("z_Scripts/Dataview/utils/helpers.js")

/** Meta Bind array-action button (Obsidian markdown) for entry `index` of `field`. */
function arrayButtonMarkdown({ action, field, index, to, icon, tooltip, style = "default" }) {
  return [
    "```meta-bind-button",
    `style: ${style}`,
    'label: ""',
    `icon: ${icon}`,
    `tooltip: ${tooltip}`,
    "actions:",
    "  - type: js",
    "    file: z_Scripts/Meta Bind/arrayActions.js",
    "    args:",
    `      action: ${action}`,
    `      field: ${field}`,
    `      index: ${index}`,
    ...(to ? [`      to: ${to}`] : []),
    "```",
  ].join("\n")
}

function linkList(value) {
  const list = Array.isArray(value) ? value : value ? [value] : []
  return list.filter((l) => l && l.path)
}

/** Pull the fields calculateItemPrice needs off a Datacore page. */
function priceFields(page) {
  return {
    rarity: page.value("rarity"),
    cost: page.value("cost"),
    tier: page.value("tier"),
    item_consumable: page.value("item_consumable"),
    attunement: page.value("attunement"),
    item_recharge: page.value("item_recharge"),
  }
}

function ShopInventory() {
  const shop = dc.useCurrentFile()
  const sourcePath = shop.$path
  const [haggle, setHaggle] = dc.useState(0)

  // Pins first, then generated stock; a pinned path is not listed twice.
  const pinLinks = linkList(shop.value("pinned_items"))
  const pinPaths = new Set(pinLinks.map((l) => l.path))
  const entries = [
    ...pinLinks.map((link, index) => ({ link, index, field: "pinned_items" })),
    ...linkList(shop.value("items"))
      .map((link, index) => ({ link, index, field: "items" }))
      .filter((e) => !pinPaths.has(e.link.path)),
  ]

  const config = dc.useQuery(`@page and $name = "Configuration"`)[0]
  const pricing = config?.value("item_pricing")

  const campaignPath = config?.value("active_campaign")?.path ?? ""
  const campaign = dc.useQuery(`@page and $path = "${campaignPath}"`)[0]

  const worldPath = campaign?.value("world")?.path ?? ""
  const world = dc.useQuery(`@page and $path = "${worldPath}"`)[0]
  const economicScale = world?.value("economic_scale") ?? 1

  // Walk up `location` to the first settlement for its wealth multiplier.
  const locations = dc.useQuery(`@page and #location`)
  const locationByPath = new Map(locations.map((p) => [p.$path, p]))
  let settlement = null
  let cursor = shop.value("location")?.path
  for (let hops = 0; cursor && hops < 10 && !settlement; hops++) {
    const page = locationByPath.get(cursor)
    if (!page) break
    const tags = page.$tags ?? []
    if (tags.includes("#settlement") || tags.includes("settlement")) settlement = page
    cursor = page.value("location")?.path
  }
  const wealthName = settlement?.value("wealth") ?? ""
  const wealthRow = (config?.value("settlement_wealth") ?? []).find((w) => w?.name === wealthName)
  const wealthMultiplier = wealthRow?.price ?? 1

  const costModifier = shop.value("cost_modifier") ?? 1
  const rawRate = shop.value("buy_rate")
  const buyRate =
    rawRate !== undefined && rawRate !== null && rawRate !== ""
      ? Number(rawRate)
      : config?.value("shop_defaults")?.buy_rate ?? 0.5
  const haggleFactor = (Number(haggle) || 0) / 100

  const pathClause = entries.map((e) => `$path = "${e.link.path}"`).join(" or ")
  const itemPages = dc.useQuery(
    pathClause ? `@page and (${pathClause})` : `@page and $path = ""`
  )
  const pageByPath = new Map(itemPages.map((p) => [p.$path, p]))

  const rows = entries.map((entry) => {
    const page = pageByPath.get(entry.link.path)
    const basePrice = page ? calculateItemPrice(priceFields(page), pricing) : 0
    const list = basePrice * economicScale * wealthMultiplier * costModifier
    return {
      ...entry,
      page,
      pinned: entry.field === "pinned_items",
      cost: Math.round(list * (1 - haggleFactor)),
      sell: Math.round(list * buyRate * (1 + haggleFactor)),
    }
  })

  const columns = [
    {
      id: "",
      value: (row) => (
        <dc.Markdown
          content={arrayButtonMarkdown(
            row.pinned
              ? { action: "transfer", field: "pinned_items", index: row.index, to: "items", icon: "pin-off", tooltip: "Unpin (Generate Inventory may replace it)" }
              : { action: "transfer", field: "items", index: row.index, to: "pinned_items", icon: "pin", tooltip: "Pin (kept when Generate Inventory runs)" }
          )}
          sourcePath={sourcePath}
          inline={false}
        />
      ),
    },
    { id: "Item", value: (row) => (row.page ? row.page.$link : row.link) },
    { id: "Type", value: (row) => capitalize(row.page?.value("type") ?? "") },
    { id: "Rarity", value: (row) => capitalize(row.page?.value("rarity") ?? "") },
    {
      id: "Attunement",
      value: (row) => (row.page?.value("attunement") ? "Yes" : "No"),
    },
    {
      id: "Weight",
      value: (row) => {
        const w = row.page?.value("weight")
        return w != null && w !== "" ? `${w} lb.` : ""
      },
    },
    { id: "Buy", value: (row) => formatCurrency(row.cost) },
    { id: "Sell to Shop", value: (row) => formatCurrency(row.sell) },
    {
      id: " ",
      value: (row) => (
        <dc.Markdown
          content={arrayButtonMarkdown({ action: "remove", field: row.field, index: row.index, icon: "x", tooltip: "Remove item", style: "destructive" })}
          sourcePath={sourcePath}
          inline={false}
        />
      ),
    },
  ]

  const lastStocked = shop.value("last_stocked")
  const notes = [
    settlement ? `${settlement.$name}: ${wealthName || "wealth not set"} (×${wealthMultiplier})` : "No settlement found",
    `buy rate ${buyRate}`,
    lastStocked ? `stocked ${lastStocked}` : null,
  ].filter(Boolean)

  return (
    <div>
      <p>
        <label>
          Haggle %{" "}
          <input
            type="number"
            step="5"
            style={{ width: "5em" }}
            value={haggle}
            onInput={(e) => setHaggle(e.currentTarget.value)}
          />
        </label>{" "}
        <small>(positive favours the party; not saved) · {notes.join(" · ")}</small>
      </p>
      {rows.length === 0 ? <p>No items in inventory.</p> : <dc.Table rows={rows} columns={columns} />}
    </div>
  )
}

return { ShopInventory }
