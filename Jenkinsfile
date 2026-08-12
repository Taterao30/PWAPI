pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {

        stage('1. Checkout') {
            steps {
                checkout scm
            }
        }

        stage('2. Install dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('3. Install Playwright') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('4. Execute Contact API tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'contact-api-login',
                        usernameVariable: 'API_EMAIL',
                        passwordVariable: 'API_PASSWORD'
                    )
                ]) {
                    bat 'npx playwright test tests/contact-api.spec.js'
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**',
                             allowEmptyArchive: true

            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }
    }
}