# Course Builder

Create and edit the LivingDevOps course pages. Type on the page, choose an animation for each week, and copy the finished HTML into WordPress.

![The editor, with a course page on the right and its settings on the left](docs/editor.png)

- Make a course from a syllabus you paste, from a copy of another course, or from an empty page
- Comes with the 21-week and 28-week AWS DevOps courses and 31 animations
- Add your own animations with the [prompt below](#make-a-new-animation)
- No install, no build step, no account

## Start

**On your computer:** on the repo page, click **Code → Download ZIP**, unzip it, and open `course-builder/index.html` in your browser.

**On Vercel:**

1. Vercel → Add New → Project → import `akhileshmishrabiz/util-apps`.
2. Set **Root Directory** to `course-builder`.
3. Framework preset: **Other**. Leave build and output settings empty.
4. Deploy. Every push to `main` that touches this folder redeploys it.

## Use

1. **New course** → give it a name and paste your outline. The app reads this format, with or without `#`, bullets and bold:

   ```
   Module 1: AWS Foundations

   Week 1: AWS Networking
   VPC, subnets, route tables
   Security groups and NACLs
   Projects
   Build a production VPC from scratch
   ```

2. **Click any text on the page** to change it. In a list, press Enter for a new line. Clear a line to remove it.
3. **Use the panel on the left** for prices, payment links, dates, the offer banner, colours and sections. Each payment link is set once and used by every button.
4. **Copy HTML for WordPress** → in WordPress, replace everything in the HTML box → update the page.

To change a page that is already live, click **Import** and paste its whole HTML box. The course comes back with everything in it.

> **Your courses are saved in the browser you use, not in this repo.** Clearing the browser's data deletes them, so click **Back up all** now and then. The file opens with **Import** on any computer. The Vercel site and the file on your computer each keep their own list.

## Make a new animation

![Choosing an animation for a week](docs/animations.png)

1. In a course, click **Animation** on any week → **Make a new one**.
2. Say what it should show, or choose an idea, and click **Copy the prompt**.
3. Paste it into Claude or another AI, and copy the SVG code it gives you.
4. Paste the code back into the app, check it, and click **Save and use it**.

It is then in your library for every course.

### The prompt

The app copies this for you. To use it by hand, replace `{SCENARIO}` with one of the scenarios below or your own.

````text
You are drawing one animated SVG for a tech course page. It must teach one idea at a glance.

SCENARIO
{SCENARIO}

SEND BACK
Only the SVG code, in one code block. No explanation before or after it.

THE STORY
- Plan it first: what starts the action, what happens in 3 to 5 steps, and how it ends.
- It must be technically correct. Show the real order of events, and never show traffic taking a path it can't take.
- One loop takes 6 to 9 seconds. Every moving part uses the same duration. Hold the end result for about 1 second before it starts again.
- Use at most 10 objects and 8 short labels. Use real names such as ALB, NAT gateway, AZ-a or RDS.
- Show change you can see: a packet travels, a server appears, a failed one turns red, a counter changes.

THE CANVAS
- Start with exactly: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="..." font-family="monospace" font-weight="600" style="background:#0e1527">
- aria-label: one plain sentence that says what happens.
- First child: <title> with a short name of 2 to 6 words. Second child: <desc> with 5 to 10 lowercase search words.
- Don't draw a background. Keep everything at least 16 px from the edges.

THE LOOK
- Flat isometric blocks with three solid faces. No gradients, shadows, blur, outlines around blocks, emoji or company logos.
- Work out every block corner with this formula, with U = 26 and an origin (ox, oy) that centres the scene:
  screenX = ox + (x - y) * 0.866 * U
  screenY = oy + (x + y) * 0.5 * U - z * U
- A block at (x, y, z) with size (a, b, c) is three polygons: top, left face (the y + b side) and right face (the x + a side).
- Shades of one colour: top 100%, left face about 60%, right face about 40%, each mixed into #0e1527. Floor slabs and zones: about 20%.
- Draw from back to front: smaller x + y first.
- Colours, one meaning each: network and servers #5db0f2, containers and delivery #1de9e6, serverless #7ef0c4, Kubernetes and healthy #2fc48f, data and monitoring #ffba5c, failed or blocked #f2694b, AI #b69cff, text #e9eefb.
- Text is 14 to 17 px and sits outside the blocks. No label may touch a block, a line or another label. One character is about 0.6 x the font size wide, so check that each label fits.

THE MOVEMENT
- Put one <style> inside the svg, with @keyframes and simple class selectors such as .packet.
- Animate only transform, opacity and stroke-dashoffset. Use translate() in px. For scale() add transform-box:fill-box and transform-origin.
- Wrap each moving thing in its own <g class="...">.
- With the animation switched off, the drawing must still make sense. Give things that show only for a moment opacity="0" as an attribute.
- Packets move in straight lines from block to block, and fade in and out at the ends.
- Status text that changes: put the versions in the same place and fade between them. Never show two at once.

NOT ALLOWED
<script>, <animate>, <image>, <foreignObject>, <filter>, <a>, links, outside fonts or files, @import, the & character, and code comments.
Keep the whole SVG under 15 KB.

CHECK BEFORE YOU ANSWER
1. Does the first frame, and the drawing with no movement, make sense?
2. Is any text cut off, too small, or on top of something?
3. Would a senior engineer agree with every step?
4. Does the end of the loop join the start without a jump?
Fix what fails, then send the SVG.
````

### Scenarios to use with it

**AWS**

| Animation | Scenario to paste |
|---|---|
| AWS VPC networking | A VPC with a public subnet and a private subnet. A request comes from the internet through the internet gateway to an ALB in the public subnet, then to an EC2 server in the private subnet, then to RDS. After that, the private server downloads an update through the NAT gateway. A direct request from the internet to the private server is blocked. |
| EC2 Auto Scaling architecture | Users send traffic to an ALB. Behind it, an Auto Scaling group runs EC2 servers in AZ-a and AZ-b. Average CPU goes above the 60% target, so the group adds servers across both zones and CPU comes down. Then one server fails its health check, turns red, and is replaced. |
| Route 53 failover | Route 53 checks the health of a primary region. The primary fails, the health check turns red, and new requests go to the standby region instead. |
| CloudFront cache | The first request misses the CloudFront cache, goes to S3 and comes back. The next three requests are answered from the edge without touching S3. |
| Transit Gateway | Three VPCs and an on-premises network connect to one Transit Gateway. A packet goes from the dev VPC to the shared services VPC through it. A packet from dev to prod is blocked by the route table. |
| RDS Multi-AZ failover | An app writes to an RDS primary in AZ-a, which copies every write to a standby in AZ-b. AZ-a fails. The standby becomes the primary, the DNS name points to it, and the app keeps writing. |
| SQS and dead-letter queue | Messages enter an SQS queue and a worker handles them one by one. One bad message fails three times and moves to the dead-letter queue, while the others keep flowing. |
| IAM role for a pod | A pod on EKS asks AWS STS for access with its service account token, gets short-lived credentials, and reads from S3. A second pod without the role gets Access Denied. |

**Kubernetes**

| Animation | Scenario to paste |
|---|---|
| HPA and Karpenter | Load goes up, so HPA adds pods. Two pods stay Pending because the nodes are full. Karpenter adds a node and the pending pods start on it. |
| Service and pods | A client calls one Service name. The Service sends requests to three pods in turn. One pod fails its readiness probe, so it gets no more requests until it is ready again. |
| Network policy | Three pods: frontend, backend and database. Frontend can reach backend, and backend can reach the database. When frontend tries the database directly, the network policy blocks it. |

**Delivery and Terraform**

| Animation | Scenario to paste |
|---|---|
| Blue-green deployment | Blue v1 serves all traffic. Green v2 starts beside it and passes its tests. The load balancer switches all traffic to green, and blue is removed. |
| Terraform state lock | Two engineers run terraform apply. The first one takes the state lock and changes the infrastructure. The second waits until the lock is free, then runs. |
| Pull request checks | A pull request goes through lint, tests and an image scan. The scan finds a critical vulnerability and stops it. After a fix, all three checks turn green and it is merged. |

**SRE and data**

| Animation | Scenario to paste |
|---|---|
| Alert to rollback | Error rate crosses the SLO after a deploy. An alert goes to Slack, the on-call engineer rolls back, and the error rate comes down. |
| Circuit breaker | Service A calls service B. B becomes slow and calls start to fail, so the circuit breaker opens and A answers from a fallback. After a pause, one test call works and the breaker closes. |
| Kafka consumer group | A producer writes to a topic with three partitions. Three consumers read one partition each. One consumer stops, and its partition moves to another consumer. |

**AI**

| Animation | Scenario to paste |
|---|---|
| RAG over runbooks | A question becomes an embedding, finds the three closest runbook chunks in a vector store, and goes to the model together with them. The answer comes back with the name of its source. |
| LLM gateway fallback | Requests go through an AI gateway to a self-hosted model. That model becomes overloaded, so the gateway sends the next requests to Amazon Bedrock and keeps counting tokens per team. |
| Agent with approval | An agent sees an alert, reads logs and metrics, and suggests a rollback. It waits for a person to approve it in Slack, then runs it and checks that the error rate is normal. |

### If the result isn't right

Send one of these in the same chat:

- `The label "NAT" touches the block next to it. Move it and send the full SVG again.`
- `The packet goes from the internet straight to the private server. It must go through the ALB. Fix the path and send the full SVG again.`
- `It uses <animate>. Use CSS @keyframes inside the <style> instead.`
- `Match the style of this one:` and then the code of an animation you like. **Copy code** under each animation in the app gives you that.

A good scenario names the parts, says what happens in order, and says how it ends. "Show a VPC" gives a dull picture. "A request goes through the ALB to a private server, and a direct request is blocked" gives a story.

## Animations included

<table>
<tr><td width="33%"><img src="animations/agent-fix.svg" alt="Agent fixes a failing pod after approval" width="100%"><br>Agent fixes a failing pod after approval</td><td width="33%"><img src="animations/agent-tools.svg" alt="AI agent calls its tools" width="100%"><br>AI agent calls its tools</td><td width="33%"><img src="animations/agent-trace.svg" alt="Trace of an agent run" width="100%"><br>Trace of an agent run</td></tr>
<tr><td width="33%"><img src="animations/alert-to-trace.svg" alt="From a metric to an alert to a trace" width="100%"><br>From a metric to an alert to a trace</td><td width="33%"><img src="animations/argocd-sync.svg" alt="ArgoCD finds drift and syncs" width="100%"><br>ArgoCD finds drift and syncs</td><td width="33%"><img src="animations/auto-scaling.svg" alt="Auto Scaling behind a load balancer" width="100%"><br>Auto Scaling behind a load balancer</td></tr>
<tr><td width="33%"><img src="animations/aws-organizations.svg" alt="AWS Organizations and SCP guardrails" width="100%"><br>AWS Organizations and SCP guardrails</td><td width="33%"><img src="animations/aws-vpc-networking.svg" alt="AWS VPC networking" width="100%"><br>AWS VPC networking</td><td width="33%"><img src="animations/canary-traffic.svg" alt="Canary release" width="100%"><br>Canary release</td></tr>
<tr><td width="33%"><img src="animations/chaos-war-room.svg" alt="Chaos test and recovery" width="100%"><br>Chaos test and recovery</td><td width="33%"><img src="animations/cicd-approval.svg" alt="CI/CD pipeline with approval" width="100%"><br>CI/CD pipeline with approval</td><td width="33%"><img src="animations/database-migration.svg" alt="Database migration" width="100%"><br>Database migration</td></tr>
<tr><td width="33%"><img src="animations/docker-layers.svg" alt="Docker image layers" width="100%"><br>Docker image layers</td><td width="33%"><img src="animations/ec2-auto-scaling.svg" alt="EC2 Auto Scaling architecture" width="100%"><br>EC2 Auto Scaling architecture</td><td width="33%"><img src="animations/error-budget.svg" alt="Error budget and deploy freeze" width="100%"><br>Error budget and deploy freeze</td></tr>
<tr><td width="33%"><img src="animations/gpu-sharing.svg" alt="Two teams share one GPU" width="100%"><br>Two teams share one GPU</td><td width="33%"><img src="animations/image-patching.svg" alt="Image scan and patching" width="100%"><br>Image scan and patching</td><td width="33%"><img src="animations/kubernetes-scheduler.svg" alt="Kubernetes schedules pods" width="100%"><br>Kubernetes schedules pods</td></tr>
<tr><td width="33%"><img src="animations/lambda-private-rds.svg" alt="Lambda to a private RDS with IAM" width="100%"><br>Lambda to a private RDS with IAM</td><td width="33%"><img src="animations/llm-batching.svg" alt="vLLM fills free slots" width="100%"><br>vLLM fills free slots</td><td width="33%"><img src="animations/mlops-pipeline.svg" alt="Training pipeline with a quality gate" width="100%"><br>Training pipeline with a quality gate</td></tr>
<tr><td width="33%"><img src="animations/postgres-failover.svg" alt="PostgreSQL failover" width="100%"><br>PostgreSQL failover</td><td width="33%"><img src="animations/rag-search.svg" alt="RAG finds the closest runbooks" width="100%"><br>RAG finds the closest runbooks</td><td width="33%"><img src="animations/resume-interview.svg" alt="Resume and interview" width="100%"><br>Resume and interview</td></tr>
<tr><td width="33%"><img src="animations/rolling-upgrade.svg" alt="Rolling upgrade" width="100%"><br>Rolling upgrade</td><td width="33%"><img src="animations/runtime-security.svg" alt="Falco catches a runtime threat" width="100%"><br>Falco catches a runtime threat</td><td width="33%"><img src="animations/s3-lambda-email.svg" alt="S3 upload triggers Lambda" width="100%"><br>S3 upload triggers Lambda</td></tr>
<tr><td width="33%"><img src="animations/soc2-evidence.svg" alt="SOC 2 evidence" width="100%"><br>SOC 2 evidence</td><td width="33%"><img src="animations/terraform-modules.svg" alt="One Terraform module, three environments" width="100%"><br>One Terraform module, three environments</td><td width="33%"><img src="animations/terraform-plan.svg" alt="Terraform plan and apply" width="100%"><br>Terraform plan and apply</td></tr>
<tr><td width="33%"><img src="animations/vpc-security-groups.svg" alt="VPC and security groups" width="100%"><br>VPC and security groups</td></tr>
</table>

To change these built-in ones, edit the files in `animations/` and run `node tools/bundle-animations.mjs`. You don't need this for animations you add in the app.

## Files

| File | What it does |
|---|---|
| `index.html`, `app.css` | The app's screens |
| `js/app.js` | Course list, saving, import, backup and the dialogs |
| `js/editor.js` | Typing on the page, the side panel, undo and the animation gallery |
| `js/model.js` | What a course is made of, and reading outlines, pages and backups |
| `js/render.js` | Draws the course page and builds the HTML for WordPress |
| `js/page-style.js`, `js/page-script.js` | Styles and script of the finished page |
| `js/svg.js` | Checks pasted animations |
| `js/prompt.js` | The animation prompt and the ideas |
| `js/courses.js` | The ready-made courses |
| `animations/` | One SVG file for each built-in animation |

## Good to know

- **Prices:** the page only shows the price. The amount people pay is set on Razorpay, so change it there too.
- **WordPress changes `&`, `<` and blank lines inside scripts.** That broke the countdown once. Keep them out of `js/page-style.js` and `js/page-script.js`. The app refuses to export a page that has `&` or `<` in there.
- **Safety:** text is only ever added as text. Pasted animations keep drawing tags and CSS movement only, so scripts, links and outside files are removed. The finished page loads nothing from other sites.
