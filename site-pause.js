/* Temporary full-site pause for hand-made.kr — white blank only.
 * Flip off: remove this script from pages + set SITE_PAUSED=false in sw.js, then redeploy. */
(function () {
  "use strict";
  var html =
    "<!DOCTYPE html><html lang=\"ko\"><head>" +
    "<meta charset=\"utf-8\">" +
    "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
    "<meta name=\"robots\" content=\"noindex,nofollow,noarchive\">" +
    "<meta http-equiv=\"Cache-Control\" content=\"no-cache, no-store, must-revalidate\">" +
    "<title></title>" +
    "<style>html,body{margin:0;padding:0;background:#fff!important;min-height:100%;height:100%}</style>" +
    "</head><body></body></html>";
  try {
    document.open();
    document.write(html);
    document.close();
  } catch (e1) {
    try {
      if (document.documentElement) {
        document.documentElement.style.cssText = "background:#fff!important";
      }
      if (document.body) {
        document.body.style.cssText = "margin:0;background:#fff!important;min-height:100vh";
        document.body.innerHTML = "";
      }
    } catch (e2) {}
  }
})();
