
async function captureFailureScreenshot(page, testInfo) {

    if (testInfo.status !== testInfo.expectedStatus) {

        const screenshotPath = testInfo.outputPath('failure.png');

        await page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        await testInfo.attach('Failure Screenshot', {
            path: screenshotPath,
            contentType: 'image/png'
        });

        console.log("Failure screenshot saved:", screenshotPath);
    }
}

module.exports = captureFailureScreenshot;
