# ☁️ Cloud Engineering Portfolio – AWS Serverless Deployment

A cloud-hosted personal portfolio built using AWS services, serverless architecture, and automated CI/CD deployment. This project demonstrates practical experience in AWS cloud infrastructure, serverless computing, automation, security, and deployment workflows.

🌐 **Live Portfolio:** https://d1vc4sqm0xzp5z.cloudfront.net

💻 **GitHub Repository:** https://github.com/Usha-Saini/cloud-engineering-portfolio

---

## 🚀 Project Overview

This project involves designing and deploying a personal portfolio website on AWS with a serverless visitor counter and automated deployment pipeline.

The website is hosted on a private Amazon S3 bucket and delivered globally through Amazon CloudFront. A serverless backend built with AWS Lambda, API Gateway, and DynamoDB tracks page visits. GitHub Actions automates deployment whenever changes are pushed to the main branch.

## 🏗️ AWS Architecture

```text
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
                    │
