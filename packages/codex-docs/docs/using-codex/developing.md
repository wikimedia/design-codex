---
outline: [ 2, 3 ]
---

<script setup>
import { version } from '../../../codex/package.json';
</script>

<style>
/* stylelint-disable selector-class-pattern */
</style>

# Developing with Codex

This page describes how to use the different npm packages available as part of Codex. Read more about [the different packages and their contents](#packages).

::: tip Using Codex in MediaWiki?
Visit the [Codex docs on mediawiki.org](https://www.mediawiki.org/wiki/Codex) for more instructions
specific to use of the library within MediaWiki.
:::

## Installation

Install the [`@wikimedia/codex`](https://www.npmjs.com/package/@wikimedia/codex) package from npm:

```bash
npm install @wikimedia/codex
```

This is the only required package to make use of [Codex CSS-only components](#css-only-components).

You may need to install other packages to use Codex in other ways:

- To use [Codex Vue 3 components](#vue-3-components), install [Vue.js](https://vuejs.org/guide/quick-start.html)
- To use Codex icons and icon utilities, install [`@wikimedia/codex-icons`](https://www.npmjs.com/package/@wikimedia/codex-icons) from npm
- To use Codex CSS, Less, or Sass variables, install [`@wikimedia/codex-design-tokens`](https://www.npmjs.com/package/@wikimedia/codex-design-tokens) from npm

### Using Codex from cdnjs

Codex is also available on [cdnjs](https://cdnjs.com/), which is useful for prototypes and for pages
without a build step. It is published there as three libraries:

- [`codex`](https://cdnjs.com/libraries/codex): the components as an ES module (`codex.js`) and
  their styles (`codex.style.css`, `codex.style-rtl.css`)
- [`codex-icons`](https://cdnjs.com/libraries/codex-icons): the icons as an ES module
  (`codex-icons.js`) and as JSON (`codex-icons.json`)
- [`codex-design-tokens`](https://cdnjs.com/libraries/codex-design-tokens): the design tokens as CSS
  variables (`theme-wikimedia-ui.css`)

For [CSS-only components](#css-only-components), you only need the stylesheet.

To use the Vue components, load them as an ES module. `codex.js` imports Vue as `vue`, so use an
[import map](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap)
to tell the browser where to find Vue. The full Vue build (`vue.esm-browser.prod.js`) is needed if
you use the `template` option, as in this example:

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codex/2.8.0/codex.style.min.css">

<script type="importmap">
{
	"imports": {
		"vue": "https://cdnjs.cloudflare.com/ajax/libs/vue/3.5.46/vue.esm-browser.prod.min.js",
		"@wikimedia/codex": "https://cdnjs.cloudflare.com/ajax/libs/codex/2.8.0/codex.min.js",
		"@wikimedia/codex-icons": "https://cdnjs.cloudflare.com/ajax/libs/codex-icons/2.8.0/codex-icons.min.js"
	}
}
</script>

<div id="app"></div>

<script type="module">
import { createApp, ref } from 'vue';
import { CdxButton, CdxIcon } from '@wikimedia/codex';
import { cdxIconHeart } from '@wikimedia/codex-icons';

createApp( {
	components: { CdxButton, CdxIcon },
	setup() {
		const count = ref( 0 );
		return { count, cdxIconHeart };
	},
	template: `
		<cdx-button @click="count++">
			<cdx-icon :icon="cdxIconHeart" /> Liked {{ count }} times
		</cdx-button>
	`
} ).mount( '#app' );
</script>
```

Replace `2.8.0` with the Codex version you want to use. All three Codex libraries are released
with the same version number.

::: tip Building a tool on Toolforge?
Tools on [Toolforge](https://wikitech.wikimedia.org/wiki/Help:Toolforge) should load files from the
[Toolforge mirror of cdnjs](https://cdnjs.toolforge.org/) instead, so that visitors' data isn't sent
to a third party. Replace `https://cdnjs.cloudflare.com/ajax/libs/` with
`https://tools-static.wmflabs.org/cdnjs/ajax/libs/` in the URLs above.
:::

## Using components

There are two types of components that you can import from the `@wikimedia/codex` package: [Vue 3 components](#vue-3-components) and [CSS-only components](#css-only-components).

Using either requires that you also load the compiled CSS from `@wikimedia/codex` so that styles are applied to imported Codex components. You can do that by:

- Import via JavaScript: `import '@wikimedia/codex/dist/codex.style.css'`, or
- Import via CSS: `@import '@wikimedia/codex/dist/codex.style.css'`

Styles only need to be loaded once per HTML page load from the server.

A [right-to-left (RTL) stylesheet variant](#bidirectionality) is also available.

### Vue 3 components

Import the components you need from the `@wikimedia/codex` package, and pass them into the
`components` setting of your component:
```vue
<template>
	<div>
		<cdx-button action="progressive" weight="primary">
			Click me!
		</cdx-button>
	</div>
</template>

<script>
import { defineComponent } from 'vue';
import { CdxButton } from '@wikimedia/codex';

export default defineComponent( {
	components: {
		CdxButton
	},
	// ...
} );
</script>
```

Find documentation for individual components in the “Components” section. For example,
the documentation for `CdxButton` is at [“Button” page](../components/demos/button.md).

### CSS-only components

Output the HTML of the component with the appropriate CSS classes (refer to the component page's
"CSS-only version" section for details, e.g. for the [CSS-only Button](../components/demos/button.md#css-only-version)).

```html
<button class="cdx-button cdx-button--action-progressive cdx-button--weight-primary">
  Save
</button>
```

## Using icons

For more information about icons, visit the [icon documentation](../icons/overview.md), and
[the list of all icons](../icons/all-icons.md).

### Vue 3 icons
Import the icons you need from the `@wikimedia/codex-icons` package and import the Icon component
from `@wikimedia/codex`.
- If using Vue's Composition API, return the icon from the `setup` method in order to expose the
icon to the template. Then pass the icon to an Icon component as a prop.
- If using Vue's Options API, put the icons in your component's `data`,
then pass them to an Icon component as a prop.

::: code-group

```vue [Composition API]
<template>
	<div>
		<cdx-button action="destructive">
			<cdx-icon :icon="cdxIconTrash" /> Delete this item
		</cdx-button>
	</div>
</template>

<script>
import { defineComponent } from 'vue';
import { CdxButton, CdxIcon } from '@wikimedia/codex';
import { cdxIconTrash } from '@wikimedia/codex-icons';

export default defineComponent( {
	components: {
		CdxButton,
		CdxIcon
	},
    setup() {
        return {
            cdxIconTrash
        };
    }
} );
</script>
```

```vue [Options API]
<template>
	<div>
		<cdx-button action="destructive">
			<cdx-icon :icon="cdxIconTrash" /> Delete this item
		</cdx-button>
	</div>
</template>

<script>
import { defineComponent } from 'vue';
import { CdxButton, CdxIcon } from '@wikimedia/codex';
import { cdxIconTrash } from '@wikimedia/codex-icons';

export default defineComponent( {
	components: {
		CdxButton,
		CdxIcon
	},
	data: () => ( {
		cdxIconTrash
	} ),
	// ...
} );
</script>
```

:::

For more information about the Icon component, refer to [the Icon demo page](../components/demos/icon.md).

### CSS-only icons
Import Codex design tokens and the CSS icon mixin. Then, apply the mixin to an empty `<span>`
element.

```html
<!-- Standalone icon. -->
<span class="my-icon-class--map-pin"></span>
<button class="cdx-button cdx-button--action-destructive">
	<!-- Icon inside a button. -->
	<span class="my-icon-class--trash"></span>
	Delete
</button>
```

```less
@import ( reference ) '@wikimedia/codex-design-tokens/theme-wikimedia-ui.less';
@import ( reference ) '@wikimedia/codex/mixins/css-icon.less';

.my-icon-class {
	&--map-pin {
		.cdx-mixin-css-icon( @cdx-icon-map-pin );
	}

	&--trash {
		.cdx-mixin-css-icon( @cdx-icon-trash, @param-is-button-icon: true );
	}
}
```

For more information about the CSS-only icon, visit the [Icon demo page](../components/demos/icon.md#css-only-version).

### Custom icons

First check the [list of all icons](../icons/all-icons.md). If Codex doesn't have the icon you
need, [request or contribute it](../contributing/contributing-icons.md). Icons in Codex stay
consistent with each other, and other projects can reuse them. Use a custom icon only as an
exception.

#### Custom icons in Vue

A custom icon uses the same format as the icons in `@wikimedia/codex-icons`. The simplest format
is a string with the shapes of an SVG image:

- Draw the icon on a 20×20 pixel canvas. The Icon component shows it in an `<svg>` element with
  `viewBox="0 0 20 20"`.
- Leave out the `<svg>` element and any `<?xml ?>` declaration. Only include the shapes, such as
  `<path>` or `<circle>` elements.
- Don't set a fill color. The icon then takes the color of the surrounding text, like Codex icons
  do, for example in a destructive Button or in dark mode.

```vue
<template>
	<cdx-icon :icon="myIconRing" />
</template>

<script>
import { defineComponent } from 'vue';
import { CdxIcon } from '@wikimedia/codex';

// A ring: the shapes of a 20×20 SVG image, without the <svg> element.
const myIconRing = '<path d="M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12"/>';

export default defineComponent( {
	components: { CdxIcon },
	setup() {
		return {
			myIconRing
		};
	}
} );
</script>
```

You can pass a custom icon to the Icon component, and to any other prop that takes a Codex icon,
like the `startIcon` prop of [TextInput](../components/demos/text-input.md).

A custom icon can also be one of these formats, like the icons in Codex:

| Format | Use it for |
| -- | -- |
| `'<path d="…"/>'` | One icon for all languages and directions |
| `{ path: 'M…' }` | The same, with only the `d` value of a single `<path>` |
| `{ ltr: '…', shouldFlip: true }` | An icon that is mirrored in right-to-left (RTL) languages |
| `{ ltr: '…', rtl: '…' }` | Different icons for left-to-right and right-to-left languages |
| `{ langCodeMap: { fr: '…' }, default: '…' }` | Different icons for some languages |

In TypeScript, use the `Icon` type from `@wikimedia/codex-icons` for custom icons.

:::warning
The Icon component inserts the SVG string into the page as HTML. Only use icon strings from your
own code. Never build them from user input.
:::

#### Custom icons in CSS-only components

Set the first parameter of the CSS icon mixin to `'none'`, and set `mask-image` and
`-webkit-mask-image` to the icon image. The image can be a data URL or the URL of an SVG file.
Unlike in Vue, this is a complete SVG file, including the `<svg>` element and its
`viewBox="0 0 20 20"`.

```less
@import ( reference ) '@wikimedia/codex-design-tokens/theme-wikimedia-ui.less';
@import ( reference ) '@wikimedia/codex/mixins/css-icon.less';

.my-icon-class--ring {
	.cdx-mixin-css-icon( 'none' );
	/* stylelint-disable-next-line plugin/no-unsupported-browser-features */
	-webkit-mask-image: url( images/ring.svg );
	/* stylelint-disable-next-line plugin/no-unsupported-browser-features */
	mask-image: url( images/ring.svg );
}
```

The other parameters of the mixin, like the color and size, work the same as for Codex icons.
Visit the [Icon demo page](../components/demos/icon.md#custom-icon) for an example with a data URL.

#### Custom icons in MediaWiki

In MediaWiki, `CodexModule::getIcons` only provides the icons in Codex. Put your custom icons in a
JSON file in the `packageFiles` of your ResourceLoader module, next to the Codex icons. For example,
in `extension.json`:

```json
{
	"ResourceModules": {
		"ext.myExtension": {
			"packageFiles": [
				"init.js",
				"App.vue",
				{
					"name": "icons.json",
					"callback": "MediaWiki\\ResourceLoader\\CodexModule::getIcons",
					"callbackParam": [
						"cdxIconTrash"
					]
				},
				"customIcons.json"
			],
			"dependencies": [
				"vue",
				"@wikimedia/codex"
			]
		}
	}
}
```

And in `customIcons.json`:

```json
{
	"myIconRing": "<path d=\"M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12\"/>"
}
```

Then load both in your component:

```js
const { cdxIconTrash } = require( './icons.json' );
const { myIconRing } = require( './customIcons.json' );
```

For CSS-only components, import `mediawiki.skin.variables.less`, which includes the CSS icon mixin,
and use the mixin as described above. ResourceLoader resolves the URL of an SVG file relative to the
Less file.

```less
@import 'mediawiki.skin.variables.less';

.my-icon-class--ring {
	.cdx-mixin-css-icon( 'none' );
	/* stylelint-disable-next-line plugin/no-unsupported-browser-features */
	-webkit-mask-image: url( images/ring.svg );
	/* stylelint-disable-next-line plugin/no-unsupported-browser-features */
	mask-image: url( images/ring.svg );
}
```

## Using design tokens
Import the appropriate design tokens theme file in your CSS, Less, or SCSS code to access Codex
design tokens.

Certain categories of design tokens (refer to the modes below) are referencing CSS custom properties, also
known as CSS variables, rather than raw values. This means that the relevant variables will no
longer work in preprocessor mathematical functions (like Less `unit()`) and may require the use of
the CSS `calc()` function to work in basic calculations.

### Sample CSS usage

```css
@import '@wikimedia/codex-design-tokens/theme-wikimedia-ui.css';

.my-custom-element {
	background-color: var( --background-color-interactive );
	width: calc( var( --size-icon-medium ) + 2 * var( --spacing-100 ) );
	margin-left: calc( var( --size-icon-medium ) * -1 );
	padding: var( --spacing-25 ) var( --spacing-50 );
}
```

### Sample Less usage

```less
@import ( reference ) '@wikimedia/codex-design-tokens/theme-wikimedia-ui.less';

.my-custom-element {
	background-color: @background-color-interactive;
	width: calc( @size-icon-medium + ( 2 * @spacing-100 ) );
	margin-left: calc( @size-icon-medium * -1 );
	padding: @spacing-25 @spacing-50;
}
```

### Sample Sass usage

```scss
@import '@wikimedia/codex-design-tokens/theme-wikimedia-ui.scss';

.my-custom-element {
	background-color: $background-color-interactive;
	width: calc( $size-icon-medium + ( 2 * $spacing-100 ) );
	margin-left: calc( $size-icon-medium * -1 );
	padding: $spacing-25 $spacing-50;
}
```

For more information about design tokens, visit the [design tokens overview](../design-tokens/overview.md)
and design tokens demo pages (e.g. [Color](../design-tokens/color.md)).

## Using Less mixins
Import the following in your Less code:
1. The appropriate design tokens theme file (this must be imported first for all Less mixins)
2. The Less mixin you want to use

```less
@import ( reference ) '@wikimedia/codex-design-tokens/theme-wikimedia-ui.less';
@import ( reference ) '@wikimedia/codex/mixins/link.less';

.my-custom-link {
	.cdx-mixin-link();
}
```

## Packages

### `@wikimedia/codex`
This package contains Vue components – as building blocks for complex user interfaces.
These components are written for [Vue 3](https://v3.vuejs.org/), and do not work with Vue 2.
Documentation for individual components can be found in the [Components section](../components/overview.md).
For example, the documentation for `CdxButton` is located on the [Button page](../components/demos/button.md).

#### Exports
The components package exports the following things:
- Vue components. These are named `CdxFooBar` (e.g. `CdxButton`, `CdxTextInput`).
- Composables, which are functions designed to be used with the composition API. These are named
  `useFooBar` (e.g. `useComputedDirection`, `useModelWrapper`).
- TypeScript type definitions used for component props. These don't follow any particular naming
  pattern, but always start with a capital letter (e.g. `ButtonType`, `HTMLDirection`).
	- Note that the `Icon` type, which is used by some components, is not exported here.
	  It lives in the [icons package](#wikimedia-codex-icons) instead.

#### Files
Releases of the components package contain the following files in the `dist/` directory:
- `codex.js`: ES module build of Codex, which uses ES6 `import` and `export` syntax.
- `codex.cjs`: CommonJS build of Codex.
- `codex.umd.cjs`: UMD build of Codex. Suitable for inclusion via a plain script tag.
- `codex.style.css`: Styles for all components, for use in left-to-right (LTR) languages.
- `codex.style-rtl.css`: Styles for all components, for use in right-to-left (RTL) languages.
  For more information on right-to-left support, visit [the section on bidirectionality](#bidirectionality).
- `codex.style-bidi.css`: Experimental styles for all components that support both directions on
  the same page. See [the section on bidirectionality](#bidirectionality).
- `messageKeys.json`: A list of the keys of all interface messages that Codex uses.
- `modules/`: Separate CommonJS builds and styles of each component and composable.
- `mixins/`: Less mixins. See [Using Less mixins](#using-less-mixins).
- `types/lib.d.ts`: Entry point for TypeScript type information; the actual types are defined in
  the other `.d.ts` files in the `types/` directory.

### `@wikimedia/codex-icons`
This package contains icons that can be used with the components from the Vue components package,
or in other contexts. More detailed information can be found in the
[icon documentation](../icons/overview.md).

Because the icons package is large, and most applications use a relatively small subset of all icons,
web applications should not send the entire icon package to the browser. Instead, use a bundler that
performs tree shaking (i.e. extracting only those icons used in the application) or some other
technique that minimizes the number of unused icons being sent to the browser.

#### Exports
The icons package exports the following things:
- Icons, which are SVG strings or objects wrapping SVG strings. These are named `cdxIconFoo`
  (e.g. `cdxIconAlert`, `cdxIconArrowNext`). Visit [the list of all icons](../icons/all-icons.md)
  for a complete list of icon names.
- Utility functions for working with icon objects. These are used by the Icon component in the
  components package, but can also be used by any other code that needs to work with icons. To
  distinguish them from icons, the names of these functions do not start with `cdxIcon` (they are
  named `resolveIcon` and `shouldIconFlip`).
- TypeScript type definitions for the `Icon` type and related types.

#### Files
Releases of the icons package contain the following files in the `dist/` directory:
- `codex-icons.js`: ES module build, which uses ES6 `import` and `export` syntax.
- `codex-icons.cjs`: CommonJS build. Suitable for use in Node.js.
- `codex-icons.json`: JSON file with all icon strings and objects, to facilitate use of the icons
  in languages other than JavaScript. This is the file that MediaWiki uses.
- `codex-icon-paths.less`: The icons' SVG paths as Less variables, used by the
  [CSS-only icon mixin](#css-only-icons).
- `images/`: Each icon as a separate SVG file.
- `types/index.d.ts`: Entry point for the TypeScript type information; refers to `icons.d.ts`,
  `types.d.ts` and `utils.d.ts` for the actual type definitions.

### `@wikimedia/codex-design-tokens`
This package contains design tokens, which are style variables that can be used to write styles
consistent with the Codex design system. This is mainly useful for people who develop their own
components and want their appearance to be consistent with Codex.

The components package also uses these tokens internally for styling, but using the components
package does not require installing the tokens package.

#### Files
Releases of the tokens package contain the following files:
- `theme-wikimedia-ui.css`: The tokens as CSS variables (e.g. `--color-placeholder: #72777d;`).
- `theme-wikimedia-ui.less`: The tokens as Less variables (e.g. `@color-placeholder: #72777d;`).
- `theme-wikimedia-ui.scss`: The tokens as SASS variables (e.g. `$color-placeholder: #72777d;`).
- `theme-wikimedia-ui.json`: A JSON structure with detailed data about each token.

### Versioning
Codex follows [the semantic versioning standard](https://semver.org/). The current version is
`{{ version }}`.

If a release contains breaking changes, the major version number (the `n` in `n.x.y`) will be
incremented, and the breaking changes will be clearly documented in `CHANGELOG.md`. Each breaking
change must be preceded by a deprecating change at least a minor version before. A deprecating
change warns when using the functionality that is about to be changed, and provides an alternative
where applicable.

## Support

### Dark mode
Codex 1.5.0 introduced support for a "dark mode" color scheme. This is an optional feature
that can be used in several different ways. Typical usage will involve automatically switching
an application's colors to match the user's environment, and/or exposing a control that lets
the user toggle between light and dark color schemes manually.

#### Automatic color-mode switching
To support automatic switching between light and dark colors in your application (to match
the user's browser or OS settings), follow these steps.

**Import both the light and dark design tokens as CSS variables into your application's
main stylesheet.** Note that the exact file paths will depend on where you have
downloaded Codex; these examples assume that the library has been installed using npm.

```css
@import url( ./node_modules/@wikimedia/codex-design-tokens/theme-wikimedia-ui-root.css );
@import url( ./node_modules/@wikimedia/codex-design-tokens/theme-wikimedia-ui-mode-dark.css ) only screen and ( prefers-color-scheme: dark );
```

Alternatively, you can load these files as separate `<link>` elements in the head of your HTML
document:

  ```html
  <!-- The default light values will always be loaded -->
<link rel="stylesheet" href="./node_modules/@wikimedia/codex-design-tokens/theme-wikimedia-ui-root.css">
<!-- The dark values will only be loaded when needed -->
<link rel="stylesheet" href="./node_modules/@wikimedia/codex-design-tokens/theme-wikimedia-ui-mode-dark.css" media="( prefers-color-scheme: dark )">
  ```

Once you've done this, all Codex components will automatically use the correct light or dark
color tokens.

If you are writing custom CSS in your application and you want it to change as well, be sure
to reference the appropriate Codex color token instead of hardcoding values in your CSS.

```css
.my-custom-widget {
	background-color: var( --background-color-base );
}
```

### Internationalization (i18n)
Some Codex components contain interface text that is the same across features, for example the
"Select all rows" label of a Table or the "Search" button of a SearchInput. Codex ships English
defaults for these messages. To show them in another language, provide an
[i18n function](../components/types-and-constants#i18nfunction) to your application under the
key `'CdxI18nFunction'`:

```js
app.provide( 'CdxI18nFunction', ( messageKey, ...params ) => {
	// Return the translated string, or null to use the English default.
} );
```

The function receives:
- `messageKey`: The key of the message, for example `'cdx-table-select-all-label'`.
  All keys are listed in `messageKeys.json` in the 'dist/' directory of the
  [components package](#wikimedia-codex).
- `params`: The values of the message's parameters, in order. Your function inserts them into the
  translated string. In MediaWiki messages, the first value replaces `$1`, the second `$2`, and so
  on.

If the function returns `null` or `undefined` for a message key, or if no function is provided,
the component uses its English default. For messages that can also be set through a prop, the
prop value takes precedence over the provided message.

#### Inside MediaWiki
MediaWiki provides `mw.msg()` as the i18n function, together with translations of all Codex
messages. Codex components used in MediaWiki show translated text by default.

#### Outside MediaWiki
Provide a function that wraps your own i18n library. Many i18n libraries return the message key
when a translation is missing. Return `null` instead, so that the English default is used.
For example, with [vue-i18n](https://vue-i18n.intlify.dev/):

```js
import { createApp } from 'vue';
import { createI18n } from 'vue-i18n';

const i18n = createI18n( {
	locale: 'de',
	messages: {
		de: {
			'cdx-table-select-all-label': 'Alle Zeilen auswählen'
		}
	}
} );

const app = createApp( App );
app.use( i18n );
app.provide( 'CdxI18nFunction', ( messageKey, ...params ) => {
	if ( !i18n.global.te( messageKey ) ) {
		// Return null so that Codex uses the English default.
		return null;
	}
	return i18n.global.t( messageKey, params );
} );
```

vue-i18n inserts the parameters into `{0}`, `{1}` and so on.

For right-to-left languages, also refer to [Bidirectionality](#bidirectionality).

### Bidirectionality
Codex has limited support for [bidirectional text](https://en.wikipedia.org/wiki/Bidirectional_text).
It supports pages that are entirely in a left-to-right (LTR) script, or pages that are entirely
in a right-to-left (RTL) script. It does not support pages with a mix of LTR and RTL
content, or pages whose directionality changes at runtime, except in some special cases.

Codex provides two direction-specific stylesheets. On LTR pages, use `codex.style.css`; on RTL
pages, use `codex.style-rtl.css`.

::: tip Experimental Bidirectional Stylesheet
As of version `1.12.0`, the Codex package also includes a `codex.style-bidi.css` file. This is
an **experimental** stylesheet that supports client-side direction flipping via `[dir]` selectors.
:::

Some Codex components detect the direction of the surrounding content, and adjust their behavior
accordingly, for example in how they respond to the left and right arrow keys. Icons also adjust
to the surrounding direction. For more information on how bidirectionality is handled for icons,
refer to the [Icon component](../components/demos/icon.html#internationalization).

For more information on this topic, visit the [developer documentation on bidirectionality](../contributing/developing-components#bidirectional-text).

<style>
/* stylelint-enable selector-class-pattern */
</style>
