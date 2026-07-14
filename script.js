// Select the HTML elements used by the application.
const fetchButton = document.getElementById("fetchData");
const queryInput = document.getElementById("query");
const output = document.getElementById("output");

// Search when the user clicks the button.
fetchButton.addEventListener("click", fetchCountryData);

// Search when the user presses Enter.
queryInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        fetchCountryData();
    }
});

// Request and display country information.
async function fetchCountryData() {
    const query = queryInput.value.trim();

    if (query === "") {
        output.innerHTML = '<p class="error-message">Please enter a country name.</p>';
        return;
    }

    output.innerHTML = `
        <div class="loading-area">
            <div class="spinner"></div>
            <p>Loading country information...</p>
        </div>
    `;

    fetchButton.disabled = true;

    try {
        const countryName = encodeURIComponent(query);

        // This uses the exact endpoint shown in the assignment.
        const response = await fetch(
            `https://restcountries.com/v3.1/name/${countryName}`
        );

        if (!response.ok) {
            throw new Error("Country not found. Please check the spelling.");
        }

        const data = await response.json();
        const country = data[0];

        const languages = country.languages
            ? Object.values(country.languages).join(", ")
            : "Not available";

        const capital = country.capital && country.capital.length > 0
            ? country.capital[0]
            : "Not available";

        const flagUrl = country.flags.png || country.flags.svg;

        output.innerHTML = `
            <article class="country-card">
                <h3>${country.name.common}</h3>
                <img src="${flagUrl}" alt="Flag of ${country.name.common}">
                <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                <p><strong>Region:</strong> ${country.region}</p>
                <p><strong>Capital:</strong> ${capital}</p>
                <p><strong>Languages:</strong> ${languages}</p>
                <p><strong>Area:</strong> ${country.area.toLocaleString()} square kilometers</p>
            </article>
        `;
    } catch (error) {
        output.innerHTML = `
            <p class="error-message">
                Error: ${error.message}
            </p>
            <p>
                Make sure you are connected to the internet and that the project
                files have been extracted from the ZIP folder.
            </p>
        `;

        console.error("Country search error:", error);
    } finally {
        fetchButton.disabled = false;
    }
}
