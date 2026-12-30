// Courses you get on the first start. You can also copy them when you make a new course.
CB.readyCourses = [
  {
    "v": 7,
    "offer": {
      "title": "New Year offer",
      "note": "",
      "end": "2027-01-10",
      "button": "Get this price",
      "color": "#ffba5c"
    },
    "price": {
      "title": "Enroll in this batch",
      "inr": "35000",
      "inrFull": "50000",
      "usd": "450",
      "usdFull": "650",
      "linkInr": "https://rzp.io/rzp/livingdevops20wd",
      "linkUsd": "https://rzp.io/rzp/pT7Vdb8",
      "button": "Enroll now",
      "fine": "You pay on Razorpay.",
      "ask": "Ask about paying in parts",
      "askLink": "https://wa.me/919259681620"
    },
    "batch": {
      "start": "2027-02-20",
      "days": "Saturday and Sunday",
      "t1": "14:00",
      "t2": "17:30",
      "weeks": "21",
      "classes": "43",
      "rec": "2 years"
    },
    "look": {
      "accent": "#1de9e6",
      "head": "#f05d3e",
      "bg": "#0e1527",
      "wide": true,
      "clean": true,
      "cleanbar": false,
      "bar": false
    },
    "intro": {
      "text": "Production-grade AWS DevOps bootcamp that teaches you DevOps + SRE + DevSecOps and Python, with real-world, production-grade projects, live troubleshooting, incident response and RCA.",
      "btn": "See price and enroll",
      "demo": "Watch a demo class",
      "art": "platform-6"
    },
    "outcomes": {
      "title": "What you walk away with",
      "items": [
        "25+ hardcore real-world projects for your resume",
        "A GitHub portfolio that gets you hired",
        "Real-time war rooms, incident response and RCA",
        "Live troubleshooting of real production failures",
        "AI-assisted troubleshooting",
        "Knowledge from real production experience",
        "Resume build",
        "LinkedIn profile makeover",
        "Mock interviews and interview preparation",
        "Placement help"
      ]
    },
    "details": {
      "title": "Batch details",
      "items": [
        {
          "label": "First class",
          "value": "{date}",
          "link": ""
        },
        {
          "label": "Days",
          "value": "{days}",
          "link": ""
        },
        {
          "label": "Time",
          "value": "{time}",
          "link": ""
        },
        {
          "label": "Length",
          "value": "{weeks} weeks, {classes} live classes",
          "link": ""
        },
        {
          "label": "Format",
          "value": "Live online, in English",
          "link": ""
        },
        {
          "label": "Recordings",
          "value": "Every class, for {recordings}",
          "link": ""
        },
        {
          "label": "You need",
          "value": "Basic Linux and AWS. You get pre-bootcamp training if you need it.",
          "link": ""
        },
        {
          "label": "Instructor",
          "value": "Akhilesh Mishra",
          "link": "https://www.linkedin.com/in/akhilesh-mishra-0ab886124/"
        }
      ]
    },
    "demo": {
      "title": "Watch a real class before you pay",
      "text": "Two recordings, so you can see how the classes run.",
      "items": [
        {
          "title": "Demo class 1",
          "link": "https://drive.google.com/file/d/1Uki2zPQlTc9qo6ne0H7rmJGxdvuLYgm6/view?usp=sharing"
        },
        {
          "title": "Demo class 2",
          "link": "https://drive.google.com/file/d/1vFeneDhRTw-dW8gVd7ADckXOZWaPHQWu/view?usp=sharing"
        }
      ]
    },
    "contact": {
      "title": "Questions before you join?",
      "text": "Ask about the course, a discount or paying in parts.",
      "items": [
        {
          "label": "WhatsApp",
          "value": "+91 9259681620",
          "link": "https://wa.me/919259681620",
          "icon": "chat"
        },
        {
          "label": "Email",
          "value": "livingdevops@gmail.com",
          "link": "mailto:livingdevops@gmail.com",
          "icon": "mail"
        }
      ]
    },
    "course": {
      "title": "AWS DevOps bootcamp curriculum",
      "text": "You will spend {weeks} weeks building production-grade systems on AWS from scratch with live troubleshooting, real world context, and practical thinking.",
      "projects": "Projects",
      "mods": [
        {
          "title": "AWS Foundations",
          "color": "#5db0f2",
          "weeks": [
            {
              "title": "AWS Networking, Security & Compute Foundations",
              "projects": [
                "Production VPC from Scratch: Multi-AZ VPC with Public, Private App, and Private DB Subnets",
                "Secure EC2 Access using Bastion Host, IAM Roles, SSM Session Manager, and VPC Endpoints",
                "Deploy a 2-Tier Application on EC2 with Nginx, PostgreSQL, Route53, Elastic IP, and SSL"
              ],
              "topics": [
                "VPC, Subnets, Route Tables, Internet Gateway, NAT Gateway",
                "Public vs private networking, CIDR blocks, availability zones, production-grade network design",
                "IAM fundamentals: users, groups, roles, policies, least-privilege access",
                "Secure server access: Bastion Hosts, IAM Roles, AWS Systems Manager",
                "VPC Endpoints, VPC Peering, Transit Gateway use cases",
                "EC2 fundamentals: instance types, EBS volumes, AMIs, key pairs, monitoring",
                "Running a 2-tier application on EC2: application tier plus PostgreSQL database",
                "Nginx reverse proxy, Route53, Elastic IP, SSL certificates",
                "Security groups for separate application and database tiers",
                "How production teams structure AWS accounts, networking, and access control"
              ],
              "art": "vpc-security-groups"
            },
            {
              "title": "AWS Storage, CDN & 2-Tier App on EC2",
              "projects": [
                "Static Website Hosting using S3 + CloudFront + Route53 + ACM SSL",
                "Production 2-Tier Application with ALB, Auto Scaling Group, RDS PostgreSQL, ACM, and Route53",
                "Auto Scaling Validation and Zero-Downtime Deployment under Load"
              ],
              "topics": [
                "Amazon S3: buckets, objects, versioning, encryption, access control",
                "S3 storage classes and lifecycle policies for cost optimisation",
                "Bucket policies, static website hosting, pre-signed URLs, S3 event notifications",
                "CloudFront: caching, Origin Access Control, SSL certificates, cache invalidation, cost levers",
                "Route53 and ACM basics for DNS and SSL",
                "Production application architecture and high availability patterns",
                "User data scripts, configuration management, application bootstrapping",
                "Launch Templates, Auto Scaling Groups, scaling policies, zero-downtime deployments",
                "Load Balancers: ALB vs NLB, listeners, target groups, health checks, routing",
                "Connecting the EC2 application tier to load balancing and autoscaling end to end",
                "Amazon RDS: networking, backups, Multi-AZ, Parameter Store integration",
                "Auto Scaling and RDS instance sizing as cost levers"
              ],
              "art": "auto-scaling"
            }
          ]
        },
        {
          "title": "Containers, ECS, Terraform & CI/CD",
          "color": "#1de9e6",
          "weeks": [
            {
              "title": "Containerization with Docker & Docker Compose",
              "projects": [
                "Containerize a Flask + PostgreSQL Application using Docker Compose, custom networks, persistent volumes, and environment variables",
                "Migrate a VM-Based 2-Tier Application to Docker with Nginx, PostgreSQL, health checks, persistent storage, and production-ready image optimisation"
              ],
              "topics": [
                "Why containers replaced VM-based deployments",
                "Docker architecture: Engine, Images, Containers, Registries, Docker Hub",
                "Building, tagging, storing, and sharing images across environments",
                "Dockerfiles: image layers and caching",
                "Container lifecycle, resource limits, logging, troubleshooting",
                "Docker networking: bridge, custom networks, container-to-container communication, port mapping",
                "Volumes, bind mounts, named volumes, persistent storage for stateful apps",
                "Environment variables, secrets basics, configuration management",
                "Docker Compose: multi-container apps with networking, volumes, environment-specific configs",
                "Docker image optimisation: layer caching, build context, .dockerignore, multi-stage builds"
              ],
              "art": "docker-layers"
            },
            {
              "title": "Running Containers in Production with AWS ECS + Terraform Foundations",
              "projects": [
                "Deploy a Production 2-Tier Application on ECS with ALB, SSL, Route53, and RDS PostgreSQL manually",
                "Deploy Complete ECS Infrastructure using Terraform: VPC, ALB, ECS, Route53, SSL, RDS",
                "Load Test the Application and Analyse Performance Bottlenecks under Production-Like Traffic"
              ],
              "topics": [
                "ECS architecture: clusters, services, task definitions, container networking, service discovery",
                "Fargate vs EC2 launch types: when to choose each and the cost trade-off",
                "Application Load Balancers, target groups, health checks, logging, monitoring",
                "ECS security: IAM roles, Parameter Store, Secrets Manager",
                "ECS vs Kubernetes: real-world case studies and decision frameworks",
                "Production deployment patterns, high availability, scaling",
                "Infrastructure as Code fundamentals",
                "Providers, resources, variables, outputs, state management, dependency handling",
                "Terraform planning, lifecycle management, safe change deployment",
                "Deploy ECS infrastructure with Terraform instead of console clicks",
                "Right-sizing task CPU and memory to control spend",
                "PostgreSQL-backed application on ECS following production best practices",
                "Load testing fundamentals: how applications behave under increasing traffic"
              ],
              "art": "terraform-plan"
            },
            {
              "title": "CI/CD with GitHub Actions for ECS Applications",
              "projects": [
                "Build a CI/CD Pipeline that Automatically Builds, Deploys, and Updates the ECS Application",
                "Build reusable workflows for multiple use cases like Terraform deploy, build and deploy for ECS with approval gates"
              ],
              "topics": [
                "GitHub Actions: workflows, jobs, runners, secrets, environments",
                "CI/CD pipelines that build, test, and deploy automatically",
                "GitHub: repositories, branches, pull requests, code reviews, collaboration workflows",
                "GitHub best practices: branch protection, tagging, stashing, repository management",
                "Reusable workflows, hooks, and approval gates",
                "Container image versioning, deployment automation, rollback strategies",
                "ECS autoscaling policies, CloudWatch alarms, monitoring dashboards",
                "Tagging strategy in Terraform for cost allocation and accountability",
                "Secrets management in the pipeline: OIDC for AWS auth"
              ],
              "art": "cicd-approval"
            },
            {
              "title": "Microservices on ECS, Advanced Terraform & Advanced CI/CD",
              "projects": [
                "Deploy a Production Microservices Application on ECS using Reusable Terraform Modules and Multi-Environment Infrastructure",
                "Build an Advanced GitHub Actions Platform with Reusable Workflows, Automated Deployments, Autoscaling, and Production Release Strategies"
              ],
              "topics": [
                "Microservices architecture patterns and service communication strategies",
                "Multiple services on ECS with independent deployments and scaling policies",
                "Advanced Terraform: modules, remote state, workspaces, imports, lifecycle management, multi-environment deployments",
                "Reusable Terraform modules shared across teams and environments",
                "Terraform best practices used by platform engineering teams in production",
                "Terraform quality checks: tflint, terraform test, plan on every pull request, scheduled drift detection",
                "Advanced GitHub Actions: reusable workflows, composite actions, workflow templates, deployment approvals",
                "Multi-environment pipelines for development, staging, and production",
                "Cross-repository deployment: application and infrastructure code maintained separately",
                "Load testing, autoscaling validation, production troubleshooting",
                "Production-grade RDS: Multi-AZ, Read Replicas, Aurora patterns",
                "Per-service cost visibility through tagging and scaling discipline"
              ],
              "art": "terraform-modules"
            },
            {
              "title": "AWS Organizations, Multi-Account Setup, Cloud Security & Cost Best Practices",
              "projects": [
                "Build a Multi-Account AWS Landing Zone with Terraform: OUs, Dev/Staging/Prod Accounts, SCP Guardrails, IAM Identity Center, and Central Logging",
                "Set Up Organization-Wide Security Monitoring with GuardDuty and Security Hub, then Detect and Fix a Real Misconfiguration",
                "Run a Cost Audit across Accounts: Find Waste, Set Budgets and Anomaly Alerts, and Write a Savings Report"
              ],
              "topics": [
                "Why one AWS account is not enough: blast radius, access isolation, separate billing",
                "AWS Organizations: management account, member accounts, organizational units (OUs), policy inheritance",
                "Multi-account design: security, log archive, shared services, dev, staging, and prod accounts",
                "Landing zone: AWS Control Tower vs building your own with Terraform",
                "Cross-account access: AssumeRole, trust policies, deploying to multiple accounts from one pipeline",
                "Service Control Policies (SCPs): how they work with IAM, deny vs allow list strategies, testing on one OU before rollout",
                "SCP guardrails: block unused regions, protect CloudTrail and security services, restrict root user actions, stop accounts leaving the organization",
                "SCPs vs Resource Control Policies (RCPs) vs permission boundaries: when to use each",
                "Central audit logging: organization-wide CloudTrail and AWS Config in a locked-down log archive account",
                "Threat detection and security posture: GuardDuty, Security Hub, Inspector, IAM Access Analyzer",
                "Troubleshooting AccessDenied: finding whether the SCP, IAM policy, permission boundary, or resource policy is blocking",
                "Cost visibility across accounts: consolidated billing, cost allocation tags, tag policies, Cost Explorer",
                "Cost guardrails: AWS Budgets per account, Cost Anomaly Detection, SCPs that block expensive instance types",
                "Cost best practices: Savings Plans vs Reserved Instances, Compute Optimizer, shutting down non-prod after hours",
                "Identifying rightsizing candidates: underutilised instances, oversized storage",
                "Hidden costs: NAT Gateway and cross-AZ traffic, idle load balancers, unattached EBS volumes, old snapshots, CloudWatch Logs with no retention"
              ],
              "art": "aws-organizations"
            }
          ]
        },
        {
          "title": "Automations with Python + Serverless",
          "color": "#7ef0c4",
          "weeks": [
            {
              "title": "AWS Lambda from Day 1 + Serverless APIs",
              "projects": [
                "Build a Production Lambda Function (with Python) that Monitors IAM Access Keys and Sends automated Email Alerts using boto3 and AWS SES",
                "Deploy an EC2 Auto-Tagging with creator/owner details using python and AWS Lambda",
                "Deploy a Lambda Function with Terraform and an S3 Trigger to Rearrange Files into Year/Month/Day Folders"
              ],
              "topics": [
                "Python environment setup, virtual environments, pip & uv package manager",
                "Python fundamentals for devops: dicts, lists, sets, os, subprocess",
                "File operations, JSON and YAML parsing",
                "Error handling and exception management",
                "Working with APIs using the requests module",
                "AWS operation with python using boto3: sessions, clients vs resources, paginators",
                "Your first Lambda function: handler, event, context, test events, CloudWatch Logs",
                "Lambda execution model & permissions: cold starts, warm starts, timeouts, concurrency limits, execution role",
                "EventBridge as the event bus: reacting to AWS events in real time",
                "S3 event notification → SQS → Python consumer pattern",
                "Lambda triggers: S3, SQS, SNS, EventBridge, Scheduled lambda",
                "Dead letter queues for failed messages and invocations"
              ],
              "art": "s3-lambda-email"
            },
            {
              "title": "Private Lambda Access + Event-Driven Automation",
              "projects": [
                "Build a Serverless Notes API with API Gateway, Lambda, and DynamoDB, with Access Management for Every User's Notes",
                "Connect Lambda to a Private RDS PostgreSQL Database using IAM Roles, with No Stored Credentials and Private Access via VPC",
                "Build an Automated File Scanning Pipeline with S3, SQS, ECS, ClamAV, and SES Alerts"
              ],
              "topics": [
                "Lambda inside a VPC: private subnets, security groups, NAT Gateway vs VPC Endpoints",
                "Lambda to RDS with IAM roles: IAM database authentication, short-lived tokens, no stored credentials",
                "Lambda Layers: packaging dependencies like the PostgreSQL driver, sharing code",
                "Database connections from Lambda: connection reuse, connection limits, RDS Proxy",
                "API Gateway + Lambda integration: proxy vs non-proxy",
                "DynamoDB with Lambda: partition and sort keys, query vs scan, CRUD with boto3",
                "When Lambda is not enough: moving long-running work to ECS",
                "subprocess for running system tools from Python",
                "File scanning on ECS with S3 + SQS trigger: ClamAV setup, freshclam, scan result parsing",
                "S3 object tagging (Clean/Infected) and SES email alerts for infected files",
                "Multi-Lambda orchestration patterns: chaining, fan-out, fan-in"
              ],
              "art": "lambda-private-rds"
            },
            {
              "title": "Advanced Python Automation: Database Migration + Lambda Platform with Terraform",
              "projects": [
                "Live Migrate a PostgreSQL Database with a Containerised Python Job on ECS Fargate, Triggered by Lambda and Deployed with Terraform",
                "Build a Reusable Terraform Template that Deploys Multiple Lambda Functions with Shared Config and Layers"
              ],
              "topics": [
                "Live database migration with python: starting from the problem to solution via step by step implementation",
                "boto3 for pulling RDS and EC2 metrics via CloudWatch to size the target database",
                "pg_dump and pg_restore from Python subprocess",
                "pgsync for live data migration with minimal downtime",
                "Data validation post-migration: row counts, checksum comparison",
                "Containerising the migration script with Docker",
                "Deploying a migration job on ECS Fargate as a one-off task",
                "Lambda-based trigger for the ECS migration task",
                "Platform engineering templates: one Terraform module to deploy multiple Lambda functions with the same config",
                "Layer management across multiple Lambda functions: shared layers, versioning, safe rollouts at scale",
                "Lambda cost optimisation: right-sizing memory, reducing cold starts"
              ],
              "art": "database-migration"
            }
          ]
        },
        {
          "title": "Kubernetes on AWS (EKS)",
          "color": "#2fc48f",
          "weeks": [
            {
              "title": "Kubernetes Fundamentals + Local Clusters",
              "projects": [],
              "topics": [
                "Kubernetes background, history and present relevance",
                "Kubernetes architecture: API server, etcd, scheduler, controller manager, Worker node components like kubelet, kube-proxy",
                "Setting up Kubernetes locally with kind, kubectl basics and everyday commands",
                "Core Kubernetes objects: Pod, ReplicaSet, Deployment, Service, ConfigMaps and Secrets",
                "Namespaces, labels, selectors, annotations, DaemonSets, and Jobs",
                "Kubernetes RBAC: roles, role bindings, service accounts, least-privilege access",
                "Resource requests and limits: correct sizing as the first line of cost control",
                "Kubernetes DNS and service discovery internals",
                "Liveness, readiness, and startup probes: real failure scenarios",
                "HPA and VPA: pod autoscaling based on CPU, memory, custom metrics",
                "Init containers and sidecar patterns"
              ],
              "art": "kubernetes-scheduler"
            },
            {
              "title": "Kubernetes Advanced Topics + Kubernetes on AWS EKS",
              "projects": [],
              "topics": [
                "PersistentVolume, PVC, StorageClass: static vs dynamic provisioning on EKS",
                "Stateful workload with StatefulSets",
                "Running a 2-tier application on kind cluster",
                "Real troubleshooting: ImagePullBackOff, pending pods, service not reachable",
                "CrashLoopBackOff, OOMKilled: live debugging techniques",
                "Exploring AWS EKS architecture",
                "Pod placement across nodes (taint, toleration, node affinity, pod affinity)",
                "Pod topology spread constraints for multi-AZ resilience",
                "Pod Disruption Budgets for zero-downtime deployments",
                "Rolling upgrades and rollback strategies",
                "Inter-service communication: ClusterIP vs headless vs NodePort vs LoadBalancer",
                "Tagging strategy as cost governance: enforcing tags with Kyverno and OPA",
                "Admission controllers: how validating and mutating webhooks check every request to the cluster",
                "Pod Security Admission: restricted, baseline, privileged modes",
                "Kyverno policy enforcement: blocking deployments without resource limits"
              ],
              "art": "rolling-upgrade"
            },
            {
              "title": "3-Tier App on EKS + GitOps with ArgoCD",
              "projects": [],
              "topics": [
                "Production EKS cluster with Terraform: VPC, subnets, node groups, add-ons",
                "Managing dev/prod EKS env with Terraform, Terraform module structure for EKS (separation of concerns)",
                "Running a 3-tier app: frontend + backend + RDS PostgreSQL on EKS",
                "EKS add-ons: VPC CNI, CoreDNS, EBS CSI Driver, kube-proxy",
                "Helm fundamentals: charts, values, templates, packaging your own application",
                "AWS Load Balancer Controller with Helm",
                "Ingress for internal and external traffic routing",
                "ExternalDNS for automatic Route 53 record management",
                "Domain and SSL/TLS termination with ACM",
                "Database migrations using Kubernetes Jobs",
                "Init containers for DB connection readiness checks",
                "IRSA: Kubernetes to AWS IAM with OIDC, no hardcoded credentials",
                "Ingress rules for routing traffic to frontend vs backend",
                "Volume snapshots and backup strategies on EKS",
                "GitOps fundamentals: why GitOps over push-based deployments",
                "ArgoCD setup on Kind: apps, sync policies, health checks",
                "End-to-end CI/CD: GitHub Actions builds image, ArgoCD deploys",
                "ArgoCD App-of-Apps pattern, rollback, multi-environment GitOps",
                "Blue-Green deployment on EKS with weighted routing"
              ],
              "art": "argocd-sync"
            },
            {
              "title": "Microservices on EKS + Terraform for EKS",
              "projects": [],
              "topics": [
                "Microservices design principles: bounded context, single responsibility",
                "Running microservices on Kubernetes",
                "HashiCorp Vault for secret management on Kubernetes",
                "External Secrets Operator: syncing Secrets Manager into Kubernetes Secrets",
                "StatefulSets deep dive: production patterns and failure recovery",
                "Splitting the monolith: frontend, order, inventory, and user service",
                "Running PostgreSQL clusters on Kubernetes with CloudNativePG (CNPG): HA, automated failover, backups, and read replicas",
                "EBS vs EFS: choosing the right storage for the workload, and the cost impact of each",
                "ArgoCD ApplicationSet for environment promotion across dev/staging/prod",
                "Matrix builds in GitHub Actions for multiple microservices"
              ],
              "art": "postgres-failover"
            },
            {
              "title": "Service Mesh + Autoscaling + Cost Optimisation",
              "projects": [],
              "topics": [
                "Service mesh fundamentals: what problems it actually solves",
                "Istio/linkerd installation and architecture: control plane, data plane, sidecars",
                "mTLS between all microservices: automatic, no code changes",
                "Traffic management: VirtualService, DestinationRule, Gateway",
                "Canary deployments with Istio traffic splitting",
                "Visualising service mesh traffic with Kiali",
                "Network Policies for zero-trust pod-to-pod communication",
                "Egress controls and namespace isolation",
                "Network Policies for microservice traffic isolation between namespaces",
                "Karpenter architecture: how it differs from Cluster Autoscaler",
                "NodePool and EC2NodeClass configuration",
                "KEDA: event-driven pod autoscaling on queue depth, Kafka lag, cron, and custom metrics",
                "Cost optimisation with Spot + On-Demand mixed node fleets",
                "EKS Auto Mode: what it is and when to use it",
                "OpenCost and Kubecost: per-namespace, per-team, per-service cost attribution",
                "EKS upgrade strategy with Terraform",
                "Capacity planning basics: and the capacity vs cost trade-off",
                "Building a cost culture: making engineers aware of infrastructure costs"
              ],
              "art": "canary-traffic"
            }
          ]
        },
        {
          "title": "SRE + Kubernetes Observability + Incident response",
          "color": "#ffba5c",
          "weeks": [
            {
              "title": "Full Observability Stack",
              "projects": [],
              "topics": [
                "Observability fundamentals, logs vs metrics vs traces",
                "Prometheus: metrics collection, PromQL, scrape configs, Prometheus Operator",
                "Loki for log storage and querying: LogQL basics",
                "Fluent Bit on EKS: log aggregation, filtering, routing to Loki",
                "Grafana dashboards: Kubernetes cluster, app metrics, AWS resource metrics",
                "AlertManager: routing alerts to Slack and PagerDuty with grouping and silencing",
                "CloudWatch Container Insights integration alongside Prometheus",
                "OpenTelemetry for distributed tracing: instrumentation, collectors, exporters",
                "Tracing a request across multiple microservices end to end",
                "Jaeger or Tempo as tracing backend",
                "AlertManager advanced: inhibition rules, routing trees, deduplication",
                "Log-based alerting in Grafana with Loki rules",
                "Setting up the full stack with Terraform: Prometheus, AlertManager, Grafana, Loki, Fluent Bit, Tempo, and OpenTelemetry Collector through the Helm provider",
                "Grafana as code: data sources, dashboards, and alert rules managed with Terraform",
                "S3 storage, IAM roles, and retention for Loki and Tempo, all provisioned with Terraform",
                "One reusable Terraform observability module for dev, staging, and prod",
                "Controlling observability cost: metric cardinality, log volume, sampling, and retention",
                "Connecting metrics, logs, and traces: going from an alert to the exact trace and log line"
              ],
              "art": "alert-to-trace"
            },
            {
              "title": "SRE Foundations + Incident Response",
              "projects": [],
              "topics": [
                "Core SRE concepts: reliability, golden signals, SLIs, SLOs, SLAs, error budgets, burn rates",
                "Error budget dashboards in Grafana, multi-window, multi-burn-rate alerting for SLOs",
                "Error budget policy: deployment freezes, negotiating reliability work vs feature work (how they make deployment decisions instead of gut feel)",
                "DORA metrics: deployment frequency, lead time, MTTR, change failure rate",
                "On-call culture and runbook discipline: what a good runbook looks like",
                "Postmortem culture: blameless analysis, timeline reconstruction, RCAs that prevent recurrence",
                "Defining steady-state hypotheses and blast radius limits",
                "Building a production-ready SRE dashboard: error budget burn, DORA metrics, on-call health, alert volume"
              ],
              "art": "error-budget"
            },
            {
              "title": "Incident Response, Chaos Engineering, War Rooms, RCA",
              "projects": [],
              "topics": [
                "Incident lifecycle at scale: detection, triage, mitigation, resolution, postmortem, prevention",
                "Alert routing design: routing the right alerts to the right team, avoiding alert fatigue",
                "Blast radius limiting in automation",
                "Three live war room simulations with written RCAs",
                "AI-assisted troubleshooting: using AI copilots to read logs, narrow down the root cause, and draft RCAs",
                "Disaster recovery: RTO and RPO, cross-region backups, Velero for EKS, and testing the restore",
                "Kubernetes live debugging: the 10 most common senior-level interview scenarios",
                "Chaos engineering philosophy: breaking things deliberately before they break unexpectedly",
                "LitmusChaos on EKS: pod failure, network delay, CPU stress, disk fill experiments"
              ],
              "art": "chaos-war-room"
            },
            {
              "title": "Kubernetes Runtime Security + Self-Hosted GitHub Actions Runners",
              "projects": [],
              "topics": [
                "Falco for runtime threat detection on EKS: custom rules for suspicious process execution, file access, and network activity, alerting to Slack in real time",
                "Connecting every security tool into a single coherent pipeline",
                "Cluster-side controls: Kyverno, Falco, network policies, pod security standards, kube-bench working together",
                "Incident response workflow: what happens when Falco fires a critical alert",
                "Security posture reporting: generating a weekly security health report",
                "GitHub organization setup for self-hosted runners: runner groups, repository access, and self-hosted vs GitHub-hosted (cost, speed, private VPC access)",
                "Self-hosted runners on EKS with Actions Runner Controller (ARC): runner scale sets, ephemeral runners, scaling from zero with Karpenter",
                "Securing self-hosted runners: IAM roles instead of static keys, isolated namespaces and nodes, keeping them away from public repositories"
              ],
              "art": "runtime-security"
            }
          ]
        },
        {
          "title": "DevSecOps",
          "color": "#f2694b",
          "weeks": [
            {
              "title": "Shift-Left Security + Pipeline Hardening + Container Patching",
              "projects": [],
              "topics": [
                "DevSecOps mindset: where security fits in the SDLC",
                "SAST with Semgrep: code-level vulnerability scanning in pull requests",
                "DAST with OWASP ZAP: running against staging before every production release",
                "SCA and dependency auditing with Trivy and Grype",
                "Pre-commit secret scanning and GitHub secret scanning",
                "Container supply chain security: Trivy blocking critical CVEs, image signing with Cosign, SBOM generation with Syft",
                "IaC security scanning: Checkov linting Terraform and Kubernetes manifests",
                "Building the full security pipeline end-to-end in GitHub Actions",
                "Hard fail gates: nothing progresses if a gate does not pass",
                "Writing Checkov exceptions with documented justification",
                "Managing Trivy ignore files: accepting risk intentionally, not accidentally",
                "GitHub Actions hardening: pinning actions to a commit SHA, least-privilege GITHUB_TOKEN, protected environments",
                "Patching container vulnerabilities: triaging Trivy findings, updating base images and packages, rebuilding, and redeploying",
                "Fewer vulnerabilities from the start: distroless and minimal base images, non-root containers",
                "Vulnerability management: patching deadlines by severity, using CISA KEV and EPSS to decide what to fix first"
              ],
              "art": "image-patching"
            },
            {
              "title": "Cloud-Level DevSecOps + Patching + SOC 2 Audits",
              "projects": [],
              "topics": [
                "Cosign signature verification in ArgoCD: blocking unsigned images",
                "Dependency update automation: Dependabot and Renovate",
                "Continuous scanning on AWS: Amazon Inspector for ECR images, EC2, and Lambda, catching new CVEs after deployment",
                "Lambda security: patching vulnerable dependencies and layers, runtime upgrades, least-privilege execution roles, keeping secrets out of environment variables",
                "Patching EC2 and EKS nodes: SSM Patch Manager, AMI updates, node rotation with Karpenter without downtime",
                "Cloud misconfiguration scanning: Prowler and Security Hub against the CIS AWS Foundations Benchmark",
                "IAM hardening: finding unused access with IAM Access Analyzer, removing long-lived access keys",
                "Data protection: KMS encryption, automatic secret rotation with Secrets Manager, S3 Block Public Access",
                "Auto-remediation: Security Hub and GuardDuty findings → EventBridge → Lambda",
                "Cloud incident drill: a leaked AWS access key, from detection to revocation and RCA",
                "SOC 2 audit fundamentals: Type I vs Type II, Trust Services Criteria, what auditors ask DevOps teams for",
                "Mapping DevSecOps controls to SOC 2: change management, access reviews, logging, vulnerability management, incident response",
                "Collecting audit evidence: pull request approvals, CloudTrail, AWS Config conformance packs, access review and patching reports",
                "Mock SOC 2 audit: review your own AWS setup, find the gaps, and write a remediation plan"
              ],
              "art": "soc2-evidence"
            }
          ]
        }
      ],
      "bonus": {
        "on": true,
        "label": "Bonus class",
        "title": "Resume build, LinkedIn profile optimisation, Career Prep",
        "topics": [
          "Resume framework: action verbs, metric-driven project impact statements",
          "How to present bootcamp work as production experience to a hiring manager",
          "ATS optimisation: keywords, formatting, what breaks automated parsing",
          "LinkedIn profile: headline, about section, skills, activity signals",
          "GitHub portfolio cleanup: README structure, architecture diagrams, ADRs, decision logs",
          "Senior interview preparation: scenario-based questions that actually get asked"
        ],
        "art": "resume-interview",
        "after": ""
      },
      "platform": "6"
    },
    "join": {
      "title": "Join the next batch",
      "text": "Live classes on {days}, {time}. Every recording for {recordings}. First class: {date}."
    },
    "about": {
      "label": "About the instructor",
      "name": "Akhilesh Mishra",
      "items": [
        "Akhilesh teaches every class of this AWS DevOps bootcamp himself. He has 13+ years in DevOps and platform engineering, and started out as a Linux and AIX admin.",
        "He has trained 400+ engineers in live cohorts. He is an AWS Community Builder and holds AWS, Kubernetes (CKA), Terraform, GitHub and Google Cloud certifications."
      ],
      "links": [
        {
          "title": "LinkedIn",
          "link": "https://www.linkedin.com/in/akhilesh-mishra-0ab886124/"
        },
        {
          "title": "Medium",
          "link": "https://medium.com/@akhilesh-mishra"
        },
        {
          "title": "Newsletter",
          "link": "https://akhileshmishra.substack.com/"
        }
      ]
    },
    "seo": {
      "name": "21 Week Real-World AWS DevOps Bootcamp with K8S, DevSecOps, and SRE",
      "desc": "Live, real-world AWS DevOps bootcamp: Docker, Terraform, CI/CD, Python, Kubernetes on EKS, DevSecOps and SRE with 25+ hands-on projects.",
      "org": "Living Devops",
      "site": "https://livingdevops.com/"
    },
    "order": [
      {
        "id": "offer",
        "on": true
      },
      {
        "id": "parts",
        "on": false
      },
      {
        "id": "intro",
        "on": true
      },
      {
        "id": "outcomes",
        "on": false
      },
      {
        "id": "details",
        "on": true
      },
      {
        "id": "demo",
        "on": true
      },
      {
        "id": "contact",
        "on": true
      },
      {
        "id": "course",
        "on": true
      },
      {
        "id": "join",
        "on": true
      },
      {
        "id": "about",
        "on": true
      }
    ],
    "own": {},
    "parts": {
      "items": []
    }
  },
  {
    "v": 7,
    "offer": {
      "title": "Launch offer",
      "note": "",
      "end": "2027-01-10",
      "button": "Get this price",
      "color": "#ffba5c"
    },
    "price": {
      "title": "Enroll in this batch",
      "inr": "49000",
      "inrFull": "70000",
      "usd": "595",
      "usdFull": "850",
      "linkInr": "https://rzp.io/rzp/livingdevops20wd",
      "linkUsd": "https://rzp.io/rzp/pT7Vdb8",
      "button": "Enroll now",
      "fine": "You pay on Razorpay.",
      "ask": "Ask about paying in parts",
      "askLink": "https://wa.me/919259681620"
    },
    "batch": {
      "start": "2027-02-20",
      "days": "Saturday and Sunday",
      "t1": "14:00",
      "t2": "17:30",
      "weeks": "28",
      "classes": "57",
      "rec": "2 years"
    },
    "look": {
      "accent": "#1de9e6",
      "head": "#f05d3e",
      "bg": "#0e1527",
      "wide": true,
      "clean": true,
      "cleanbar": false,
      "bar": false
    },
    "parts": {
      "items": [
        {
          "big": "21 weeks",
          "n": "21",
          "text": "Our full AWS DevOps bootcamp: DevOps, SRE, DevSecOps, Kubernetes and Python",
          "link": "#ld-curriculum"
        },
        {
          "big": "7 weeks of AI/ML",
          "n": "7",
          "text": "MLOps, GPUs, LLM inference, RAG, AI agents and AIOps",
          "link": "#ld-week-22"
        }
      ]
    },
    "intro": {
      "text": "Production-grade AWS DevOps bootcamp that teaches you DevOps + SRE + DevSecOps, Python and AI/ML, with real-world, production-grade projects, live troubleshooting, incident response and RCA.",
      "btn": "See price and enroll",
      "demo": "Watch a demo class",
      "art": "platform-8"
    },
    "outcomes": {
      "title": "What you walk away with",
      "items": [
        "30+ hardcore real-world projects for your resume",
        "A GitHub portfolio that gets you hired",
        "Real-time war rooms, incident response and RCA",
        "Live troubleshooting of real production failures",
        "AI-assisted troubleshooting",
        "Your own AI platform on AWS: GPUs, inference, RAG and agents",
        "An AI agent that helps you fix production incidents",
        "Knowledge from real production experience",
        "Resume build",
        "LinkedIn profile makeover",
        "Mock interviews and interview preparation",
        "Placement help"
      ]
    },
    "details": {
      "title": "Batch details",
      "items": [
        {
          "label": "First class",
          "value": "{date}",
          "link": ""
        },
        {
          "label": "Days",
          "value": "{days}",
          "link": ""
        },
        {
          "label": "Time",
          "value": "{time}",
          "link": ""
        },
        {
          "label": "Length",
          "value": "{weeks} weeks (21 + 7 weeks of AI/ML), {classes} live classes",
          "link": ""
        },
        {
          "label": "Format",
          "value": "Live online, in English",
          "link": ""
        },
        {
          "label": "Recordings",
          "value": "Every class, for {recordings}",
          "link": ""
        },
        {
          "label": "You need",
          "value": "Basic Linux and AWS. You get pre-bootcamp training if you need it.",
          "link": ""
        },
        {
          "label": "Instructor",
          "value": "Akhilesh Mishra",
          "link": "https://www.linkedin.com/in/akhilesh-mishra-0ab886124/"
        }
      ]
    },
    "demo": {
      "title": "Watch a real class before you pay",
      "text": "Two recordings, so you can see how the classes run.",
      "items": [
        {
          "title": "Demo class 1",
          "link": "https://drive.google.com/file/d/1Uki2zPQlTc9qo6ne0H7rmJGxdvuLYgm6/view?usp=sharing"
        },
        {
          "title": "Demo class 2",
          "link": "https://drive.google.com/file/d/1vFeneDhRTw-dW8gVd7ADckXOZWaPHQWu/view?usp=sharing"
        }
      ]
    },
    "contact": {
      "title": "Questions before you join?",
      "text": "Ask about the course, a discount or paying in parts.",
      "items": [
        {
          "label": "WhatsApp",
          "value": "+91 9259681620",
          "link": "https://wa.me/919259681620",
          "icon": "chat"
        },
        {
          "label": "Email",
          "value": "livingdevops@gmail.com",
          "link": "mailto:livingdevops@gmail.com",
          "icon": "mail"
        }
      ]
    },
    "course": {
      "title": "AWS DevOps + AI/ML bootcamp curriculum",
      "text": "You will spend {weeks} weeks building production-grade systems on AWS from scratch with live troubleshooting, real world context, and practical thinking.",
      "projects": "Projects",
      "mods": [
        {
          "title": "AWS Foundations",
          "color": "#5db0f2",
          "weeks": [
            {
              "title": "AWS Networking, Security & Compute Foundations",
              "projects": [
                "Production VPC from Scratch: Multi-AZ VPC with Public, Private App, and Private DB Subnets",
                "Secure EC2 Access using Bastion Host, IAM Roles, SSM Session Manager, and VPC Endpoints",
                "Deploy a 2-Tier Application on EC2 with Nginx, PostgreSQL, Route53, Elastic IP, and SSL"
              ],
              "topics": [
                "VPC, Subnets, Route Tables, Internet Gateway, NAT Gateway",
                "Public vs private networking, CIDR blocks, availability zones, production-grade network design",
                "IAM fundamentals: users, groups, roles, policies, least-privilege access",
                "Secure server access: Bastion Hosts, IAM Roles, AWS Systems Manager",
                "VPC Endpoints, VPC Peering, Transit Gateway use cases",
                "EC2 fundamentals: instance types, EBS volumes, AMIs, key pairs, monitoring",
                "Running a 2-tier application on EC2: application tier plus PostgreSQL database",
                "Nginx reverse proxy, Route53, Elastic IP, SSL certificates",
                "Security groups for separate application and database tiers",
                "How production teams structure AWS accounts, networking, and access control"
              ],
              "art": "vpc-security-groups"
            },
            {
              "title": "AWS Storage, CDN & 2-Tier App on EC2",
              "projects": [
                "Static Website Hosting using S3 + CloudFront + Route53 + ACM SSL",
                "Production 2-Tier Application with ALB, Auto Scaling Group, RDS PostgreSQL, ACM, and Route53",
                "Auto Scaling Validation and Zero-Downtime Deployment under Load"
              ],
              "topics": [
                "Amazon S3: buckets, objects, versioning, encryption, access control",
                "S3 storage classes and lifecycle policies for cost optimisation",
                "Bucket policies, static website hosting, pre-signed URLs, S3 event notifications",
                "CloudFront: caching, Origin Access Control, SSL certificates, cache invalidation, cost levers",
                "Route53 and ACM basics for DNS and SSL",
                "Production application architecture and high availability patterns",
                "User data scripts, configuration management, application bootstrapping",
                "Launch Templates, Auto Scaling Groups, scaling policies, zero-downtime deployments",
                "Load Balancers: ALB vs NLB, listeners, target groups, health checks, routing",
                "Connecting the EC2 application tier to load balancing and autoscaling end to end",
                "Amazon RDS: networking, backups, Multi-AZ, Parameter Store integration",
                "Auto Scaling and RDS instance sizing as cost levers"
              ],
              "art": "auto-scaling"
            }
          ]
        },
        {
          "title": "Containers, ECS, Terraform & CI/CD",
          "color": "#1de9e6",
          "weeks": [
            {
              "title": "Containerization with Docker & Docker Compose",
              "projects": [
                "Containerize a Flask + PostgreSQL Application using Docker Compose, custom networks, persistent volumes, and environment variables",
                "Migrate a VM-Based 2-Tier Application to Docker with Nginx, PostgreSQL, health checks, persistent storage, and production-ready image optimisation"
              ],
              "topics": [
                "Why containers replaced VM-based deployments",
                "Docker architecture: Engine, Images, Containers, Registries, Docker Hub",
                "Building, tagging, storing, and sharing images across environments",
                "Dockerfiles: image layers and caching",
                "Container lifecycle, resource limits, logging, troubleshooting",
                "Docker networking: bridge, custom networks, container-to-container communication, port mapping",
                "Volumes, bind mounts, named volumes, persistent storage for stateful apps",
                "Environment variables, secrets basics, configuration management",
                "Docker Compose: multi-container apps with networking, volumes, environment-specific configs",
                "Docker image optimisation: layer caching, build context, .dockerignore, multi-stage builds"
              ],
              "art": "docker-layers"
            },
            {
              "title": "Running Containers in Production with AWS ECS + Terraform Foundations",
              "projects": [
                "Deploy a Production 2-Tier Application on ECS with ALB, SSL, Route53, and RDS PostgreSQL manually",
                "Deploy Complete ECS Infrastructure using Terraform: VPC, ALB, ECS, Route53, SSL, RDS",
                "Load Test the Application and Analyse Performance Bottlenecks under Production-Like Traffic"
              ],
              "topics": [
                "ECS architecture: clusters, services, task definitions, container networking, service discovery",
                "Fargate vs EC2 launch types: when to choose each and the cost trade-off",
                "Application Load Balancers, target groups, health checks, logging, monitoring",
                "ECS security: IAM roles, Parameter Store, Secrets Manager",
                "ECS vs Kubernetes: real-world case studies and decision frameworks",
                "Production deployment patterns, high availability, scaling",
                "Infrastructure as Code fundamentals",
                "Providers, resources, variables, outputs, state management, dependency handling",
                "Terraform planning, lifecycle management, safe change deployment",
                "Deploy ECS infrastructure with Terraform instead of console clicks",
                "Right-sizing task CPU and memory to control spend",
                "PostgreSQL-backed application on ECS following production best practices",
                "Load testing fundamentals: how applications behave under increasing traffic"
              ],
              "art": "terraform-plan"
            },
            {
              "title": "CI/CD with GitHub Actions for ECS Applications",
              "projects": [
                "Build a CI/CD Pipeline that Automatically Builds, Deploys, and Updates the ECS Application",
                "Build reusable workflows for multiple use cases like Terraform deploy, build and deploy for ECS with approval gates"
              ],
              "topics": [
                "GitHub Actions: workflows, jobs, runners, secrets, environments",
                "CI/CD pipelines that build, test, and deploy automatically",
                "GitHub: repositories, branches, pull requests, code reviews, collaboration workflows",
                "GitHub best practices: branch protection, tagging, stashing, repository management",
                "Reusable workflows, hooks, and approval gates",
                "Container image versioning, deployment automation, rollback strategies",
                "ECS autoscaling policies, CloudWatch alarms, monitoring dashboards",
                "Tagging strategy in Terraform for cost allocation and accountability",
                "Secrets management in the pipeline: OIDC for AWS auth"
              ],
              "art": "cicd-approval"
            },
            {
              "title": "Microservices on ECS, Advanced Terraform & Advanced CI/CD",
              "projects": [
                "Deploy a Production Microservices Application on ECS using Reusable Terraform Modules and Multi-Environment Infrastructure",
                "Build an Advanced GitHub Actions Platform with Reusable Workflows, Automated Deployments, Autoscaling, and Production Release Strategies"
              ],
              "topics": [
                "Microservices architecture patterns and service communication strategies",
                "Multiple services on ECS with independent deployments and scaling policies",
                "Advanced Terraform: modules, remote state, workspaces, imports, lifecycle management, multi-environment deployments",
                "Reusable Terraform modules shared across teams and environments",
                "Terraform best practices used by platform engineering teams in production",
                "Terraform quality checks: tflint, terraform test, plan on every pull request, scheduled drift detection",
                "Advanced GitHub Actions: reusable workflows, composite actions, workflow templates, deployment approvals",
                "Multi-environment pipelines for development, staging, and production",
                "Cross-repository deployment: application and infrastructure code maintained separately",
                "Load testing, autoscaling validation, production troubleshooting",
                "Production-grade RDS: Multi-AZ, Read Replicas, Aurora patterns",
                "Per-service cost visibility through tagging and scaling discipline"
              ],
              "art": "terraform-modules"
            },
            {
              "title": "AWS Organizations, Multi-Account Setup, Cloud Security & Cost Best Practices",
              "projects": [
                "Build a Multi-Account AWS Landing Zone with Terraform: OUs, Dev/Staging/Prod Accounts, SCP Guardrails, IAM Identity Center, and Central Logging",
                "Set Up Organization-Wide Security Monitoring with GuardDuty and Security Hub, then Detect and Fix a Real Misconfiguration",
                "Run a Cost Audit across Accounts: Find Waste, Set Budgets and Anomaly Alerts, and Write a Savings Report"
              ],
              "topics": [
                "Why one AWS account is not enough: blast radius, access isolation, separate billing",
                "AWS Organizations: management account, member accounts, organizational units (OUs), policy inheritance",
                "Multi-account design: security, log archive, shared services, dev, staging, and prod accounts",
                "Landing zone: AWS Control Tower vs building your own with Terraform",
                "Cross-account access: AssumeRole, trust policies, deploying to multiple accounts from one pipeline",
                "Service Control Policies (SCPs): how they work with IAM, deny vs allow list strategies, testing on one OU before rollout",
                "SCP guardrails: block unused regions, protect CloudTrail and security services, restrict root user actions, stop accounts leaving the organization",
                "SCPs vs Resource Control Policies (RCPs) vs permission boundaries: when to use each",
                "Central audit logging: organization-wide CloudTrail and AWS Config in a locked-down log archive account",
                "Threat detection and security posture: GuardDuty, Security Hub, Inspector, IAM Access Analyzer",
                "Troubleshooting AccessDenied: finding whether the SCP, IAM policy, permission boundary, or resource policy is blocking",
                "Cost visibility across accounts: consolidated billing, cost allocation tags, tag policies, Cost Explorer",
                "Cost guardrails: AWS Budgets per account, Cost Anomaly Detection, SCPs that block expensive instance types",
                "Cost best practices: Savings Plans vs Reserved Instances, Compute Optimizer, shutting down non-prod after hours",
                "Identifying rightsizing candidates: underutilised instances, oversized storage",
                "Hidden costs: NAT Gateway and cross-AZ traffic, idle load balancers, unattached EBS volumes, old snapshots, CloudWatch Logs with no retention"
              ],
              "art": "aws-organizations"
            }
          ]
        },
        {
          "title": "Automations with Python + Serverless",
          "color": "#7ef0c4",
          "weeks": [
            {
              "title": "AWS Lambda from Day 1 + Serverless APIs",
              "projects": [
                "Build a Production Lambda Function (with Python) that Monitors IAM Access Keys and Sends automated Email Alerts using boto3 and AWS SES",
                "Deploy an EC2 Auto-Tagging with creator/owner details using python and AWS Lambda",
                "Deploy a Lambda Function with Terraform and an S3 Trigger to Rearrange Files into Year/Month/Day Folders"
              ],
              "topics": [
                "Python environment setup, virtual environments, pip & uv package manager",
                "Python fundamentals for devops: dicts, lists, sets, os, subprocess",
                "File operations, JSON and YAML parsing",
                "Error handling and exception management",
                "Working with APIs using the requests module",
                "AWS operation with python using boto3: sessions, clients vs resources, paginators",
                "Your first Lambda function: handler, event, context, test events, CloudWatch Logs",
                "Lambda execution model & permissions: cold starts, warm starts, timeouts, concurrency limits, execution role",
                "EventBridge as the event bus: reacting to AWS events in real time",
                "S3 event notification → SQS → Python consumer pattern",
                "Lambda triggers: S3, SQS, SNS, EventBridge, Scheduled lambda",
                "Dead letter queues for failed messages and invocations"
              ],
              "art": "s3-lambda-email"
            },
            {
              "title": "Private Lambda Access + Event-Driven Automation",
              "projects": [
                "Build a Serverless Notes API with API Gateway, Lambda, and DynamoDB, with Access Management for Every User's Notes",
                "Connect Lambda to a Private RDS PostgreSQL Database using IAM Roles, with No Stored Credentials and Private Access via VPC",
                "Build an Automated File Scanning Pipeline with S3, SQS, ECS, ClamAV, and SES Alerts"
              ],
              "topics": [
                "Lambda inside a VPC: private subnets, security groups, NAT Gateway vs VPC Endpoints",
                "Lambda to RDS with IAM roles: IAM database authentication, short-lived tokens, no stored credentials",
                "Lambda Layers: packaging dependencies like the PostgreSQL driver, sharing code",
                "Database connections from Lambda: connection reuse, connection limits, RDS Proxy",
                "API Gateway + Lambda integration: proxy vs non-proxy",
                "DynamoDB with Lambda: partition and sort keys, query vs scan, CRUD with boto3",
                "When Lambda is not enough: moving long-running work to ECS",
                "subprocess for running system tools from Python",
                "File scanning on ECS with S3 + SQS trigger: ClamAV setup, freshclam, scan result parsing",
                "S3 object tagging (Clean/Infected) and SES email alerts for infected files",
                "Multi-Lambda orchestration patterns: chaining, fan-out, fan-in"
              ],
              "art": "lambda-private-rds"
            },
            {
              "title": "Advanced Python Automation: Database Migration + Lambda Platform with Terraform",
              "projects": [
                "Live Migrate a PostgreSQL Database with a Containerised Python Job on ECS Fargate, Triggered by Lambda and Deployed with Terraform",
                "Build a Reusable Terraform Template that Deploys Multiple Lambda Functions with Shared Config and Layers"
              ],
              "topics": [
                "Live database migration with python: starting from the problem to solution via step by step implementation",
                "boto3 for pulling RDS and EC2 metrics via CloudWatch to size the target database",
                "pg_dump and pg_restore from Python subprocess",
                "pgsync for live data migration with minimal downtime",
                "Data validation post-migration: row counts, checksum comparison",
                "Containerising the migration script with Docker",
                "Deploying a migration job on ECS Fargate as a one-off task",
                "Lambda-based trigger for the ECS migration task",
                "Platform engineering templates: one Terraform module to deploy multiple Lambda functions with the same config",
                "Layer management across multiple Lambda functions: shared layers, versioning, safe rollouts at scale",
                "Lambda cost optimisation: right-sizing memory, reducing cold starts"
              ],
              "art": "database-migration"
            }
          ]
        },
        {
          "title": "Kubernetes on AWS (EKS)",
          "color": "#2fc48f",
          "weeks": [
            {
              "title": "Kubernetes Fundamentals + Local Clusters",
              "projects": [],
              "topics": [
                "Kubernetes background, history and present relevance",
                "Kubernetes architecture: API server, etcd, scheduler, controller manager, Worker node components like kubelet, kube-proxy",
                "Setting up Kubernetes locally with kind, kubectl basics and everyday commands",
                "Core Kubernetes objects: Pod, ReplicaSet, Deployment, Service, ConfigMaps and Secrets",
                "Namespaces, labels, selectors, annotations, DaemonSets, and Jobs",
                "Kubernetes RBAC: roles, role bindings, service accounts, least-privilege access",
                "Resource requests and limits: correct sizing as the first line of cost control",
                "Kubernetes DNS and service discovery internals",
                "Liveness, readiness, and startup probes: real failure scenarios",
                "HPA and VPA: pod autoscaling based on CPU, memory, custom metrics",
                "Init containers and sidecar patterns"
              ],
              "art": "kubernetes-scheduler"
            },
            {
              "title": "Kubernetes Advanced Topics + Kubernetes on AWS EKS",
              "projects": [],
              "topics": [
                "PersistentVolume, PVC, StorageClass: static vs dynamic provisioning on EKS",
                "Stateful workload with StatefulSets",
                "Running a 2-tier application on kind cluster",
                "Real troubleshooting: ImagePullBackOff, pending pods, service not reachable",
                "CrashLoopBackOff, OOMKilled: live debugging techniques",
                "Exploring AWS EKS architecture",
                "Pod placement across nodes (taint, toleration, node affinity, pod affinity)",
                "Pod topology spread constraints for multi-AZ resilience",
                "Pod Disruption Budgets for zero-downtime deployments",
                "Rolling upgrades and rollback strategies",
                "Inter-service communication: ClusterIP vs headless vs NodePort vs LoadBalancer",
                "Tagging strategy as cost governance: enforcing tags with Kyverno and OPA",
                "Admission controllers: how validating and mutating webhooks check every request to the cluster",
                "Pod Security Admission: restricted, baseline, privileged modes",
                "Kyverno policy enforcement: blocking deployments without resource limits"
              ],
              "art": "rolling-upgrade"
            },
            {
              "title": "3-Tier App on EKS + GitOps with ArgoCD",
              "projects": [],
              "topics": [
                "Production EKS cluster with Terraform: VPC, subnets, node groups, add-ons",
                "Managing dev/prod EKS env with Terraform, Terraform module structure for EKS (separation of concerns)",
                "Running a 3-tier app: frontend + backend + RDS PostgreSQL on EKS",
                "EKS add-ons: VPC CNI, CoreDNS, EBS CSI Driver, kube-proxy",
                "Helm fundamentals: charts, values, templates, packaging your own application",
                "AWS Load Balancer Controller with Helm",
                "Ingress for internal and external traffic routing",
                "ExternalDNS for automatic Route 53 record management",
                "Domain and SSL/TLS termination with ACM",
                "Database migrations using Kubernetes Jobs",
                "Init containers for DB connection readiness checks",
                "IRSA: Kubernetes to AWS IAM with OIDC, no hardcoded credentials",
                "Ingress rules for routing traffic to frontend vs backend",
                "Volume snapshots and backup strategies on EKS",
                "GitOps fundamentals: why GitOps over push-based deployments",
                "ArgoCD setup on Kind: apps, sync policies, health checks",
                "End-to-end CI/CD: GitHub Actions builds image, ArgoCD deploys",
                "ArgoCD App-of-Apps pattern, rollback, multi-environment GitOps",
                "Blue-Green deployment on EKS with weighted routing"
              ],
              "art": "argocd-sync"
            },
            {
              "title": "Microservices on EKS + Terraform for EKS",
              "projects": [],
              "topics": [
                "Microservices design principles: bounded context, single responsibility",
                "Running microservices on Kubernetes",
                "HashiCorp Vault for secret management on Kubernetes",
                "External Secrets Operator: syncing Secrets Manager into Kubernetes Secrets",
                "StatefulSets deep dive: production patterns and failure recovery",
                "Splitting the monolith: frontend, order, inventory, and user service",
                "Running PostgreSQL clusters on Kubernetes with CloudNativePG (CNPG): HA, automated failover, backups, and read replicas",
                "EBS vs EFS: choosing the right storage for the workload, and the cost impact of each",
                "ArgoCD ApplicationSet for environment promotion across dev/staging/prod",
                "Matrix builds in GitHub Actions for multiple microservices"
              ],
              "art": "postgres-failover"
            },
            {
              "title": "Service Mesh + Autoscaling + Cost Optimisation",
              "projects": [],
              "topics": [
                "Service mesh fundamentals: what problems it actually solves",
                "Istio/linkerd installation and architecture: control plane, data plane, sidecars",
                "mTLS between all microservices: automatic, no code changes",
                "Traffic management: VirtualService, DestinationRule, Gateway",
                "Canary deployments with Istio traffic splitting",
                "Visualising service mesh traffic with Kiali",
                "Network Policies for zero-trust pod-to-pod communication",
                "Egress controls and namespace isolation",
                "Network Policies for microservice traffic isolation between namespaces",
                "Karpenter architecture: how it differs from Cluster Autoscaler",
                "NodePool and EC2NodeClass configuration",
                "KEDA: event-driven pod autoscaling on queue depth, Kafka lag, cron, and custom metrics",
                "Cost optimisation with Spot + On-Demand mixed node fleets",
                "EKS Auto Mode: what it is and when to use it",
                "OpenCost and Kubecost: per-namespace, per-team, per-service cost attribution",
                "EKS upgrade strategy with Terraform",
                "Capacity planning basics: and the capacity vs cost trade-off",
                "Building a cost culture: making engineers aware of infrastructure costs"
              ],
              "art": "canary-traffic"
            }
          ]
        },
        {
          "title": "SRE + Kubernetes Observability + Incident response",
          "color": "#ffba5c",
          "weeks": [
            {
              "title": "Full Observability Stack",
              "projects": [],
              "topics": [
                "Observability fundamentals, logs vs metrics vs traces",
                "Prometheus: metrics collection, PromQL, scrape configs, Prometheus Operator",
                "Loki for log storage and querying: LogQL basics",
                "Fluent Bit on EKS: log aggregation, filtering, routing to Loki",
                "Grafana dashboards: Kubernetes cluster, app metrics, AWS resource metrics",
                "AlertManager: routing alerts to Slack and PagerDuty with grouping and silencing",
                "CloudWatch Container Insights integration alongside Prometheus",
                "OpenTelemetry for distributed tracing: instrumentation, collectors, exporters",
                "Tracing a request across multiple microservices end to end",
                "Jaeger or Tempo as tracing backend",
                "AlertManager advanced: inhibition rules, routing trees, deduplication",
                "Log-based alerting in Grafana with Loki rules",
                "Setting up the full stack with Terraform: Prometheus, AlertManager, Grafana, Loki, Fluent Bit, Tempo, and OpenTelemetry Collector through the Helm provider",
                "Grafana as code: data sources, dashboards, and alert rules managed with Terraform",
                "S3 storage, IAM roles, and retention for Loki and Tempo, all provisioned with Terraform",
                "One reusable Terraform observability module for dev, staging, and prod",
                "Controlling observability cost: metric cardinality, log volume, sampling, and retention",
                "Connecting metrics, logs, and traces: going from an alert to the exact trace and log line"
              ],
              "art": "alert-to-trace"
            },
            {
              "title": "SRE Foundations + Incident Response",
              "projects": [],
              "topics": [
                "Core SRE concepts: reliability, golden signals, SLIs, SLOs, SLAs, error budgets, burn rates",
                "Error budget dashboards in Grafana, multi-window, multi-burn-rate alerting for SLOs",
                "Error budget policy: deployment freezes, negotiating reliability work vs feature work (how they make deployment decisions instead of gut feel)",
                "DORA metrics: deployment frequency, lead time, MTTR, change failure rate",
                "On-call culture and runbook discipline: what a good runbook looks like",
                "Postmortem culture: blameless analysis, timeline reconstruction, RCAs that prevent recurrence",
                "Defining steady-state hypotheses and blast radius limits",
                "Building a production-ready SRE dashboard: error budget burn, DORA metrics, on-call health, alert volume"
              ],
              "art": "error-budget"
            },
            {
              "title": "Incident Response, Chaos Engineering, War Rooms, RCA",
              "projects": [],
              "topics": [
                "Incident lifecycle at scale: detection, triage, mitigation, resolution, postmortem, prevention",
                "Alert routing design: routing the right alerts to the right team, avoiding alert fatigue",
                "Blast radius limiting in automation",
                "Three live war room simulations with written RCAs",
                "AI-assisted troubleshooting: using AI copilots to read logs, narrow down the root cause, and draft RCAs",
                "Disaster recovery: RTO and RPO, cross-region backups, Velero for EKS, and testing the restore",
                "Kubernetes live debugging: the 10 most common senior-level interview scenarios",
                "Chaos engineering philosophy: breaking things deliberately before they break unexpectedly",
                "LitmusChaos on EKS: pod failure, network delay, CPU stress, disk fill experiments"
              ],
              "art": "chaos-war-room"
            },
            {
              "title": "Kubernetes Runtime Security + Self-Hosted GitHub Actions Runners",
              "projects": [],
              "topics": [
                "Falco for runtime threat detection on EKS: custom rules for suspicious process execution, file access, and network activity, alerting to Slack in real time",
                "Connecting every security tool into a single coherent pipeline",
                "Cluster-side controls: Kyverno, Falco, network policies, pod security standards, kube-bench working together",
                "Incident response workflow: what happens when Falco fires a critical alert",
                "Security posture reporting: generating a weekly security health report",
                "GitHub organization setup for self-hosted runners: runner groups, repository access, and self-hosted vs GitHub-hosted (cost, speed, private VPC access)",
                "Self-hosted runners on EKS with Actions Runner Controller (ARC): runner scale sets, ephemeral runners, scaling from zero with Karpenter",
                "Securing self-hosted runners: IAM roles instead of static keys, isolated namespaces and nodes, keeping them away from public repositories"
              ],
              "art": "runtime-security"
            }
          ]
        },
        {
          "title": "DevSecOps",
          "color": "#f2694b",
          "weeks": [
            {
              "title": "Shift-Left Security + Pipeline Hardening + Container Patching",
              "projects": [],
              "topics": [
                "DevSecOps mindset: where security fits in the SDLC",
                "SAST with Semgrep: code-level vulnerability scanning in pull requests",
                "DAST with OWASP ZAP: running against staging before every production release",
                "SCA and dependency auditing with Trivy and Grype",
                "Pre-commit secret scanning and GitHub secret scanning",
                "Container supply chain security: Trivy blocking critical CVEs, image signing with Cosign, SBOM generation with Syft",
                "IaC security scanning: Checkov linting Terraform and Kubernetes manifests",
                "Building the full security pipeline end-to-end in GitHub Actions",
                "Hard fail gates: nothing progresses if a gate does not pass",
                "Writing Checkov exceptions with documented justification",
                "Managing Trivy ignore files: accepting risk intentionally, not accidentally",
                "GitHub Actions hardening: pinning actions to a commit SHA, least-privilege GITHUB_TOKEN, protected environments",
                "Patching container vulnerabilities: triaging Trivy findings, updating base images and packages, rebuilding, and redeploying",
                "Fewer vulnerabilities from the start: distroless and minimal base images, non-root containers",
                "Vulnerability management: patching deadlines by severity, using CISA KEV and EPSS to decide what to fix first"
              ],
              "art": "image-patching"
            },
            {
              "title": "Cloud-Level DevSecOps + Patching + SOC 2 Audits",
              "projects": [],
              "topics": [
                "Cosign signature verification in ArgoCD: blocking unsigned images",
                "Dependency update automation: Dependabot and Renovate",
                "Continuous scanning on AWS: Amazon Inspector for ECR images, EC2, and Lambda, catching new CVEs after deployment",
                "Lambda security: patching vulnerable dependencies and layers, runtime upgrades, least-privilege execution roles, keeping secrets out of environment variables",
                "Patching EC2 and EKS nodes: SSM Patch Manager, AMI updates, node rotation with Karpenter without downtime",
                "Cloud misconfiguration scanning: Prowler and Security Hub against the CIS AWS Foundations Benchmark",
                "IAM hardening: finding unused access with IAM Access Analyzer, removing long-lived access keys",
                "Data protection: KMS encryption, automatic secret rotation with Secrets Manager, S3 Block Public Access",
                "Auto-remediation: Security Hub and GuardDuty findings → EventBridge → Lambda",
                "Cloud incident drill: a leaked AWS access key, from detection to revocation and RCA",
                "SOC 2 audit fundamentals: Type I vs Type II, Trust Services Criteria, what auditors ask DevOps teams for",
                "Mapping DevSecOps controls to SOC 2: change management, access reviews, logging, vulnerability management, incident response",
                "Collecting audit evidence: pull request approvals, CloudTrail, AWS Config conformance packs, access review and patching reports",
                "Mock SOC 2 audit: review your own AWS setup, find the gaps, and write a remediation plan"
              ],
              "art": "soc2-evidence"
            }
          ]
        },
        {
          "title": "MLOps + AI Infrastructure",
          "color": "#ff8fb8",
          "weeks": [
            {
              "title": "MLOps Foundations + Training Pipelines on EKS",
              "projects": [
                "Build an End-to-End Training Pipeline on EKS with Argo Workflows, MLflow Tracking, and Automatic Model Registration"
              ],
              "topics": [
                "Why MLOps exists: the gap between a notebook and a production system",
                "The ML lifecycle: data, training, evaluation, deployment, monitoring, retraining",
                "The platform engineer’s role in ML systems, and what is different from normal apps",
                "Containerising ML workloads: dependencies and reproducible images",
                "Experiment tracking with MLflow on EKS: runs, parameters, metrics, and artifacts, with S3 and RDS",
                "Multi-step training pipelines with Argo Workflows: data prep, train, evaluate, register",
                "MLflow Model Registry: versions, aliases, and promotion",
                "Quality gates: a weak model never gets registered"
              ],
              "art": "mlops-pipeline"
            },
            {
              "title": "Model Serving + GPU Scheduling on Kubernetes",
              "projects": [
                "Serve a Model on EKS with KServe, Autoscaling, and a Canary Rollout, on a GPU Node Pool Shared by Two Teams"
              ],
              "topics": [
                "Model serving patterns: online vs batch",
                "KServe on EKS: production model serving with autoscaling",
                "Canary rollout between two model versions",
                "Drift detection with Evidently, and when to retrain",
                "GPU basics for platform engineers: VRAM, drivers, and choosing the right instance",
                "GPU nodes on EKS: NVIDIA device plugin, taints and tolerations, scaling to zero with Karpenter",
                "GPU sharing: time-slicing vs MIG, and the isolation each one gives",
                "GPU quotas for teams with Kueue",
                "GPU monitoring in Grafana: utilisation, memory, and idle GPUs that cost money"
              ],
              "art": "gpu-sharing"
            },
            {
              "title": "Inference Engineering",
              "projects": [
                "Build a Production LLM Endpoint with vLLM on EKS: Autoscaled, Load Tested, and Cost Compared with Bedrock"
              ],
              "topics": [
                "How LLM inference works: tokens, KV cache, and batching",
                "Metrics that matter: time to first token, tokens per second, and SLOs for inference",
                "Serving an open model with vLLM on EKS",
                "Choosing and sizing a model: VRAM maths and quantization",
                "Cold starts: loading large model weights from S3",
                "Autoscaling inference with KEDA on queue depth, not CPU",
                "Load testing an LLM endpoint",
                "Cost per million tokens: self-hosted vs Amazon Bedrock"
              ],
              "art": "llm-batching"
            }
          ]
        },
        {
          "title": "AI Engineering + AIOps",
          "color": "#b69cff",
          "weeks": [
            {
              "title": "LLM Apps + RAG over Runbooks",
              "projects": [
                "Build a RAG Runbook Assistant on AWS that Answers from Your Own Runbooks and RCAs"
              ],
              "topics": [
                "Amazon Bedrock: models, IAM, quotas, and pricing",
                "Prompt engineering for ops: structured outputs and reliability",
                "AI gateway: one API for Bedrock and your own vLLM, with keys, budgets, and fallbacks",
                "RAG fundamentals: why an LLM knows nothing about your infrastructure",
                "Embeddings, chunking, and vector stores",
                "RAG over runbooks and postmortems, re-indexed when a runbook changes",
                "Better retrieval: metadata filters and reranking",
                "Testing answers: catching the ones that are confidently wrong"
              ],
              "art": "rag-search"
            },
            {
              "title": "AI Agents + MCP",
              "projects": [
                "Build a Cloud Ops Agent with a Custom MCP Server that Answers Questions on AWS Cost, Resources, and EKS Health"
              ],
              "topics": [
                "From chatbot to agent: reasoning loop, tools, and memory",
                "AI agents for operations: when an agent genuinely helps and when it is dangerous",
                "Building agents in Python with Strands Agents",
                "Custom tools, and the RAG assistant as a tool",
                "MCP: building your own server for kubectl and AWS APIs",
                "Read-only vs write tools, and least-privilege access",
                "Multi-agent patterns, and when one agent is enough"
              ],
              "art": "agent-tools"
            },
            {
              "title": "Running Agentic Systems on AWS",
              "projects": [
                "Deploy the Ops Agent to AWS with Terraform, CI/CD, Full Tracing, and a Token Cost Dashboard"
              ],
              "topics": [
                "Where to run agents: Lambda, EKS, or Bedrock AgentCore",
                "Bedrock AgentCore: Runtime, Gateway, Memory, and Identity",
                "Security for agents: a separate IAM role and secrets for each one",
                "Shipping agents with Terraform and GitHub Actions",
                "Tracing every LLM call and tool call with OpenTelemetry and Langfuse",
                "Token usage, cost, and latency per request",
                "Evals before release: golden datasets and regression tests for prompts",
                "Real agent failures: endless loops, throttling, timeouts, and prompt injection"
              ],
              "art": "agent-trace"
            },
            {
              "title": "AIOps + Auto-Remediation Capstone",
              "projects": [
                "Capstone: Build a Guarded Auto-Remediation Agent that Triages a Real Incident, Proposes a Fix, and Acts Only with Approval"
              ],
              "topics": [
                "What AIOps actually is: separating the hype from real operational value",
                "Log analysis with LLMs: grouping, summarising, and explaining errors",
                "Anomaly detection on Prometheus metrics, and reducing alert noise",
                "Automating triage: from alert, to enriched context, to a suggested fix",
                "Safe auto-remediation: human approval, blast radius limits, and rollback",
                "Guardrails and audit trails for AI-driven actions",
                "Where AIOps fails: over-automation, hallucination, and misplaced trust",
                "Live war room: break the cluster, let the agent triage it and propose a fix"
              ],
              "art": "agent-fix"
            }
          ]
        }
      ],
      "bonus": {
        "on": true,
        "label": "Bonus class",
        "title": "Resume build, LinkedIn profile optimisation, Career Prep",
        "topics": [
          "Resume framework: action verbs, metric-driven project impact statements",
          "How to present bootcamp work as production experience to a hiring manager",
          "ATS optimisation: keywords, formatting, what breaks automated parsing",
          "LinkedIn profile: headline, about section, skills, activity signals",
          "GitHub portfolio cleanup: README structure, architecture diagrams, ADRs, decision logs",
          "Senior interview preparation: scenario-based questions that actually get asked"
        ],
        "art": "resume-interview",
        "after": "6"
      },
      "platform": "8"
    },
    "join": {
      "title": "Join the next batch",
      "text": "Live classes on {days}, {time}. Every recording for {recordings}. First class: {date}."
    },
    "about": {
      "label": "About the instructor",
      "name": "Akhilesh Mishra",
      "items": [
        "Akhilesh teaches every class of this AWS DevOps bootcamp himself. He has 13+ years in DevOps and platform engineering, and started out as a Linux and AIX admin.",
        "He has trained 400+ engineers in live cohorts. He is an AWS Community Builder and holds AWS, Kubernetes (CKA), Terraform, GitHub and Google Cloud certifications."
      ],
      "links": [
        {
          "title": "LinkedIn",
          "link": "https://www.linkedin.com/in/akhilesh-mishra-0ab886124/"
        },
        {
          "title": "Medium",
          "link": "https://medium.com/@akhilesh-mishra"
        },
        {
          "title": "Newsletter",
          "link": "https://akhileshmishra.substack.com/"
        }
      ]
    },
    "seo": {
      "name": "28 Week Real-World AWS DevOps + AI/ML Bootcamp with K8S, DevSecOps, SRE and AIOps",
      "desc": "Live 28-week AWS DevOps and AI/ML bootcamp: Terraform, CI/CD, Kubernetes on EKS, DevSecOps, SRE, MLOps, GPUs, RAG, AI agents and AIOps.",
      "org": "Living Devops",
      "site": "https://livingdevops.com/"
    },
    "order": [
      {
        "id": "offer",
        "on": true
      },
      {
        "id": "parts",
        "on": true
      },
      {
        "id": "intro",
        "on": true
      },
      {
        "id": "outcomes",
        "on": false
      },
      {
        "id": "details",
        "on": true
      },
      {
        "id": "demo",
        "on": true
      },
      {
        "id": "contact",
        "on": true
      },
      {
        "id": "course",
        "on": true
      },
      {
        "id": "join",
        "on": true
      },
      {
        "id": "about",
        "on": true
      }
    ],
    "own": {}
  }
];
