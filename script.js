// script.js

// ============================================
//           DOM Element Selection
// ============================================
// (Your element selection code is here)
const billInput = document.getElementById('bill');
const tipButtons = document.querySelectorAll('.tip-percent-btn');
const customTipInput = document.getElementById('custom-tip');
const peopleInput = document.getElementById('number-people');
const tipAmountDisplay = document.getElementById('tip-amount-display');
const totalAmountDisplay = document.getElementById('total-amount-display');
const resetButton = document.getElementById('reset-button');


// ============================================
//           Event Listeners
// ============================================
// --- IMPORTANT: Update listeners to manage active state ---

// Bill Input Listener
billInput.addEventListener('input', calculateTip);

// Tip Buttons Listener
tipButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const clickedButton = event.target;
        const tipPercentage = clickedButton.dataset.tip;

        // --- Manage Active State ---
        // Remove 'active' class from all buttons
        tipButtons.forEach(btn => btn.classList.remove('active'));
        // Add 'active' class to the clicked button
        clickedButton.classList.add('active');
        // Clear the custom tip input when a button is clicked
        customTipInput.value = '';
        // -------------------------

        console.log(`Button ${tipPercentage}% clicked`); // Optional log
        if (!tipPercentage) {
            console.warn('Clicked button is missing the data-tip attribute!');
        }

        calculateTip(); // Call the main calculation function
    });
});

// Custom Tip Input Listener
customTipInput.addEventListener('input', () => {
    // --- Manage Active State ---
    // Remove 'active' class from all buttons when custom tip is used
    tipButtons.forEach(btn => btn.classList.remove('active'));
    // -------------------------

    console.log(`Custom tip: ${customTipInput.value}%`); // Optional log
    calculateTip(); // Call the main calculation function
});

// Number of People Input Listener
peopleInput.addEventListener('input', calculateTip);
if (resetButton) {
    resetButton.addEventListener('click', () => {
        // This function will be executed when the reset button is clicked.
        // For now, we'll just log a message to confirm it's working.
        console.log('Reset button clicked!');

        // In the next tasks, we will call a dedicated reset function here,
        // for example: resetCalculator();
    resetCalculator(); // Temporarily call to test, or wait for final task in step
    });
} else {
    console.error('Error: Reset button element not found. Cannot add event listener.');
}


// ============================================
//             Core Functions
// ============================================

/**
 * @function calculateTip
 * @description The main function responsible for calculating the tip and total amounts
 * per person and updating the display.
 * It reads values directly from the globally scoped input element variables.
 */
function calculateTip() {
    // Log to confirm execution (can be removed later)
    console.log('--- Executing calculateTip: Retrieving Inputs ---');

    // Task 1: Retrieve current values from input elements.
    // Note: Input values are always read as strings initially.

    // Get the raw string value from the Bill input field.
    const billValueStr = billInput.value;

    // Get the raw string value from the Number of People input field.
    const peopleValueStr = peopleInput.value;

    // Get the raw string value from the Custom Tip Percentage input field.
    const customTipValueStr = customTipInput.value;

    // Determine the selected predefined tip percentage (if any).
    // This relies on the '.active' class being correctly managed
    // by the tip button event listeners (as shown above).
    let selectedButtonTipStr = null; // Use null to indicate no button is active
    const activeButton = document.querySelector('.tip-percent-btn.active'); 
   

    if (activeButton) {
        // If an active button is found, get its percentage from the 'data-tip' attribute.
        selectedButtonTipStr = activeButton.dataset.tip;
    }

    // Log the retrieved raw string values for verification during development.
    console.log("Raw Input - Bill:", billValueStr);
    console.log("Raw Input - People:", peopleValueStr);
    console.log("Raw Input - Custom Tip:", customTipValueStr);
    console.log("Raw Input - Selected Button Tip:", selectedButtonTipStr); // Will be null if no button is active

    // ** NEXT TASKS will use these raw string values: **

    // Task 2: Convert retrieved string values to numbers (using parseFloat).
    // Task 2: Convert retrieved string values to numbers using parseFloat().
    // parseFloat will return NaN (Not a Number) if the string cannot be converted
    // (e.g., if an input field is empty or contains non-numeric characters at the start).

    const billAmount = parseFloat(billValueStr);
    const numberOfPeople = parseFloat(peopleValueStr); // Note: Will need validation later (e.g., ensure integer > 0)
    const customTipPercent = parseFloat(customTipValueStr);

    // Convert selected button tip only if a button is actually active (selectedButtonTipStr is not null)
    const selectedButtonTipPercent = selectedButtonTipStr ? parseFloat(selectedButtonTipStr) : null;

    // Log the converted numerical values for verification.
    // Use typeof to confirm they are now 'number' (or potentially NaN which is also type 'number').
    console.log("Converted Number - Bill Amount:", billAmount, `(Type: ${typeof billAmount})`);
    console.log("Converted Number - Number of People:", numberOfPeople, `(Type: ${typeof numberOfPeople})`);
    console.log("Converted Number - Custom Tip %:", customTipPercent, `(Type: ${typeof customTipPercent})`);
    console.log("Converted Number - Selected Button Tip %:", selectedButtonTipPercent, `(Type: ${typeof selectedButtonTipPercent})`); // Will be null if no button active, NaN if button data invalid, or a number

    // --- 3. INPUT VALIDATION SECTION ---
    // ===========================================================
    // This section checks if the inputs are valid before proceeding
    // with potentially sensitive calculations (like division).

    // Task 9.2: Validate Bill Amount
    // Check if billAmount is a valid number AND is not negative.
    const isBillValid = !isNaN(billAmount) && billAmount >= 0;

    // Log the validation result for debugging purposes.
    console.log(`Validation - Bill Amount (${billAmount}) Is Valid: ${isBillValid}`);

    // Placeholder for Task 9.3: Validate Tip Percentage
    // (Will likely use actualTipPercent determined below)
    let isTipValid = false; // Placeholder

    // Placeholder for Task 9.4: Validate Number of People (Is it a positive *integer*?)
let isPeopleValid = !isNaN(numberOfPeople) && numberOfPeople > 0 && Number.isInteger(numberOfPeople);
console.log(`Validation - Number of People (${numberOfPeople}) Is Valid Integer: ${isPeopleValid}`);
    // Placeholder for Task 9.5: Apply visual feedback based on validation flags
    // (e.g., add/remove error classes to input fields)

    // Placeholder for Task 9.6: Decide how invalid inputs affect calculations/display
    // We might check these flags (isBillValid, isTipValid, isPeopleValid) before
    // performing calculations or deciding what to display.
    // Task 3: Determine the actual tip percentage to use for calculation.
    // Initialize with a default value of 0.
    let actualTipPercent = 0;

    // Check if the custom tip input has a valid, non-negative number.
    // isNaN() checks if a value is "Not a Number". !isNaN() means it IS a number.
    if (!isNaN(customTipPercent) && customTipPercent >= 0) {
        // Priority 1: Use the valid custom tip percentage.
        actualTipPercent = customTipPercent;
        console.log("Using Custom Tip Percentage:", actualTipPercent);
    }
    // Otherwise (if custom tip is invalid or empty), check the selected button.
    // We check selectedButtonTipPercent is not null (a button was selected)
    // AND it's a valid number (!isNaN) AND it's non-negative.
    else if (selectedButtonTipPercent !== null && !isNaN(selectedButtonTipPercent) && selectedButtonTipPercent >= 0) {
        // Priority 2: Use the valid selected button's tip percentage.
        actualTipPercent = selectedButtonTipPercent;
        console.log("Using Selected Button Tip Percentage:", actualTipPercent);
    }
    // Default: If neither custom nor button provided a valid percentage,
    // actualTipPercent remains at its initial value of 0.
    else {
         console.log("Using Default Tip Percentage: 0");
    }
     isTipValid = !isNaN(actualTipPercent) && actualTipPercent >= 0; // Check if the *chosen* tip is valid & non-negative
    console.log(`Validation - Actual Tip Percent (${actualTipPercent}) Is Valid: ${isTipValid}`);

    // Task 4: Calculate the total tip amount.
    // Formula: Bill * (Tip Percentage / 100)
    // Ensure we perform this calculation only if billAmount is a valid number.
    let totalTipAmount = 0; // Default to 0
    if (isBillValid && isTipValid) {
        // Only calculate if billAmount is a valid, non-negative number
        totalTipAmount = billAmount * (actualTipPercent / 100);
    }

    // Log the calculated total tip amount for verification.
    console.log("Calculated - Total Tip Amount:", totalTipAmount, `(Type: ${typeof totalTipAmount})`);

     // Task 5: Calculate the total bill amount (bill + tip).
    const totalBillAmount = billAmount + totalTipAmount;
    console.log("Calculated - Total Bill Amount:", totalBillAmount);

    // Task 6: Calculate the tip amount per person.
    // Initialize with a default value.
    let tipAmountPerPerson = 0;

    // **CRUCIAL VALIDATION:** Only perform division if:
    // 1. totalTipAmount is a valid number (!isNaN).
    // 2. numberOfPeople is a valid number (!isNaN).
    // 3. numberOfPeople is greater than 0 (positive).
    isPeopleValid = !isNaN(numberOfPeople) && numberOfPeople > 0 && Number.isInteger(numberOfPeople);
    console.log(`Validation - Number of People (${numberOfPeople}) Is Valid Integer: ${isPeopleValid}`);

if (isBillValid && isTipValid && isPeopleValid) {
        tipAmountPerPerson = totalTipAmount / numberOfPeople;
    
} else {
    tipAmountPerPerson = 0;
    // Defaults to 0 if validation fails
    console.warn(`Cannot calculate per-person amounts. Number of People (${numberOfPeople}) is not a positive integer.`);
}
console.warn("Calculation skipped or defaulted to 0 due to invalid Bill or Tip inputs.");

    

     // Task 7: Calculate the total amount per person.
    // Initialize with a default value.
    let totalAmountPerPerson = 0;
     isPeopleValid = !isNaN(numberOfPeople) && numberOfPeople > 0 && Number.isInteger(numberOfPeople);
    console.log(`Validation - Number of People (${numberOfPeople}) Is Valid Integer: ${isPeopleValid}`);

    // **CRUCIAL VALIDATION (Same as for tip per person):** Only perform division if:
    // 1. totalBillAmount is a valid number (!isNaN).
    // 2. numberOfPeople is a valid number (!isNaN).
    // 3. numberOfPeople is greater than 0 (positive).
   if (isBillValid && isTipValid && isPeopleValid) {
    totalAmountPerPerson = totalBillAmount / numberOfPeople;
} else {
    // Defaults to 0 if validation fails
     totalAmountPerPerson = 0;
    console.warn(`Cannot calculate per-person amounts. Number of People (${numberOfPeople}) is not a positive integer.`);
}
console.warn("Calculation skipped or defaulted to 0 due to invalid Bill or Tip inputs.");


    // (Subsequent Step: Update the DOM with calculated results)

    // ===========================================================
    // --- DOM Update Section ---
    // ===========================================================

    // Task: Format the numerical results into currency strings.

    // Use toFixed(2) to ensure two decimal places. This returns a STRING.
    const formattedTipAmount = tipAmountPerPerson.toFixed(2);
    const formattedTotalAmount = totalAmountPerPerson.toFixed(2);

    // Prepend the currency symbol (e.g., '$') to the formatted strings.
    const displayTipAmount = `$${formattedTipAmount}`;
    const displayTotalAmount = `$${formattedTotalAmount}`;

    // Log the final formatted strings for verification before updating the DOM.
    console.log("Formatted for Display - Tip Amount Per Person:", displayTipAmount);
    console.log("Formatted for Display - Total Amount Per Person:", displayTotalAmount);

    // Task: Update the textContent of the display elements (Next Task)
    // tipAmountDisplay.textContent = displayTipAmount;
    // totalAmountDisplay.textContent = displayTotalAmount;
    // Update the 'Tip Amount / person' display element
    // We use the 'tipAmountDisplay' variable that holds the reference to our HTML element.
    // We set its 'textContent' property to the newly formatted currency string.
    if (tipAmountDisplay) { // Good practice: check if the element exists
        tipAmountDisplay.textContent = displayTipAmount;
    } else {
        console.error('Error: tipAmountDisplay element not found in the DOM.');
    }

    // Update the 'Total / person' display element
    // Similarly, update the 'totalAmountDisplay' element.
    if (totalAmountDisplay) { // Good practice: check if the element exists
        totalAmountDisplay.textContent = displayTotalAmount;
    } else {
        console.error('Error: totalAmountDisplay element not found in the DOM.');
    }
     if (billInput) {
        billInput.classList.toggle('error', !isBillValid);
        // Example for parent styling: billInputGroup?.classList.toggle('error-active', !isBillValid);
    }

    if (peopleInput) {
        peopleInput.classList.toggle('error', !isPeopleValid);
        // Example for parent styling: peopleInputGroup?.classList.toggle('error-active', !isPeopleValid);
    }

    if (customTipInput) {
        // Style the custom tip input specifically based on its own content validity
        customTipInput.classList.toggle('error', !isCustomTipInputValid);
        // Example for parent styling: customTipInputGroup?.classList.toggle('error-active', !isCustomTipInputValid);
    }

} 
function resetCalculator() {
   if (billInput) {
        billInput.value = '';
    }

    // 2. Clear the custom tip input value.
    if (customTipInput) {
        customTipInput.value = '';
    }

    // 3. Deselect any active tip percentage buttons.
    //    Iterate through all tip buttons and remove the 'active' class.
    if (tipButtons && tipButtons.length > 0) {
        tipButtons.forEach(button => {
            button.classList.remove('active');
        });
    }

    // 4. Set the value of the number of people input to empty.
    //    Alternatively, you could set it to '1' if that's your desired default.
    //    Let's use empty to match the bill input for consistency.
    if (peopleInput) {
        peopleInput.value = '';
    }

    // 5. Reset the text content of the tip amount/person display to '$0.00'.
    if (tipAmountDisplay) {
        tipAmountDisplay.textContent = '$0.00';
    }

    // 6. Reset the text content of the total/person display to '$0.00'.
    if (totalAmountDisplay) {
        totalAmountDisplay.textContent = '$0.00';
    }

    // 7. Remove any validation error styling from input fields.
    //    We explicitly remove the 'error' class from each input.
    if (billInput) {
        billInput.classList.remove('error');
    }
    if (customTipInput) {
        customTipInput.classList.remove('error');
    }
    if (peopleInput) {
        peopleInput.classList.remove('error');
    }

    // Optional: After resetting everything, you might want to ensure the bill input gets focus
    // if (billInput) {
    //     billInput.focus();
    // }

    console.log('Calculator has been reset.');
}

  


// Initial calculation on page load
document.addEventListener('DOMContentLoaded', calculateTip);
// (Reset function definition will come in a later step)
