const { execSync } = require('child_process');
const fs = require('fs');

class AllureAutoReporter {

    onBegin() {
        // Clear previous Allure results before test execution
        fs.rmSync('my-allure-results', {
            recursive: true,
            force: true
        });
    }

    onEnd() {
        console.log('\n========== GENERATING ALLURE REPORT ==========\n');

        execSync(
            'npx allure generate my-allure-results --clean -o allure-report',
            { stdio: 'inherit' }
        );

        console.log('\n========== OPENING ALLURE REPORT ==========\n');

        execSync(
            'npx allure open allure-report',
            { stdio: 'inherit' }
        );
    }
}

module.exports = AllureAutoReporter;