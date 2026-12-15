import fs from 'node:fs';

export function readTestData()
{
    const data = fs.readFileSync(
        'testData/testData.json', 'utf-8'
    );

    return JSON.parse(data);
}