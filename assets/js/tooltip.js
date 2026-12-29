/**
 * 	Adapted from https://github.com/laquazi/MC-Tooltip/
 */
(function () {

    const defaultConfig = {
        "data-offset-x": 12,
        "data-offset-y": 12
    };

    function createTooltip(text) {
        const tip = document.createElement('div');
        tip.innerHTML = text;
        tip.className = "mctooltip tooltip-bg";
        document.body.appendChild(tip);
        return tip;
    }

    function setupTooltip(element) {
        if (element.hasAttribute("data-listening")) return;
        const config = {};
        for (const key in defaultConfig) {
            const value = parseInt(element.getAttribute(key), 10);
            config[key] = Number.isNaN(value) ? defaultConfig[key] : value;
        }

        const tip = createTooltip(element.getAttribute("text"));

        function move(event) {
            tip.style.display = "block";

            let left = event.clientX + config["data-offset-x"];
            let top = event.clientY + config["data-offset-y"];

            if (left + tip.offsetWidth > window.innerWidth) {
                left = event.clientX - config["data-offset-x"] - tip.offsetWidth;
            }

            if (top + tip.offsetHeight > window.innerHeight) {
                top = event.clientY - config["data-offset-y"] - tip.offsetHeight;
            }

            tip.style.left = Math.max(0, left) + "px";
            tip.style.top = Math.max(0, top) + "px";
        }

        element.addEventListener("mouseenter", event => move(event));
        element.addEventListener("mousemove", event => move(event));
        element.addEventListener("mouseleave", () => {
            tip.style.display = "none";
        });
        element.setAttribute("data-listening", "true");
    }

    document.querySelectorAll(".tooltip[text]").forEach(e => setupTooltip(e));
})();