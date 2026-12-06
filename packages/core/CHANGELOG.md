# @fragiola/dnd

## 0.1.3

### Patch Changes

- [#49](https://github.com/fragiola/dnd/pull/49) [`aff61dd`](https://github.com/fragiola/dnd/commit/aff61dda4888ffee48958bddb966bb1a190d0c24) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The release after a pointer drag cancelled with the button still down (Escape, `space.run("cancel")`, the source disabled) no longer clicks what is under it: that click is swallowed, as a drop's is. The next click is always the app's.

- [#49](https://github.com/fragiola/dnd/pull/49) [`cad3614`](https://github.com/fragiola/dnd/commit/cad3614f0fc26fc7d94b8a282acc4f692dfc51cd) Thanks [@maurodesouza](https://github.com/maurodesouza)! - A Space or Enter held past the key-repeat delay no longer drops the item it just grabbed: during a keyboard drag a repeated grab key is taken and does nothing, and only a fresh press drops (draggable, sortable and swappable). A held arrow keeps moving.

- [#49](https://github.com/fragiola/dnd/pull/49) [`4ffc3d3`](https://github.com/fragiola/dnd/commit/4ffc3d3e28b84553ee2e9837b485f44ffe4b18bb) Thanks [@maurodesouza](https://github.com/maurodesouza)! - A dragged element the app scales or rotates (a lift on `[data-dnd-dragging]`) stays under the pointer: the drag is anchored on the centre of the element's box, not on its top-left corner. Only a source whose box changes size during the drag behaves differently: it is now kept by its centre.

## 0.1.2

No changes in this release.

## 0.1.1

No changes in this release.

## 0.1.0

### Minor Changes

- [#11](https://github.com/fragiola/dnd/pull/11) [`66c2850`](https://github.com/fragiola/dnd/commit/66c2850092a438b9534ec81028b5a07c8c274c3c) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The first release: headless drag and drop through mouse, touch, pen and the keyboard, one entry per capability (draggable, droppable, sortable, swappable).
  
  - `@fragiola/dnd`, the framework-free core: the drag space of a document, the sensors, the collision strategies, auto-scroll, the overlay geometry and the drag events, plus the `@fragiola/dnd/adapter` entry the framework adapters are built on.
  - `@fragiola/dnd-react`, the React adapter: wrappers that render no element of their own (`Draggable`, `Droppable`, `Sortable`, `Swappable`, `DragHandle`), their hooks, `useDragMonitor` and an optional `DragOverlay`.
  - `@fragiola/dnd-vue`, the Vue adapter: the same wrappers as components and composables (`useDraggable`, `useSortable`, …), `useDragMonitor` and `DragOverlay`.
  - `@fragiola/dnd-angular`, the Angular adapter: attribute directives on your own elements (`dndDraggable`, `dndDroppable`, `dndSortable`, `dndSortableGroup`, `dndSwappable`, `dndDragHandle`), injection functions (`injectDragMonitor`, `injectDragSpace`) and the `dndDragOverlay` template.
  
  No provider anywhere: the parts of one document meet through its drag space, and every adapter pins the core at its exact version.
