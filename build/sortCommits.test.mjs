import { test } from 'node:test';
import assert from 'node:assert/strict';
import { categorizeCommits } from './sortCommits.mjs';

/**
 * Get the changelog section that contains a commit.
 *
 * @param {string} commit
 * @return {string|undefined}
 */
function getSectionOf( commit ) {
	const changelog = categorizeCommits( [ commit ] );
	return changelog.match( /^## ([^(\n]+)/m )?.[ 1 ].trim();
}

test( 'sorts a commit by a category word in the prefix', () => {
	assert.equal( getSectionOf( '- styles: Fix padding (A)' ), 'Styles' );
	assert.equal( getSectionOf( '- Toast, styles: Fix padding (A)' ), 'Styles' );
	assert.equal( getSectionOf( '- docs, Button: Describe keys (A)' ), 'Documentation' );
} );

test( 'matches whole words, not substrings', () => {
	assert.equal( getSectionOf( '- Codex: Add a prop (A)' ), 'Unsorted' );
	assert.equal( getSectionOf( '- IconButton: Fix focus (A)' ), 'Unsorted' );
} );

test( 'sorts breaking and deprecating changes by their tag', () => {
	assert.equal( getSectionOf( '- [BREAKING CHANGE] Button: Remove a prop (A)' ), 'Breaking changes' );
	assert.equal( getSectionOf( '- [DEPRECATING CHANGE] icons: Deprecate an icon (A)' ), 'Deprecating changes' );
} );

test( 'sorts tooling and demo prefixes', () => {
	assert.equal( getSectionOf( '- .nvmrc: Update Node (A)' ), 'Build' );
	assert.equal( getSectionOf( '- npm quick-build: Add an alias (A)' ), 'Build' );
	assert.equal( getSectionOf( '- tests, demo: Stub an API (A)' ), 'Build' );
	assert.equal( getSectionOf( '- demos: Fix selectors (A)' ), 'Documentation' );
} );

test( 'lists commits without a category in the "Unsorted" section', () => {
	assert.equal( getSectionOf( '- Fix a typo (A)' ), 'Unsorted' );
} );
