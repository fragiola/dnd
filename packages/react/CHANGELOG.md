# @fragiola/dnd-react

## 0.1.3

### Patch Changes

- Updated dependencies [[`aff61dd`](https://github.com/fragiola/dnd/commit/aff61dda4888ffee48958bddb966bb1a190d0c24), [`cad3614`](https://github.com/fragiola/dnd/commit/cad3614f0fc26fc7d94b8a282acc4f692dfc51cd), [`4ffc3d3`](https://github.com/fragiola/dnd/commit/4ffc3d3e28b84553ee2e9837b485f44ffe4b18bb)]:
  - @fragiola/dnd@0.1.3

## 0.1.2

### Patch Changes

- [#43](https://github.com/fragiola/dnd/pull/43) [`023c879`](https://github.com/fragiola/dnd/commit/023c87948eae8a296ade41fb95afbfdafa0b96e0) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The README's size table is a report: it no longer lists size targets, which were withdrawn.
- Updated dependencies []:
  - @fragiola/dnd@0.1.2

## 0.1.1

### Patch Changes

- [#39](https://github.com/fragiola/dnd/pull/39) [`b2a1baf`](https://github.com/fragiola/dnd/commit/b2a1baf19938f2259f8e7368d15ebed863a3c1df) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The README's notes on the `pointerdown` claim, documents, auto-scroll's range, the `grid` strategy and Firefox scroll anchoring link the docs page of the part each concerns.
- Updated dependencies []:
  - @fragiola/dnd@0.1.1

## 0.1.0

### Minor Changes

- [#11](https://github.com/fragiola/dnd/pull/11) [`66c2850`](https://github.com/fragiola/dnd/commit/66c2850092a438b9534ec81028b5a07c8c274c3c) Thanks [@maurodesouza](https://github.com/maurodesouza)! - The first release: headless drag and drop through mouse, touch, pen and the keyboard, one entry per capability (draggable, droppable, sortable, swappable).
  
  - `@fragiola/dnd`, the framework-free core: the drag space of a document, the sensors, the collision strategies, auto-scroll, the overlay geometry and the drag events, plus the `@fragiola/dnd/adapter` entry the framework adapters are built on.
  - `@fragiola/dnd-react`, the React adapter: wrappers that render no element of their own (`Draggable`, `Droppable`, `Sortable`, `Swappable`, `DragHandle`), their hooks, `useDragMonitor` and an optional `DragOverlay`.
  - `@fragiola/dnd-vue`, the Vue adapter: the same wrappers as components and composables (`useDraggable`, `useSortable`, …), `useDragMonitor` and `DragOverlay`.
  - `@fragiola/dnd-angular`, the Angular adapter: attribute directives on your own elements (`dndDraggable`, `dndDroppable`, `dndSortable`, `dndSortableGroup`, `dndSwappable`, `dndDragHandle`), injection functions (`injectDragMonitor`, `injectDragSpace`) and the `dndDragOverlay` template.
  
  No provider anywhere: the parts of one document meet through its drag space, and every adapter pins the core at its exact version.

### Patch Changes

- Updated dependencies [[`66c2850`](https://github.com/fragiola/dnd/commit/66c2850092a438b9534ec81028b5a07c8c274c3c)]:
  - @fragiola/dnd@0.1.0
