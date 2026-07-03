// Github url: https://github.com/ssaadh/cs81-module4b-mydataexplorer

// STEP 2: My Weekly Journal Data
const weekData = [
  { day: "Monday", sleepHours: 7.5, screenTime: 4.5, mood: "productive", caffeineIntake: 2, focusLevel: 8 },
  { day: "Tuesday", sleepHours: 6.0, screenTime: 6.0, mood: "tired", caffeineIntake: 3, focusLevel: 5 },
  { day: "Wednesday", sleepHours: 8.0, screenTime: 3.5, mood: "focused", caffeineIntake: 1, focusLevel: 9 },
  { day: "Thursday", sleepHours: 5.5, screenTime: 10.0, mood: "stressed", caffeineIntake: 4, focusLevel: 6 },
  { day: "Friday", sleepHours: 7.0, screenTime: 5.0, mood: "productive", caffeineIntake: 2, focusLevel: 7 },
  { day: "Saturday", sleepHours: 8.5, screenTime: 6.5, mood: "relaxed", caffeineIntake: 0, focusLevel: 4 },
  { day: "Sunday", sleepHours: 8.0, screenTime: 7.0, mood: "relaxed", caffeineIntake: 1, focusLevel: 5 }
];


// STEP 3: Predict Before Coding
// Which day had the most screen time?
// I'd think a weekend when I'm not doing much and am more needy. However I use the phone for spotify/youtube listening where screentime can unexpectedly add up.

// Best focus day?
// I'd think middle of the week. Probably Tue-Thu

// Is more caffeine helping?
// Caffeine always helps in first part of the day to wake up but otherwise I doubt there is any consistency.


// STEP 4: Build Discovery Functions
function findHighestScreenTime(weekData) {
  let maxTime = 0;
  let maxDay = '';
  for (let oneDay of weekData) {
    if (oneDay.screenTime > maxTime) {
      maxTime = oneDay.screenTime;
      maxDay = oneDay.day;
    }
  }
  return [maxDay, maxTime];
}


function averageSleep(weekData) {
  let sum = 0
  for (let oneDay of weekData) {
    sum += oneDay.sleepHours;
  }
  return sum / weekData.length;
}


// we were shown the strategy to this before when shown we can check for the key by doing a falsey `!moodCount[currMood]` technique
function mostFrequentMood(weekData) {
  const moodCount = {};

  for (let oneDay of weekData) {
    const currMood = oneDay.mood;
    if (!moodCount[currMood]) {
      moodCount[currMood] = 1;
    } else {
      moodCount[currMood] += 1;
    }
  }

  let maxMoodCount = 0;
  let maxMood = "";
  for (let aMood in moodCount) {
    if (moodCount[aMood] > maxMoodCount) {
      maxMoodCount = moodCount[aMood];
      maxMood = aMood;
    }
  }

  return [maxMood, maxMoodCount];
}

// This one was hard. I left in old code of getting the sum of the low caffeine too in case it can be used for something
// I go through the weekData db and add up the sum of the focus when there is "high" caffeine.
// In the same for loop i also add up the total focusLevels.
// Then i do an avg of the sum of focus when high caffeine by how many days there were for it
// And i do focusLevel avg by all the weekData objects since focus wasnt conditional.
// Finally compare the focus average of high caffeine with the overall focus average calculated above
// 
function correlateCaffeineToFocus() {
  let sumOfFocusOfHighCaffeine = 0;
  let numOfHighCaffeineDays = 0;

  let sumOfFocusOfLowCaffeine = 0;
  let numOfLowCaffeineDays = 0;

  let sumOfFocus = 0;

  for (oneDay of weekData) {
    // Picking a number (2) roughly in the middle
    if (oneDay.caffeineIntake > 2) {
      sumOfFocusOfHighCaffeine += oneDay.focusLevel;      
    } else {
      sumOfFocusOfLowCaffeine += oneDay.focusLevel;
    }

    sumOfFocus += oneDay.focusLevel;
  }

  let focusAvg = sumOfFocus / weekData.length;
  
  let avgHighCaffeine = sumOfFocusOfHighCaffeine / numOfHighCaffeineDays;
  let avgLowCaffeine = sumOfFocusOfLowCaffeine / numOfLowCaffeineDays;
  
  if (focusAvg >= avgHighCaffeine) {
    return "Yes! More caffeine correlates to better focus.";
  } else {
    return "Nope! More caffeine does not mean better focus.";
  }
}


console.log(findHighestScreenTime(weekData));
console.log(averageSleep(weekData));
console.log(mostFrequentMood(weekData));
