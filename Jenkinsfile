pipeline {
  agent any

  environment {
    DOCKERHUB_USER = 'ganapathi2'
    IMAGE_NAME     = "${DOCKERHUB_USER}/Static website"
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
        sshagent(['ec2-ssh-key']) {
          sh """
            ssh -o StrictHostKeyChecking=no ${EC2_USER}@${EC2_HOST} "
              docker pull ${IMAGE_NAME}:${IMAGE_TAG} &&
              docker rm -f cricket-static || true &&
              docker run -d --name cricket-static --restart unless-stopped -p 80:80 ${IMAGE_NAME}:${IMAGE_TAG}
            "
          """
        }
      }
    }
  }
}