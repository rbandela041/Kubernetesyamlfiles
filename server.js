const express = require("express");

const app = express();
const port = process.env.PORT || 80;

let votes = {
  kubernetes: 0,
  docker: 0,
  ingress: 0
};

const podName = process.env.POD_NAME || "local-docker-container";
const podIp = process.env.POD_IP || "127.0.0.1";
const nodeName = process.env.NODE_NAME || "local-machine";
const namespace = process.env.POD_NAMESPACE || "local";

app.use(express.urlencoded({ extended: true }));

function page(title, content) {
  return `
<!DOCTYPE html>
<html>
<head>
  <title>${title}</title>
  <style>
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: linear-gradient(135deg, #111827, #1d4ed8);
      color: white;
    }
    .container {
      max-width: 900px;
      margin: 40px auto;
      background: rgba(255,255,255,0.1);
      padding: 30px;
      border-radius: 18px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.35);
    }
    h1 {
      margin-top: 0;
      font-size: 38px;
    }
    .card {
      background: rgba(255,255,255,0.14);
      border: 1px solid rgba(255,255,255,0.2);
      padding: 20px;
      border-radius: 14px;
      margin: 18px 0;
    }
    .buttons {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
      margin-top: 20px;
    }
    button, a.button {
      background: #22c55e;
      border: none;
      color: #06120a;
      padding: 14px 20px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      text-decoration: none;
      display: inline-block;
    }
    button:hover, a.button:hover {
      background: #86efac;
    }
    .secondary {
      background: #facc15 !important;
      color: #1f2937 !important;
    }
    .danger {
      background: #fb7185 !important;
      color: #1f2937 !important;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 15px;
    }
    .value {
      font-size: 28px;
      font-weight: bold;
      color: #facc15;
    }
    .meta {
      font-family: monospace;
      color: #dbeafe;
      line-height: 1.8;
    }
  </style>
</head>
<body>
  <div class="container">
    ${content}

    <div class="card">
      <h2>Pod Runtime Info</h2>
      <div class="meta">
        Pod Name: ${podName}<br/>
        Pod IP: ${podIp}<br/>
        Node Name: ${nodeName}<br/>
        Namespace: ${namespace}
      </div>
    </div>
  </div>
</body>
</html>
`;
}

app.get("/", (req, res) => {
  res.send(page("Kubernetes Voting UI", `
    <h1>🚀 Kubernetes Voting Tracker</h1>
    <div class="card">
      <p>This is a separate UI app running as <b>app2</b>.</p>
      <p>Click a button and then check the results page.</p>

      <form method="POST" action="/vote">
        <div class="buttons">
          <button name="choice" value="kubernetes">Vote Kubernetes</button>
          <button name="choice" value="docker" class="secondary">Vote Docker</button>
          <button name="choice" value="ingress" class="danger">Vote Ingress</button>
        </div>
      </form>

      <div class="buttons">
        <a class="button" href="/results">View Results</a>
        <a class="button secondary" href="/about">About This App</a>
      </div>
    </div>
  `));
});

app.post("/vote", (req, res) => {
  const choice = req.body.choice;
  if (votes[choice] !== undefined) {
    votes[choice]++;
  }
  res.redirect("/results");
});

app.get("/results", (req, res) => {
  res.send(page("Voting Results", `
    <h1>📊 Voting Results</h1>
    <div class="grid">
      <div class="card">
        <h2>Kubernetes</h2>
        <div class="value">${votes.kubernetes}</div>
      </div>
      <div class="card">
        <h2>Docker</h2>
        <div class="value">${votes.docker}</div>
      </div>
      <div class="card">
        <h2>Ingress</h2>
        <div class="value">${votes.ingress}</div>
      </div>
    </div>

    <div class="buttons">
      <a class="button" href="/">Back to Voting</a>
    </div>
  `));
});

app.get("/about", (req, res) => {
  res.send(page("About", `
    <h1>ℹ️ About This App</h1>
    <div class="card">
      <p>This app is used to test Kubernetes Ingress, Service routing, load balancing, and Pod identity.</p>
      <p>If you have multiple replicas, each Pod may show different vote counts because the votes are stored in memory inside each Pod.</p>
    </div>

    <div class="buttons">
      <a class="button" href="/">Back Home</a>
      <a class="button secondary" href="/results">View Results</a>
    </div>
  `));
});

app.listen(port, () => {
  console.log(`Voting UI app running on port ${port}`);
});