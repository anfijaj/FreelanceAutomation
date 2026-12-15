import fs from 'node:fs';
import path from 'node:path';

export async function captureScreenshot(page, testInfo)
{
    if (testInfo.status !== testInfo.expectedStatus
        && !page.isClosed())
    {
        const folder = 'screenshots';

        fs.mkdirSync(folder, { recursive: true });

        const testName = testInfo.title.replace(
            /[^a-zA-Z0-9]/g, '_'
        );

        const screenshotPath = path.join(
            folder,
            `${testName}_${Date.now()}.png`
        );

        await page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        await testInfo.attach('Failure Screenshot', {
            path: screenshotPath,
            contentType: 'image/png'
        });
    }
}