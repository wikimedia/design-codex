import { argv, stdin } from 'node:process';
import { pathToFileURL } from 'node:url';

/**
 * Categorize commits based on their prefix and return the formatted changelog.
 *
 * @param {string[]} commits Array of commit messages
 * @return {string} Formatted changelog text
 */
export function categorizeCommits( commits ) {
	// Initialize categories
	const categories = {
		breaking: [],
		deprecating: [],
		features: [],
		styles: [],
		tokens: [],
		icons: [],
		code: [],
		build: [],
		docs: [],
		other: []
	};

	// Categorize commits based on their prefix.
	commits.forEach( ( commit ) => {
		// Map prefix words to their categories. The key order sets the priority
		// when a prefix has more than one of these words.
		const prefixToCategoryMap = {
			breaking: 'breaking',
			deprecating: 'deprecating',
			feature: 'features',
			features: 'features',
			style: 'styles',
			styles: 'styles',
			token: 'tokens',
			tokens: 'tokens',
			icon: 'icons',
			icons: 'icons',
			code: 'code',
			build: 'build',
			test: 'build',
			tests: 'build',
			deps: 'build',
			eslint: 'build',
			stylelint: 'build',
			jest: 'build',
			vitest: 'build',
			nvmrc: 'build',
			'.nvmrc': 'build',
			demo: 'docs',
			demos: 'docs',
			doc: 'docs',
			docs: 'docs',
			readme: 'docs'
		};
		// Extract the commit prefix (text before the colon in the commit subject line).
		const match = commit.match( /^- ([^:]+):/ );
		const commitPrefix = match ? match[ 1 ].toLowerCase() : '';

		// Match whole words only, so that a component name like "Codex" doesn't match "code".
		// The split also removes the brackets of "[BREAKING CHANGE]" and "[DEPRECATING CHANGE]".
		const prefixWords = commitPrefix.split( /[\s,[\]-]+/ );
		const matchingPrefix = Object.keys( prefixToCategoryMap ).find(
			( candidatePrefix ) => prefixWords.includes( candidatePrefix )
		);
		// Determine the category.
		const category = matchingPrefix ? prefixToCategoryMap[ matchingPrefix ] : 'other';

		// Add the commit to the appropriate category array.
		categories[ category ].push( commit );
	} );

	// Initialize the changelog.
	let changelog = '';

	// Define the order of the changelog sections.
	const sections = [
		[ 'Breaking changes', categories.breaking ],
		[ 'Deprecating changes', categories.deprecating ],
		[ 'Features', categories.features ],
		[ 'Styles', categories.styles ],
		[ 'Tokens', categories.tokens ],
		[ 'Icons', categories.icons ],
		[ 'Code', categories.code ],
		[ 'Build', categories.build ],
		[ 'Documentation', categories.docs ]
	];

	// Add sections to the changelog.
	sections.forEach( ( [ title, sectionCommits ] ) => {
		if ( sectionCommits.length > 0 ) {
			changelog += `## ${ title }\n${ sectionCommits.join( '\n' ) }\n\n`;
		}
	} );

	// Add unsorted section if needed.
	if ( categories.other.length > 0 ) {
		changelog += '## Unsorted (manually sort the commits below in this order: breaking, deprecating, features, styles, tokens, icons, code, build, documentation)\n';
		changelog += categories.other.join( '\n' ) + '\n\n';
	}

	return changelog;
}

// Read commits from standard input (stdin) only when the file runs as a script.
// Tests import the file and call categorizeCommits() directly.
if ( import.meta.url === pathToFileURL( argv[ 1 ] ).href ) {
	// Process the chunk of data from standard input (stdin).
	let data = '';
	stdin.on( 'data', ( chunk ) => {
		data += chunk;
	} );

	// When all input is received
	stdin.on( 'end', () => {
		// Split the commits into lines and filter out empty lines.
		const inputCommits = data.split( '\n' ).filter( ( line ) => line.trim() );
		// Process and output the results to stdout using `console.log`.
		console.log( categorizeCommits( inputCommits ) );
	} );
}
