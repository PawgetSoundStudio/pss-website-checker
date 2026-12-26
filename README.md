# pss-website-checker
This repo contains a Playwright test suite designed to automatically test the functionality of the Pawget Sound Studio website.

## Design Considerations
* The PSS website is dynamic, containing several pieces of code provided by vendors of Shopify plugins, so when possible locators should use visible text rather than classes or ids.
* While using the npx codegen tool is encouraged to lay out the generic test actions, additional assertations and comments should be added to explain what is happening.
* Keep tests human readable and editable.