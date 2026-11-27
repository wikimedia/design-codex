<template>
	<div class="skeleton-text-demo" aria-busy="true">
		<cdx-skeleton class="skeleton-text-demo__title" :announce="true" />
		<cdx-skeleton />
		<cdx-skeleton />
		<cdx-skeleton class="skeleton-text-demo__last-line" />
	</div>
</template>

<script>
import { defineComponent } from 'vue';
import { CdxSkeleton } from '@wikimedia/codex';

export default defineComponent( {
	name: 'SkeletonTextDemo',
	components: { CdxSkeleton }
} );
</script>

<style lang="less">
@import ( reference ) '@wikimedia/codex-design-tokens/theme-wikimedia-ui.less';

.skeleton-text-demo {
	display: flex;
	flex-direction: column;
	gap: @spacing-25;

	// A line is as tall as one line of text. Give the title line the font size
	// and line height of the title it replaces.
	&__title {
		width: @size-half;
		margin-bottom: @spacing-50;
		font-size: @font-size-x-large;
		line-height: @line-height-x-large;
	}

	// Make the last line shorter, like the last line of a paragraph.
	&__last-line {
		width: @size-third;
	}
}
</style>
