<template>
	<div class="skeleton-image-demo">
		<cdx-skeleton
			shape="rectangle"
			class="skeleton-image-demo__image"
			:announce="true"
		/>
	</div>
</template>

<script>
import { defineComponent } from 'vue';
import { CdxSkeleton } from '@wikimedia/codex';

export default defineComponent( {
	name: 'SkeletonImageDemo',
	components: { CdxSkeleton }
} );
</script>

<style lang="less">
@import ( reference ) '@wikimedia/codex-design-tokens/theme-wikimedia-ui.less';

.skeleton-image-demo {
	max-width: @size-2400;

	// Use two classes, so this overrides the height that the
	// `.cdx-skeleton--rectangle` class sets.
	.skeleton-image-demo__image {
		aspect-ratio: 16 / 9;
		height: auto;
	}
}
</style>
