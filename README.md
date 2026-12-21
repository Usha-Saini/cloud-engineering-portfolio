☁️ Cloud Engineering Portfolio – AWS Serverless Deployment

A cloud-hosted personal portfolio built using AWS services, serverless architecture, and automated CI/CD deployment. This project demonstrates practical experience in AWS cloud infrastructure, serverless computing, automation, security, and deployment workflows.

🌐 Live Portfolio: https://d1vc4sqm0xzp5z.cloudfront.net

💻 GitHub Repository: https://github.com/Usha-Saini/cloud-engineering-portfolio

🚀 Project Overview

This project involves designing and deploying a personal portfolio website on AWS with a serverless visitor counter and automated deployment pipeline.

The website is hosted on a private Amazon S3 bucket and delivered globally through Amazon CloudFront. A serverless backend built with AWS Lambda, API Gateway, and DynamoDB tracks page visits. GitHub Actions automates deployment whenever changes are pushed to the main branch.

🏗️ AWS Architecture

                       WEBSITE DELIVERY

                    ┌─────────────────┐
                    │  Visitor Browser│
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  CloudFront CDN │
                    │   HTTPS Delivery│
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   Private S3    │
                    │  Static Website │
                    └─────────────────┘


                      VISITOR COUNTER

                    ┌─────────────────┐
                    │  Visitor Browser│
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   API Gateway   │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  AWS Lambda     │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   DynamoDB      │
                    │ Visitor Count   │
                    └─────────────────┘


                       CI/CD PIPELINE

                    ┌─────────────────┐
                    │ GitHub Repository│
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ GitHub Actions  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ GitHub OIDC     │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ AWS IAM Role    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ S3 Deployment   │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ CloudFront      │
                    │ Invalidation    │
                    └─────────────────┘

🛠️ Technologies & AWS Services

Technology / Service

Purpose

Amazon S3

Static website file storage

Amazon CloudFront

Content delivery and HTTPS

AWS Lambda

Serverless visitor counter logic

Amazon API Gateway

HTTP API endpoint

Amazon DynamoDB

Visitor count storage

AWS IAM

Identity and access management

GitHub Actions

CI/CD automation

GitHub OIDC

Secure AWS authentication

Amazon CloudWatch

Lambda logs and monitoring

HTML, CSS, JavaScript

Frontend development

Git & GitHub

Version control and source management

⚙️ Key Features

AWS-hosted portfolio website.

Private S3 bucket with Block Public Access enabled.

CloudFront distribution with Origin Access Control (OAC).

HTTPS content delivery.

Serverless visitor counter using Lambda and DynamoDB.

API integration through API Gateway.

Automated CI/CD deployment using GitHub Actions.

Secure GitHub-to-AWS authentication using OIDC.

IAM role with restricted deployment permissions.

Automatic CloudFront cache invalidation after deployment.

🔄 CI/CD Workflow

The deployment pipeline is triggered automatically whenever code is pushed to the main branch.

GitHub Actions checks out the repository.

GitHub authenticates with AWS using OIDC.

AWS IAM validates the trusted repository and branch.

Temporary AWS credentials are obtained.

Website files are synchronized with the S3 bucket.

CloudFront cache invalidation is triggered.

Updated website content becomes available.

Deployment command:

git add .
git commit -m "Update portfolio"
git push origin main

📊 Serverless Visitor Counter

The visitor counter uses a serverless architecture:

Browser → API Gateway → Lambda → DynamoDB

API Gateway exposes a GET endpoint.

Lambda processes the request.

DynamoDB stores and increments the visitor count.

The updated count is returned as a JSON response.

API Endpoint:

https://wy6mz1e090.execute-api.ap-south-1.amazonaws.com/visitors

HTTP Method: GET

Note: The counter records page-load requests and does not identify unique visitors.

🔐 Security Implementation

S3 Block Public Access enabled.

CloudFront Origin Access Control (OAC).

GitHub OIDC-based authentication.

No permanent AWS access keys stored in GitHub.

Restricted IAM permissions for deployment.

Separate IAM execution role for Lambda.

DynamoDB permissions scoped to the required table.

📁 Repository Structure

cloud-engineering-portfolio/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── certificates/
├── .github/
│   └── workflows/
│       └── deploy.yml
└── README.md

🎯 Skills Demonstrated

AWS Cloud Infrastructure

Serverless Architecture

AWS Lambda & API Gateway

Amazon S3 & CloudFront

DynamoDB

IAM & OIDC Authentication

CI/CD Automation

Git & GitHub

Cloud Deployment

Monitoring & Troubleshooting

Infrastructure Security

👩‍💻 Author

Usha Saini

B.Tech Computer Science Engineering | Cloud Computing

GitHub: https://github.com/Usha-Saini

LinkedIn: https://linkedin.com/in/usha-saini-96301b378

⭐ This project was built to demonstrate practical cloud engineering, AWS serverless development, secure deployment, and DevOps automation skills.
