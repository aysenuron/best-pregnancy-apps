# Put the winning homepage live

## Push the winning page first

1. Commit and push the homepage changes to the production branch (`main`).
2. Open the [Vercel dashboard](https://vercel.com/dashboard) and select the project connected to `bestpregnancy.app`.
3. Click **Deployments** and wait until the new `main` deployment is **Ready** and marked **Production**.
4. Open [bestpregnancy.app](https://bestpregnancy.app/) and confirm that it shows the full-width photo with the headline “Best Pregnancy Apps in 2026”. Open [the old homepage URL with a sample campaign parameter](https://bestpregnancy.app/homepage?utm_source=check) and confirm that it ends at `/?utm_source=check`.

## Remove the old settings

1. In the same Vercel project, open **Settings → Environment Variables**.
2. Search for `LANDING_AB_TEST_ENABLED`. Open its **⋯** menu, choose **Delete**, and confirm. Repeat for `LANDING_AB_TEST_REDESIGN_PERCENTAGE`. If either variable has separate environment entries, delete each entry. If either was linked from the team, unlink it from this project.
3. Search for the two names again to verify that they are gone from the project.
4. Go back to **Deployments**. Find the same winning **Production** deployment, click **⋯ → Redeploy**, and confirm. Vercel applies the updated environment settings to this new deployment.
5. When it is **Ready**, check `/` and the campaign redirect again.

[Vercel’s environment variable guide](https://vercel.com/docs/environment-variables/managing-environment-variables)

## Track the homepage after the cutover

| What to measure | Google Analytics event |
| --- | --- |
| Homepage views | `page_view` for page path `/` |
| Download button or store badge impressions | `landing_cta_impression` |
| Download button or store badge clicks | `landing_cta_click` |

Both button events still send `link_id`. Use the new event names and clear any variant filter when building a report for traffic after the cutover. The old experiment events remain available for historical reporting.

AppsFlyer uses `bestpregnancyapp_web_ad` by default. Links with `utm_ad` or `cub_ad` still use those campaign values.
