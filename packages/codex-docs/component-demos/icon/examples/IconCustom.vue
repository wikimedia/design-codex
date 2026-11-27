<template>
	<p>
		<cdx-icon :icon="myIconRing" /> Custom icon
	</p>
</template>

<script>
import { defineComponent } from 'vue';
import { CdxIcon } from '@wikimedia/codex';

// A ring: the shapes of a 20×20 SVG image, without the <svg> element.
const myIconRing = '<path d="M10 0a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12"/>';

export default defineComponent( {
	name: 'IconCustom',
	components: { CdxIcon },
	setup() {
		return {
			myIconRing
		};
	}
} );
</script>
