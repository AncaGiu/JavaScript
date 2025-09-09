let webdriver = require('selenium-webdriver');

// async function callSleep() {
//     console.log("Before sleep");
//     await sleep(12000); // Sleep for 2 seconds
//     console.log("After sleep [After 2 Seconds]");
//   }
  
// function sleep(time) {
//     return new Promise((resolve) => setTimeout(resolve, time));
//   }
  
async function init() {
    console.log(1);
    await sleep(5000);
    console.log(2);
  }
  
  function sleep(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }

let browser = new webdriver.Builder()
    .withCapabilities(webdriver.Capabilities.chrome())
    .build();
browser.get('http:/www.google.com');
// callSleep();
init();

// (async () => {
//     console.log('Before sleep');
//     await new Promise(resolve => setTimeout(resolve, 2000)); // Sleep for 2000ms
//     console.log('After sleep');
// })();

// const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
// await delay(2000) /// waiting 2 second.
browser.quit();