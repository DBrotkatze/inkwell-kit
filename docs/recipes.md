## Recipes

Copy-paste starting points. The props used here are listed in the [README](../README.md#props).

### Next.js App Router

Put the editor in a client component of your own, which holds the state:

```tsx
// app/notes/Editor.tsx
'use client'

import { useState } from 'react'
import { InkwellKit } from 'inkwellkit'
import 'inkwellkit/style.css'

export function Editor({ initialValue }: { initialValue: string }) {
  const [value, setValue] = useState(initialValue)
  return (
    <div style={{ height: 500 }}>
      <InkwellKit value={value} onChange={setValue} />
    </div>
  )
}
```

Then render it from a page, which can stay a server component:

```tsx
// app/notes/page.tsx
import { Editor } from './Editor'

export default function Page() {
  return <Editor initialValue="# Hello" />
}
```

The package is already marked `'use client'`. You still need your own client component because a server component
cannot pass functions such as `onChange` to a client one.

Server rendering outputs the toolbar and an empty editing area. The content appears in the browser.

#### Other setups

With Vite or another client-only setup, the [example in the README](../README.md) is all you need. The package is ES
modules only, and your bundler has to be able to import CSS.

### Saving

`onChange` gives you the markdown on every edit, so wait for a pause before saving. This hook also saves what is
left when the component unmounts:

```tsx
import { useCallback, useEffect, useRef } from 'react'

export function useAutosave(save: (markdown: string) => void, delay = 800) {
  const saveRef = useRef(save)
  const unsaved = useRef<string | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    saveRef.current = save
  }, [save])

  const flush = useCallback(() => {
    clearTimeout(timer.current)
    if (unsaved.current === null) return
    saveRef.current(unsaved.current)
    unsaved.current = null
  }, [])

  useEffect(() => flush, [flush])

  return useCallback(
    (markdown: string) => {
      unsaved.current = markdown
      clearTimeout(timer.current)
      timer.current = setTimeout(flush, delay)
    },
    [flush, delay],
  )
}
```

```tsx
function Note({ id, body }: { id: string; body: string }) {
  const onChange = useAutosave((markdown) => localStorage.setItem(`note:${id}`, markdown))
  return <InkwellKit defaultValue={body} onChange={onChange} />
}
```

`onChange` fires for user edits only, so loading a document does not save it again. Closing the tab does not unmount
React components: if the last keystrokes matter, also save on the window's `pagehide` event.

### Switching documents

Give the editor, or the component that holds it, a `key` for each document:

```tsx
<Note key={note.id} id={note.id} body={note.body} />
```

A new key makes a new editor, with its own caret and undo history. Changing only `value` updates the text in the same
editor, which keeps the history of the document you left. It also lets a pending save from the hook above run under
the new document's `id`.

### Read-only views

```tsx
<InkwellKit value={markdown} readOnly />
```

This blocks editing and hides the toolbar. To show documents without loading the editor, for example on a server or
at build time, render the markdown yourself and add the [remark plugin](remark.md) for tables and charts.

### Sharing tables

Data tables are stored as `table` blocks holding JSON. Before sending a document somewhere that does not know the
format, turn them into pipe tables:

```ts
import { toPortableMarkdown } from 'inkwellkit'

const shareable = toPortableMarkdown(markdown)
```

Charts are left as they are. To share a single table, use its **Copy as Markdown** button. See
[Data tables](data-tables.md) for how each column type is written.
