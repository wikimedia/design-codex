import { mount } from '@vue/test-utils';
import CdxSkeleton from './Skeleton.vue';
import { SkeletonShapes, SkeletonAnnouncementDelay } from '../../constants';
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
		beforeEach( () => {
			vi.useFakeTimers();
		} );

		afterEach( () => {
			vi.useRealTimers();
		} );

		it( 'renders an empty status region first, then adds the text after a delay', async () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: true } } );
			const status = wrapper.find( '[role="status"]' );
			expect( status.exists() ).toBe( true );
			expect( status.attributes( 'aria-live' ) ).toBe( 'polite' );
			expect( status.text() ).toBe( '' );

			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay - 1 );
			expect( status.text() ).toBe( '' );

			await vi.advanceTimersByTimeAsync( 1 );
			expect( status.text() ).toBe( 'Loading' );
		} );

		it( 'adds the text after a delay when announce is turned on later', async () => {
			const wrapper = mount( CdxSkeleton );
			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );

			await wrapper.setProps( { announce: true } );
			const status = wrapper.find( '[role="status"]' );
			expect( status.text() ).toBe( '' );

			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );
			expect( status.text() ).toBe( 'Loading' );
		} );

		it( 'removes the status region when announce is turned off', async () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: true } } );
			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );

			await wrapper.setProps( { announce: false } );
			expect( wrapper.find( '[role="status"]' ).exists() ).toBe( false );
		} );

		it( 'starts the delay again when announce is turned off and on', async () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: true } } );
			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );

			await wrapper.setProps( { announce: false } );
			await wrapper.setProps( { announce: true } );
			expect( wrapper.find( '[role="status"]' ).text() ).toBe( '' );

			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );
			expect( wrapper.find( '[role="status"]' ).text() ).toBe( 'Loading' );
		} );

		it( 'clears the pending timer when the Skeleton is unmounted', () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: true } } );
			expect( vi.getTimerCount() ).toBe( 1 );

			wrapper.unmount();
			expect( vi.getTimerCount() ).toBe( 0 );
		} );

		it( 'does not render a status announcement when announce is false', () => {
			const wrapper = mount( CdxSkeleton, { props: { announce: false } } );
			expect( wrapper.find( '[role="status"]' ).exists() ).toBe( false );
		} );

		it( 'does not render a status announcement by default', () => {
			const wrapper = mount( CdxSkeleton );
			expect( wrapper.find( '[role="status"]' ).exists() ).toBe( false );
		} );

		it( 'uses the i18n message for the announcement when one is provided', async () => {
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
			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );
			expect( wrapper.find( '[role="status"]' ).text() ).toBe( 'Translated loading text' );
		} );

		it( 'uses the statusText prop for the announcement when it is set', async () => {
			const wrapper = mount( CdxSkeleton, {
				props: { announce: true, statusText: 'Loading search results' },
				global: {
					provide: {
						CdxI18nFunction: () => 'Translated loading text'
					}
				}
			} );
			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );
			expect( wrapper.find( '[role="status"]' ).text() ).toBe( 'Loading search results' );
		} );

		it( 'uses the default text when statusText is empty', async () => {
			const wrapper = mount( CdxSkeleton, {
				props: { announce: true, statusText: '' }
			} );
			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );
			expect( wrapper.find( '[role="status"]' ).text() ).toBe( 'Loading' );
		} );

		it( 'updates the announcement when statusText changes', async () => {
			const wrapper = mount( CdxSkeleton, {
				props: { announce: true, statusText: 'Loading search results' }
			} );
			await vi.advanceTimersByTimeAsync( SkeletonAnnouncementDelay );

			await wrapper.setProps( { statusText: 'Loading more search results' } );
			expect( wrapper.find( '[role="status"]' ).text() ).toBe( 'Loading more search results' );
		} );

		it( 'does not render a status announcement when only statusText is set', () => {
			const wrapper = mount( CdxSkeleton, {
				props: { statusText: 'Loading search results' }
			} );
			expect( wrapper.find( '[role="status"]' ).exists() ).toBe( false );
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
