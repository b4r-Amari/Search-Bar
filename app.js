// Array of search keywords used for the autocomplete functionality.
// Using 'const' and camelCase is a common JavaScript best practice.
const searchKeywords = [
    'Programming',
    'Linear Programming',
    'Web Programing',
    'Cloud Networking',
    'Database Development',
    'Statistics'
];

// Get references to the DOM elements we'll be working with.
// It's efficient to get these once and store them in constants.
const resultContainer = document.getElementById('search-result');
const searchInput = document.getElementById('search-bar');
const checkbox = document.getElementById('checkbox');

/**
 * Handles the keyup event on the search input field.
 * This function is the core of the search-as-you-type feature.
 */
searchInput.addEventListener('keyup', () => {
    const input = searchInput.value;
    let filteredResults = [];

    // Only perform a search if the input field has text.
    if (input.length > 0) {
        // Filter the searchKeywords array to find all keywords that include the input text.
        // The search is case-insensitive to provide a better user experience.
        filteredResults = searchKeywords.filter((keyword) =>
            keyword.toLowerCase().includes(input.toLowerCase())
        );
    }

    // Update the UI to display the filtered results.
    displayResults(filteredResults);
});

/**
 * Renders the filtered search results as a list in the DOM.
 * @param {string[]} results - An array of strings to display as search results.
 */
function displayResults(results) {
    // Clear any previous results to prevent duplicates.
    resultContainer.innerHTML = '';

    // Only create the list if there are results to show.
    if (results.length > 0) {
        const ul = document.createElement('ul');

        // Create a list item for each result.
        results.forEach(itemText => {
            const li = document.createElement('li');
            li.textContent = itemText;

            // When a list item is clicked, select it.
            li.addEventListener('click', () => selectInput(itemText));

            ul.appendChild(li);
        });

        // Add the complete list to the result container.
        resultContainer.appendChild(ul);
    }
}

/**
 * Handles the selection of a search result item.
 * @param {string} selectedText - The text of the item that was clicked.
 */
function selectInput(selectedText) {
    // Set the search input's value to the selected text.
    searchInput.value = selectedText;
    // Clear the results list now that a selection has been made.
    resultContainer.innerHTML = '';
}

// Add an event listener to the checkbox to handle its state changes.
// This is attached once when the script loads, which is more efficient
// than adding it inside the 'keyup' event handler.
checkbox.addEventListener('change', function () {
    if (this.checked) {
        // If the checkbox is checked, clear the search bar's value and the results.
        searchInput.value = '';
        displayResults([]);
    } else {
        // Clears the result list when the checkbox is unchecked.
        resultContainer.innerHTML = '';
    }
});