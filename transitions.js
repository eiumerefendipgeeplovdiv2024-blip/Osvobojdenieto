```javascript
const ArchiveTransitions = (() => {
  function triggerEffect(effectName) {
    const map = {
      blade: document.getElementById("fxBlade"),
      parchment: document.getElementById("fxParchment"),
      blot: document.getElementById("fxBlot"),
      smoke: document.getElementById("fxSmoke"),
      volley: document.getElementById("fxVolley"),
      seal: document.getElementById("fxSeal"),
      embers: document.getElementById("fxEmbers")
    };

    const el = map[effectName];
    if (el) {
      el.classList.remove("play");
      void el.offsetWidth;
      el.classList.add("play");
    }

    if (effectName === "sword-drop") {
      const shipkaCard = document.getElementById("shipkaCard");
      if (shipkaCard) {
        shipkaCard.classList.remove("card-recoil");
        void shipkaCard.offsetWidth;
        shipkaCard.classList.add("card-recoil");
      }
    }
  }

  return { triggerEffect };
})();
```[cite: 5]
