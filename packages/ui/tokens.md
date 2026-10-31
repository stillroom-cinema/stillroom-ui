# Design System Tokens Reference (`@workspace/ui`)

This document defines the semantic design tokens used across `@workspace/ui` and consuming applications. All tokens use the modern **OKLCH** color space and automatically adapt between Light and Dark modes.

---

## 1. Core Semantic Tokens

| Token Category          | CSS Variables                                                                                            | Tailwind Utilities Generated                                                                                        | Description                                                  |
| :---------------------- | :------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------- |
| **Canvas & Text**       | `--background`<br>`--foreground`                                                                         | `bg-background`<br>`text-foreground`                                                                                | Default page background and base body text color             |
| **Surfaces & Cards**    | `--card`<br>`--card-foreground`                                                                          | `bg-card`<br>`text-card-foreground`                                                                                 | Card containers, panels, and modal content                   |
| **Popovers & Menus**    | `--popover`<br>`--popover-foreground`                                                                    | `bg-popover`<br>`text-popover-foreground`                                                                           | Dropdowns, tooltips, flyouts, and context menus              |
| **Primary Actions**     | `--primary`<br>`--primary-foreground`                                                                    | `bg-primary`<br>`text-primary-foreground`                                                                           | High-emphasis buttons, active highlights, key CTAs           |
| **Secondary Actions**   | `--secondary`<br>`--secondary-foreground`                                                                | `bg-secondary`<br>`text-secondary-foreground`                                                                       | Secondary buttons, subtle badges, auxiliary controls         |
| **Muted & Subdued**     | `--muted`<br>`--muted-foreground`                                                                        | `bg-muted`<br>`text-muted-foreground`                                                                               | Subdued backgrounds, placeholder text, timestamps, captions  |
| **Accents & Hovers**    | `--accent`<br>`--accent-foreground`                                                                      | `bg-accent`<br>`text-accent-foreground`                                                                             | Hover states on ghost buttons, list items, tabs              |
| **Destructive / Error** | `--destructive`<br>`--destructive-foreground`                                                            | `bg-destructive`<br>`text-destructive-foreground`                                                                   | Delete actions, error messages, alert indicators             |
| **Borders & Controls**  | `--border`<br>`--input`<br>`--ring`                                                                      | `border-border`<br>`border-input`<br>`ring-ring`                                                                    | Dividers, card borders, form input outlines, and focus rings |
| **Sidebar Navigation**  | `--sidebar`<br>`--sidebar-foreground`<br>`--sidebar-primary`<br>`--sidebar-accent`<br>`--sidebar-border` | `bg-sidebar`<br>`text-sidebar-foreground`<br>`bg-sidebar-primary`<br>`bg-sidebar-accent`<br>`border-sidebar-border` | Collapsible navigation sidebars and drawer panels            |
| **Data & Charts**       | `--chart-1` through `--chart-5`                                                                          | `bg-chart-1`<br>`text-chart-2` (etc.)                                                                               | Categorical data visualizations, stats, and graphs           |
| **Border Radii**        | `--radius` (`0.625rem`)                                                                                  | `rounded-sm`<br>`rounded-md`<br>`rounded-lg`<br>`rounded-xl`                                                        | Unified border rounding hierarchy                            |

---

## 2. Token Values (OKLCH)

### Light Mode (`:root`)

```css
:root {
	--radius: 0.625rem;
	--background: oklch(1 0 0);
	--foreground: oklch(0.145 0 0);
	--card: oklch(1 0 0);
	--card-foreground: oklch(0.145 0 0);
	--popover: oklch(1 0 0);
	--popover-foreground: oklch(0.145 0 0);
	--primary: oklch(0.205 0 0);
	--primary-foreground: oklch(0.985 0 0);
	--secondary: oklch(0.97 0 0);
	--secondary-foreground: oklch(0.205 0 0);
	--muted: oklch(0.97 0 0);
	--muted-foreground: oklch(0.556 0 0);
	--accent: oklch(0.97 0 0);
	--accent-foreground: oklch(0.205 0 0);
	--destructive: oklch(0.577 0.245 27.325);
	--destructive-foreground: oklch(0.985 0 0);
	--border: oklch(0.922 0 0);
	--input: oklch(0.922 0 0);
	--ring: oklch(0.708 0 0);
}
```

### Dark Mode (`.dark`)

```css
.dark {
	--background: oklch(0.145 0 0);
	--foreground: oklch(0.985 0 0);
	--card: oklch(0.145 0 0);
	--card-foreground: oklch(0.985 0 0);
	--popover: oklch(0.145 0 0);
	--popover-foreground: oklch(0.985 0 0);
	--primary: oklch(0.985 0 0);
	--primary-foreground: oklch(0.205 0 0);
	--secondary: oklch(0.269 0 0);
	--secondary-foreground: oklch(0.985 0 0);
	--muted: oklch(0.269 0 0);
	--muted-foreground: oklch(0.708 0 0);
	--accent: oklch(0.269 0 0);
	--accent-foreground: oklch(0.985 0 0);
	--destructive: oklch(0.396 0.141 25.723);
	--destructive-foreground: oklch(0.985 0 0);
	--border: oklch(0.269 0 0);
	--input: oklch(0.269 0 0);
	--ring: oklch(0.439 0 0);
}
```

---

## 3. Best Practices & Pairing Rules

Always pair surface background tokens with their matching foreground token to guarantee accessible contrast ratios in both light and dark themes:

- `bg-primary` ➔ `text-primary-foreground`
- `bg-secondary` ➔ `text-secondary-foreground`
- `bg-muted` ➔ `text-muted-foreground`
- `bg-card` ➔ `text-card-foreground`
- `bg-destructive` ➔ `text-destructive-foreground`

---

## 4. Usage Examples

### Card Component

```tsx
<div className="bg-card text-card-foreground border-border rounded-xl border p-6 shadow-sm">
	<h2 className="text-xl font-semibold">Account Details</h2>
	<p className="text-muted-foreground text-sm">Manage your profile settings.</p>
</div>;
```

### Button Variants

```tsx
// Primary CTA
<button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 font-medium">
  Save Changes
</button>

// Destructive Action
<button className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-md px-4 py-2 font-medium">
  Delete Account
</button>
```

### Form Input

```tsx
<input
	type="text"
	placeholder="Enter email..."
	className="border-input bg-background text-foreground placeholder:text-muted-foreground focus:ring-ring rounded-md border px-3 py-2 outline-none focus:ring-2"
/>;
```
