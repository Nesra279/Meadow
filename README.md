# Meadow live search integration

1. Create a Brave Search API account at https://api-dashboard.search.brave.com/ and create an API key. Check your quota and configure a spending limit.
2. In this folder run `npx netlify-cli login`, then `npx netlify-cli init` (or `npx netlify-cli link` for an existing site).
3. In Netlify site settings, create the environment variable `BRAVE_SEARCH_API_KEY` with Functions scope. Never put the secret in index.html or commit it.
4. Run `npx netlify-cli dev` for local testing, then `npx netlify-cli deploy --build --prod` to deploy. Opening index.html directly does not run the function.
5. Search a topic, open a result, follow its original link, save a useful page or add a note. Notes and useful marks persist in the same browser only.

This version preserves the prototype gardens and lights. They are simulated, not real users. Search and external essays use Brave after setup. Medium and Substack results are public indexed links, not guaranteed personal essays, and custom publication domains may be missed. External pages open in new tabs because many sites block embedding. No article body is fabricated. Search queries go to Brave. Before public deployment add authentication and durable rate limits to the search endpoint, and implement membership-based database rules for shared features. No live API credential was provided, so live integration is not verified.
