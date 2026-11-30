pipeline {
  agent any

  environment {
    DOCKERHUB_USER = 'ganapathi2'
    IMAGE_NAME     = 'ganapathi2/static-website'
    IMAGE_TAG      = "v${BUILD_NUMBER}"
    EC2_HOST       = '54.252.251.62'
    EC2_USER       = 'ubuntu'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build & Push Docker Image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh """
            echo "\$DH_PASS" | docker login -u "\$DH_USER" --password-stdin
            docker build -t ${IMAGE_NAME}:${IMAGE_TAG} -t ${IMAGE_NAME}:latest .
            docker push ${IMAGE_NAME}:${IMAGE_TAG}
            docker push ${IMAGE_NAME}:latest
          """
        }
      }
    }

    stage('Deploy to EC2') {
      steps {
        withCredentials([sshUserPrivateKey(credentialsId: 'ec2-ssh-key', keyFileVariable: 'SSH_KEY', usernameVariable: 'SSH_USER')]) {
          sh """
            ssh -i "\$SSH_KEY" -o StrictHostKeyChecking=no \${SSH_USER}@${EC2_HOST} "
              docker pull ${IMAGE_NAME}:${IMAGE_TAG} &&
              docker rm -f cricket-static || true &&
              docker run -d --name cricket-static --restart unless-stopped -p 127.0.0.1:8081:80 ${IMAGE_NAME}:${IMAGE_TAG}
            "
          """
        }
      }
    }
  }
}