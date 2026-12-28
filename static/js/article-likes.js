(function () {
    "use strict";

    var API = "https://abacus.jasoncameron.dev";
    var NAMESPACE = "cy1218-github-io-likes";

    function storageGet(key) {
        try {
            return window.localStorage.getItem(key);
        } catch (e) {
            return null;
        }
    }

    function storageSet(key, value) {
        try {
            window.localStorage.setItem(key, value);
        } catch (e) {
            /* ignore */
        }
    }

    function setCount(button, value) {
        var el = button.querySelector(".like-count");
        if (!el) return;
        el.textContent = value === null || value === undefined ? "--" : String(value);
    }

    function setLiked(button, liked) {
        button.classList.toggle("liked", liked);
        button.setAttribute("aria-pressed", liked ? "true" : "false");
        button.disabled = liked;
    }

    function initButton(button) {
        var key = button.getAttribute("data-key");
        if (!key) return;

        var likedKey = "liked:" + NAMESPACE + ":" + key;
        var getUrl = API + "/get/" + NAMESPACE + "/" + encodeURIComponent(key);
        var hitUrl = API + "/hit/" + NAMESPACE + "/" + encodeURIComponent(key);

        // 读取当前点赞数；key 不存在（404）视为 0
        fetch(getUrl)
            .then(function (res) {
                return res.ok ? res.json() : null;
            })
            .then(function (data) {
                if (data && typeof data.value === "number") {
                    setCount(button, data.value);
                } else {
                    setCount(button, 0);
                }
            })
            .catch(function () {
                setCount(button, null);
            });

        if (storageGet(likedKey) === "1") {
            setLiked(button, true);
        }

        button.addEventListener("click", function () {
            if (button.disabled || button.classList.contains("liked")) return;
            button.disabled = true;

            fetch(hitUrl)
                .then(function (res) {
                    if (!res.ok) throw new Error("HTTP " + res.status);
                    return res.json();
                })
                .then(function (data) {
                    if (data && typeof data.value === "number") {
                        setCount(button, data.value);
                    }
                    storageSet(likedKey, "1");
                    setLiked(button, true);
                })
                .catch(function () {
                    button.disabled = false;
                    button.classList.add("like-error");
                    window.setTimeout(function () {
                        button.classList.remove("like-error");
                    }, 600);
                });
        });
    }

    document.querySelectorAll(".like-button").forEach(initButton);
})();
