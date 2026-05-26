import {    expect, Page, test } from "@playwright/test";


test('Visual Testing', async ({ page }) => {
    await page.goto('https://letcode.in/');
    expect(await page.screenshot({fullPage: true})).toMatchSnapshot('letcode.png');
});

test('visual testing playwright dev', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    expect(await page.screenshot({fullPage: true})).toMatchSnapshot('playwright.png');
});