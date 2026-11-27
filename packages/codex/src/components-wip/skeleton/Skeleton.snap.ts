// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`Skeleton > matches the snapshot > Case 0 Default props: ({}) => HTML 1`] = `
<span
  class="cdx-skeleton cdx-skeleton--line"
>
  <!--
			The animated "shimmer" element. Hide from assistive technology since
			it's purely decorative and there's no meaningful content.
		-->
  <span
    aria-hidden="true"
    class="cdx-skeleton__shimmer"
  />
  <!--
			Visually-hidden status announcement. It is opt-in. Enable it on
			exactly one skeleton per loading region to prevent repeated
			"Loading" announcements. The region is rendered empty first, and
			the text is added after a delay, so that screen readers announce it.
		-->
  <!--v-if-->
</span>
`;

exports[`Skeleton > matches the snapshot > Case 1 line shape: ({ shape: 'line' }) => HTML 1`] = `
<span
  class="cdx-skeleton cdx-skeleton--line"
>
  <!--
			The animated "shimmer" element. Hide from assistive technology since
			it's purely decorative and there's no meaningful content.
		-->
  <span
    aria-hidden="true"
    class="cdx-skeleton__shimmer"
  />
  <!--
			Visually-hidden status announcement. It is opt-in. Enable it on
			exactly one skeleton per loading region to prevent repeated
			"Loading" announcements. The region is rendered empty first, and
			the text is added after a delay, so that screen readers announce it.
		-->
  <!--v-if-->
</span>
`;

exports[`Skeleton > matches the snapshot > Case 2 rectangle shape: ({ shape: 'rectangle' }) => HTML 1`] = `
<span
  class="cdx-skeleton cdx-skeleton--rectangle"
>
  <!--
			The animated "shimmer" element. Hide from assistive technology since
			it's purely decorative and there's no meaningful content.
		-->
  <span
    aria-hidden="true"
    class="cdx-skeleton__shimmer"
  />
  <!--
			Visually-hidden status announcement. It is opt-in. Enable it on
			exactly one skeleton per loading region to prevent repeated
			"Loading" announcements. The region is rendered empty first, and
			the text is added after a delay, so that screen readers announce it.
		-->
  <!--v-if-->
</span>
`;

exports[`Skeleton > matches the snapshot > Case 3 line shape with announcement: ({ shape: 'line', announce: true }) => HTML 1`] = `
<span
  class="cdx-skeleton cdx-skeleton--line"
>
  <!--
			The animated "shimmer" element. Hide from assistive technology since
			it's purely decorative and there's no meaningful content.
		-->
  <span
    aria-hidden="true"
    class="cdx-skeleton__shimmer"
  />
  <!--
			Visually-hidden status announcement. It is opt-in. Enable it on
			exactly one skeleton per loading region to prevent repeated
			"Loading" announcements. The region is rendered empty first, and
			the text is added after a delay, so that screen readers announce it.
		-->
  <span
    aria-live="polite"
    class="cdx-skeleton__label"
    role="status"
  />
</span>
`;

exports[`Skeleton > matches the snapshot > Case 4 rectangle shape with announcement: ({ shape: 'rectangle', announce: true }) => HTML 1`] = `
<span
  class="cdx-skeleton cdx-skeleton--rectangle"
>
  <!--
			The animated "shimmer" element. Hide from assistive technology since
			it's purely decorative and there's no meaningful content.
		-->
  <span
    aria-hidden="true"
    class="cdx-skeleton__shimmer"
  />
  <!--
			Visually-hidden status announcement. It is opt-in. Enable it on
			exactly one skeleton per loading region to prevent repeated
			"Loading" announcements. The region is rendered empty first, and
			the text is added after a delay, so that screen readers announce it.
		-->
  <span
    aria-live="polite"
    class="cdx-skeleton__label"
    role="status"
  />
</span>
`;
