// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`Combobox > matches the snapshot > Case 0 No selection: ({ menuItems: [ { value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c' }, { value: 'd', label: 'Option D', disabled: true } ], selected: '' }) => HTML 1`] = `
<div
  class="cdx-combobox"
>
  <div
    class="cdx-combobox__input-wrapper"
  >
    <div
      class="cdx-text-input cdx-text-input--status-default cdx-combobox__input"
    >
      <!-- size="1" is to prevent the browser from setting an implicit min-width -->
      <input
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-text-input__input"
        role="combobox"
        size="1"
        type="text"
      />
      <!--v-if-->
      <!--v-if-->
      <!--v-if-->
    </div>
    <!-- Button is only useful for mouse/touch users, hence skipping it for keyboard
				(\`tabindex="-1"\`) and assistive technology users (\`aria-hidden="true"\`). -->
    <button
      aria-hidden="true"
      class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-button--icon-only cdx-combobox__expand-button"
      tabindex="-1"
      type="button"
    >
      <!-- @slot Button content -->
      
      <span
        class="cdx-icon cdx-icon--medium cdx-combobox__expand-icon"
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
              d="m16.7 8-6 6H9.3l-6-6 1.4-1.4 5.3 5.3 5.3-5.3z"
            />
          </g>
        </svg>
      </span>
      
    </button>
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <!--v-if-->
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-1"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option A
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-2"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option B
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-3"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                c
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="true"
        class="cdx-menu-item cdx-menu-item--disabled"
        id="v-1-4"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option D
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`Combobox > matches the snapshot > Case 1 Menu item with label selected: ({ menuItems: [ { value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c' }, { value: 'd', label: 'Option D', disabled: true } ], selected: 'a' }) => HTML 1`] = `
<div
  class="cdx-combobox"
>
  <div
    class="cdx-combobox__input-wrapper"
  >
    <div
      class="cdx-text-input cdx-text-input--status-default cdx-combobox__input"
    >
      <!-- size="1" is to prevent the browser from setting an implicit min-width -->
      <input
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-text-input__input cdx-text-input__input--has-value"
        role="combobox"
        size="1"
        type="text"
      />
      <!--v-if-->
      <!--v-if-->
      <!--v-if-->
    </div>
    <!-- Button is only useful for mouse/touch users, hence skipping it for keyboard
				(\`tabindex="-1"\`) and assistive technology users (\`aria-hidden="true"\`). -->
    <button
      aria-hidden="true"
      class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-button--icon-only cdx-combobox__expand-button"
      tabindex="-1"
      type="button"
    >
      <!-- @slot Button content -->
      
      <span
        class="cdx-icon cdx-icon--medium cdx-combobox__expand-icon"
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
              d="m16.7 8-6 6H9.3l-6-6 1.4-1.4 5.3 5.3 5.3-5.3z"
            />
          </g>
        </svg>
      </span>
      
    </button>
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <!--v-if-->
      
      
      <li
        aria-disabled="false"
        aria-selected="true"
        class="cdx-menu-item cdx-menu-item--selected cdx-menu-item--enabled"
        id="v-1-1"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option A
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-2"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option B
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-3"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                c
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="true"
        class="cdx-menu-item cdx-menu-item--disabled"
        id="v-1-4"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option D
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`Combobox > matches the snapshot > Case 2 Menu item with no label selected: ({ menuItems: [ { value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c' }, { value: 'd', label: 'Option D', disabled: true } ], selected: 'c' }) => HTML 1`] = `
<div
  class="cdx-combobox"
>
  <div
    class="cdx-combobox__input-wrapper"
  >
    <div
      class="cdx-text-input cdx-text-input--status-default cdx-combobox__input"
    >
      <!-- size="1" is to prevent the browser from setting an implicit min-width -->
      <input
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-text-input__input cdx-text-input__input--has-value"
        role="combobox"
        size="1"
        type="text"
      />
      <!--v-if-->
      <!--v-if-->
      <!--v-if-->
    </div>
    <!-- Button is only useful for mouse/touch users, hence skipping it for keyboard
				(\`tabindex="-1"\`) and assistive technology users (\`aria-hidden="true"\`). -->
    <button
      aria-hidden="true"
      class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-button--icon-only cdx-combobox__expand-button"
      tabindex="-1"
      type="button"
    >
      <!-- @slot Button content -->
      
      <span
        class="cdx-icon cdx-icon--medium cdx-combobox__expand-icon"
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
              d="m16.7 8-6 6H9.3l-6-6 1.4-1.4 5.3 5.3 5.3-5.3z"
            />
          </g>
        </svg>
      </span>
      
    </button>
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <!--v-if-->
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-1"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option A
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-2"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option B
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        aria-selected="true"
        class="cdx-menu-item cdx-menu-item--selected cdx-menu-item--enabled"
        id="v-1-3"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                c
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="true"
        class="cdx-menu-item cdx-menu-item--disabled"
        id="v-1-4"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option D
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`Combobox > matches the snapshot > Case 3 Disabled: ({ menuItems: [ { value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c' }, { value: 'd', label: 'Option D', disabled: true } ], selected: '', disabled: true }) => HTML 1`] = `
<div
  class="cdx-combobox cdx-combobox--disabled"
>
  <div
    class="cdx-combobox__input-wrapper"
  >
    <div
      class="cdx-text-input cdx-text-input--status-default cdx-combobox__input"
    >
      <!-- size="1" is to prevent the browser from setting an implicit min-width -->
      <input
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-text-input__input"
        disabled=""
        role="combobox"
        size="1"
        type="text"
      />
      <!--v-if-->
      <!--v-if-->
      <!--v-if-->
    </div>
    <!-- Button is only useful for mouse/touch users, hence skipping it for keyboard
				(\`tabindex="-1"\`) and assistive technology users (\`aria-hidden="true"\`). -->
    <button
      aria-hidden="true"
      class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-button--icon-only cdx-combobox__expand-button"
      disabled=""
      tabindex="-1"
      type="button"
    >
      <!-- @slot Button content -->
      
      <span
        class="cdx-icon cdx-icon--medium cdx-combobox__expand-icon"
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
              d="m16.7 8-6 6H9.3l-6-6 1.4-1.4 5.3 5.3 5.3-5.3z"
            />
          </g>
        </svg>
      </span>
      
    </button>
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <!--v-if-->
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-1"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option A
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-2"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option B
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-3"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                c
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="true"
        class="cdx-menu-item cdx-menu-item--disabled"
        id="v-1-4"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option D
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`Combobox > matches the snapshot > Case 4 With error status: ({ menuItems: [ { value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c' }, { value: 'd', label: 'Option D', disabled: true } ], selected: '', status: 'error' }) => HTML 1`] = `
<div
  class="cdx-combobox"
>
  <div
    class="cdx-combobox__input-wrapper"
  >
    <div
      class="cdx-text-input cdx-text-input--status-error cdx-combobox__input"
    >
      <!-- size="1" is to prevent the browser from setting an implicit min-width -->
      <input
        aria-controls="v-0"
        aria-expanded="false"
        aria-invalid="true"
        autocomplete="off"
        class="cdx-text-input__input"
        role="combobox"
        size="1"
        type="text"
      />
      <!--v-if-->
      <!--v-if-->
      <!--v-if-->
    </div>
    <!-- Button is only useful for mouse/touch users, hence skipping it for keyboard
				(\`tabindex="-1"\`) and assistive technology users (\`aria-hidden="true"\`). -->
    <button
      aria-hidden="true"
      class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-button--icon-only cdx-combobox__expand-button"
      tabindex="-1"
      type="button"
    >
      <!-- @slot Button content -->
      
      <span
        class="cdx-icon cdx-icon--medium cdx-combobox__expand-icon"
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
              d="m16.7 8-6 6H9.3l-6-6 1.4-1.4 5.3 5.3 5.3-5.3z"
            />
          </g>
        </svg>
      </span>
      
    </button>
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <!--v-if-->
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-1"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option A
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-2"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option B
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-3"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                c
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="true"
        class="cdx-menu-item cdx-menu-item--disabled"
        id="v-1-4"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option D
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`Combobox > matches the snapshot > Case 5 With placeholder: ({ menuItems: [ { value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c' }, { value: 'd', label: 'Option D', disabled: true } ], selected: '' }) => HTML 1`] = `
<div
  class="cdx-combobox"
>
  <div
    class="cdx-combobox__input-wrapper"
  >
    <div
      class="cdx-text-input cdx-text-input--status-default cdx-combobox__input"
    >
      <!-- size="1" is to prevent the browser from setting an implicit min-width -->
      <input
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-text-input__input"
        placeholder="Choose an option"
        role="combobox"
        size="1"
        type="text"
      />
      <!--v-if-->
      <!--v-if-->
      <!--v-if-->
    </div>
    <!-- Button is only useful for mouse/touch users, hence skipping it for keyboard
				(\`tabindex="-1"\`) and assistive technology users (\`aria-hidden="true"\`). -->
    <button
      aria-hidden="true"
      class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-button--icon-only cdx-combobox__expand-button"
      tabindex="-1"
      type="button"
    >
      <!-- @slot Button content -->
      
      <span
        class="cdx-icon cdx-icon--medium cdx-combobox__expand-icon"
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
              d="m16.7 8-6 6H9.3l-6-6 1.4-1.4 5.3 5.3 5.3-5.3z"
            />
          </g>
        </svg>
      </span>
      
    </button>
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <!--v-if-->
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-1"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option A
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-2"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option B
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
        id="v-1-3"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                c
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <li
        aria-disabled="true"
        class="cdx-menu-item cdx-menu-item--disabled"
        id="v-1-4"
        role="option"
      >
        <!-- @slot Custom menu item content. -->
        
        <span
          class="cdx-menu-item__content"
        >
          <!-- Thumbnail, thumbnail placeholder, or icon. -->
          <!--v-if-->
          <!-- Item text. -->
          <span
            class="cdx-menu-item__text"
          >
            <!-- Item label. -->
            <span
              class="cdx-menu-item__text__label"
            >
              <bdi>
                Option D
              </bdi>
            </span>
            <!-- Item search query match (e.g. alias). -->
            <!--v-if-->
            <!-- Item label supporting text. -->
            <!--v-if-->
            <!-- Item description. -->
            <!--v-if-->
          </span>
          <!--v-if-->
        </span>
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;
