---
"@fragiola/dnd": patch
---

A dragged element the app scales or rotates (a lift on `[data-dnd-dragging]`) stays under the pointer: the drag is anchored on the centre of the element's box, not on its top-left corner. Only a source whose box changes size during the drag behaves differently: it is now kept by its centre.
