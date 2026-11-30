// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`Popover > matches the snapshot > Case 0 Basic usage 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <!--v-if-->
      <div
        class="cdx-popover__body cdx-popover__body--no-footer"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <!--v-if-->
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 1 With title 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <header
        class="cdx-popover__header"
      >
        <!-- @slot Customizable Popover header. -->
        
        <!--v-if-->
        <div
          class="cdx-popover__header__title"
        >
          Popover title
        </div>
        <div
          class="cdx-popover__header__button-wrapper"
        >
          <!--v-if-->
        </div>
        
      </header>
      <div
        class="cdx-popover__body cdx-popover__body--no-footer"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <!--v-if-->
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 2 With icon 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <header
        class="cdx-popover__header"
      >
        <!-- @slot Customizable Popover header. -->
        
        <span
          class="cdx-icon cdx-icon--medium cdx-popover__header__icon"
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
                d="M10 1a9 9 0 110 18 9 9 0 010-18M8 9v2h1v2H8v2h4v-2h-1V9zm1-4v2h2V5z"
              />
            </g>
          </svg>
        </span>
        <!--v-if-->
        <div
          class="cdx-popover__header__button-wrapper"
        >
          <!--v-if-->
        </div>
        
      </header>
      <div
        class="cdx-popover__body cdx-popover__body--no-footer"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <!--v-if-->
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 3 With close button 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <header
        class="cdx-popover__header"
      >
        <!-- @slot Customizable Popover header. -->
        
        <!--v-if-->
        <!--v-if-->
        <div
          class="cdx-popover__header__button-wrapper"
        >
          <button
            aria-label="Close"
            class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-popover__header__close-button"
            type="button"
          >
            <!-- @slot Button content -->
            
            <span
              class="cdx-icon cdx-icon--medium"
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
        
      </header>
      <div
        class="cdx-popover__body cdx-popover__body--no-footer"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <!--v-if-->
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 4 With custom close button label 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <header
        class="cdx-popover__header"
      >
        <!-- @slot Customizable Popover header. -->
        
        <!--v-if-->
        <!--v-if-->
        <div
          class="cdx-popover__header__button-wrapper"
        >
          <button
            aria-label="Dismiss"
            class="cdx-button cdx-button--action-default cdx-button--weight-quiet cdx-button--size-medium cdx-button--icon-only cdx-popover__header__close-button"
            type="button"
          >
            <!-- @slot Button content -->
            
            <span
              class="cdx-icon cdx-icon--medium"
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
        
      </header>
      <div
        class="cdx-popover__body cdx-popover__body--no-footer"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <!--v-if-->
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 5 With primary action 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <!--v-if-->
      <div
        class="cdx-popover__body"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <footer
        class="cdx-popover__footer"
      >
        <!-- @slot Customizable Popover footer. -->
        
        <div
          class="cdx-popover__footer__actions"
        >
          <button
            class="cdx-button cdx-button--action-progressive cdx-button--weight-primary cdx-button--size-medium cdx-button--framed cdx-popover__footer__primary-action"
          >
            <!-- @slot Button content -->
            
            Save
            
          </button>
          <!--v-if-->
        </div>
        
      </footer>
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 6 With default action 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <!--v-if-->
      <div
        class="cdx-popover__body"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <footer
        class="cdx-popover__footer"
      >
        <!-- @slot Customizable Popover footer. -->
        
        <div
          class="cdx-popover__footer__actions"
        >
          <!--v-if-->
          <button
            class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-popover__footer__default-action"
          >
            <!-- @slot Button content -->
            
            Cancel
            
          </button>
        </div>
        
      </footer>
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 7 With stacked actions 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <!--v-if-->
      <div
        class="cdx-popover__body"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <footer
        class="cdx-popover__footer"
      >
        <!-- @slot Customizable Popover footer. -->
        
        <div
          class="cdx-popover__footer__actions cdx-popover__footer__actions--vertical"
        >
          <button
            class="cdx-button cdx-button--action-progressive cdx-button--weight-primary cdx-button--size-medium cdx-button--framed cdx-popover__footer__primary-action"
          >
            <!-- @slot Button content -->
            
            Save
            
          </button>
          <button
            class="cdx-button cdx-button--action-default cdx-button--weight-normal cdx-button--size-medium cdx-button--framed cdx-popover__footer__default-action"
          >
            <!-- @slot Button content -->
            
            Cancel
            
          </button>
        </div>
        
      </footer>
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 8 With header and footer slots 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <header
        class="cdx-popover__header"
      >
        <!-- @slot Customizable Popover header. -->
        
        Custom header text
        
      </header>
      <div
        class="cdx-popover__body"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <footer
        class="cdx-popover__footer"
      >
        <!-- @slot Customizable Popover footer. -->
        
        Custom footer text
        
      </footer>
      <div
        class="cdx-popover__arrow"
        style="left: 0px; top: 0px; right: 0px; bottom: 0px; transform: none;"
      />
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;

exports[`Popover > matches the snapshot > Case 9 With hidden arrow 1`] = `
<teleport-stub
  disabled="true"
  to="body"
>
  <div
    class="cdx-popover__backdrop cdx-popover-floating-enter-from cdx-popover-floating-enter-active"
  >
    <div
      class="cdx-popover"
    >
      <!-- Focus trap start. -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
      <div
        class="cdx-popover-focus-trap"
        tabindex="-1"
      />
      <!--v-if-->
      <div
        class="cdx-popover__body cdx-popover__body--no-footer"
      >
        <!-- @slot Popover body content. -->
        
        Popover body content
        
      </div>
      <!--v-if-->
      <!--v-if-->
      <!-- Focus trap end -->
      <div
        class="cdx-popover-focus-trap"
        tabindex="0"
      />
    </div>
  </div>
</teleport-stub>
`;
