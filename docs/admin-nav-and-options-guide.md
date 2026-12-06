# Admin Guide — Nav Pages & Product Options

Two things this covers:

1. **Fix "Page Not Found" on nav links** (Earrings, Necklaces, New Arrivals)
2. **Add size/color options to a product** so they appear on the product page

---

## Part 1 — Fix Nav Page 404s

### Why it happens

The nav bar links (Earrings, Necklaces, New Arrivals) point to pages like `/nav/earrings`.
Those pages load products from a **Nav Items** list in the CMS. If no Nav Item exists for
that slug, the page shows "Page Not Found."

You need to create each Nav Item once, then assign products to it.

---

### Step 1 — Create the Nav Items

Go to `https://elowen.co.in/admin` → **Nav Items** (in the left sidebar under Collections).

Create **three** documents. Click **Create New** for each:

#### New Arrivals
| Field | Value |
|---|---|
| Label | `New Arrivals` |
| Slug | `new-arrivals` |
| Order | `1` |

#### Necklaces
| Field | Value |
|---|---|
| Label | `Necklaces` |
| Slug | `necklaces` |
| Order | `2` |

#### Earrings
| Field | Value |
|---|---|
| Label | `Earrings` |
| Slug | `earrings` |
| Order | `3` |

> **Slug must match exactly** — lowercase, hyphens, no spaces. `earrings` not `Earrings`.

Save each one. The nav pages will now load (they'll show 0 products until Step 2).

---

### Step 2 — Assign Products to Nav Items

You have two ways to do this. Use whichever is faster.

#### Option A — From the Products list (bulk assign)

1. Go to **Products** in the sidebar.
2. Tick the checkboxes next to all the products you want in, say, Earrings.
3. A toolbar appears above the list: **"X selected — assign to nav:"**
4. Pick **Earrings** from the dropdown → click **Assign**.
5. Repeat for Necklaces and New Arrivals.

#### Option B — From each Nav Item directly

1. Go to **Nav Items** → open **Earrings**.
2. Scroll to the **Products** field.
3. Click **Add Relationship** and search/select products one by one.
4. Save.

---

### Step 3 — Verify

Visit `https://elowen.co.in/nav/earrings` — it should now show the products you assigned.
Same for `/nav/necklaces` and `/nav/new-arrivals`.

> Pages are cached for 60 seconds. If you don't see changes immediately, wait a moment and hard-refresh.

---

## Part 2 — Add Options to a Product (Size, Color, etc.)

### How options work

Options appear on the product page as clickable buttons below the price — e.g. a size selector showing `6 · 7 · 8 · 9` or a color selector showing `Gold · Silver · Rose Gold`. The customer picks one before adding to cart.

Options are entered per product in the CMS. A product can have multiple option groups (e.g. both Size and Color).

---

### Step 1 — Open a product

Go to **Products** → click the product you want to add options to.

---

### Step 2 — Find the Options field

Scroll down past Description and Craftsmanship. You'll see an **Options** section with an **Add Options** button.

---

### Step 3 — Add an option group

Click **Add Options**. Two fields appear:

**Name** — The option type. Use short, clear labels:
- `Size`
- `Color`
- `Metal`
- `Length`

**Values** — The individual choices. Click **Add Values** for each one:
- For Size: add rows `6`, `7`, `8`, `9`
- For Color: add rows `Gold`, `Silver`, `Rose Gold`

Example for a ring with sizes 6–9:

```
Options[0]
  Name:   Size
  Values: 6 / 7 / 8 / 9    (one per row)
```

Example for a necklace in two metals:

```
Options[0]
  Name:   Metal
  Values: Gold / Silver     (one per row)
```

---

### Step 4 — Save

Click **Save** at the top right. Visit the product page on the storefront — the option buttons will appear below the price.

---

### Notes

- If a product has no options, nothing shows on the product page — that's correct. Not all products need options.
- The option selection is recorded in the cart as a `variantKey` (e.g. `gold` or `7`). This is for your reference when fulfilling orders.
- There is no inventory per variant — stock is tracked at the product level via the **In Stock** checkbox.
- You can add, edit, or remove options at any time by editing the product.
