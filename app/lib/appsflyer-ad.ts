/** Keep campaign overrides ahead of the website's ordinary default ad name. */
export function getAppsFlyerAdParameters() {
  return {
    keys: ["utm_ad", "cub_ad"],
    defaultValue: "bestpregnancyapp_web_ad",
  };
}
