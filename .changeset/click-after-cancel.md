---
"@fragiola/dnd": patch
---

The release after a pointer drag cancelled with the button still down (Escape, `space.run("cancel")`, the source disabled) no longer clicks what is under it: that click is swallowed, as a drop's is. The next click is always the app's.
