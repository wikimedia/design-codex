// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`MultiselectLookup > matches the snapshot > Case 0 Default props: ({ inputChips: [], selected: [], menuItems: [] }) => HTML 1`] = `
<div
  class="cdx-multiselect-lookup"
>
  <div
    class="cdx-chip-input cdx-chip-input--status-default cdx-multiselect-lookup__chip-input"
  >
    <div
      aria-orientation="horizontal"
      class="cdx-chip-input__chips"
      role="listbox"
    >
      
      
      <input
        aria-autocomplete="list"
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-chip-input__input"
        role="combobox"
      />
    </div>
    <!--v-if-->
    <!-- Hidden status element (ARIA live region) for screen readers. -->
    <div
      aria-live="polite"
      class="cdx-chip-input__aria-status"
      role="status"
    />
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      aria-multiselectable="true"
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <li
        class="cdx-menu__no-results cdx-menu-item"
        role="option"
      >
        <!-- @slot Message to show if there are no menu items to display. -->
        
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`MultiselectLookup > matches the snapshot > Case 1 With menu items: ({ inputChips: [], selected: [], menuItems: [ { value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }, { value: 'c' }, { value: 'd', label: 'Option D' } ] }) => HTML 1`] = `
<div
  class="cdx-multiselect-lookup"
>
  <div
    class="cdx-chip-input cdx-chip-input--status-default cdx-multiselect-lookup__chip-input"
  >
    <div
      aria-orientation="horizontal"
      class="cdx-chip-input__chips"
      role="listbox"
    >
      
      
      <input
        aria-autocomplete="list"
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-chip-input__input"
        role="combobox"
      />
    </div>
    <!--v-if-->
    <!-- Hidden status element (ARIA live region) for screen readers. -->
    <div
      aria-live="polite"
      class="cdx-chip-input__aria-status"
      role="status"
    />
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      aria-multiselectable="true"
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
        aria-disabled="false"
        class="cdx-menu-item cdx-menu-item--enabled"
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

exports[`MultiselectLookup > matches the snapshot > Case 2 With input chips: ({ inputChips: [ { value: 'chip1' }, { value: 'chip 2', label: 'Chip 2' } ], selected: [], menuItems: [] }) => HTML 1`] = `
<div
  class="cdx-multiselect-lookup"
>
  <div
    class="cdx-chip-input cdx-chip-input--status-default cdx-multiselect-lookup__chip-input"
  >
    <div
      aria-orientation="horizontal"
      class="cdx-chip-input__chips"
      role="listbox"
    >
      
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-chip-input__item"
        role="option"
        tabindex="0"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          chip1
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-chip-input__item"
        role="option"
        tabindex="0"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          Chip 2
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      
      <input
        aria-autocomplete="list"
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-chip-input__input"
        role="combobox"
      />
    </div>
    <!--v-if-->
    <!-- Hidden status element (ARIA live region) for screen readers. -->
    <div
      aria-live="polite"
      class="cdx-chip-input__aria-status"
      role="status"
    />
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      aria-multiselectable="true"
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <li
        class="cdx-menu__no-results cdx-menu-item"
        role="option"
      >
        <!-- @slot Message to show if there are no menu items to display. -->
        
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`MultiselectLookup > matches the snapshot > Case 3 With input value: ({ inputChips: [], selected: [], menuItems: [], inputValue: 'Foo' }) => HTML 1`] = `
<div
  class="cdx-multiselect-lookup"
>
  <div
    class="cdx-chip-input cdx-chip-input--status-default cdx-multiselect-lookup__chip-input"
  >
    <div
      aria-orientation="horizontal"
      class="cdx-chip-input__chips"
      role="listbox"
    >
      
      
      <input
        aria-autocomplete="list"
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-chip-input__input"
        role="combobox"
      />
    </div>
    <!--v-if-->
    <!-- Hidden status element (ARIA live region) for screen readers. -->
    <div
      aria-live="polite"
      class="cdx-chip-input__aria-status"
      role="status"
    />
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      aria-multiselectable="true"
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <li
        class="cdx-menu__no-results cdx-menu-item"
        role="option"
      >
        <!-- @slot Message to show if there are no menu items to display. -->
        
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`MultiselectLookup > matches the snapshot > Case 4 With separate input: ({ inputChips: [ { value: 'chip1' }, { value: 'chip 2', label: 'Chip 2' } ], selected: [], menuItems: [], separateInput: true }) => HTML 1`] = `
<div
  class="cdx-multiselect-lookup"
>
  <div
    class="cdx-chip-input cdx-chip-input--has-separate-input cdx-chip-input--status-default cdx-multiselect-lookup__chip-input"
  >
    <div
      aria-orientation="horizontal"
      class="cdx-chip-input__chips"
      role="listbox"
    >
      
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-chip-input__item"
        role="option"
        tabindex="0"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          chip1
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-chip-input__item"
        role="option"
        tabindex="0"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          Chip 2
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      
      <!--v-if-->
    </div>
    <div
      class="cdx-chip-input__separate-input"
    >
      <input
        aria-autocomplete="list"
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-chip-input__input"
        role="combobox"
      />
    </div>
    <!-- Hidden status element (ARIA live region) for screen readers. -->
    <div
      aria-live="polite"
      class="cdx-chip-input__aria-status"
      role="status"
    />
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      aria-multiselectable="true"
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <li
        class="cdx-menu__no-results cdx-menu-item"
        role="option"
      >
        <!-- @slot Message to show if there are no menu items to display. -->
        
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`MultiselectLookup > matches the snapshot > Case 5 With error: ({ inputChips: [ { value: 'chip1' }, { value: 'chip 2', label: 'Chip 2' } ], selected: [], menuItems: [], status: 'error' }) => HTML 1`] = `
<div
  class="cdx-multiselect-lookup"
>
  <div
    class="cdx-chip-input cdx-chip-input--status-error cdx-multiselect-lookup__chip-input"
  >
    <div
      aria-orientation="horizontal"
      class="cdx-chip-input__chips"
      role="listbox"
    >
      
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-chip-input__item"
        role="option"
        tabindex="0"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          chip1
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-chip-input__item"
        role="option"
        tabindex="0"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          Chip 2
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      
      <input
        aria-autocomplete="list"
        aria-controls="v-0"
        aria-expanded="false"
        aria-invalid="true"
        autocomplete="off"
        class="cdx-chip-input__input"
        role="combobox"
      />
    </div>
    <!--v-if-->
    <!-- Hidden status element (ARIA live region) for screen readers. -->
    <div
      aria-live="polite"
      class="cdx-chip-input__aria-status"
      role="status"
    />
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      aria-multiselectable="true"
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <li
        class="cdx-menu__no-results cdx-menu-item"
        role="option"
      >
        <!-- @slot Message to show if there are no menu items to display. -->
        
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;

exports[`MultiselectLookup > matches the snapshot > Case 6 Disabled: ({ inputChips: [ { value: 'chip1' }, { value: 'chip 2', label: 'Chip 2' } ], selected: [], menuItems: [], disabled: true }) => HTML 1`] = `
<div
  class="cdx-multiselect-lookup cdx-multiselect-lookup--disabled"
>
  <div
    class="cdx-chip-input cdx-chip-input--status-default cdx-chip-input--disabled cdx-multiselect-lookup__chip-input"
  >
    <div
      aria-orientation="horizontal"
      class="cdx-chip-input__chips"
      role="listbox"
    >
      
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-input-chip--disabled cdx-chip-input__item"
        role="option"
        tabindex="-1"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          chip1
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          disabled=""
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      <div
        aria-description="Press Enter to edit or Delete to remove"
        class="cdx-input-chip cdx-input-chip--disabled cdx-chip-input__item"
        role="option"
        tabindex="-1"
      >
        <!--v-if-->
        <span
          class="cdx-input-chip__text"
        >
          <!-- @slot Chip text. -->
          
          Chip 2
          
        </span>
        <button
          aria-hidden="true"
          class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-input-chip__button"
          disabled=""
          tabindex="-1"
          type="button"
        >
          <!-- @slot Button content -->
          
          <span
            class="cdx-icon cdx-icon--x-small"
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
                  d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"
                />
              </g>
            </svg>
          </span>
          
        </button>
      </div>
      
      <input
        aria-autocomplete="list"
        aria-controls="v-0"
        aria-expanded="false"
        autocomplete="off"
        class="cdx-chip-input__input"
        disabled=""
        role="combobox"
      />
    </div>
    <!--v-if-->
    <!-- Hidden status element (ARIA live region) for screen readers. -->
    <div
      aria-live="polite"
      class="cdx-chip-input__aria-status"
      role="status"
    />
  </div>
  <!--teleport start-->
  <div
    class="cdx-menu"
    style="display: none;"
  >
    <ul
      aria-multiselectable="true"
      class="cdx-menu__listbox"
      id="v-0"
      role="listbox"
      tabindex="-1"
    >
      <!--v-if-->
      <li
        class="cdx-menu__no-results cdx-menu-item"
        role="option"
      >
        <!-- @slot Message to show if there are no menu items to display. -->
        
        
      </li>
      
      
      <!--v-if-->
    </ul>
  </div>
  <!--teleport end-->
</div>
`;
