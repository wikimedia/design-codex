import { shallowMount } from '@vue/test-utils';
import { ButtonAction, ButtonWeight, ButtonType } from '../../types';
import { ButtonActions, ButtonWeights, ButtonTypes } from '../../constants';
import CdxButton from './Button.vue';
import CdxIcon from '../icon/Icon.vue';

describe( 'Button', () => {
	describe( 'matches the snapshot', () => {
		type Case = [
			msg: string,
			props: { action?: ButtonAction, weight?: ButtonWeight, type?: ButtonType },
			slot: string,
			attrs?: Record<string, unknown>
		];

		const cases: Case[] = [
			[ 'No props and no slot', {}, '' ],
			...ButtonActions.map( ( action ) : Case => [
				`${ action } action`,
				{ action },
				''
			] ),
			...ButtonWeights.map( ( weight ) : Case => [
				`${ weight } weight`,
				{ weight },
				''
			] ),
			...ButtonTypes.map( ( type ) : Case => [
				`${ type } type`,
				{ type },
				''
			] ),
			[ 'Slotted', {}, '<span>Label</span>' ],
			[ 'Icon-only (SVG)', {}, '<svg></svg>', { 'aria-label': 'Icon-only example' } ],
			[ 'Icon-only (CdxIcon)', {}, '<cdx-icon icon=\'<path d="M11 9V4H9v5H4v2h5v5h2v-5h5V9z"/>\' />', { 'aria-hidden': true } ]

		];

		test.each( cases )( 'Case %# %s: (%O) => HTML', ( _, props, slot, attrs = {} ) => {
			const wrapper = shallowMount( CdxButton,
				{
					props,
					slots: { default: slot },
					attrs,
					global: {
						components: {
							CdxIcon
						}
					}
				} );
			expect( wrapper.element ).toMatchSnapshot();
		} );
	} );

	it( 'emits click events', async () => {
		const wrapper = shallowMount( CdxButton );
		await wrapper.get( 'button' ).trigger( 'click' );
		expect( wrapper.emitted().click ).toBeTruthy();
	} );

	describe( 'when pressed via keyboard', () => {
		it( 'looks active on space keydown, then not on keyup', async () => {
			const wrapper = shallowMount( CdxButton );
			await wrapper.get( 'button' ).trigger( 'keydown', { key: ' ' } );
			expect( wrapper.element.classList ).toContain( 'cdx-button--is-active' );
			await wrapper.get( 'button' ).trigger( 'keyup', { key: ' ' } );
			expect( wrapper.element.classList ).not.toContain( 'cdx-button--is-active' );
		} );

		it( 'looks active on enter keydown, then not on keyup', async () => {
			const wrapper = shallowMount( CdxButton );
			await wrapper.get( 'button' ).trigger( 'keydown', { key: 'Enter' } );
			expect( wrapper.element.classList ).toContain( 'cdx-button--is-active' );
			await wrapper.get( 'button' ).trigger( 'keyup', { key: 'Enter' } );
			expect( wrapper.element.classList ).not.toContain( 'cdx-button--is-active' );
		} );

		it( 'does not look active after blur without keyup', async () => {
			const wrapper = shallowMount( CdxButton );
			await wrapper.get( 'button' ).trigger( 'keydown', { key: 'Enter' } );
			expect( wrapper.element.classList ).toContain( 'cdx-button--is-active' );
			await wrapper.get( 'button' ).trigger( 'blur' );
			expect( wrapper.element.classList ).not.toContain( 'cdx-button--is-active' );
		} );

		it.each( [ 'Enter', ' ' ] )( 'clicks on %j keyup after keydown on this button', async ( key ) => {
			const wrapper = shallowMount( CdxButton );
			await wrapper.get( 'button' ).trigger( 'keydown', { key } );
			await wrapper.get( 'button' ).trigger( 'keyup', { key } );
			expect( wrapper.emitted().click ).toHaveLength( 1 );
		} );

		// Keyup is delivered to whichever element is focused when the key is released.
		// A keydown that started elsewhere must not activate this button.
		it.each( [ 'Enter', ' ' ] )( 'does not click on %j keyup without a keydown on this button', async ( key ) => {
			const wrapper = shallowMount( CdxButton );
			await wrapper.get( 'button' ).trigger( 'keyup', { key } );
			expect( wrapper.emitted().click ).toBeFalsy();
		} );
	} );
} );
