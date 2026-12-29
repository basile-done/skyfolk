# Something not right?

| What you see | What to do |
| --- | --- |
| Nothing changed after installing | Installing only adds the files. Create the ready-made dashboard, or add the card to your own: [step 2](https://github.com/basile-done/skyfolk#2-choose-a-dashboard-ready-made-or-your-own). |
| There is no **Add card** button | Select **Edit dashboard** (the pencil) first, then look for a dashed box with a plus sign: many dashboards show that instead of the words. If the pencil opens **Edit Overview page**, you are on Home Assistant's new Overview, which cannot hold added cards. If it offers **Take control**, do that first. Both are in [step 2](https://github.com/basile-done/skyfolk#2-choose-a-dashboard-ready-made-or-your-own). |
| Searching for Skyfolk says "No entity matches your search" | You are on the **By entity** tab. Switch to **By card** and search again, or (from version 0.3.3) pick your weather entity there and choose **Skyfolk** under **Community**. |
| A card named Skyfolk that only says "Up-to-date" | That is Skyfolk's update status, found under **By entity**, not the card. Delete it and add the card from the **By card** tab: [step 3](https://github.com/basile-done/skyfolk#3-add-the-skyfolk-card). |
| Skyfolk is not under **By card** | Reload the browser. In the phone app, close the app fully and open it again. |
| The strip says "No weather entity" | Add a weather integration, such as Met.no, under **Settings → Devices & services**, then pick it in the card's settings. |
| The strip is there but no sky | The page has a background image that covers it: [what to do](How-Skyfolk-behaves.md#a-views-background-image-hides-the-sky). |
| The sky is there but no characters | There may be no holiday today: try one with ▶ in the card's settings. If ▶ works but shows never play by themselves, your device is probably set to reduce motion or turn animations off, and Skyfolk respects that. The card's settings say so when it is the case. |
| No calendar for your country | Pick any other calendar in the card's settings. More are planned. |
| You want the shows without the sky | Switch off **Sky and weather** in the card's settings. |
| You want the sky without the shows | Switch the shows off in the card's settings. |

Still stuck? [Open an issue](https://github.com/basile-done/skyfolk/issues)
and say which Home Assistant version and which browser or device you use.

**Updating:** new versions appear under **Settings → Updates**. Install the
update, then reload the browser.

**Removing:** delete the Skyfolk cards from your dashboards, then open
Skyfolk in the Marketplace and select **⋮ → Uninstall**.
