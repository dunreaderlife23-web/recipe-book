pipeline {
  agent any
  stages {
    stage('Test') { steps { sh 'npm ci && npm test' } }
    stage('Deploy to staging') { steps { sh './deploy.sh staging' } }
    stage('Approve') { steps { input message: 'Deploy to prod?' } }
    stage('Deploy to production') { steps { sh './deploy.sh production' } }
  }
}
