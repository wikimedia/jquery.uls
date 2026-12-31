/**
 * QUnit tests for ULS.
 *
 * Copyright (C) 2012 Alolita Sharma, Amir Aharoni, Arun Ganesh, Brandon Harris,
 * Niklas Laxström, Pau Giner, Santhosh Thottingal, Siebrand Mazeland and other
 * contributors. See CREDITS for a list.
 *
 * UniversalLanguageSelector is dual licensed GPLv2 or later and MIT. You don't
 * have to do anything special to choose one license or the other and you don't
 * have to notify anyone which license you are using. You are free to use
 * UniversalLanguageSelector in commercial projects as long as the copyright
 * header is left intact. See files GPL-LICENSE and MIT-LICENSE for details.
 *
 */

( function ( $ ) {
	'use strict';

	QUnit.module( 'jquery.uls' );

	QUnit.test( 'Local language search includes later words after prefix matches', function ( assert ) {
		var results = [],
			$input = $( '<input>' ).val( 'English' ).languagefilter( {
				languages: {
					'en-gb': 'Anglais britannique',
					'en-ca': 'Canadian English',
					en: 'English',
					fr: 'French',
					hi: 'Hindi',
					'hif-deva': 'Fiji Hindi',
					new: 'Newar'
				},
				lcd: {
					resetNavigationIndex: ( function () {} ),
					setGroupByRegionOverride: ( function () {} ),
					append: function ( code ) {
						results.push( code );
					}
				}
			} );

		assert.deepEqual( results, [ 'en', 'en-gb', 'en-ca' ], 'Names and autonyms, each once' );
		assert.strictEqual( $input.data( 'languagefilter' ).selectedLanguage, 'en', 'Keep the prefix match selected' );
		results = [];
		$input.val( 'हिन्दी' ).languagefilter( 'search' );
		assert.deepEqual( results, [ 'hi', 'hif-deva' ], 'Devanagari autonyms' );
		results = [];
		$input.val( 'भाषा' ).languagefilter( 'search' );
		assert.deepEqual( results, [ 'new' ], 'Second word of नेपाल भाषा' );
		results = [];
		$input.val( 'glish' ).languagefilter( 'search' );
		assert.deepEqual( results, [], 'No match inside a word' );
		results = [];
		$input.val( 'BRIT' ).languagefilter( 'search' );
		assert.deepEqual( results, [ 'en-gb' ], 'Case insensitive word prefix' );
	} );

	QUnit.test( '-- Initial check', function ( assert ) {
		assert.strictEqual( typeof $.fn.uls, 'function', '$.fn.uls is a function' );
	} );

}( jQuery ) );
