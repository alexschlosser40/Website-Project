function validateAndSubmit() { /* function will be the way form is validated in questionnaire page */
    let radioQuestions = document.querySelectorAll('input[type="radio"]'); /* all radio buttons are grouped into this variable */
    let checkboxesQuestion = document.querySelectorAll('input[type="checkbox"]'); /* all checkboxes are grouped into this variable */

    let radioQuestionGroups = new Set(); /* a new set of groups of radio buttons is made */
    let numCheckedBoxes = 0; /* this variable is made to count how many boxes are checked */

    radioQuestions.forEach(radio => { /* for each radio button, it will be checked and made sure it was filled out for each question */
        if (radio.checked) {
            radioQuestionGroups.add(radio.name); /* if so, it is added */
        }
    }); /* end of radioQuestions() */

    checkboxesQuestion.forEach(checkbox => { /* for each checkbox, it will be checked and count how many checkboxes are checked */
        if (checkbox.checked) {
            numCheckedBoxes++;
        }
    }); /* end of checkboxesQuestion() */

    if (radioQuestionGroups.size === 4 && numCheckedBoxes === 3) { /* if statement will run if there are exactly 4 radio
    buttons are selected in the questionnaire AND there are 3 checked boxes as prompted */
        window.location.href = 'index.html'; /* if so, it will direct user back to main menu when they click 'Submit' button */
    }
    else { /* else statement will run if above is false */
        if (numCheckedBoxes !== 3 && numCheckedBoxes > 0) /* if statement will run if there are not 3 checked boxes, but there is more than
        1 box checked */
        {
            /* below alert is issued when conditions in this if statement are true. User will be reminded to fill out 3 checkboxes */
            alert('Please make sure to select exactly three checkboxes. Use the "NONE # / FILLER ALBUM #" checkboxes (not all 3) if you cannot decide on 3 albums to choose from if necessary.');
        }
        
        else { /* else statement will run if none of the above conditions are true. If so, an alert will be issued for this as well
        and the user cannot progress to the home menu until they finish the questionnaire */
            alert('Make sure to select one radio button in each question and select three checkboxes. Select the "NONE # / FILLER ALBUM #1" options if you have no top 3 albums).');
        }
    }
} /* end of validateAndSubmit() function */

/* timer setup */
let timerElement = document.getElementById('timer');
let timeRemaining = 120; /* users will get 120 seconds (2 minutes) to fill out the questionnaire */

function updateTimer() { /* updateTimer() will allow for actual timer to be displayed in questionnaire page */
    let minutesLeft = Math.floor(timeRemaining / 60);
    let secondsLeft = timeRemaining % 60;
    timerElement.textContent = 'Time remaining: ' + minutesLeft + ':' + (secondsLeft < 10 ? 0 : '') + secondsLeft;
}

updateTimer(); /* function called to run */

let timerInterval = setInterval(() => { /* timerInterval is set to an interval and has the time remaining decrement to
signal the countdown */
    timeRemaining--;
    if (timeRemaining < 0) { /* if statement will run if time remaining reaches 0, and if so, then user will receive
    message they are out of time and they will be sent back to the main menu */
        clearInterval(timerInterval);
        timeRemaining.textContent = "Sorry, you're out of time! Try again later!";

        window.location.href = 'index.html';
    }
    else { /* otherwise, timer will keep being updated */
        updateTimer();
    }
}, 1000); /* end of timerInterval function */

/* end of JavaScript code */