// The prompt that makes new animations. The README shows the same text.
CB.animationPrompt = `You are drawing one animated SVG for a tech course page. It must teach one idea at a glance.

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
Fix what fails, then send the SVG.`;

// Ideas the app offers. Each one is a scenario you can use as it is or change: [group, name, scenario].
CB.animationIdeas = [
  ["AWS", "AWS VPC networking", "A VPC with a public subnet and a private subnet. A request comes from the internet through the internet gateway to an ALB in the public subnet, then to an EC2 server in the private subnet, then to RDS. After that, the private server downloads an update through the NAT gateway. A direct request from the internet to the private server is blocked."],
  ["AWS", "EC2 Auto Scaling architecture", "Users send traffic to an ALB. Behind it, an Auto Scaling group runs EC2 servers in AZ-a and AZ-b. Average CPU goes above the 60% target, so the group adds servers across both zones and CPU comes down. Then one server fails its health check, turns red, and is replaced."],
  ["AWS", "Route 53 failover", "Route 53 checks the health of a primary region. The primary fails, the health check turns red, and new requests go to the standby region instead."],
  ["AWS", "CloudFront cache", "The first request misses the CloudFront cache, goes to S3 and comes back. The next three requests are answered from the edge without touching S3."],
  ["AWS", "Transit Gateway", "Three VPCs and an on-premises network connect to one Transit Gateway. A packet goes from the dev VPC to the shared services VPC through it. A packet from dev to prod is blocked by the route table."],
  ["AWS", "RDS Multi-AZ failover", "An app writes to an RDS primary in AZ-a, which copies every write to a standby in AZ-b. AZ-a fails. The standby becomes the primary, the DNS name points to it, and the app keeps writing."],
  ["AWS", "SQS and dead-letter queue", "Messages enter an SQS queue and a worker handles them one by one. One bad message fails three times and moves to the dead-letter queue, while the others keep flowing."],
  ["AWS", "IAM role for a pod", "A pod on EKS asks AWS STS for access with its service account token, gets short-lived credentials, and reads from S3. A second pod without the role gets Access Denied."],
  ["Kubernetes", "HPA and Karpenter", "Load goes up, so HPA adds pods. Two pods stay Pending because the nodes are full. Karpenter adds a node and the pending pods start on it."],
  ["Kubernetes", "Service and pods", "A client calls one Service name. The Service sends requests to three pods in turn. One pod fails its readiness probe, so it gets no more requests until it is ready again."],
  ["Kubernetes", "Network policy", "Three pods: frontend, backend and database. Frontend can reach backend, and backend can reach the database. When frontend tries the database directly, the network policy blocks it."],
  ["Delivery and Terraform", "Blue-green deployment", "Blue v1 serves all traffic. Green v2 starts beside it and passes its tests. The load balancer switches all traffic to green, and blue is removed."],
  ["Delivery and Terraform", "Terraform state lock", "Two engineers run terraform apply. The first one takes the state lock and changes the infrastructure. The second waits until the lock is free, then runs."],
  ["Delivery and Terraform", "Pull request checks", "A pull request goes through lint, tests and an image scan. The scan finds a critical vulnerability and stops it. After a fix, all three checks turn green and it is merged."],
  ["SRE and data", "Alert to rollback", "Error rate crosses the SLO after a deploy. An alert goes to Slack, the on-call engineer rolls back, and the error rate comes down."],
  ["SRE and data", "Circuit breaker", "Service A calls service B. B becomes slow and calls start to fail, so the circuit breaker opens and A answers from a fallback. After a pause, one test call works and the breaker closes."],
  ["SRE and data", "Kafka consumer group", "A producer writes to a topic with three partitions. Three consumers read one partition each. One consumer stops, and its partition moves to another consumer."],
  ["AI", "RAG over runbooks", "A question becomes an embedding, finds the three closest runbook chunks in a vector store, and goes to the model together with them. The answer comes back with the name of its source."],
  ["AI", "LLM gateway fallback", "Requests go through an AI gateway to a self-hosted model. That model becomes overloaded, so the gateway sends the next requests to Amazon Bedrock and keeps counting tokens per team."],
  ["AI", "Agent with approval", "An agent sees an alert, reads logs and metrics, and suggests a rollback. It waits for a person to approve it in Slack, then runs it and checks that the error rate is normal."]
];
