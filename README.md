<div align="center" id="top">
  <img src=".github/assets/cover.png" width="900" alt="DnD" />

  <a href="https://fragiola.com/dnd/examples">Demo</a> &#xa0; | &#xa0; <a href="https://fragiola.com/dnd/docs/getting-started/quick-start">Docs</a> &#xa0; | &#xa0; <a href="https://www.npmjs.com/package/@fragiola/dnd">npm</a>
</div>

<div align="center">
  <h1>DnD</h1>
  <h3>Drag, drop, sort and swap in React, Vue and Angular: wrap what you already render.</h3>
</div>

<p align="center">
  <a href="https://github.com/fragiola/dnd/fork" target="_blank">
    <img src="https://img.shields.io/github/forks/fragiola/dnd?" alt="Badge showing the total of project forks"/>
  </a>

  <a href="https://github.com/fragiola/dnd/stargazers" target="_blank">
    <img src="https://img.shields.io/github/stars/fragiola/dnd?" alt="Badge showing the total of project stars"/>
  </a>

  <a href="https://github.com/fragiola/dnd/commits/main" target="_blank">
    <img src="https://img.shields.io/github/commit-activity/m/fragiola/dnd?" alt="Badge showing average commit frequency per month"/>
  </a>

  <a href="https://github.com/fragiola/dnd/commits/main" target="_blank">
    <img src="https://img.shields.io/github/last-commit/fragiola/dnd?" alt="Badge showing when the last commit was made"/>
  </a>

  <a href="https://github.com/fragiola/dnd/issues" target="_blank">
    <img src="https://img.shields.io/github/issues/fragiola/dnd?" alt="Badge showing the total of project issues"/>
  </a>

  <a href="https://github.com/fragiola/dnd/pulls" target="_blank">
    <img src="https://img.shields.io/github/issues-pr/fragiola/dnd?" alt="Badge showing the total of project pull-requests"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/dnd" target="_blank">
    <img src="https://img.shields.io/npm/v/@fragiola/dnd?color=cb3837" alt="Badge showing the published package version"/>
  </a>

  <a href="https://www.npmjs.com/package/@fragiola/dnd" target="_blank">
    <img src="https://img.shields.io/npm/dm/@fragiola/dnd?color=cb3837" alt="Badge showing the package downloads per month"/>
  </a>

  <a href="https://github.com/fragiola/dnd/blob/main/LICENSE" target="_blank">
    <img src="https://img.shields.io/github/license/fragiola/dnd?color=f85149" alt="Badge showing project license type"/>
  </a>
</p>

<p align="center">
  <a href="#dart-about">About</a> &#xa0; | &#xa0;
  <a href="#sparkles-features">Features</a> &#xa0; | &#xa0;
  <a href="#package-packages">Packages</a> &#xa0; | &#xa0;
  <a href="#inbox_tray-installation">Installation</a> &#xa0; | &#xa0;
  <a href="#wrench-usage">Usage</a> &#xa0; | &#xa0;
  <a href="https://fragiola.com/dnd/docs/getting-started/quick-start">Docs</a> &#xa0; | &#xa0;
  <a href="#hammer_and_wrench-development">Development</a> &#xa0; | &#xa0;
  <a href="#memo-license">License</a>
</p>

## :dart: About ##

Kanban boards, sortable lists, file trays and dashboards all need drag and drop. **Most drag and drop libraries make you wrap the tree in a provider, render their own elements and ship everything at once, even the parts you never use.** 😩

**DnD is a headless, extremely light drag and drop: wrap any element in a `Draggable`, a `Droppable`, a `Sortable` or a `Swappable` and it drags, drops, sorts or swaps.** The wrappers render no HTML of their own and need no provider, and each capability is its own entry, so an app ships only what it imports. It ships behaviour, accessibility and composable wrappers for React, Vue and Angular, and no CSS, icons or text: you bring the styling. 🎨

**Mouse, touch and pen go through one Pointer Events path, and the keyboard grabs, moves, drops and cancels with the same events.** It composes with the rest of the Fragiola family: inside Dockable panels and popouts, over Grid Layout items. 🧩

&#xa0;

https://github.com/user-attachments/assets/48857a38-4098-4e5b-b9ce-506a0d3e4223

## :sparkles: Features ##

- :ghost: **No HTML of its own**: a wrapper merges its props, ref and handlers into the element it wraps, and renders nothing else.

- :link: **No provider**: a draggable and a droppable anywhere in the tree find each other through a drag space kept per document.

- :scissors: **Pay for what you import**: draggable, droppable, sortable and swappable are separate entries.

- :card_index_dividers: **Sortable**: lists, rows, grids and kanban columns that accept each other, with neighbours shifted by `translate` and no render.

- :twisted_rightwards_arrows: **Swappable**: two items exchange places, within a group or across accepting ones.

- :dart: **Typed targets**: `accepts`, scopes and drop rules, with refused hovers shown as refused.

- :triangular_ruler: **Collision strategies**: `pointerWithin`, `closestCenter` and `rectIntersection`, pure functions you import only when you need them.

- :wheelchair: **Pointer and keyboard**: mouse, touch and pen through Pointer Events, plus a keyboard path by steps or from target to target, and right-to-left layouts.

- :framed_picture: **Drag overlay and auto-scroll**: a copy under the pointer that escapes clipped containers, and scroll containers that follow the drag.

- :feather: **Light core**: framework-agnostic, with zero runtime dependencies and no HTML5 drag and drop.

## :package: Packages ##

| Package | Description | Version |
| --- | --- | --- |
| [`@fragiola/dnd`](packages/core) | Framework-agnostic core: the drag space, sensors, collision strategies, events, one entry per capability. | <img src="https://img.shields.io/npm/v/@fragiola/dnd?color=cb3837" alt="@fragiola/dnd version"/> |
| [`@fragiola/dnd-react`](packages/react) | Composable React 19 wrappers and hooks, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/dnd-react?color=cb3837" alt="@fragiola/dnd-react version"/> |
| [`@fragiola/dnd-vue`](packages/vue) | Composable Vue 3.5 wrappers and composables, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/dnd-vue?color=cb3837" alt="@fragiola/dnd-vue version"/> |
| [`@fragiola/dnd-angular`](packages/angular) | Standalone Angular 22 attribute directives on your own elements, with the core re-exported. | <img src="https://img.shields.io/npm/v/@fragiola/dnd-angular?color=cb3837" alt="@fragiola/dnd-angular version"/> |

Each package has one entry per capability:

| Capability | Entry | What it does |
| --- | --- | --- |
| draggable | `@fragiola/dnd-react/draggable` | `Draggable`, `DragHandle`: any element follows the pointer or the keyboard |
| droppable | `@fragiola/dnd-react/droppable` | `Droppable`: a drop target with `accepts`, scopes and drop rules |
| sortable | `@fragiola/dnd-react/sortable` | `Sortable`, `SortableGroup`: lists, rows, grids and kanban columns, previewed by `translate` |
| swappable | `@fragiola/dnd-react/swappable` | `Swappable`: two items exchange places, within a group or across accepting ones |

The shared entry, `@fragiola/dnd-react`, holds the drag space, the collision strategies, `DragOverlay`, `autoScroll` and the monitor. The app owns the data: sorts and swaps are applied with pure helpers (`arrayMove`, `moveBetween`, `swapItems`, `swapBetween`). The Vue and Angular packages have the same entries (`@fragiola/dnd-vue/sortable`, `@fragiola/dnd-angular/sortable`, ...).

## :inbox_tray: Installation ##

An app installs one package, the one for its framework: it brings the whole core with it.

```bash
# React
$ pnpm add @fragiola/dnd-react

# Vue
$ pnpm add @fragiola/dnd-vue

# Angular
$ pnpm add @fragiola/dnd-angular
```

* Peer dependencies: `react` and `react-dom` ^19, `vue` ^3.5, or `@angular/core` ^22 (built for zoneless apps; with zone.js, the core's listeners run outside Angular's zone);
* Every package is ESM only, and the core has no runtime dependency at all;
* Nothing else to set up: no provider, no stylesheet, no text. Nothing touches the DOM while rendering, so server rendering works: a registration happens when the element mounts, in the browser.

DnD is `0.x`: until `1.0`, the API may break between minor versions, and the changelog says what changed and how to update.

## :wrench: Usage ##

Wrap the elements you already render. `Draggable` and `Droppable` render nothing of their own, and nothing wraps them both: the tray and the box can be any components, anywhere.

```tsx
import { Draggable } from "@fragiola/dnd-react/draggable";
import { Droppable } from "@fragiola/dnd-react/droppable";
import { useState } from "react";

export function Hello() {
  const [inBox, setInBox] = useState(false);

  // A plain element, made draggable by the wrapper around it.
  const card = (
    <Draggable id="card" type="card">
      <article aria-label="Card" className="card">
        Drag me
      </article>
    </Draggable>
  );

  return (
    <>
      <section aria-label="Tray" className="tray">
        {inBox ? null : card}
      </section>

      {/* Accepts only sources of type "card"; moving the data is the app's. */}
      <Droppable id="box" accepts={["card"]} onDrop={() => setInBox(true)}>
        <section aria-label="Box" className="box">
          {inBox ? card : "Drop here"}
        </section>
      </Droppable>
    </>
  );
}
```

A sortable list needs no list wrapper: items of one group find each other, and your state applies the move on the drop.

```tsx
import { arrayMove, Sortable } from "@fragiola/dnd-react/sortable";
import { useState } from "react";

export function Tasks() {
  const [tasks, setTasks] = useState(["login", "export", "guide"]);

  return (
    <ul aria-label="Tasks">
      {tasks.map((id, index) => (
        <Sortable
          key={id}
          id={id}
          index={index}
          group="tasks"
          onSortEnd={({ from, to, canceled }) => {
            if (!canceled) setTasks((now) => arrayMove(now, from.index, to.index));
          }}
        >
          <li>{id}</li>
        </Sortable>
      ))}
    </ul>
  );
}
```

The state arrives on your elements as `data-dnd-*` attributes (`data-dnd-dragging`, `data-dnd-over`, `data-dnd-refused`, ...), so plain CSS or Tailwind (`data-dnd-over:bg-blue-50`) styles the drag.

The same code in Vue and Angular, the concepts, the API and the guides are in the [documentation](https://fragiola.com/dnd/docs/getting-started/quick-start): [installation](site/docs/getting-started/installation.mdx), [quick start](site/docs/getting-started/quick-start.mdx), and the guides ([a kanban board](site/docs/guides/kanban.mdx), [animating the shifts](site/docs/guides/animating-shifts.mdx), [with Dockable](site/docs/guides/with-dockable.mdx), [with Grid Layout](site/docs/guides/with-grid-layout.mdx), [styling](site/docs/guides/styling.mdx), [bundle size](site/docs/guides/bundle-size.mdx)), written in [`site/docs`](site/docs).

Every example runs live on [fragiola.com](https://fragiola.com/dnd/examples): twenty-six themed, copyable examples in React, Vue and Angular ([`examples/react/src/examples`](examples/react/src/examples)), including sortable lists, grids, a kanban, swaps and the Dockable and Fragiola UI integrations. The Grid Layout integrations (a grid item, a kanban of grid items) are playground scenarios ([`apps/playground/src/scenarios/interop`](apps/playground/src/scenarios/interop)).

## :bar_chart: Status ##

- [The walking-skeleton report](docs/walking-skeleton-report.md): what held, the measured sizes, the deviations;
- [The dnd-kit parity report](docs/dnd-kit-parity.md): what is built, different or out of scope;
- [The gaps the examples found](docs/examples-gaps.md).

## :hammer_and_wrench: Development ##

Requires [Node](https://nodejs.org) 24 or newer and [pnpm](https://pnpm.io) 11.

```bash
# Clone this project
$ git clone https://github.com/fragiola/dnd

# Access
$ cd dnd

# Install dependencies
$ pnpm install

# Playground on http://localhost:5173: every example and scenario live
$ pnpm dev

# Lint + format, and types
$ pnpm check
$ pnpm typecheck

# Unit and component tests
$ pnpm test

# Build every package
$ pnpm build

# Bundle sizes per entry, after build
$ pnpm size

# The packed packages: publint, attw and a smoke app
$ pnpm check:package

# End-to-end tests (Playwright; E2E_ALL_THEMES=1: every example in every theme)
$ pnpm e2e

# The fragiola.com export, validated
$ pnpm site:export --base /dnd --out <dir>
```

Contributors and agents: read [AGENTS.md](AGENTS.md) first.

## :memo: License ##

This project is licensed under the MIT License. For more details, please refer to the [LICENSE](LICENSE) file.

Its capabilities follow [dnd-kit](https://github.com/clauderic/dnd-kit) (MIT), a study reference rebuilt on Fragiola's architecture.


Made with :heart: by <a href="https://github.com/fragiola" target="_blank">Fragiola</a>

&#xa0;

<a href="#top">Back to top</a>
