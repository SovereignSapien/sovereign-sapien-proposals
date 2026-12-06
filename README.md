# Sovereign Sapien Policy Proposals

Source for proposals.sovereignsapien.com: policy proposals by Nicole C. Scott (Sovereign Sapien), restored from the Policies for the People forum.

## Editing a proposal

Every proposal is a markdown file in `src/proposals/`. Open one on GitHub, click the pencil icon, edit, and choose "Commit changes." Netlify rebuilds the site automatically within a minute or two. Every saved version stays in the history.

The block between the two `---` lines at the top of each file holds the title, category, dates, and summary shown on the home page.

## Adding a new proposal

Copy an existing file in `src/proposals/`, rename it (the file name becomes part of the address), and update the title, `cat` (Liberty, Peace, Health, Food, or Economy), `order`, `permalink`, and `summary`. If it was listed under "Restoration in progress," remove that entry from `src/_data/registry.json`.

## Adding images

Put image files in `src/img/`. Reference them in a proposal with `<figure><img src="/img/file-name.jpg" alt="Description"></figure>`.

## Previewing on your own computer (optional)

Install Node.js, then run `npm install` and `npm start` in this folder and open the address it prints.

## Link map

`link-map.csv` lists every old forum address and its new address, for updating links in Substack articles.
