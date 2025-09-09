let webdriver = require('selenium-webdriver');

// Sleep function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
    let browser = new webdriver.Builder()
        .withCapabilities(webdriver.Capabilities.chrome())
        .build();

    try {
        console.log('Navigating to Google');
        await browser.get('http://www.google.com'); // Load the webpage

        console.log('Before sleep');
        await sleep(2000); // Sleep for 2 seconds
        console.log('After sleep');
    } catch (error) {
        console.error('An error occurred:', error);
    } finally {
        console.log('Closing browser');
        await browser.quit(); // Ensure the browser closes properly
    }
})();