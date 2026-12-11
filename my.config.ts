import { PlaywrightTestConfig } from '@playwright/test';


const config : PlaywrightTestConfig = {
    use: {
        headless: false,
        channel : 'chrome',
        screenshot : 'only-on-failure',
        video : 'retry-with-video',
    },
    //testMatch : ["visual.test.ts"],
    retries : 1,
    reporter : [['dot'], ["json", {outputFile : 'test-result.json'}]]

};
export default config;

