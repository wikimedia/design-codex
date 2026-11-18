import { mount, enableAutoUnmount, flushPromises } from '@vue/test-utils';
import CdxMenuButton from './MenuButton.vue';
import CdxButton from '../../components/button/Button.vue';
import CdxMenuItem from '../../components/menu-item/MenuItem.vue';
import { MenuItemData, ButtonAction, ButtonWeight } from '../../types';

const data: MenuItemData[] = [
	{ value: 'a', label: 'Option A' },
	{ value: 'b', label: 'Option B' },
	{ value: 'c' },
	{ value: 'd', label: 'Option D', disabled: true }
];

const propsWithData: {
	selected: string,
	buttonLabel: string,
	menuItems: MenuItemData[]
} = {
	selected: '',
	menuItems: data,
	buttonLabel: 'Open and close the menu'
};

describe( 'MenuButton', () => {
	beforeEach( () => {
		const div = document.createElement( 'div' );
		div.id = 'root';
		document.body.appendChild( div );
	} );

	// Automatically destroy each wrapper after each test
	enableAutoUnmount( afterEach );

	describe( 'matches the snapshot', () => {
		type Case = [
			msg: string,
			props: {
				menuItems: MenuItemData[],
				selected: string|number,
				action?: ButtonAction,
				weight?: ButtonWeight,
				disabled?: boolean,
				footer?: MenuItemData
			}
		]

		const cases: Case[] = [
			[ 'No selection', { menuItems: data, selected: '' } ],
			[ 'Menu item with label selected', { menuItems: data, selected: 'a' } ],
			[ 'Menu item with no label selected', { menuItems: data, selected: 'c' } ],
			[ 'Disabled', { menuItems: data, selected: '', disabled: true } ],
			[ 'With footer', { menuItems: data, selected: '', footer: { value: 'footer', label: 'Footer item' } } ],
			[ 'With primary progressive action button', { menuItems: data, selected: '', action: 'progressive', weight: 'primary' } ],
			[ 'With normal destructive action button', { menuItems: data, selected: '', action: 'destructive', weight: 'normal' } ]

		];

		test.each( cases )(
			'Case %# %s: (%O) => HTML',
			( _, { menuItems, selected, disabled = false, footer = undefined, action = 'default', weight = 'quiet' } ) => {
				const wrapper = mount( CdxMenuButton, {
					props: { menuItems, selected, disabled, footer, action, weight },
					attachTo: '#root'
				} );
				expect( wrapper.element ).toMatchSnapshot();
			} );
	} );

	describe( 'when the button is clicked', () => {
		it( 'toggles the menu visibility', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			expect( wrapper.find( '.cdx-menu' ).isVisible() ).toBe( true );
		} );

		describe( 'and the component is disabled', () => {
			it( 'does nothing', async () => {
				const wrapper = mount( CdxMenuButton, {
					props: {
						...propsWithData,
						disabled: true
					},
					attachTo: '#root'
				} );
				const expandButton = wrapper.findComponent( CdxButton );
				await expandButton.trigger( 'click' );
				expect( wrapper.find( '.cdx-menu' ).isVisible() ).toBe( false );
			} );
		} );
	} );

	describe( 'when an item is clicked', () => {
		it( 'emits an "update:selected" event with the correct "value"', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'click' );
			expect( wrapper.emitted()[ 'update:selected' ] ).toBeTruthy();
			expect( wrapper.emitted()[ 'update:selected' ][ 0 ] ).toEqual( [ data[ 0 ].value ] );
		} );

		it( 'closes the menu', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'click' );
			expect( wrapper.find( '.cdx-menu' ).isVisible() ).toBe( false );
		} );
	} );

	describe( 'when Enter is pressed', () => {
		describe( 'and focus is on the MenuButton', () => {
			it( 'toggles the menu visibility', async () => {
				const wrapper = mount( CdxMenuButton, {
					props: propsWithData,
					attachTo: '#root'
				} );
				const expandButton = wrapper.findComponent( CdxButton );
				await expandButton.trigger( 'keydown', { key: 'Enter' } );
				expect( wrapper.find( '.cdx-menu' ).isVisible() ).toBe( true );
			} );

			describe( 'and the component is disabled', () => {
				it( 'does nothing', async () => {
					const wrapper = mount( CdxMenuButton, {
						props: {
							...propsWithData,
							disabled: true
						},
						attachTo: '#root'
					} );
					const expandButton = wrapper.findComponent( CdxButton );
					await expandButton.trigger( 'keydown', { key: 'Enter' } );
					expect( wrapper.find( '.cdx-menu' ).isVisible() ).toBe( false );
				} );
			} );
		} );

		describe( 'and a highlighted menu item is selected with Enter', () => {
			it( 'emits an "update:selected" event with the correct "value"', async () => {
				const wrapper = mount( CdxMenuButton, {
					props: propsWithData,
					attachTo: '#root'
				} );
				const expandButton = wrapper.findComponent( CdxButton );
				// Open the menu with Enter, which highlights the first menu item
				await expandButton.trigger( 'keydown', { key: 'Enter' } );
				await flushPromises();
				// Select the highlighted item with Enter
				await expandButton.trigger( 'keydown', { key: 'Enter' } );
				expect( wrapper.emitted()[ 'update:selected' ] ).toBeTruthy();
				expect( wrapper.emitted()[ 'update:selected' ][ 0 ] ).toEqual( [ data[ 0 ].value ] );
			} );

			it( 'closes the menu', async () => {
				const wrapper = mount( CdxMenuButton, {
					props: propsWithData,
					attachTo: '#root'
				} );
				const expandButton = wrapper.findComponent( CdxButton );
				// Open the menu with Enter
				await expandButton.trigger( 'keydown', { key: 'Enter' } );
				// Navigate down to highlight the first menu item
				await expandButton.trigger( 'keydown', { key: 'ArrowDown' } );
				// Select the highlighted item with Enter
				await expandButton.trigger( 'keydown', { key: 'Enter' } );
				expect( wrapper.find( '.cdx-menu' ).isVisible() ).toBe( false );
			} );
		} );
	} );

	describe( 'when the menu opens or closes', () => {
		it( 'emits "update:expanded" when the button is clicked', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			await expandButton.trigger( 'click' );
			expect( wrapper.emitted( 'update:expanded' ) ).toEqual( [ [ true ], [ false ] ] );
		} );

		it( 'emits "update:expanded" when Enter is pressed', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'keydown', { key: 'Enter' } );
			expect( wrapper.emitted( 'update:expanded' ) ).toEqual( [ [ true ] ] );
		} );

		it( 'emits "update:expanded" when an item is selected', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'click' );
			expect( wrapper.emitted( 'update:expanded' ) ).toEqual( [ [ true ], [ false ] ] );
		} );

		it( 'emits "update:expanded" when Escape is pressed', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			await expandButton.trigger( 'keydown', { key: 'Escape' } );
			expect( wrapper.emitted( 'update:expanded' ) ).toEqual( [ [ true ], [ false ] ] );
		} );

		it( 'emits "update:expanded" when the button loses focus', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			await expandButton.trigger( 'blur' );
			expect( wrapper.emitted( 'update:expanded' ) ).toEqual( [ [ true ], [ false ] ] );
		} );

		it( 'does not emit "update:expanded" when the component is disabled', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: { ...propsWithData, disabled: true },
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'click' );
			expect( wrapper.emitted( 'update:expanded' ) ).toBeUndefined();
		} );
	} );

	describe( 'when the menu is open', () => {
		it( 'shows the button as active until the menu closes', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			expect( expandButton.classes() ).not.toContain( 'cdx-button--is-active' );
			await expandButton.trigger( 'click' );
			expect( expandButton.classes() ).toContain( 'cdx-button--is-active' );
			await expandButton.trigger( 'keydown', { key: 'Escape' } );
			expect( expandButton.classes() ).not.toContain( 'cdx-button--is-active' );
		} );

		it( 'shows the button as active after Enter opens the menu, and not after Escape', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			( expandButton.element as HTMLElement ).focus();
			await expandButton.trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
			expect( expandButton.classes() ).toContain( 'cdx-button--is-active' );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'keydown', { key: 'Escape' } );
			expect( expandButton.classes() ).not.toContain( 'cdx-button--is-active' );
		} );
	} );

	describe( 'when the button loses focus', () => {
		it( 'closes the menu', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );
			const expandButton = wrapper.findComponent( CdxButton );
			await expandButton.trigger( 'focus' );
			await expandButton.trigger( 'blur' );
			expect( wrapper.find( '.cdx-menu' ).isVisible() ).toBe( false );
		} );
	} );

	describe( 'focus management', () => {
		const mountMenuButton = ( selected: string | string[] | null = '' ) => mount( CdxMenuButton, {
			props: { ...propsWithData, selected },
			attachTo: '#root'
		} );
		type Wrapper = ReturnType<typeof mountMenuButton>;

		const getMenuItemElements = ( wrapper: Wrapper ) => wrapper
			.findAllComponents( CdxMenuItem ).map( ( item ) => item.element );
		// Floating UI can hide the menu in jsdom, so check aria-expanded instead of visibility.
		const isExpanded = ( wrapper: Wrapper ) => wrapper
			.get( 'button' ).attributes( 'aria-expanded' ) === 'true';
		const click = ( wrapper: Wrapper, detail: number ) => {
			wrapper.get( 'button' ).element.dispatchEvent(
				new MouseEvent( 'click', { bubbles: true, detail } )
			);
			return flushPromises();
		};
		const openWithEnter = async ( wrapper: Wrapper ) => {
			await wrapper.findComponent( CdxButton ).trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
		};

		it.each( [
			{ mode: 'single-select', selected: 'a', role: 'menuitemradio' },
			{ mode: 'multi-select', selected: [ 'a' ], role: 'menuitemcheckbox' }
		] )( 'renders $role items with aria-checked in $mode mode', ( { selected, role } ) => {
			const items = mountMenuButton( selected ).findAllComponents( CdxMenuItem );
			expect( items[ 0 ].attributes( 'role' ) ).toBe( role );
			expect( items[ 0 ].attributes( 'tabindex' ) ).toBe( '-1' );
			expect( items[ 0 ].attributes( 'aria-checked' ) ).toBe( 'true' );
			expect( items[ 0 ].attributes( 'aria-selected' ) ).toBeUndefined();
			expect( items[ 1 ].attributes( 'aria-checked' ) ).toBe( 'false' );
		} );

		it( 'renders menuitem items without aria-checked in an action menu', () => {
			const items = mountMenuButton( null ).findAllComponents( CdxMenuItem );
			expect( items[ 0 ].attributes( 'role' ) ).toBe( 'menuitem' );
			expect( items[ 0 ].attributes( 'tabindex' ) ).toBe( '-1' );
			expect( items[ 0 ].attributes( 'aria-checked' ) ).toBeUndefined();
			expect( items[ 0 ].attributes( 'aria-selected' ) ).toBeUndefined();
		} );

		it.each( [
			[ 'Enter', 0 ],
			[ ' ', 0 ],
			[ 'ArrowDown', 0 ],
			[ 'ArrowUp', 2 ]
		] )( 'opens the menu on "%s" and focuses and highlights item %i', async ( key, index ) => {
			const wrapper = mountMenuButton();
			await wrapper.findComponent( CdxButton ).trigger( 'keydown', { key } );
			await flushPromises();
			expect( document.activeElement ).toBe( getMenuItemElements( wrapper )[ index ] );
			expect( wrapper.findAllComponents( CdxMenuItem )[ index ].props( 'highlighted' ) ).toBe( true );
		} );

		// VoiceOver in Safari sends a click with detail 0, in Chrome with detail 1 like a mouse.
		it.each( [ 0, 1 ] )( 'moves focus to the first item without a highlight on a click with detail %i', async ( detail ) => {
			const wrapper = mountMenuButton();
			await click( wrapper, detail );
			expect( isExpanded( wrapper ) ).toBe( true );
			expect( document.activeElement ).toBe( getMenuItemElements( wrapper )[ 0 ] );
			expect( wrapper.findAllComponents( CdxMenuItem )[ 0 ].props( 'highlighted' ) ).toBe( false );
		} );

		it( 'moves focus to the selected item on a click', async () => {
			const wrapper = mountMenuButton( 'b' );
			await click( wrapper, 1 );
			expect( document.activeElement ).toBe( getMenuItemElements( wrapper )[ 1 ] );
			await wrapper.findAllComponents( CdxMenuItem )[ 1 ].trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
			expect( wrapper.emitted( 'update:selected' )?.[ 0 ] ).toEqual( [ 'b' ] );
		} );

		it( 'moves focus to the second item on ArrowDown after a click opens the menu', async () => {
			const wrapper = mountMenuButton();
			await click( wrapper, 1 );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'keydown', { key: 'ArrowDown' } );
			await flushPromises();
			expect( document.activeElement ).toBe( getMenuItemElements( wrapper )[ 1 ] );
		} );

		it.each( [
			{ mode: 'single-select', selected: '', expected: 'a' },
			{ mode: 'multi-select', selected: [], expected: [ 'a' ] }
		] )( 'selects the focused item on Enter in $mode mode and returns focus to the button', async ( { selected, expected } ) => {
			const wrapper = mountMenuButton( selected );
			await openWithEnter( wrapper );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
			expect( wrapper.emitted( 'update:selected' )?.[ 0 ] ).toEqual( [ expected ] );
			expect( isExpanded( wrapper ) ).toBe( false );
			expect( document.activeElement ).toBe( wrapper.get( 'button' ).element );

			// The keyup on the button causes a click, which must not open the menu again.
			await click( wrapper, 0 );
			expect( isExpanded( wrapper ) ).toBe( false );
		} );

		it( 'checks the focused item on Space in multi-select mode and keeps the menu open', async () => {
			const wrapper = mountMenuButton( [] );
			await openWithEnter( wrapper );
			const firstItem = wrapper.findAllComponents( CdxMenuItem )[ 0 ];
			await firstItem.trigger( 'keydown', { key: ' ' } );
			await flushPromises();
			expect( wrapper.emitted( 'update:selected' )?.[ 0 ] ).toEqual( [ [ 'a' ] ] );
			expect( isExpanded( wrapper ) ).toBe( true );
			expect( document.activeElement ).toBe( firstItem.element );
		} );

		it.each( [ 'Enter', ' ' ] )( 'does not open the menu again when %j is held after a selection', async ( key ) => {
			const wrapper = mountMenuButton();
			await openWithEnter( wrapper );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'keydown', { key } );
			await flushPromises();
			await wrapper.findComponent( CdxButton ).trigger( 'keydown', { key, repeat: true } );
			await flushPromises();
			expect( isExpanded( wrapper ) ).toBe( false );
			expect( wrapper.emitted( 'update:selected' ) ).toHaveLength( 1 );
		} );

		it( 'does not toggle the item again when Space is held in multi-select mode', async () => {
			const wrapper = mountMenuButton( [] );
			await openWithEnter( wrapper );
			const firstItem = wrapper.findAllComponents( CdxMenuItem )[ 0 ];
			await firstItem.trigger( 'keydown', { key: ' ' } );
			await firstItem.trigger( 'keydown', { key: ' ', repeat: true } );
			await flushPromises();
			expect( wrapper.emitted( 'update:selected' ) ).toHaveLength( 1 );
			expect( isExpanded( wrapper ) ).toBe( true );
		} );

		it( 'keeps the menu open when the button clicks on keyup after the Enter key opens it', async () => {
			const wrapper = mountMenuButton();
			await openWithEnter( wrapper );
			// Focus can stay on the button, for example when the first focus fails.
			await wrapper.findComponent( CdxButton ).trigger( 'keyup', { key: 'Enter' } );
			await flushPromises();
			expect( isExpanded( wrapper ) ).toBe( true );
		} );

		it( 'moves focus to the item in the next frame when the first focus fails', async () => {
			const wrapper = mountMenuButton();
			const firstItem = getMenuItemElements( wrapper )[ 0 ] as HTMLElement;
			// A menu that Floating UI has not positioned yet cannot take focus.
			vi.spyOn( firstItem, 'focus' ).mockImplementationOnce( () => undefined );
			// The jsdom frame timer can fire during `flushPromises()` on a slow host.
			// Thus hold the frame callbacks and run them in the test.
			const frameCallbacks: FrameRequestCallback[] = [];
			vi.stubGlobal(
				'requestAnimationFrame',
				( callback: FrameRequestCallback ) => frameCallbacks.push( callback )
			);
			try {
				await openWithEnter( wrapper );
				expect( document.activeElement ).not.toBe( firstItem );

				frameCallbacks.forEach( ( callback ) => callback( performance.now() ) );
				expect( document.activeElement ).toBe( firstItem );
			} finally {
				vi.unstubAllGlobals();
			}
		} );

		it( 'opens the menu on a mouse click after a keyboard selection with no click', async () => {
			const wrapper = mountMenuButton();
			await wrapper.findComponent( CdxButton ).trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
			document.dispatchEvent( new KeyboardEvent( 'keyup', { key: 'Enter' } ) );
			await new Promise( ( resolve ) => {
				setTimeout( resolve );
			} );

			await click( wrapper, 1 );
			expect( isExpanded( wrapper ) ).toBe( true );
		} );

		it( 'selects the focused item on Enter after the mouse moves the highlight', async () => {
			const wrapper = mountMenuButton();
			await wrapper.findComponent( CdxButton ).trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
			const items = wrapper.findAllComponents( CdxMenuItem );
			await items[ 1 ].trigger( 'mousemove' );
			await items[ 1 ].trigger( 'mouseleave' );
			await items[ 0 ].trigger( 'keydown', { key: 'Enter' } );
			await flushPromises();
			expect( wrapper.emitted( 'update:selected' )?.[ 0 ] ).toEqual( [ 'a' ] );
		} );

		it.each( [ 'Escape', 'Tab' ] )( 'closes the menu on %s without a selection', async ( key ) => {
			const wrapper = mountMenuButton();
			await openWithEnter( wrapper );
			await wrapper.findAllComponents( CdxMenuItem )[ 0 ].trigger( 'keydown', { key } );
			await flushPromises();
			expect( isExpanded( wrapper ) ).toBe( false );
			expect( document.activeElement ).toBe( wrapper.get( 'button' ).element );
			expect( wrapper.emitted( 'update:selected' ) ).toBeFalsy();
		} );

		it( 'keeps the menu open when focus moves from the button into the menu', async () => {
			const wrapper = mountMenuButton();
			await wrapper.findComponent( CdxButton ).trigger( 'click' );
			const item = getMenuItemElements( wrapper )[ 0 ];
			await wrapper.findComponent( CdxButton ).trigger( 'blur', { relatedTarget: item } );
			expect( isExpanded( wrapper ) ).toBe( true );
		} );

		describe( 'on a pointerdown', () => {
			// jsdom does not move focus on a pointerdown, like Safari on a tap.
			const pointerdown = ( target: Element ) => {
				target.dispatchEvent( new MouseEvent( 'pointerdown', { bubbles: true } ) );
				return flushPromises();
			};

			it( 'closes the menu when the target is outside the button and the menu', async () => {
				const wrapper = mountMenuButton();
				const outside = document.createElement( 'p' );
				document.body.appendChild( outside );
				await click( wrapper, 1 );
				await pointerdown( outside );
				expect( isExpanded( wrapper ) ).toBe( false );
				expect( wrapper.emitted( 'update:expanded' ) ).toEqual( [ [ true ], [ false ] ] );
				outside.remove();
			} );

			const insideTargets: [ string, ( wrapper: Wrapper ) => Element ][] = [
				[ 'the button', ( wrapper ) => wrapper.get( 'button' ).element ],
				[ 'a menu item', ( wrapper ) => getMenuItemElements( wrapper )[ 1 ] ],
				[ 'the viewport scrollbar', () => document.documentElement ]
			];

			it.each( insideTargets )( 'keeps the menu open when the target is %s', async ( _, getTarget ) => {
				const wrapper = mountMenuButton();
				await click( wrapper, 1 );
				await pointerdown( getTarget( wrapper ) );
				expect( isExpanded( wrapper ) ).toBe( true );
			} );

			it( 'removes the listener when the menu closes', async () => {
				const removeSpy = vi.spyOn( document, 'removeEventListener' );
				const wrapper = mountMenuButton();
				await click( wrapper, 1 );
				await click( wrapper, 1 );
				expect( isExpanded( wrapper ) ).toBe( false );
				expect( removeSpy ).toHaveBeenCalledWith( 'pointerdown', expect.any( Function ), true );
				removeSpy.mockRestore();
			} );
		} );
	} );

	describe( 'when the footer prop is provided with a custom template', () => {
		it( 'renders footer menu item properly', async () => {
			const wrapper = mount( CdxMenuButton, {
				props: {
					...propsWithData,
					footer: { label: 'Menu Footer', value: 'menu-footer' }
				},
				attachTo: 'body',
				slots: {
					'menu-item': `<template #menu-item="{ menuItem }">
									<span v-if="menuItem.value === 'menu-footer'">
										Custom Footer for {{ menuItem.label }}
									</span>
								  </template>`
				}
			} );

			// Open the menu.
			const button = wrapper.findComponent( CdxButton );
			await button.trigger( 'click' );

			// Check custom slot content.
			const menuitemsList = wrapper.findAll( 'li.cdx-menu-item span' );
			const footerItem = menuitemsList[ menuitemsList.length - 1 ];
			expect( footerItem.text() ).toBe( 'Custom Footer for Menu Footer' );
		} );
	} );

	describe( 'Public methods', () => {
		it( 'exposes a public focus() method', () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData
			} );

			expect( typeof wrapper.vm.focus ).toBe( 'function' );
		} );

		it( 'focuses the toggle button when focus() is called', () => {
			const wrapper = mount( CdxMenuButton, {
				props: propsWithData,
				attachTo: '#root'
			} );

			const button = wrapper.get( 'button' ).element;
			wrapper.vm.focus();
			expect( document.activeElement ).toBe( button );
		} );
	} );
} );
