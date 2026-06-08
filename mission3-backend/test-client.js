const API_URL = process.env.API_URL || "http://localhost:3000";

async function main() {
  const healthResponse = await fetch(`${API_URL}/api/health`);
  console.log("Health:", await healthResponse.json());

  const startResponse = await fetch(`${API_URL}/api/interview/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jobTitle: "Junior Developer" }),
  });

  const interview = await startResponse.json();
  console.log("Start:", interview);

  const respondResponse = await fetch(`${API_URL}/api/interview/respond`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jobTitle: "Junior Developer",
      messages: [
        ...interview.messages,
        {
          role: "user",
          content:
            "I enjoy building useful software, learning from feedback, and solving practical problems.",
        },
      ],
    }),
  });

  console.log("Respond:", await respondResponse.json());
}

main().catch((error) => {
  console.error("Test client failed:", error.message);
  process.exit(1);
});
