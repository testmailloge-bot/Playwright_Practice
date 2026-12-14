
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

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**',
                             allowEmptyArchive: true
        }
        success {
            echo 'Playwright execution completed successfully!'
        }
        failure {
            echo 'Playwright execution failed. Check the console output.'
        }
    }
}
