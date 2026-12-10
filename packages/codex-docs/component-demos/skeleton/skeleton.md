<script setup>
import { CdxSkeleton, CdxAccordion } from '@wikimedia/codex';
import SkeletonTextDemo from '@/../component-demos/skeleton/examples/SkeletonTextDemo.vue';
import SkeletonImageDemo from '@/../component-demos/skeleton/examples/SkeletonImageDemo.vue';
import SkeletonCardDemo from '@/../component-demos/skeleton/examples/SkeletonCardDemo.vue';

const controlsConfig = [
	{
		name: 'shape',
		type: 'radio',
		options: [ 'line', 'rectangle' ]
	},
	{
		name: 'announce',
		type: 'boolean'
	},
	{
		name: 'statusText',
		type: 'text'
	}
];
</script>

A Skeleton is a loading placeholder that approximates the shape of the content it replaces.

<cdx-demo-wrapper :controls-config="controlsConfig" :show-generated-code="true">
<template v-slot:demo="{ propValues }">
	<cdx-skeleton v-bind="propValues" />
</template>
</cdx-demo-wrapper>

## Overview

### When to use Skeleton

A Skeleton shows where content will appear while it loads. It keeps the layout stable, so the page
doesn't jump when the content arrives.

**Use Skeleton when:**
- Content with a known layout is loading, such as text, images, cards or list items.
- Several items load at the same time in a list or grid.

**Avoid using Skeleton when:**
- You don't know what the loaded content will look like, for example the result of a process. Use
  a [ProgressIndicator](./progress-indicator.md) instead.
- You're showing the progress of an action, such as saving or uploading. Use a
  [ProgressBar](./progress-bar.md) or a [ProgressIndicator](./progress-indicator.md) instead.
- The content won't appear on this page view. A Skeleton promises content that is about to load.

### About Skeleton

Skeleton includes the following elements.

#### Shape

A placeholder in the shape of the content it replaces: a line for a line of text, or a rectangle
for an image or thumbnail. Combine several Skeletons to build the layout of the loading content.

<cdx-demo-best-practices>
	<cdx-demo-best-practice type="do">Match the layout of the content that will replace the
	Skeletons.</cdx-demo-best-practice>
	<cdx-demo-best-practice type="do">Make the last line of a text block shorter than the others.
	</cdx-demo-best-practice>
	<cdx-demo-best-practice type="dont">Don't change the color of a Skeleton.
	</cdx-demo-best-practice>
</cdx-demo-best-practices>

#### Shimmer animation

A light wave moves across the Skeleton to show that content is loading. It runs three times and
then stops, so it never moves for more than five seconds. When the user has turned on reduced
motion, the Skeleton pulses in place instead.

#### Loading announcement (optional)

A visually hidden message for screen reader users. It says "Loading", unless you set a more
specific message, for example "Loading search results".

<cdx-demo-best-practices>
	<cdx-demo-best-practice type="do">Turn on the announcement for exactly one Skeleton in each
	loading area.</cdx-demo-best-practice>
	<cdx-demo-best-practice type="do">Say what is loading when that isn't clear from the rest of
	the page.</cdx-demo-best-practice>
	<cdx-demo-best-practice type="dont">Don't turn on the announcement for every Skeleton. Screen
	readers would say "Loading" for each one.</cdx-demo-best-practice>
</cdx-demo-best-practices>

## Examples

### Line

A line replaces a line of text. It's as tall as one line of text in the place where you put it,
and it fills the width of its container.

<cdx-demo-wrapper>
<template v-slot:demo>
	<cdx-skeleton />
</template>

<template v-slot:code>

```vue-html
<cdx-skeleton />
```

</template>
</cdx-demo-wrapper>

### Rectangle

A rectangle replaces an image or thumbnail. It's `size-300` high (equivalent to `48px` in the
default Codex theme), and it fills the width of its container.

<cdx-demo-wrapper>
<template v-slot:demo>
	<cdx-skeleton shape="rectangle" />
</template>

<template v-slot:code>

```vue-html
<cdx-skeleton shape="rectangle" />
```

</template>
</cdx-demo-wrapper>

### Text block

Use several lines to replace a block of text. To replace a title, give its line the font size and
line height of the title. Make the last line shorter, like the last line of a paragraph.

<cdx-demo-wrapper>
<template v-slot:demo>
	<skeleton-text-demo />
</template>

<template v-slot:code>

:::code-group

<<< @/../component-demos/skeleton/examples/SkeletonTextDemo.vue [NPM]

<<< @/../component-demos/skeleton/examples-mw/SkeletonTextDemo.vue [MediaWiki]

:::

</template>
</cdx-demo-wrapper>

<cdx-accordion separation="outline">

<template #title>Developer notes</template>

Lines are block elements, so lines that follow each other touch. Add space between them, for
example with `gap` on a flex container.

</cdx-accordion>

### Custom size

Set the width and height of a Skeleton with CSS to match the content it replaces. This rectangle
replaces an image with a 16:9 aspect ratio.

<cdx-demo-wrapper>
<template v-slot:demo>
	<skeleton-image-demo />
</template>

<template v-slot:code>

:::code-group

<<< @/../component-demos/skeleton/examples/SkeletonImageDemo.vue [NPM]

<<< @/../component-demos/skeleton/examples-mw/SkeletonImageDemo.vue [MediaWiki]

:::

</template>
</cdx-demo-wrapper>

<cdx-accordion separation="outline">

<template #title>Developer notes</template>

Codex sets the height of a rectangle with the `cdx-skeleton--rectangle` class. To change the
height, use a selector that is more specific than that class, like the example does.

</cdx-accordion>

### Card loading state

Combine Skeletons to build the layout of a component while it loads. When the content has loaded,
replace the Skeletons with it.

<cdx-demo-wrapper>
<template v-slot:demo>
	<skeleton-card-demo />
</template>

<template v-slot:code>

:::code-group

<<< @/../component-demos/skeleton/examples/SkeletonCardDemo.vue [NPM]

<<< @/../component-demos/skeleton/examples-mw/SkeletonCardDemo.vue [MediaWiki]

:::

</template>
</cdx-demo-wrapper>

## Technical implementation

### Vue usage

Codex components don't have a loading or skeleton prop. Build the loading state yourself from
Skeletons, in the same layout as the loaded content. When the content has loaded, replace the
Skeletons with it, for example with `v-if` and `v-else`.

Set the `announce` prop on exactly one Skeleton in each loading area, so screen readers say
"Loading" only once. To say what is loading, set the `statusText` prop, for example to
"Loading search results".

Don't set `aria-busy="true"` on an element that contains the Skeleton with `announce`. Some
screen readers don't announce changes inside a busy element, so they would not say "Loading".

The Skeleton adds the text a moment after it appears, so that screen readers announce it. The
text stays while the Skeleton is shown, and goes away with it. If loading fails, replace the
Skeletons with an error message, so that "Loading" doesn't stay on the page.

If parts of the area load at different times, set `announce` on the Skeleton that stays on the
page longest. When that Skeleton is removed, the "Loading" text goes away, even if other Skeletons
are still shown.

The Skeleton doesn't announce when the content has loaded. If screen reader users need to know
this, for example after a search, announce it yourself, for example with a `role="status"` region
outside the Skeletons.

### CSS-only version

#### Markup structure

<cdx-demo-wrapper>
<template v-slot:demo>
	<span class="cdx-skeleton cdx-skeleton--line">
		<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
	</span>
</template>

<template v-slot:code>

```html
<!-- Wrapper `<span>` element with the shape class. -->
<span class="cdx-skeleton cdx-skeleton--line">
	<!-- The shimmer animation, hidden from assistive technology. -->
	<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
</span>
```

</template>
</cdx-demo-wrapper>

#### Rectangle

Use the `cdx-skeleton--rectangle` class instead of `cdx-skeleton--line`.

<cdx-demo-wrapper>
<template v-slot:demo>
	<span class="cdx-skeleton cdx-skeleton--rectangle">
		<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
	</span>
</template>

<template v-slot:code>

```html
<span class="cdx-skeleton cdx-skeleton--rectangle">
	<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
</span>
```

</template>
</cdx-demo-wrapper>

#### With loading announcement

You can add a visually hidden "Loading" message to exactly one Skeleton in each loading area: a
`<span>` with the `cdx-skeleton__label` class, `role="status"`, `aria-live="polite"` and
translated text.

Screen readers might not announce this message, because they don't announce text that is already
there when the page loads. Screen reader users can still find it when they move through the page.
To make sure the message is announced, add the text with JavaScript after a short delay, as in the
second example below.

<cdx-demo-wrapper>
<template v-slot:demo>
	<span class="cdx-skeleton cdx-skeleton--line">
		<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
		<span class="cdx-skeleton__label" role="status" aria-live="polite">Loading</span>
	</span>
</template>

<template v-slot:code>

```html
<span class="cdx-skeleton cdx-skeleton--line">
	<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
	<!-- Optional: visually hidden message for screen readers. -->
	<span class="cdx-skeleton__label" role="status" aria-live="polite">Loading</span>
</span>
```

</template>
</cdx-demo-wrapper>

To add the text with JavaScript, render the status region empty, and add the translated text a
moment after the Skeleton is on the page. Screen readers then announce it, because the region is
already on the page when its text changes. The Vue version waits 100 milliseconds.

<cdx-demo-wrapper>
<template v-slot:demo>
	<span class="cdx-skeleton cdx-skeleton--line">
		<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
		<span class="cdx-skeleton__label" role="status" aria-live="polite"></span>
	</span>
</template>

<template v-slot:code>

```html
<span class="cdx-skeleton cdx-skeleton--line">
	<span class="cdx-skeleton__shimmer" aria-hidden="true"></span>
	<!-- Visually hidden message for screen readers. Starts empty. -->
	<span class="cdx-skeleton__label" role="status" aria-live="polite"></span>
</span>
```

```js
// Add the text a moment after the Skeleton is on the page, so that
// screen readers announce it. Use a translated message.
const label = document.querySelector( '.my-loading-area .cdx-skeleton__label' );
setTimeout( () => {
	label.textContent = 'Loading';
}, 100 );
```

</template>
</cdx-demo-wrapper>
