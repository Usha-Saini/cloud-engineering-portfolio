# ☁️ Cloud Engineering Portfolio | AWS Serverless & DevOps Project

A cloud-hosted personal portfolio built using AWS services, serverless architecture, and automated CI/CD deployment. This project demonstrates hands-on implementation of AWS cloud infrastructure, serverless computing, deployment automation, and cloud security.

🌐 **Live Website:** [View Portfolio](https://d1vc4sqm0xzp5z.cloudfront.net)

💻 **GitHub Repository:** [Cloud Engineering Portfolio](https://github.com/Usha-Saini/cloud-engineering-portfolio)

---

## 🚀 Project Overview

This project focuses on designing, deploying, and managing a personal portfolio website using AWS cloud services.

The frontend is hosted in a private Amazon S3 bucket and delivered securely through Amazon CloudFront. A serverless visitor counter is implemented using AWS Lambda, API Gateway, and DynamoDB.

GitHub Actions automates the deployment process using OpenID Connect (OIDC), allowing secure authentication with AWS without storing permanent access keys.

The project combines cloud hosting, serverless backend development, security, monitoring, and CI/CD automation into one practical implementation.

---

## 🏗️ AWS Architecture

The solution consists of three main components:

1. Website Hosting and Content Delivery
2. Serverless Visitor Counter
3. Automated CI/CD Deployment

### Architecture Diagram
<img width="2122" height="1300" alt="image" src="https://github.com/user-attachments/assets/d08d6027-7e0c-41a8-a352-d02b2fe87363" />


### Architecture Explanation

| Component | Responsibility |
|---|---|
| Visitor Browser | Accesses the portfolio and visitor counter |
| Amazon S3 | Stores static website files |
| CloudFront | Delivers website content over HTTPS |
| Origin Access Control | Allows CloudFront to access the private S3 origin |
| API Gateway | Exposes the visitor counter HTTP endpoint |
| AWS Lambda | Processes visitor counter requests |
| DynamoDB | Stores and increments visitor count |
| GitHub Actions | Automates deployment |
| GitHub OIDC | Provides secure AWS authentication |
| IAM | Controls deployment permissions |
| CloudWatch | Stores Lambda execution logs |

---

## 🛠️ Technologies & AWS Services

| Technology / Service | Implementation |
|---|---|
| Amazon S3 | Static website hosting |
| Amazon CloudFront | CDN and HTTPS delivery |
| AWS Lambda | Serverless backend |
| Amazon API Gateway | HTTP API integration |
| Amazon DynamoDB | NoSQL visitor counter storage |
| AWS IAM | Identity and access management |
| GitHub Actions | CI/CD pipeline |
| GitHub OIDC | Keyless AWS authentication |
| Amazon CloudWatch | Logging and monitoring |
| HTML, CSS, JavaScript | Frontend development |
| Git & GitHub | Version control |

---

## ⚙️ Key Features

- Cloud-hosted personal portfolio website.
- Private S3 bucket with Block Public Access enabled.
- CloudFront distribution with Origin Access Control (OAC).
- Secure HTTPS content delivery.
- Serverless visitor counter using Lambda and DynamoDB.
- API integration through API Gateway.
- Automated CI/CD deployment using GitHub Actions.
- Secure GitHub-to-AWS authentication using OIDC.
- IAM role with restricted deployment permissions.
- Automatic CloudFront cache invalidation after deployment.
- CloudWatch logging for Lambda execution monitoring.

---

## 🔄 CI/CD Pipeline

The deployment pipeline automatically runs whenever changes are pushed to the `main` branch.

### Deployment Workflow

1. Developer pushes code to GitHub.
2. GitHub Actions starts the deployment workflow.
3. Repository files are checked out.
4. GitHub authenticates with AWS using OIDC.
5. AWS IAM validates the trusted repository and branch.
6. Temporary AWS credentials are obtained.
7. Website files are synchronized with Amazon S3.
8. CloudFront cache invalidation is triggered.
9. Updated website content becomes available.

### Deployment Commands

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

**Result:** Automated deployment without manually uploading website files to S3.

---

## 📊 Serverless Visitor Counter

The visitor counter uses a serverless architecture:

**Browser → API Gateway → Lambda → DynamoDB**

### How It Works

- API Gateway exposes a GET endpoint.
- Lambda receives and processes the request.
- DynamoDB atomically increments the visitor count.
- The updated count is returned as a JSON response.
- The frontend displays the updated count.

**API Endpoint:**

https://wy6mz1e090.execute-api.ap-south-1.amazonaws.com/visitors

**HTTP Method:** GET

**Example Response:**

```json
{
  "visits": 16
}
```

*Note: The counter records page-load requests and does not identify unique visitors.*

---

## 🔐 Security Implementation

Security was considered throughout the deployment architecture.

- S3 Block Public Access enabled.
- CloudFront Origin Access Control (OAC).
- GitHub OIDC-based authentication.
- No permanent AWS access keys stored in GitHub.
- Restricted IAM permissions for deployment.
- Separate IAM execution role for Lambda.
- DynamoDB permissions scoped to the required table.
- HTTPS delivery through CloudFront.

---

## 📸 AWS Project Screenshots

The following screenshots demonstrate the actual AWS infrastructure and deployment workflow.

### 1. Amazon S3 – Static Website Storage

![Amazon S3 Bucket](screenshots/01-s3-bucket.png)

### 2. Amazon CloudFront – Content Delivery

![CloudFront Distribution](screenshots/02-cloudfront-distribution.png)

### 3. AWS Lambda – Serverless Visitor Counter

![Lambda Function](screenshots/03-lambda-function.png)

### 4. API Gateway – Visitor Counter API

![API Gateway](screenshots/04-api-gateway.png)

### 5. Amazon DynamoDB – Visitor Data Storage

![DynamoDB Table](screenshots/05-dynamodb-table.png)

### 6. GitHub Actions – Automated CI/CD Pipeline

![GitHub Actions](screenshots/06-github-actions-cicd.png)

---

## 📁 Repository Structure

```text
cloud-engineering-portfolio/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── certificates/
│
├── screenshots/
│   ├── README.md
│   ├── 01-s3-bucket.png
│   ├── 02-cloudfront-distribution.png
│   ├── 03-lambda-function.png
│   ├── 04-api-gateway.png
│   ├── 05-dynamodb-table.png
│   └── 06-github-actions-cicd.png
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
└── README.md
```

---

## 🎯 Skills Demonstrated

- AWS Cloud Infrastructure
- Serverless Architecture
- Amazon S3 and CloudFront
- AWS Lambda and API Gateway
- DynamoDB and NoSQL
- IAM and OIDC Authentication
- CI/CD Pipeline Automation
- Git and GitHub
- Cloud Deployment
- CloudWatch Logging and Monitoring
- Cloud Security
- Troubleshooting and Problem Solving

---

## 👩‍💻 Author

**Usha Saini**

B.Tech Computer Science Engineering | Cloud Computing

- **GitHub:** [Usha-Saini](https://github.com/Usha-Saini)
- **LinkedIn:** [Connect with me](https://linkedin.com/in/usha-saini-96301b378)

---

⭐ If you find this project useful, feel free to explore the repository.

*Built to demonstrate practical cloud engineering, AWS serverless development, secure cloud deployment, and DevOps automation.*
