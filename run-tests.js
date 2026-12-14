
const { execSync } = require('child_process');

try {
    console.log('\n========== PLAYWRIGHT TEST EXECUTION ==========\n');

    try {
        const testArgs = process.argv.slice(2).join(' ');

        execSync(`npx playwright test ${testArgs}`, { stdio: 'inherit' });
    } catch (error) {
        console.log('\nSome tests failed. Generating the Allure report anyway.');
    }

    console.log('\n========== GENERATING ALLURE REPORT ==========\n');

    execSync(
        'npx allure generate my-allure-results --clean -o allure-report',
        { stdio: 'inherit' }
    );

    console.log('\n========== OPENING ALLURE REPORT ==========\n');

    execSync('npx allure open allure-report', { stdio: 'inherit' });

} catch (error) {
    console.error('Report generation failed:', error.message);
    process.exitCode = 1;
}
