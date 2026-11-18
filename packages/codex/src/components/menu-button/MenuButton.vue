<template>
	<div
		class="cdx-menu-button"
		:class="rootClasses"
		:style="rootStyle"
	>
		<cdx-button
			:id="buttonId"
			ref="button"
			v-bind="otherAttrs"
			:disabled="computedDisabled"
			:weight="weight"
			:action="action"
			aria-haspopup="menu"
			:aria-controls="menuId"
			:aria-expanded="expanded"
			:class="{ 'cdx-button--is-active': expanded }"
			@click="onClick"
			@blur="onBlur"
			@keydown="onKeydown"
		>
			<!-- @slot MenuButton content -->
			<slot />
		</cdx-button>
		<div class="cdx-menu-button__menu-wrapper">
			<cdx-menu
				:id="menuId"
				ref="menu"
				v-model:selected="modelWrapper"
				v-model:expanded="expanded"
				class="cdx-menu-button__menu"
				:menu-items="menuItems"
				v-bind="menuConfig"
				role="menu"
				:aria-labelledby="buttonId"
				:footer="footer"
				@keydown="onMenuKeydown"
				@focusout="onMenuFocusout"
				@load-more="$emit( 'load-more' )"
			>
				<template #default="{ menuItem }">
					<!--
						@slot Display of an individual item in the menu
						@binding {MenuItemData} menu-item The current menu item
					-->
					<slot name="menu-item" :menu-item="menuItem" />
				</template>
			</cdx-menu>
		</div>
	</div>
</template>

<script lang="ts">
import {
	PropType,
	Ref,
	ComponentPublicInstance,
	defineComponent,
	computed,
	nextTick,
	onUnmounted,
	ref,
	toRef,
	watch,
	useId
} from 'vue';

import CdxButton from '../button/Button.vue';
import CdxMenu from '../menu/Menu.vue';
import useFieldData from '../../composables/useFieldData';
import useFloatingMenu from '../../composables/useFloatingMenu';
import useModelWrapper from '../../composables/useModelWrapper';
import useSplitAttributes from '../../composables/useSplitAttributes';
import {
	MenuButtonItemData,
	MenuGroupData,
	MenuConfig,
	MenuItemData,
	MenuItemDataWithId,
	MenuItemValue,
	ButtonAction,
	ButtonWeight
} from '../../types';

export default defineComponent( {
	name: 'CdxMenuButton',
	components: {
		CdxButton,
		CdxMenu
	},
	inheritAttrs: false,
	// expose is temporarily disabled to work around a Vue / vue-tsc bug, see
	// https://github.com/vuejs/language-tools/issues/5069
	/*
	expose: [
		'focus'
	],
	*/
	props: {
		/**
		 * Value of the current selection.
		 *
		 * This prop should be initialized to `null` (for single-select) or an empty array (for
		 * multi-select) rather than using a falsy value.
		 *
		 * Must be bound with `v-model:selected`.
		 */
		selected: {
			// eslint-disable-next-line vue/max-len
			type: [ String, Number, Array, null ] as PropType<MenuItemValue | MenuItemValue[] | null>,
			required: true
		},

		/**
		 * Menu items and/or menu group definitions.
		 *
		 * Menu groups and individual menu items will be output in the order they appear here.
		 */
		menuItems: {
			type: Array as PropType<( MenuButtonItemData|MenuGroupData )[]>,
			required: true
		},

		/**
		 * Configuration for various menu features. All properties default to false.
		 *
		 * See the MenuConfig type.
		 *
		 * @default {}
		 */
		menuConfig: {
			type: Object as PropType<MenuConfig>,
			default: () => ( {} as MenuConfig )
		},

		/**
		 * The kind of action that will be taken on click.
		 *
		 * @values 'default', 'progressive', 'destructive'
		 */
		action: {
			type: String as PropType<ButtonAction>,
			default: 'default',
		},

		/**
		 * Visual prominence of Button.
		 *
		 * @values 'normal', 'primary', 'quiet'
		 */
		weight: {
			type: String as PropType<ButtonWeight>,
			default: 'quiet',
		},

		/**
		 * Whether the dropdown is disabled.
		 */
		disabled: {
			type: Boolean,
			default: false
		},

		/**
		 * Interactive footer item.
		 *
		 * This is a special menu item which is pinned to the bottom of the menu. When scrolling is
		 * enabled within the menu, the footer item will always be visible at the bottom of the
		 * menu. When scrolling is not enabled, the footer item will simply appear as the last menu
		 * item.
		 *
		 * The footer item is selectable, like other menu items.
		 */
		footer: {
			type: Object as PropType<MenuItemData>,
			default: null
		}
	},

	emits: [
		/**
		 * When the selected value changes.
		 *
		 * @property {string | number} selected The new selected value
		 */
		'update:selected',
		/**
		 * When the user scrolls towards the bottom of the menu.
		 *
		 * If it is possible to add or load more menu items, now would be a good moment
		 * so that the user can experience infinite scrolling.
		 */
		'load-more',
		/**
		 * When the menu opens or closes.
		 *
		 * This event is for notification only.
		 *
		 * @property {boolean} expanded Whether the menu is now expanded
		 */
		'update:expanded'
	],

	setup( props, { emit, attrs } ) {
		const menu = ref<InstanceType<typeof CdxMenu>>();
		const button = ref<InstanceType<typeof CdxButton>>();
		const selectedProp = toRef( props, 'selected' );
		const modelWrapper = useModelWrapper( selectedProp, emit, 'update:selected' );
		const expanded = ref( false );
		const buttonId = useId();
		const menuId = useId();
		const { computedDisabled } = useFieldData( toRef( props, 'disabled' ) );

		// Get helpers from useSplitAttributes() composable.
		const { rootClasses, rootStyle, otherAttrs } = useSplitAttributes( attrs );

		// Track whether a keyboard action was just handled to prevent click event
		let keyboardActionHandled = false;

		/**
		 * Ignore the click that CdxButton sends on keyup of the Enter or Space key. Clear the
		 * flag after keyup, so that the next mouse click is not ignored when no click comes.
		 */
		function suppressNextClick() {
			keyboardActionHandled = true;
			document.addEventListener( 'keyup', () => {
				// Wait for a possible click after keyup.
				setTimeout( () => {
					keyboardActionHandled = false;
				} );
			}, { once: true, capture: true } );
		}

		function getButtonElement(): HTMLElement | undefined {
			return button.value?.$el as HTMLElement | undefined;
		}

		function isInMenu( element: EventTarget | null ): boolean {
			return !!element && !!menu.value?.getRootElement()?.contains( element as Node );
		}

		/**
		 * Move focus to a menu item.
		 *
		 * When the menu opens for the first time, Floating UI keeps it at `visibility: hidden`
		 * until it has a position. A hidden item cannot get focus. Thus try again in the next
		 * animation frame.
		 *
		 * @param id ID of the menu item element
		 */
		function focusMenuItem( id: string ) {
			const tryFocus = (): boolean => {
				const itemElement = document.getElementById( id );
				itemElement?.focus( { preventScroll: true } );
				return !!itemElement && document.activeElement === itemElement;
			};
			if ( !tryFocus() ) {
				requestAnimationFrame( () => {
					if ( expanded.value ) {
						tryFocus();
					}
				} );
			}
		}

		/**
		 * Open the menu and highlight the first or the last enabled item. The highlight moves
		 * focus to that item, see the watcher below.
		 *
		 * @param position Which enabled item to highlight
		 */
		function openAndHighlight( position: 'first' | 'last' ) {
			expanded.value = true;
			// The Menu handles Home and End only after it gets the new `expanded` prop.
			// eslint-disable-next-line @typescript-eslint/no-floating-promises
			nextTick( () => {
				const key = position === 'first' ? 'Home' : 'End';
				menu.value?.delegateKeyNavigation( new KeyboardEvent( 'keydown', { key } ) );
			} );
		}

		function onKeydown( e: KeyboardEvent ) {
			if (
				!menu.value ||
				computedDisabled.value ||
				props.menuItems.length === 0
			) {
				return;
			}

			// Handle Enter and Space keys.
			if ( e.key === 'Enter' || e.key === ' ' ) {
				// A held Enter or Space key must not open the menu again after a selection.
				if ( e.repeat ) {
					e.preventDefault();
					return;
				}

				// Check if a menu item is highlighted
				const highlightedItem = menu.value.getHighlightedMenuItem();
				const highlightedViaKeyboard = menu.value.getHighlightedViaKeyboard();

				if ( expanded.value && highlightedItem && highlightedViaKeyboard ) {
					// When a menu item is highlighted, delegate to menu to select it
					menu.value.delegateKeyNavigation( e );
				} else if ( expanded.value ) {
					e.preventDefault();
					expanded.value = false;
				} else {
					e.preventDefault();
					// Focus moves into the menu before keyup. If focus stays on the button,
					// CdxButton clicks on keyup, which must not close the menu again.
					suppressNextClick();
					openAndHighlight( 'first' );
					return;
				}

				suppressNextClick();
				return;
			}

			if ( !expanded.value && ( e.key === 'ArrowDown' || e.key === 'ArrowUp' ) ) {
				e.preventDefault();
				openAndHighlight( e.key === 'ArrowDown' ? 'first' : 'last' );
				return;
			}

			// Delegate other keys to menu for navigation
			menu.value.delegateKeyNavigation( e );
		}

		/**
		 * Handle keys while focus is on a menu item.
		 *
		 * @param e
		 */
		function onMenuKeydown( e: KeyboardEvent ) {
			if ( !menu.value ) {
				return;
			}

			if ( e.key === 'Tab' ) {
				// Close the menu without a selection. Move focus to the button before the
				// default action, so that Tab continues from the button and not from the
				// teleported menu.
				expanded.value = false;
				getButtonElement()?.focus();
				return;
			}

			// A held Enter or Space key must not select an item more than once. Only a
			// multi-select menu needs this: the Space key keeps it open with focus on the item.
			// In a single-select menu, the first key press closes the menu and focus goes to
			// the button.
			if ( ( e.key === 'Enter' || e.key === ' ' ) && e.repeat ) {
				e.preventDefault();
				return;
			}

			// The mouse can move the highlight away from the focused item. Keys act on the
			// focused item, so highlight it first.
			const focusedItem = menu.value.getComputedMenuItems()
				.find( ( item ) => item.id === ( e.target as Element ).id );
			if (
				focusedItem &&
				!( menu.value.getHighlightedViaKeyboard() &&
					menu.value.getHighlightedMenuItem()?.id === focusedItem.id )
			) {
				menu.value.handleMenuItemChange( 'highlightedViaKeyboard', focusedItem );
			}

			menu.value.delegateKeyNavigation( e, { characterNavigation: true } );

			// A multi-select menu stays open after a selection, so that Space can check several
			// items. Enter checks the item and closes the menu, as in the WAI-ARIA menu pattern.
			if ( e.key === 'Enter' && Array.isArray( props.selected ) && focusedItem && !focusedItem.disabled ) {
				expanded.value = false;
			}

			// When the Enter or Space key selects an item, focus goes back to the button before
			// keyup. CdxButton then clicks on keyup, which must not open the menu again.
			if ( ( e.key === 'Enter' || e.key === ' ' ) && !expanded.value ) {
				suppressNextClick();
			}
		}

		function onClick() {
			// Ignore click events when keyboard events were already handled.
			// This prevents the menu from toggling again (immediately closing
			// the menu) on keyup.
			if ( keyboardActionHandled ) {
				keyboardActionHandled = false;
				return;
			}
			if ( expanded.value ) {
				expanded.value = false;
				return;
			}
			// Assistive technology can send the same events as a mouse, for example VoiceOver
			// in Chrome. Thus move focus into the menu on every click, so that screen readers
			// announce the item. Do not highlight the item, because mouse users do not expect it.
			// The Menu highlights the selected item when it opens. Focus that item, so that keys
			// act on the visible highlight.
			expanded.value = true;
			// eslint-disable-next-line @typescript-eslint/no-floating-promises
			nextTick( () => {
				const targetItem: MenuItemDataWithId | undefined =
					menu.value?.getHighlightedMenuItem() ??
					menu.value?.getComputedMenuItems().find( ( item ) => !item.disabled );
				if ( targetItem ) {
					focusMenuItem( targetItem.id );
				}
			} );
		}

		function onBlur( e: FocusEvent ) {
			if ( !isInMenu( e.relatedTarget ) ) {
				expanded.value = false;
			}
		}

		function onMenuFocusout( e: FocusEvent ) {
			if ( !isInMenu( e.relatedTarget ) && e.relatedTarget !== getButtonElement() ) {
				expanded.value = false;
			}
		}

		/**
		 * Close the menu on a press outside the button and the menu.
		 *
		 * Safari does not focus a button on a click or tap, and iOS Safari does not move focus
		 * when the user taps text. The blur and focusout handlers then do not fire.
		 *
		 * @param e
		 */
		function onDocumentPointerdown( e: PointerEvent ) {
			const target = e.target as Node;
			if (
				// The viewport's native scrollbar (T388302).
				target !== document.documentElement &&
				!getButtonElement()?.contains( target ) &&
				!isInMenu( target )
			) {
				expanded.value = false;
			}
		}

		function removeDocumentPointerdownListener() {
			document.removeEventListener( 'pointerdown', onDocumentPointerdown, true );
		}

		const highlightedViaKeyboardId = computed( (): string | undefined => {
			const item = menu.value?.getHighlightedMenuItem();
			return item && menu.value?.getHighlightedViaKeyboard() ? item.id : undefined;
		} );

		// Move focus to the item that the keyboard highlights, so that screen readers announce
		// it. Use flush 'post', because the menu must be visible before it can get focus.
		watch( highlightedViaKeyboardId, ( id ) => {
			if ( id ) {
				focusMenuItem( id );
			}
		}, { flush: 'post' } );

		// Watch the ref instead of the Menu event, because this component
		// also changes the state on click, blur and keys. Listen for presses
		// outside only while the menu is open. Return focus to the button when
		// the menu closes with focus inside it.
		watch( expanded, ( newVal ) => {
			emit( 'update:expanded', newVal );
			if ( newVal ) {
				document.addEventListener( 'pointerdown', onDocumentPointerdown, true );
				return;
			}
			removeDocumentPointerdownListener();
			if ( isInMenu( document.activeElement ) ) {
				getButtonElement()?.focus( { preventScroll: true } );
			}
		} );

		onUnmounted( removeDocumentPointerdownListener );

		useFloatingMenu( button as Ref<ComponentPublicInstance>, menu, {
			useAvailableWidth: true,
			placement: 'bottom-start',
			offset: 4
		} );

		return {
			computedDisabled,
			expanded,
			menu,
			menuId,
			modelWrapper,
			onKeydown,
			onMenuKeydown,
			onClick,
			onBlur,
			onMenuFocusout,
			button,
			buttonId,
			rootClasses,
			rootStyle,
			otherAttrs
		};
	},

	// Public methods
	// These must be in the methods block, not in the setup function, otherwise their documentation
	// won't be picked up by vue-docgen
	methods: {
		/**
		 * Focus the component's toggle button.
		 *
		 * @public
		 */
		focus(): void {
			const button = this.$refs.button as InstanceType<typeof CdxButton>;
			button.$el.focus();
		}
	}
} );
</script>

<style lang="less">
@import ( reference ) '@wikimedia/codex-design-tokens/theme-wikimedia-ui.less';

.cdx-menu-button {
	&__menu-wrapper {
		position: relative;
	}

	&__menu {
		min-width: @size-800;
		max-width: @size-1600;
	}

	// Overrides when used within a scrollable container in another component (e.g. Dialog)
	.cdx-scrollable-container & {
		&__menu-wrapper {
			// The menu is positioned relative to a positioned ancestor of the scrollable container
			// (e.g. the Dialog's backdrop), not the triggering element.
			position: static;
		}
	}
}
</style>
