import { formatSize } from './app/lib/utils.js';

const tests = [
    { input: 0, expected: '0 Bytes' },
    { input: 1024, expected: '1 KB' },
    { input: 1234, expected: '1.21 KB' },
    { input: 1048576, expected: '1 MB' },
    { input: 1073741824, expected: '1 GB' },
    { input: 1099511627776, expected: '1 TB' },
];

let allPassed = true;
tests.forEach(({ input, expected }) => {
    const result = formatSize(input);
    if (result !== expected) {
        console.error(`Test Failed: input ${input}, expected "${expected}", got "${result}"`);
        allPassed = false;
    } else {
        console.log(`Test Passed: input ${input} => "${result}"`);
    }
});

if (!allPassed) {
    process.exit(1);
} else {
    console.log('All tests passed!');
}
