(function () {
  var statsEl = document.getElementById("demo-stats");
  var filterEl = document.getElementById("demo-filter");
  var questionEl = document.getElementById("demo-question");
  var askBtn = document.getElementById("demo-ask-btn");
  var answerEl = document.getElementById("demo-answer");

  if (!statsEl || !filterEl) return;

  var datasets = {
    all: [
      { label: "Overdue accounts", value: 62 },
      { label: "SMS sent", value: 84, accent: true },
      { label: "Calls completed", value: 47, accent: true },
      { label: "Emails sent", value: 91, accent: true }
    ],
    sms: [
      { label: "SMS sent", value: 84, accent: true },
      { label: "Response rate", value: 34, accent: true },
      { label: "Opt-outs", value: 4 }
    ],
    call: [
      { label: "Calls completed", value: 47, accent: true },
      { label: "Escalated to human", value: 18 },
      { label: "Avg. call handled", value: 72, accent: true }
    ],
    email: [
      { label: "Emails sent", value: 91, accent: true },
      { label: "Open rate", value: 38, accent: true },
      { label: "Click rate", value: 12 }
    ]
  };

  function renderStats(key) {
    var rows = datasets[key] || datasets.all;
    statsEl.innerHTML = rows.map(function (row) {
      return (
        '<div class="mock-stat">' +
          '<span class="mock-stat-label">' + row.label + '</span>' +
          '<span class="mock-stat-bar' + (row.accent ? " accent" : "") + '">' +
            '<span style="width: ' + row.value + '%"></span>' +
          "</span>" +
        "</div>"
      );
    }).join("");
  }

  renderStats("all");
  filterEl.addEventListener("change", function () {
    renderStats(filterEl.value);
  });

  var answers = [
    { match: /overdue/i, text: "14 accounts are currently overdue, totaling around $42,300." },
    { match: /sms|text/i, text: "128 SMS reminders went out this week, with a 34% response rate." },
    { match: /call/i, text: "22 calls were completed today by the voice agent, 6 escalated to a human." },
    { match: /email/i, text: "310 emails sent this week, 12% clicked through." },
    { match: /winning|best|top/i, text: "Variant B is currently winning, with the highest engagement of the set." }
  ];

  function askQuestion() {
    var q = (questionEl.value || "").trim();
    if (!q) {
      answerEl.textContent = "Type a question above, then hit Ask.";
      return;
    }
    var match = answers.find(function (a) { return a.match.test(q); });
    answerEl.textContent = match
      ? match.text
      : "That's the kind of question your dashboard could answer once it's connected to your real data — this is just a sample.";
  }

  if (askBtn) askBtn.addEventListener("click", askQuestion);
  if (questionEl) {
    questionEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter") askQuestion();
    });
  }
})();
