/**
 * Sample Node.js application demonstrating string manipulation
 * This application uses several dependencies with known vulnerabilities
 */

const _ = require('lodash');
const minimist = require('minimist');
const qs = require('qs');

console.log('=== Vulnerable String Manipulation Demo ===\n');

// Example 1: Using minimist for argument parsing (vulnerable to prototype pollution)
const args = minimist(process.argv.slice(2));
console.log('1. Command-line arguments parsed with minimist:');
console.log('   Arguments:', args);

// Example 2: Using lodash for string manipulation (vulnerable version)
const sampleText = 'hello world';
const capitalizedText = _.capitalize(sampleText);
const upperCaseText = _.upperCase(sampleText);
console.log('\n2. String manipulation with lodash:');
console.log('   Original:', sampleText);
console.log('   Capitalized:', capitalizedText);
console.log('   Uppercase:', upperCaseText);

// Example 3: Using qs for query string parsing (vulnerable to prototype pollution)
const queryString = 'name=John&age=30&city=NewYork';
const parsed = qs.parse(queryString);
console.log('\n3. Query string parsing with qs:');
console.log('   Query string:', queryString);
console.log('   Parsed object:', parsed);

// Example 4: More string operations with lodash
const emailTemplate = '  user@example.com  ';
const cleanEmail = _.trim(emailTemplate);
const emailParts = _.split(cleanEmail, '@');
console.log('\n4. Email processing:');
console.log('   Original:', `"${emailTemplate}"`);
console.log('   Cleaned:', cleanEmail);
console.log('   Parts:', emailParts);

// Example 5: Object manipulation demonstrating vulnerability surface
const userInput = {
  username: 'testuser',
  preferences: 'dark-mode,notifications'
};
const merged = _.merge({}, userInput);
console.log('\n5. Object operations:');
console.log('   Merged object:', merged);

console.log('\n=== Demo Complete ===');
console.log('\nNote: This application uses vulnerable dependencies:');
console.log('- minimist@0.0.8 (CVE-2020-7598, CVE-2021-44906)');
console.log('- lodash@4.17.11 (CVE-2019-10744, CVE-2019-1010266, CVE-2020-8203)');
console.log('- qs@6.5.1 (CVE-2017-1000048)');
console.log('\nRun "yarn audit" to see security vulnerabilities.');
