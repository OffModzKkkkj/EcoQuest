document.addEventListener("DOMContentLoaded", () => {
    const challengeTitle = document.getElementById("challenge-title");
    const challengeDescription = document.getElementById("challenge-description");
    const completeChallengeBtn = document.getElementById("complete-challenge-btn");
    const currentScoreSpan = document.getElementById("current-score");
    const completedCountSpan = document.getElementById("completed-count");

    let score = 0;
    let completedChallenges = 0;
    let currentChallengeIndex = 0;

    const challenges = [
        {
            title: "Use a Reusable Bag",
            description: "When you go shopping today, remember to bring and use a reusable bag instead of plastic ones.",
            points: 10
        },
        {
            title: "Unplug Electronics",
            description: "Unplug any electronics that are not in use to save phantom energy.",
            points: 5
        },
        {
            title: "Shorten Your Shower",
            description: "Try to take a shower that is 5 minutes shorter than your usual time to conserve water.",
            points: 15
        },
        {
            title: "Eat a Plant-Based Meal",
            description: "Prepare and eat at least one plant-based meal today. Reduce your carbon footprint!",
            points: 20
        },
        {
            title: "Recycle Properly",
            description: "Take a moment to sort your waste and ensure all recyclable items are placed in the correct bin.",
            points: 10
        },
        {
            title: "Turn Off Lights",
            description: "Make sure to turn off lights when leaving a room, even if you'll be back soon.",
            points: 5
        },
        {
            title: "Walk or Bike",
            description: "For short distances, choose to walk or bike instead of driving.",
            points: 15
        }
    ];

    function loadChallenge() {
        if (currentChallengeIndex < challenges.length) {
            const challenge = challenges[currentChallengeIndex];
            challengeTitle.textContent = challenge.title;
            challengeDescription.textContent = challenge.description;
            completeChallengeBtn.disabled = false;
        } else {
            challengeTitle.textContent = "All challenges completed!";
            challengeDescription.textContent = "You've done a great job for the environment. Check back tomorrow for new challenges!";
            completeChallengeBtn.disabled = true;
        }
    }

    function updateScoreDisplay() {
        currentScoreSpan.textContent = score;
        completedCountSpan.textContent = completedChallenges;
    }

    completeChallengeBtn.addEventListener("click", () => {
        if (currentChallengeIndex < challenges.length) {
            const challenge = challenges[currentChallengeIndex];
            score += challenge.points;
            completedChallenges++;
            currentChallengeIndex++;
            updateScoreDisplay();
            loadChallenge();
            alert(`Challenge Completed! You earned ${challenge.points} points.`);
        }
    });

    // Initial load
    loadChallenge();
    updateScoreDisplay();
});
