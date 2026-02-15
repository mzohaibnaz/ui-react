# @mzohaibnaz/ui-react

React adapter for **ui-core**.

This package:
- Renders React components
- Uses Tailwind tokens from ui-core
- Provides `AnimatorMotion` to apply motion tokens

Core repo:
https://github.com/mzohaibnaz/ui-core

---

## Ecosystem

| Package | Description |
|---|---|
| [ui-core](https://github.com/mzohaibnaz/ui-core) | Design tokens & motion |
| [ui-react](https://github.com/mzohaibnaz/ui-react) | React components |
| [ui-vue](https://github.com/mzohaibnaz/ui-vue) | Vue adapter |

---

## How ui-core is used

Example Button implementation:

```tsx
import { buttonVariants } from "@mzohaibnaz/ui-core/components/button"
import { cn } from "@mzohaibnaz/ui-core/utils"

export function Button({ className, variant, size, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
```

- Styling comes from **ui-core**
- React layer only handles rendering and props

---

## Usage

```tsx
import { Button } from "@mzohaibnaz/ui-react"

<Button variant="primary">
  Click me
</Button>
```

---

# Motion

Motion is applied using **AnimatorMotion**.

```tsx
import { Button, AnimatorMotion } from "@mzohaibnaz/ui-react"
import { hover, press } from "@mzohaibnaz/ui-core/animations/motion/interactions"

<AnimatorMotion animation={[hover.lift, press.base]}>
  <Button>Toggle Mode</Button>
</AnimatorMotion>
```

You can wrap:
- ui-react components
- custom components
- native elements

---

## Installation

```
npm install @mzohaibnaz/ui-react @mzohaibnaz/ui-core
```

---

## Related Repositories

- https://github.com/mzohaibnaz/ui-core
- https://github.com/mzohaibnaz/ui-vue

---

## License

MIT
