let strikerIndex = 0;
let nonStrikerIndex = 1;
let currentBowlerIndex = 0;
let totalBalls = 0;
let onStrike = true;
let innings = 1;
let team1Score = 0;
let team2Score = 0;
let matchDetails;
let strikeBatterName;
let nonStrikeBatterName;
let batterName;
let allBatters = [];
let allBowlers = [];
let bowlers = [];
let batters = [];

if (document.body.id === "setup") {
    document.getElementById("form").addEventListener("submit", (event) => {
        event.preventDefault();
        localStorage.removeItem('allBatters');
        localStorage.removeItem('allBowlers');
        localStorage.removeItem('batters');
        localStorage.removeItem('bowlers');
        localStorage.removeItem('matchDetails');

        const team1name = document.getElementById("team1").value;
        const team2name = document.getElementById("team2").value;
        const tosswinner = document.getElementById("Tosswinner").value;
        const tossdecision = document.getElementById("Tossdecision").value;
        if (!team1name || !team2name || !tosswinner || !tossdecision){
            alert("please fill all the fields");
            return;
        }
        matchDetails = { team1name, team2name, tosswinner, tossdecision, overs: 2 };
        localStorage.setItem('matchDetails', JSON.stringify(matchDetails));

        window.location.href = 'live.html';
    });
}

if (document.body.id === "live") {
    document.addEventListener("DOMContentLoaded", function() {

    matchDetails = JSON.parse(localStorage.getItem('matchDetails'));
    function startInnings() {
                
              let  strikeBatterName = prompt("Enter Strike Batsman name");
              localStorage.setItem('si', JSON.stringify(strikeBatterName));
               let nonStrikeBatterName = prompt("Enter Non-Strike Batsman name");
               localStorage.setItem('nsi', JSON.stringify(nonStrikeBatterName));
               let  bowlerName = prompt("Enter Bowler name");
               localStorage.setItem('bi', JSON.stringify(bowlerName));
                matchStarted = true;
                localStorage.setItem('matchStarted', JSON.stringify(matchStarted));
        
        
       strikeBatterName=JSON.parse(localStorage.getItem('si'));
       nonStrikeBatterName=JSON.parse(localStorage.getItem('nsi'));
      bowlerName= JSON.parse(localStorage.getItem('bi'));
      if (!strikeBatterName || !nonStrikeBatterName || !bowlerName){
            alert("please fill all the fields");
            window.location.href = "setup.html"; 
            return;
      }
        let batters = [
            { name: strikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" ,sr:0,innings:innings},
            { name: nonStrikeBatterName, runs: 0, balls: 0, fours: 0, sixes: 0, status: "not out" ,sr:0,innings:innings}
        ];
        let bowlers = [
            { name: bowlerName, overs: 0, maidens: 0, runs: 0, wickets: 0 ,innings: innings}
        ];

        localStorage.setItem('batters', JSON.stringify(batters));
        localStorage.setItem('bowlers', JSON.stringify(bowlers));

        document.getElementById("S-name").innerHTML = strikeBatterName;
        document.getElementById("NS-name").innerHTML = nonStrikeBatterName;
        document.getElementById("B-name").innerHTML = bowlerName;}
        

    
    startInnings();
    function saveCurrentMatchState() {
        const currentState = {
            batters: JSON.parse(localStorage.getItem('batters')) || [],
            bowlers: JSON.parse(localStorage.getItem('bowlers')) || [],
            totalBalls: totalBalls,
            innings: innings,
            team1score: team1Score,
            team2Score: team2Score,
            strikerIndex: strikerIndex,
            nonStrikerIndex: nonStrikerIndex,
            currentBowlerIndex: currentBowlerIndex,
            onStrike: onStrike,
            allBatters: JSON.parse(localStorage.getItem('allBatters')) || [],
            allBowlers : JSON.parse(localStorage.getItem('allBowlers')) || []
                }
        localStorage.setItem('currentMatchState', JSON.stringify(currentState));}
    
        
        function update(n) {

        if (totalBalls >= 12) {
            if (innings === 1) { 
                innings = 2;
                localStorage.setItem('innings', innings);
                let batters = JSON.parse(localStorage.getItem('batters')) || [];
                allBatters.push(...batters);
                localStorage.setItem('allBatters', JSON.stringify(allBatters));
                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
                team1Score = allBatters.reduce((sum, batter) => sum + batter.runs, 0);
                localStorage.setItem('team1Score', team1Score);
                localStorage.removeItem('batters');
                localStorage.removeItem('bowlers');
                alert("Innings 1 Completed!");
    
                
                totalBalls = 0;
                strikerIndex = 0;
                nonStrikerIndex = 1;
                currentBowlerIndex = 0;
                onStrike = true;
                startInnings();
                updateDisplay();
                return;

            } else {
                const secondInningbatting = JSON.parse(localStorage.getItem('batters'));
                localStorage.setItem('secondInningsbatting', JSON.stringify(secondInningbatting));
                const secondInningbowling = JSON.parse(localStorage.getItem('bowlers'));
                localStorage.setItem('secondInningsbowling', JSON.stringify(secondInningbowling));
                
                
                let currentInningsBatters = JSON.parse(localStorage.getItem('batters')) || [];
                allBatters.push(...currentInningsBatters);
                localStorage.setItem('allBatters', JSON.stringify(allBatters));
                team2Score = allBatters.slice(Math.ceil(allBatters.length / 2)).reduce((sum, batter) => sum + batter.runs, 0);
                localStorage.setItem('team2Score', team2Score);
                allBowlers.push(...JSON.parse(localStorage.getItem('bowlers')));
                localStorage.setItem('allBowlers', JSON.stringify(allBowlers));
                alert("Match Completed!");
                window.location.href = "summary.html";
            }
            return;
        }
        let batters = JSON.parse(localStorage.getItem('batters')) || [];
        let bowlers = JSON.parse(localStorage.getItem('bowlers')) || [];
        let currentStrikerIndex = onStrike ? strikerIndex : nonStrikerIndex;
        let currentStriker = batters[currentStrikerIndex];
        let Bbatters =[...allBatters,...batters];
        let Bbowlers =[...allBowlers,...bowlers];
        localStorage.setItem('Bbatters',JSON.stringify(Bbatters));
        localStorage.setItem('Bbowlers',JSON.stringify(Bbowlers));
        
        batters.innings = innings;
        if (n === 1 || n === 3) {
            onStrike = !onStrike;
            localStorage.setItem('onStrike', onStrike);
        }
        if (n === 7) {
            currentStriker.runs += 0;
        } else {
            currentStriker.runs += n;
        }
        currentStriker.balls += 1;
        if (n === 4) currentStriker.fours += 1;
        if (n === 6) currentStriker.sixes += 1;
        let bowler = bowlers[currentBowlerIndex];
        bowler.runs += n === 7 ? 0 : n;
        currentStriker.sr=(batters[currentStrikerIndex].runs / batters[currentStrikerIndex].balls) * 100;
        totalBalls++;
        localStorage.setItem('totalBalls', totalBalls);
        bowler.overs = Math.floor(totalBalls / 6) + "." + (totalBalls % 6);

        if (n === 7) {
            currentStriker.status = "out";
            allBatters.push({ ...currentStriker,innings:innings });
            bowler.wickets += 1;
            let newBatsmanName = prompt("Enter new batsman name");
            batters[currentStrikerIndex] = {
                name: newBatsmanName,
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                status: "not out",
                innings: innings
            };
            if (onStrike) {
                document.getElementById("S-name").innerHTML = newBatsmanName;
            } else {
                document.getElementById("NS-name").innerHTML = newBatsmanName;
            }
        }
        
        
        localStorage.setItem('batters', JSON.stringify(batters));
        localStorage.setItem('bowlers', JSON.stringify(bowlers));
        localStorage.setItem('allBatters', JSON.stringify(allBatters));
        localStorage.setItem('allBowlers', JSON.stringify(allBowlers));

        document.getElementById("S-runs").innerHTML = batters[strikerIndex].runs;
        document.getElementById("S-balls").innerHTML = batters[strikerIndex].balls;
        document.getElementById("S-fours").innerHTML = batters[strikerIndex].fours;
        document.getElementById("S-six").innerHTML = batters[strikerIndex].sixes;
        document.getElementById("S-sr").innerHTML=batters[strikerIndex].sr;

        document.getElementById("NS-runs").innerHTML = batters[nonStrikerIndex].runs;
        document.getElementById("NS-balls").innerHTML = batters[nonStrikerIndex].balls;
        document.getElementById("NS-fours").innerHTML = batters[nonStrikerIndex].fours;
        document.getElementById("NS-six").innerHTML = batters[nonStrikerIndex].sixes;
        document.getElementById("NS-sr").innerHTML= batters[nonStrikerIndex].sr;

        document.getElementById("B-runs").innerHTML = bowler.runs;
        document.getElementById("B-overs").innerHTML = bowler.overs;
        document.getElementById("B-wickets").innerHTML = bowler.wickets;

        let strikerSR = 0;
       if (batters[strikerIndex].balls > 0) {
            strikerSR = (batters[strikerIndex].runs / batters[strikerIndex].balls) * 100;
        }
        document.getElementById("S-sr").innerText = strikerSR.toFixed(2);
        let nonStrikerSR = 0;
        if (batters[nonStrikerIndex].balls > 0) {
           nonStrikerSR = (batters[nonStrikerIndex].runs / batters[nonStrikerIndex].balls) * 100;
        }
        document.getElementById("NS-sr").innerText = nonStrikerSR.toFixed(2);

        let oversBowled = 0;
        if (typeof bowler.overs === "string") {
            let parts = bowler.overs.split(".");
            oversBowled = parseInt(parts[0]) + (parts[1] ? parseInt(parts[1]) / 6 : 0);
        } else {
            oversBowled = bowler.overs;
        }
        let bowlerEconomy = 0;
        if (oversBowled > 0) {
            bowlerEconomy = bowler.runs / oversBowled;
        }
        document.getElementById("B-economy").innerText = bowlerEconomy.toFixed(2);
        localStorage.setItem("inn1names",batters.name);

        if (totalBalls % 6 === 0 && totalBalls > 0 && totalBalls < 12) {

            let newBowlerName = prompt("Enter new Bowler name");
            let currentBowler = bowlers[currentBowlerIndex];
            if (currentBowler.overs !== 0.0 && currentBowler.runs === 0) {
                currentBowler.maidens += 1; 
            }
            bowler = {
                name: newBowlerName,
                overs: 0,
                maidens: 0,
                runs: 0,
                wickets: 0,
                innings:innings
            };
            bowlers.push(bowler);
            currentBowlerIndex = bowlers.length - 1;
            localStorage.setItem('bowlers', JSON.stringify(bowlers));
            document.getElementById("B-name").innerHTML = newBowlerName;
        }
        saveCurrentMatchState();
        updateDisplay();
    }
    console.log(matchStarted);
    
    function updateDisplay() {
        let teamBatting, teamBowling, scoreString;
        let batters = JSON.parse(localStorage.getItem('batters'));
        let bowlers = JSON.parse(localStorage.getItem('bowlers'));
        let totalRuns = [...batters, ...allBatters].reduce((sum, batter) => sum + batter.runs, 0);
        let wicketsFallen = allBatters.filter(batter => batter.status === 'out').length;
        let team1 = matchDetails.team1name;
        let team2 = matchDetails.team2name;
        let tossWinner = matchDetails.tosswinner;
        let tossDecision = matchDetails.tossdecision;
    
        let battingFirst, battingSecond;
        if (tossWinner === team1 && tossDecision === "Bat") {
            battingFirst = team1;
            battingSecond = team2;
        } else if (tossWinner === team1 && tossDecision === "Bowl") {
            battingFirst = team2;
            battingSecond = team1;
        } else if (tossWinner === team2 && tossDecision === "Bat") {
            battingFirst = team2;
            battingSecond = team1;
        } else {
            battingFirst = team1;
            battingSecond = team2;
        }
        
        if (innings === 1) {
            scoreString = `${battingFirst}(${totalRuns}/${wicketsFallen}) in ${Math.floor(totalBalls / 6)}.${totalBalls % 6} overs vs ${battingSecond}`;
            document.querySelector('h1').textContent = scoreString;
        } else {
            let team2Runs = totalRuns;
            scoreString = `${battingSecond}(${totalRuns}/${wicketsFallen}) in ${Math.floor(totalBalls / 6)}.${totalBalls % 6} overs vs ${battingFirst}(${team1Score}/${allBatters.filter(b => b.status === 'out' && b.balls > 0).length})`;
            document.querySelector('h1').textContent = scoreString;
        }
        document.getElementById("S-runs").innerHTML = batters[strikerIndex].runs;
        document.getElementById("S-balls").innerHTML = batters[strikerIndex].balls;
        document.getElementById("S-fours").innerHTML = batters[strikerIndex].fours;
        document.getElementById("S-six").innerHTML = batters[strikerIndex].sixes;

        document.getElementById("NS-runs").innerHTML = batters[nonStrikerIndex].runs;
        document.getElementById("NS-balls").innerHTML = batters[nonStrikerIndex].balls;
        document.getElementById("NS-fours").innerHTML = batters[nonStrikerIndex].fours;
        document.getElementById("NS-six").innerHTML = batters[nonStrikerIndex].sixes;

        document.getElementById("B-runs").innerHTML = bowlers[currentBowlerIndex].runs;
        document.getElementById("B-overs").innerHTML = bowlers[currentBowlerIndex].overs;
        document.getElementById("B-wickets").innerHTML = bowlers[currentBowlerIndex].wickets;

        let strikerSR = 0;
        if (batters[strikerIndex].balls > 0) {
            strikerSR = (batters[strikerIndex].runs / batters[strikerIndex].balls) * 100;
        }
        document.getElementById("S-sr").innerText = strikerSR.toFixed(2);

        let oversBowled = 0;
        if (typeof bowlers[currentBowlerIndex].overs === "string") {
            let parts = bowlers[currentBowlerIndex].overs.split(".");
            oversBowled = parseInt(parts[0]) + (parts[1] ? parseInt(parts[1]) / 6 : 0);
        } else {
            oversBowled = bowlers[currentBowlerIndex].overs;
        }
        let bowlerEconomy = 0;
        if (oversBowled > 0) {
            bowlerEconomy = bowlers[currentBowlerIndex].runs / oversBowled;
        }
        document.getElementById("B-economy").innerText = bowlerEconomy.toFixed(2);
    }
    document.getElementById("run0").onclick = () => { update(0); };
    document.getElementById("run1").onclick = () => { update(1); };
    document.getElementById("run2").onclick = () => { update(2); };
    document.getElementById("run3").onclick = () => { update(3); };
    document.getElementById("run4").onclick = () => { update(4); };
    document.getElementById("run6").onclick = () => { update(6); };
    document.getElementById("wicket").onclick = () => { update(7); };
    
    updateDisplay()
    
})};

if (document.body.id === "scorecard") {
    window.onload = () => {

        const allBatters = JSON.parse(localStorage.getItem("Bbatters")) || [];
        const allBowlers = JSON.parse(localStorage.getItem("Bbowlers")) || [];

        const firstInningsBatters = allBatters.filter(batter => batter.innings === 1);
        const secondInningsBatters = allBatters.filter(batter => batter.innings === 2);
        const firstInningsBowlers = allBowlers.filter(bowler => bowler.innings === 1);
        const secondInningsBowlers = allBowlers.filter(bowler => bowler.innings === 2);

        function populateBattingTable(tableId, batters) {
            const tableBody = document.getElementById(tableId);
            if (tableBody) {
                tableBody.innerHTML = '';
                batters.forEach(batter => {
                    let row = tableBody.insertRow();
                    row.insertCell().textContent = batter.name;
                    row.insertCell().textContent = batter.runs;
                    row.insertCell().textContent = batter.balls;
                    row.insertCell().textContent = batter.status;
                    row.insertCell().textContent = batter.balls > 0 ? (batter.runs / batter.balls * 100).toFixed(2) : 0;
                    
                });
            }
        }

        function populateBowlingTable(tableId, bowlers) {
            const tableBody = document.getElementById(tableId);
            if (tableBody) {
                tableBody.innerHTML = '';
                bowlers.forEach(bowler => {
                    let row = tableBody.insertRow();
                    row.insertCell().textContent = bowler.name;
                    row.insertCell().textContent = bowler.wickets;
                    row.insertCell().textContent = bowler.runs
                    const oversNum = typeof bowler.overs === 'string' ? parseFloat(bowler.overs.replace('.', '')) / (bowler.overs.includes('.') ? 10 : 1) : bowler.overs;
                    row.insertCell().textContent = bowler.overs;
                    row.insertCell().textContent = bowler.maidens || 0;
                    row.insertCell().textContent = oversNum > 0 ? (bowler.runs / oversNum).toFixed(2) : 0;
                });
            }
        }

        populateBattingTable("batting-table-body-innings-1", firstInningsBatters);
        populateBowlingTable("bowling-table-body-innings-1", firstInningsBowlers);
        populateBattingTable("batting-table-body-innings-2", secondInningsBatters);
        populateBowlingTable("bowling-table-body-innings-2", secondInningsBowlers);
    };
}

if (document.body.id === "summary") {
    const matchDetails = JSON.parse(localStorage.getItem("matchDetails"));
    const allBatters = JSON.parse(localStorage.getItem("allBatters")) || [];
    const innings = 2;

    const firstInningsBatters = allBatters.slice(0, 2);
    const secondInningsBatters = allBatters.slice(2, 4);
    const allBowlers = JSON.parse(localStorage.getItem('allBowlers')) || [];
    const firstInningsBowlers = allBowlers.slice(0, allBowlers.length / 2);
    const secondInningsBowlers = allBowlers.slice(allBowlers.length/2, allBowlers.length);

    function getInningsSummary(batters) {
        let runs = 0, wickets = 0, balls = 0;
        batters.forEach(b => {
            runs += b.runs;
            balls += b.balls;
            if (b.status === "out") wickets++;
        });
        return { runs, wickets, balls };
    }

    const first = getInningsSummary(firstInningsBatters);
    const second = getInningsSummary(secondInningsBatters);

    const totalBalls = 12;
    const ballsLeft = totalBalls - second.balls;

    let team1 = matchDetails.team1name;
    let team2 = matchDetails.team2name;
    let tossWinner = matchDetails.tosswinner;
    let tossDecision = matchDetails.tossdecision;

    let battingFirst, battingSecond;
    if (tossWinner === team1 && tossDecision === "Bat") {
        battingFirst = team1;
        battingSecond = team2;
    } else if (tossWinner === team1 && tossDecision === "Bowl") {
        battingFirst = team2;
        battingSecond = team1;
    } else if (tossWinner === team2 && tossDecision === "Bat") {
        battingFirst = team2;
        battingSecond = team1;
    } else {
        battingFirst = team1;
        battingSecond = team2;
    }

    let resultMsg = "";
    let scorelineMsg = `${battingFirst}: ${first.runs}/${first.wickets} (2.0 overs) | ${battingSecond}: ${second.runs}/${second.wickets} (${Math.floor(second.balls / 6)}.${second.balls % 6} overs)`;

    if (second.runs > first.runs) {
        let wicketsLeft = 2 - second.wickets;
        resultMsg = `${battingSecond} wins by ${wicketsLeft} wicket${wicketsLeft !== 1 ? "s" : ""} (${ballsLeft} ball${ballsLeft !== 1 ? "s" : ""} left)!`;
    } else if (second.runs < first.runs) {
        let runsMargin = first.runs - second.runs;
        resultMsg = `${battingFirst} wins by ${runsMargin} run${runsMargin !== 1 ? "s" : ""}!`;
    } else {
        resultMsg = "Match Tied!";
    }

    document.getElementById("result").innerText = resultMsg;
    document.getElementById("scoreline").innerText = scorelineMsg;

    document.getElementById("reset-btn").onclick = () => {
        localStorage.clear();
        window.location.href = "setup.html";
    };
}