
const batters = [
    { name: "Aarav", runs: 45, balls: 30 },
    { name: "Rohan", runs: 38, balls: 25 },
    { name: "Kabir", runs: 32, balls: 28 },
    { name: "Vivaan", runs: 30, balls: 20 },
    { name: "Arjun", runs: 22, balls: 18 },
    { name: "Ishaan", runs: 15, balls: 12 },
    { name: "Dev", runs: 10, balls: 8 },
    { name: "Kunal", runs: 8, balls: 10 },
    { name: "Rahul", runs: 5, balls: 6 },
    { name: "Manav", runs: 4, balls: 5 },
    { name: "Yash", runs: 3, balls: 7 }
];

const scoreTable = document.getElementById("scoreTable");
const summary = document.getElementById("summary");
const searchBox = document.getElementById("searchBox");
const searchBtn = document.getElementById("searchBtn");
const searchResult = document.getElementById("searchResult");
const centuryStatus = document.getElementById("centuryStatus");
const ballsStatus = document.getElementById("ballsStatus");

const rows = batters.map(batter => {
    const strikeRate = (batter.runs / batter.balls) * 100;

    return `
        <tr>
            <td>${batter.name}</td>
            <td>${batter.runs}</td>
            <td>${batter.balls}</td>
            <td>${strikeRate.toFixed(1)}</td>
        </tr>
    `;
});

scoreTable.innerHTML = rows.join("");

const players30Plus = batters.filter(batter => batter.runs >= 30);

const totalRuns = batters.reduce((sum, p) => sum + p.runs, 0);

summary.textContent = `Players with 30+: ${players30Plus.length} | Team total: ${totalRuns}`;

searchBtn.addEventListener("click", function () {
    const searchName = searchBox.value.trim().toLowerCase();

    const foundBatter = batters.find(
        batter => batter.name.toLowerCase() === searchName
    );

    if (foundBatter) {
        searchResult.textContent = `${foundBatter.name} scored ${foundBatter.runs} runs off ${foundBatter.balls} balls.`;
    } else {
        searchResult.textContent = "Batter not found.";
    }
});

const hasCentury = batters.some(batter => batter.runs >= 100);

centuryStatus.textContent = hasCentury
    ? "Century scored: Yes"
    : "Century scored: No";

const allFacedBalls = batters.every(batter => batter.balls >= 1);

ballsStatus.textContent = allFacedBalls
    ? "All 11 batters faced at least one ball."
    : "Some batters did not face a ball.";

const totalRunsAlt = batters.map(p => p.runs).reduce((sum, runs) => sum + runs, 0);

console.log("Total using reduce():", totalRuns);
console.log("Total using alternative:", totalRunsAlt);

if (totalRuns === totalRunsAlt) {
    console.log("Match");
} else {
    console.log("Mismatch");
}
