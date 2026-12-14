
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out Playwright project'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Chromium') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                bat 'npx playwright test --project=chromium'
            }
        }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {
                    allure([
                        includeProperties: false,
                        results: [[path: 'allure-results']]
                    ])
                }
            }

            archiveArtifacts artifacts: 'playwright-report/**, test-results/**, allure-results/**',
                             allowEmptyArchive: true
        }

        success {
            echo 'Chromium Playwright execution completed successfully!'
        }

        failure {
            echo 'Playwright execution failed. Check Jenkins reports.'
        }
    }
}
