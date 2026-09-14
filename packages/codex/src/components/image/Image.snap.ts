// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`Image > matches the snapshot > Case 0 renders in the default state with a valid source: ({ src: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Full_moon_partially_obscured_by_atmosphere.jpg', alt: 'Valid image', width: 400, height: 220 }) => HTML 1`] = `
<div
  class="cdx-image"
>
  <img
    alt="Valid image"
    class="cdx-image__image cdx-image__image--object-position-center cdx-image__image--object-fit-cover cdx-image__image--is-loading"
    height="220"
    loading="lazy"
    src="https://upload.wikimedia.org/wikipedia/commons/d/df/Full_moon_partially_obscured_by_atmosphere.jpg"
    width="400"
  />
  <div
    class="cdx-image__placeholder"
    style="width: 400px; height: 220px;"
  >
    <span
      class="cdx-icon cdx-icon--medium cdx-image__placeholder__icon cdx-image__placeholder__icon--size-large"
    >
      <svg
        aria-hidden="true"
        height="20"
        viewBox="0 0 20 20"
        width="20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!--v-if-->
        <!-- eslint-disable vue/no-v-html -->
        <g>
          <path
            d="M1 1h18v18H1zm2 2v14h14V3zm5.5 8 2 2L15 8v7H5z"
          />
          <circle
            cx="6.5"
            cy="6.5"
            r="1.5"
          />
        </g>
      </svg>
    </span>
  </div>
</div>
`;

exports[`Image > matches the snapshot > Case 1 renders with a custom aspect ratio: ({ src: 'https://upload.wikimedia.org/wikipedia/commons/d/df/Full_moon_partially_obscured_by_atmosphere.jpg', alt: 'Image with aspect ratio', aspectRatio: '16:9', width: 400, height: 220 }) => HTML 1`] = `
<div
  class="cdx-image"
>
  <img
    alt="Image with aspect ratio"
    class="cdx-image__image cdx-image__image--16-9 cdx-image__image--object-position-center cdx-image__image--object-fit-cover cdx-image__image--is-loading"
    height="220"
    loading="lazy"
    src="https://upload.wikimedia.org/wikipedia/commons/d/df/Full_moon_partially_obscured_by_atmosphere.jpg"
    width="400"
  />
  <div
    class="cdx-image__placeholder cdx-image__placeholder--16-9"
    style="width: 400px; height: 220px;"
  >
    <span
      class="cdx-icon cdx-icon--medium cdx-image__placeholder__icon cdx-image__placeholder__icon--size-large"
    >
      <svg
        aria-hidden="true"
        height="20"
        viewBox="0 0 20 20"
        width="20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!--v-if-->
        <!-- eslint-disable vue/no-v-html -->
        <g>
          <path
            d="M1 1h18v18H1zm2 2v14h14V3zm5.5 8 2 2L15 8v7H5z"
          />
          <circle
            cx="6.5"
            cy="6.5"
            r="1.5"
          />
        </g>
      </svg>
    </span>
  </div>
</div>
`;
