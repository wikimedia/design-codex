import { Icon, cdxIconInfoFilled } from '@wikimedia/codex-icons';
import { ModalAction, PrimaryModalAction } from '../../types';
import { config, mount, shallowMount } from '@vue/test-utils';
import { nextTick, reactive, ref } from 'vue';
import type { Mock } from 'vitest';

import CdxPopover from './Popover.vue';
import CdxToggleButton from '../../components/toggle-button/ToggleButton.vue';
import { Placement, useFloating } from '@floating-ui/vue';

// Mock `useFloating` from FloatingUI. If we use the real composable, the test will crash in an
// infinite loop of repositioning. The middleware helpers stay real, as Popover reads them eagerly.
// TODO: Consider moving this to a Vitest setup file to provide a global mock.
vi.mock( '@floating-ui/vue', async ( importOriginal ) => ( {
	...await importOriginal<typeof import( '@floating-ui/vue' )>(),
	useFloating: vi.fn( () => ( {
		floatingStyles: {
			position: 'absolute',
			left: '0px',
			top: '0px'
		},
		middlewareData: ref( {} ),
		placement: ref( 'bottom' ),
		x: ref(),
		y: ref()
	} ) )
} ) );

// Mock useBreakpoint to control mobile/desktop detection
const mockBreakpoint = reactive( {
	mobile: false,
	tablet: false,
	desktop: true,
	'desktop-wide': false
} );
vi.mock( '../../composables/useBreakpoint', () => ( {
	default: vi.fn( () => mockBreakpoint )
} ) );

describe( 'Popover', () => {
	// jsdom doesn't implement the scrollIntoView method, which useFocusTrap calls on a timer
	// after moving focus. We stub it here to prevent errors.
	beforeAll( () => {
		window.HTMLElement.prototype.scrollIntoView = vi.fn();
	} );

	// Ignore all "teleport" behavior for the purpose of testing Popover.
	// Refer to https://test-utils.vuejs.org/guide/advanced/teleport.html
	config.global.stubs = {
		teleport: true
	};

	const toggleButton = shallowMount( CdxToggleButton, {
		props: { modelValue: false },
		attachTo: 'body'
	} );

	beforeEach( () => {
		// Reset to desktop by default
		mockBreakpoint.mobile = false;
		mockBreakpoint.tablet = false;
		mockBreakpoint.desktop = true;
		mockBreakpoint[ 'desktop-wide' ] = false;
	} );

	describe( 'matches the snapshot', () => {
		type Case = [
			msg: string,
			props: {
				title?: string,
				icon?: Icon,
				useCloseButton?: boolean,
				closeButtonLabel?: string,
				primaryAction?: PrimaryModalAction,
				defaultAction?: ModalAction,
				stackedActions?: boolean,
				target?: string,
				renderInPlace?: boolean,
				placement?: Placement,
				hideArrow?: boolean
			},
			slots?: {
				header?: string,
				footer?: string
			}
		];
		const cases: Case[] = [
			[ 'Basic usage', {} ],
			[ 'With title', { title: 'Popover title' } ],
			[ 'With icon', { icon: cdxIconInfoFilled } ],
			[ 'With close button', { useCloseButton: true } ],
			[ 'With custom close button label', { useCloseButton: true, closeButtonLabel: 'Dismiss' } ],
			[ 'With primary action', { primaryAction: { label: 'Save', actionType: 'progressive' } } ],
			[ 'With default action', { defaultAction: { label: 'Cancel' } } ],
			[ 'With stacked actions', {
				primaryAction: { label: 'Save', actionType: 'progressive' },
				defaultAction: { label: 'Cancel' },
				stackedActions: true
			} ],
			[ 'With header and footer slots', {}, { header: 'Custom header text', footer: 'Custom footer text' } ],
			[ 'With hidden arrow', { hideArrow: true } ]
		];

		test.each( cases )( 'Case %# %s', ( _, props, slots = {} ) => {
			const wrapper = mount( CdxPopover, {
				props: {
					anchor: toggleButton.vm.$el,
					renderInPlace: true, open: true,
					...props
				},
				slots: {
					default: 'Popover body content',
					...( slots.header === undefined ? {} : { header: slots.header } ),
					...( slots.footer === undefined ? {} : { footer: slots.footer } )
				}
			} );

			expect( wrapper.element ).toMatchSnapshot();
		} );
	} );

	describe( 'when the hideArrow prop is used', () => {
		it( 'shows the arrow by default', () => {
			const wrapper = mount( CdxPopover, {
				props: { anchor: toggleButton.vm.$el, renderInPlace: true, open: true },
				slots: { default: 'Popover Content' }
			} );

			expect( wrapper.find( '.cdx-popover__arrow' ).exists() ).toBe( true );
		} );

		it( 'hides the arrow when hideArrow is true', () => {
			const wrapper = mount( CdxPopover, {
				props: {
					anchor: toggleButton.vm.$el,
					renderInPlace: true,
					open: true,
					hideArrow: true
				},
				slots: { default: 'Popover Content' }
			} );

			expect( wrapper.find( '.cdx-popover__arrow' ).exists() ).toBe( false );
		} );
	} );

	describe( 'when Floating UI reports the arrow position', () => {
		// Regression test for T430987. An arrow coordinate of 0 means the arrow is
		// clamped at the popover's edge. It was treated as a missing coordinate and
		// the inline style was cleared, detaching the arrow from the popover.
		it( 'renders an arrow coordinate of 0 as "left: 0px"', async () => {
			const wrapper = mount( CdxPopover, {
				props: { anchor: toggleButton.vm.$el, renderInPlace: true, open: true },
				slots: { default: 'Popover Content' }
			} );
			const useFloatingResults = ( useFloating as Mock ).mock.results;
			const { x, middlewareData } = useFloatingResults[ useFloatingResults.length - 1 ].value;

			// Simulate Floating UI placing the arrow at the popover's left edge.
			middlewareData.value = { arrow: { x: 0 } };
			// Arrow styles are only re-applied when the popover coordinates change.
			x.value = 100;
			await nextTick();

			const arrowStyle = wrapper.find( '.cdx-popover__arrow' ).attributes( 'style' );
			expect( arrowStyle ).toContain( 'left: 0px' );
		} );
	} );

	describe( 'when the Popover is closed', () => {
		describe( 'and the triggering element is a clickable element e.g. toggle button', () => {
			it( 'displays a Popover when the trigger element is clicked', async () => {
				const wrapper = mount( CdxPopover, {
					props: { anchor: toggleButton.vm.$el, renderInPlace: true },
					slots: { default: 'Popover Content' },
					attachTo: 'body'
				} );

				expect( wrapper.exists() ).toBe( true );

				//  Popover is initially closed.
				// Using `isVisible()` on `v-if` conditionally rendered element always returns true.
				expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( false );

				// Simulate button click to open the Popover.
				await toggleButton.trigger( 'click' );

				// Assert that the Popover is visible.
				await wrapper.setProps( { open: true } );
				expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( true );
			} );
		} );
	} );

	describe( 'when the Popover is open', () => {
		it( 'closes the Popover when Escape key is pressed', async () => {
			const wrapper = mount( CdxPopover, {
				props: { anchor: toggleButton.vm.$el, renderInPlace: true, open: true },
				slots: { default: 'Popover Content' },
				attachTo: 'body'
			} );

			// Ensure Popover is open.
			expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( true );

			// Simulate Escape key press.
			document.dispatchEvent( new KeyboardEvent( 'keydown', { key: 'Escape' } ) );

			// Assert that the Popover is not visible.
			await wrapper.setProps( { open: false } );
			expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( false );
			expect( wrapper.emitted()[ 'update:open' ][ 0 ] ).toEqual( [ false ] );
		} );

		it( 'keeps the Popover open when a non-Escape key is pressed', () => {
			const wrapper = mount( CdxPopover, {
				props: { anchor: toggleButton.vm.$el, renderInPlace: true, open: true },
				slots: { default: 'Popover Content' },
				attachTo: 'body'
			} );

			// Ensure Popover is open.
			expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( true );

			// Simulate pressing a non-Escape key.
			document.dispatchEvent( new KeyboardEvent( 'keydown', { key: 'ArrowDown' } ) );

			// Assert that the Popover is still open.
			expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( true );
		} );
	} );

	describe( 'when the popover has a close button', () => {
		it( 'closes the popover', async () => {
			const wrapper = mount( CdxPopover, {
				props: {
					anchor: toggleButton.vm.$el,
					renderInPlace: true,
					open: true,
					useCloseButton: true
				},
				slots: { default: 'Popover Content' },
				attachTo: 'body'
			} );

			const closeButton = wrapper.find( '.cdx-popover__header__close-button' );

			// Simulate clicking the close button to close the Popover.
			await closeButton.trigger( 'click' );
			await wrapper.setProps( { open: false } );

			// Assert that an event was emitted and the Popover is not visible.
			expect( wrapper.emitted()[ 'update:open' ][ 0 ] ).toEqual( [ false ] );
			expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( false );
		} );
	} );

	describe( 'when clicking outside the popover', () => {
		it( 'emits an "update:open" event', async () => {
			const wrapper = mount( CdxPopover, {
				props: { anchor: toggleButton.vm.$el, renderInPlace: true, open: true },
				slots: { default: 'Popover Content' },
				attachTo: 'body'
			} );

			// Simulate clicking outside the popover.
			await wrapper.trigger( 'mousedown' );
			expect( wrapper.emitted()[ 'update:open' ][ 0 ] ).toEqual( [ false ] );
		} );
	} );

	describe( 'when clicking on the trigger element', () => {
		it( 'does not emit an "update:open" event', async () => {
			const wrapper = mount( CdxPopover, {
				props: { anchor: toggleButton.vm.$el, renderInPlace: true, open: true },
				slots: { default: 'Popover Content' },
				attachTo: 'body'
			} );

			// Simulate clicking the toggle button.
			await toggleButton.trigger( 'mousedown' );
			// We don't emit an "update:open" event, because clicking on the trigger element may
			// toggle the open state.
			expect( wrapper.emitted()[ 'update:open' ] ).toBeFalsy();
		} );
	} );

	describe( 'when clicking on an element within the trigger element', () => {
		it( 'does not emit an "update:open" event', async () => {
			const toggleButtonWithIcon = shallowMount( CdxToggleButton, {
				props: { modelValue: false },
				slots: { default: '<span id="cdx-toggle-button-icon"></span> Toggle Button' },
				attachTo: 'body'
			} );

			const wrapper = mount( CdxPopover, {
				props: { anchor: toggleButtonWithIcon.vm.$el, renderInPlace: true, open: true },
				slots: { default: 'Popover Content' },
				attachTo: 'body'
			} );

			// Simulate clicking the icon within the toggle button.
			await toggleButtonWithIcon.find( '#cdx-toggle-button-icon' ).trigger( 'mousedown' );
			expect( wrapper.emitted()[ 'update:open' ] ).toBeFalsy();
		} );
	} );

	describe( 'when action buttons are present', () => {
		it( 'emits an event when action button is triggered', async () => {
			const wrapper = mount( CdxPopover, {
				props: {
					anchor: toggleButton.vm.$el,
					renderInPlace: true,
					open: true,
					primaryAction: { label: 'Save', actionType: 'progressive' },
					defaultAction: { label: 'Cancel' }
				},
				slots: { default: 'Popover Content'
				},
				attachTo: 'body'
			} );

			const primaryAction = wrapper.findComponent( '.cdx-popover__footer__primary-action' );
			const defaultAction = wrapper.findComponent( '.cdx-popover__footer__default-action' );

			await primaryAction.trigger( 'click' );
			expect( wrapper.emitted() ).toHaveProperty( 'primary' );

			await defaultAction.trigger( 'click' );
			expect( wrapper.emitted() ).toHaveProperty( 'default' );
		} );

		it( 'tabs from the primary action button to the default action button', async () => {
			const wrapper = mount( CdxPopover, {
				props: {
					anchor: toggleButton.vm.$el,
					renderInPlace: true,
					open: true,
					primaryAction: { label: 'Save', actionType: 'progressive' },
					defaultAction: { label: 'Cancel' }
				},
				slots: { default: 'Popover Content'
				},
				attachTo: 'body'
			} );

			const primaryAction = wrapper.findComponent( '.cdx-popover__footer__primary-action' );
			const defaultAction = wrapper.findComponent( '.cdx-popover__footer__default-action' );

			// Focus on primary button.
			// Assert that element is of type HTMLElement in order to call `focus()`.
			( primaryAction.element as HTMLElement ).focus();
			// Ensure the primary button is focused.
			expect( document.activeElement ).toBe( primaryAction.element );

			// Simulate Tab key press to move to the next button in the tab order.
			await primaryAction.trigger( 'keydown', { key: 'Tab' } );
			( defaultAction.element as HTMLElement ).focus();

			// Ensure the default button is focused.
			expect( document.activeElement ).toBe( defaultAction.element );

			// Simulate Shift+Tab to move focus back.
			await defaultAction.trigger( 'keydown', { key: 'Tab', shiftKey: true } );
			( primaryAction.element as HTMLElement ).focus();
			expect( document.activeElement ).toBe( primaryAction.element );
		} );
	} );

	describe( 'when the popover is opened', () => {
		it( 'automatically focuses the first focusable element inside the popover', async () => {
			const wrapper = mount( CdxPopover, {
				props: {
					anchor: toggleButton.vm.$el,
					renderInPlace: true,
				},
				slots: {
					default: '<p>Example input: <input id="input" type="text"></p>'
				},
				attachTo: document.body
			} );
			await wrapper.setProps( { open: true } );
			await nextTick();

			const input = wrapper.find( '#input' ).element;
			expect( document.activeElement ).toBe( input );
		} );
	} );

	describe( 'bottom sheet variant', () => {
		describe( 'when useBottomSheet is "responsive" and on mobile', () => {
			beforeEach( () => {
				mockBreakpoint.mobile = true;
				mockBreakpoint.tablet = false;
				mockBreakpoint.desktop = false;
				mockBreakpoint[ 'desktop-wide' ] = false;
			} );

			it( 'renders bottom sheet instead of floating popover', () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive'
					},
					slots: { default: 'Popover Content' }
				} );

				expect( wrapper.find( '.cdx-popover--bottom-sheet' ).exists() ).toBe( true );
				expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( true );
			} );

			it( 'renders bottom sheet with title', () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive',
						title: 'Bottom Sheet Title'
					},
					slots: { default: 'Popover Content' }
				} );

				const header = wrapper.find( '.cdx-popover__header' );
				expect( header.exists() ).toBe( true );
				expect( header.text() ).toContain( 'Bottom Sheet Title' );
			} );

			it( 'renders bottom sheet with backdrop by default', () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive'
					},
					slots: { default: 'Popover Content' }
				} );

				const backdrop = wrapper.find( '.cdx-popover__backdrop--bottom-sheet' );
				expect( backdrop.exists() ).toBe( true );
				expect( backdrop.classes() ).not.toContain( 'cdx-popover__backdrop--no-backdrop' );
			} );

			it( 'renders bottom sheet without backdrop when hideBackdrop is true', () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive',
						hideBackdrop: true
					},
					slots: { default: 'Popover Content' }
				} );

				const backdrop = wrapper.find( '.cdx-popover__backdrop--bottom-sheet' );
				expect( backdrop.exists() ).toBe( true );
				expect( backdrop.classes() ).toContain( 'cdx-popover__backdrop--no-backdrop' );
			} );

			it( 'closes bottom sheet when Escape key is pressed', async () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive'
					},
					slots: { default: 'Popover Content' }
				} );

				expect( wrapper.find( '.cdx-popover--bottom-sheet' ).exists() ).toBe( true );

				document.dispatchEvent( new KeyboardEvent( 'keydown', { key: 'Escape' } ) );
				await wrapper.setProps( { open: false } );

				expect( wrapper.find( '.cdx-popover--bottom-sheet' ).exists() ).toBe( false );
				expect( wrapper.emitted()[ 'update:open' ][ 0 ] ).toEqual( [ false ] );
			} );

			it( 'closes bottom sheet when backdrop is clicked', async () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive'
					},
					slots: { default: 'Popover Content' }
				} );

				const backdrop = wrapper.find( '.cdx-popover__backdrop--bottom-sheet' );
				// Simulate mousedown then click on backdrop
				await backdrop.trigger( 'mousedown' );
				await backdrop.trigger( 'click' );
				await wrapper.vm.$nextTick();

				expect( wrapper.emitted()[ 'update:open' ] ).toBeTruthy();
				expect( wrapper.emitted()[ 'update:open' ][ 0 ] ).toEqual( [ false ] );
			} );

			it( 'emits primary and default events when action buttons are clicked', async () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive',
						primaryAction: { label: 'Save', actionType: 'progressive' },
						defaultAction: { label: 'Cancel' }
					},
					slots: { default: 'Popover Content' }
				} );

				const primaryAction = wrapper.find( '.cdx-popover__footer__primary-action' );
				const defaultAction = wrapper.find( '.cdx-popover__footer__default-action' );

				await primaryAction.trigger( 'click' );
				expect( wrapper.emitted() ).toHaveProperty( 'primary' );

				await defaultAction.trigger( 'click' );
				expect( wrapper.emitted() ).toHaveProperty( 'default' );
			} );

			it( 'renders stacked actions when stackedActions is true', () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive',
						primaryAction: { label: 'Save', actionType: 'progressive' },
						defaultAction: { label: 'Cancel' },
						stackedActions: true
					},
					slots: { default: 'Popover Content' }
				} );

				const actions = wrapper.find( '.cdx-popover__footer__actions' );
				expect( actions.classes() ).toContain( 'cdx-popover__footer__actions--vertical' );
			} );
		} );

		describe( 'when useBottomSheet is "responsive" but on desktop', () => {
			beforeEach( () => {
				mockBreakpoint.mobile = false;
				mockBreakpoint.tablet = false;
				mockBreakpoint.desktop = true;
				mockBreakpoint[ 'desktop-wide' ] = false;
			} );

			it( 'renders floating popover instead of bottom sheet', () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive'
					},
					slots: { default: 'Popover Content' }
				} );

				expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( true );
				expect( wrapper.find( '.cdx-popover--bottom-sheet' ).exists() ).toBe( false );
			} );
		} );

		describe( 'when useBottomSheet is "never"', () => {
			beforeEach( () => {
				mockBreakpoint.mobile = true;
				mockBreakpoint.tablet = false;
				mockBreakpoint.desktop = false;
				mockBreakpoint[ 'desktop-wide' ] = false;
			} );

			it( 'renders floating popover even on mobile', () => {
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'never'
					},
					slots: { default: 'Popover Content' }
				} );

				expect( wrapper.find( '.cdx-popover' ).exists() ).toBe( true );
				expect( wrapper.find( '.cdx-popover--bottom-sheet' ).exists() ).toBe( false );
			} );
		} );

		// DEPRECATED: Remove together with support for boolean useBottomSheet values.
		describe( 'when useBottomSheet is a boolean', () => {
			beforeEach( () => {
				mockBreakpoint.mobile = true;
				mockBreakpoint.tablet = false;
				mockBreakpoint.desktop = false;
				mockBreakpoint[ 'desktop-wide' ] = false;
			} );

			it( 'renders bottom sheet on mobile for true and warns once', async () => {
				const warnSpy = vi.spyOn( console, 'warn' ).mockImplementation( () => undefined );
				const wrapper = mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: true
					},
					slots: { default: 'Popover Content' }
				} );

				expect( wrapper.find( '.cdx-popover--bottom-sheet' ).exists() ).toBe( true );
				await wrapper.setProps( { useBottomSheet: false } );
				expect( wrapper.find( '.cdx-popover--bottom-sheet' ).exists() ).toBe( false );
				expect( warnSpy ).toHaveBeenCalledTimes( 1 );
				expect( warnSpy.mock.calls[ 0 ][ 0 ] ).toContain(
					'Boolean values for the "useBottomSheet" prop are deprecated'
				);
				warnSpy.mockRestore();
			} );

			it( 'does not warn for string values', () => {
				const warnSpy = vi.spyOn( console, 'warn' ).mockImplementation( () => undefined );
				mount( CdxPopover, {
					props: {
						anchor: toggleButton.vm.$el,
						renderInPlace: true,
						open: true,
						useBottomSheet: 'responsive'
					},
					slots: { default: 'Popover Content' }
				} );

				expect( warnSpy ).not.toHaveBeenCalled();
				warnSpy.mockRestore();
			} );
		} );
	} );
} );
