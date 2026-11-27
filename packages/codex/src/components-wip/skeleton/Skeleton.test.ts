import { mount } from '@vue/test-utils';
import CdxSkeleton from './Skeleton.vue';
import { SkeletonShapes } from '../../constants';
import { SkeletonShape } from '../../types';

describe( 'Skeleton', () => {
	describe( 'matches the snapshot', () => {
		type Case = [
			msg: string,
			props: {
				shape?: SkeletonShape,
				announce?: boolean
			}
		];

		const cases: Case[] = [
			[ 'Default props', {} ],
			...SkeletonShapes.map( ( shape ) : Case => [
				`${ shape } shape`,
				{ shape }
			] ),
			...SkeletonShapes.map( ( shape ) : Case => [
				`${ shape } shape with announcement`,
				{ shape, announce: true }
			] )
		];

		test.each( cases )( 'Case %# %s: (%O) => HTML', ( _, props ) => {
			const wrapper = mount( CdxSkeleton, { props } );
			expect( wrapper.element ).toMatchSnapshot();
		} );
	} );

	describe( 'announce prop', () => {
		it( 'renders a status announcement when announce is true', () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: true } } );
			const status = wrapper.find( '[role="status"]' );
			expect( status.exists() ).toBe( true );
			expect( status.text() ).toBe( 'Loading' );
		} );

		it( 'does not render a status announcement when announce is false', () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: false } } );
			expect( wrapper.find( '[role="status"]' ).exists() ).toBe( false );
		} );

		it( 'does not render a status announcement by default', () => {
			const wrapper = mount( CdxSkeleton );
			expect( wrapper.find( '[role="status"]' ).exists() ).toBe( false );
		} );

		it( 'uses the i18n message for the announcement when one is provided', () => {
			const wrapper = mount( CdxSkeleton, {
				props: { announce: true },
				global: {
					provide: {
						CdxI18nFunction: ( key: string ) => key === 'cdx-skeleton-label' ?
							'Translated loading text' :
							null
					}
				}
			} );
			expect( wrapper.find( '[role="status"]' ).text() ).toBe( 'Translated loading text' );
		} );

		it( 'hides the shimmer from assistive technology', () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: true } } );
			expect( wrapper.find( '.cdx-skeleton__shimmer' ).attributes( 'aria-hidden' ) )
				.toBe( 'true' );
		} );
	} );

	describe( 'shape prop', () => {
		it( 'applies the line class by default', () => {
			const wrapper = mount( CdxSkeleton );
			expect( wrapper.classes() ).toContain( 'cdx-skeleton--line' );
		} );

		it.each( SkeletonShapes )( 'applies only the %s class', ( shape ) => {
			const wrapper = mount( CdxSkeleton, { props: { shape } } );
			expect( wrapper.classes() ).toContain( `cdx-skeleton--${ shape }` );
			SkeletonShapes
				.filter( ( otherShape ) => otherShape !== shape )
				.forEach( ( otherShape ) => {
					expect( wrapper.classes() ).not.toContain( `cdx-skeleton--${ otherShape }` );
				} );
		} );

		it( 'updates the class when the shape changes', async () => {
			const wrapper = mount( CdxSkeleton, { props: { shape: 'line' } } );
			await wrapper.setProps( { shape: 'rectangle' } );
			expect( wrapper.classes() ).toContain( 'cdx-skeleton--rectangle' );
			expect( wrapper.classes() ).not.toContain( 'cdx-skeleton--line' );
		} );

		it( 'warns when shape is not a valid value', () => {
			const warnSpy = vi.spyOn( console, 'warn' ).mockImplementation( () => undefined );
			// @ts-expect-error Test an invalid value on purpose.
			mount( CdxSkeleton, { props: { shape: 'invalid' } } );
			expect( warnSpy.mock.calls[ 0 ][ 0 ] ).toContain(
				'Invalid prop: custom validator check failed for prop "shape"'
			);
			warnSpy.mockRestore();
		} );
	} );
} );
