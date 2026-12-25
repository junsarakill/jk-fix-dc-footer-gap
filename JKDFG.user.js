// ==UserScript==
// @name         DC Footer Gap Fix
// @namespace    http://tampermonkey.net/
// @version      1.1
// @match        *://gall.dcinside.com/*
// @author       JKAKK
// @grant        none
// @updateURL    https://raw.githubusercontent.com/junsarakill/jk-fix-dc-footer-gap/main/JKDFG.user.js
// @downloadURL  https://raw.githubusercontent.com/junsarakill/jk-fix-dc-footer-gap/main/JKDFG.user.js
// @noframes
// @run-at       document-idle
// ==/UserScript==

(function ()
{
    const style = document.createElement("style");
    style.textContent = `
        .stickyunit_rail
        {
            display: none !important;
            height: 0 !important;
            min-height: 0 !important;
            max-height: 0 !important;
            pointer-events: none !important;
        }
    `;

    const hideRails = () => {
        for (const el of document.querySelectorAll(".stickyunit_rail"))
        {
            el.style.setProperty("display", "none", "important");
            el.style.setProperty("height", "0px", "important");
        }
    };

    const observer = new MutationObserver(hideRails);

    function beginPlay()
    {
        (document.head || document.documentElement).appendChild(style);
        
        hideRails();
        
        observer.observe(document.body || document.documentElement, {
            childList: true,
            subtree: true
        });
    }



    beginPlay();
})();
// ==/UserScript==
