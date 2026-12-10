
const actions = {
    "send-contact": function (event) {
        event.preventDefault();

        const form = event.target;
        const name = form.elements.namedItem("namn").value;
        const phone = form.elements.namedItem("Telefon").value;
        const email = form.elements.namedItem("Email").value;

        const message = document.querySelector(
            '[data-js-target="contact-info"]'
        );

        message.textContent =
            `Tack ${name}! Dina kontaktuppgifter har registrerats.`;

        console.log("Kontaktuppgifter:", {
            name: name,
            phone: phone,
            email: email
        });
    }
};

// Gemensam event listener för formulärets actions
document.addEventListener("submit", function (event) {
    const submitter = event.submitter;

    if (!submitter) {
        return;
    }

    const actionName = submitter.dataset.jsAction;
    const action = actions[actionName];

    if (typeof action === "function") {
        action(event);
    }
});



// claude's script för texten i headern och footern som är scrabmled
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*";

function scramble(text) {
  return [...text]
    .map(char => (char === " " ? " " : CHARS[Math.floor(Math.random() * CHARS.length)]))
    .join("");
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion) {
  document.querySelectorAll(".navigation__link").forEach(link => {
    const realText = link.textContent.trim();
    let timer;

    link.setAttribute("aria-label", realText); // screen readers always get the real text

    function play() {
      clearInterval(timer);
      let i = 0;
      timer = setInterval(() => {
        link.textContent = realText.slice(0, i) + scramble(realText.slice(i));
        i++;
        if (i > realText.length) clearInterval(timer);
      }, 45);
    }

    function reset() {
      clearInterval(timer);
      link.textContent = realText;
    }

    link.addEventListener("mouseenter", play);
    link.addEventListener("focus", play);      // keyboard users who press Tab
    link.addEventListener("mouseleave", reset);
    link.addEventListener("blur", reset);
  });
}
// för footrn
if (!reducedMotion) {
    document.querySelectorAll(".site-footer__link").forEach(link => {
      const realText = link.textContent.trim();
      let timer;
  
      link.setAttribute("aria-label", realText); // screen readers always get the real text
  
      function play() {
        clearInterval(timer);
        let i = 0;
        timer = setInterval(() => {
          link.textContent = realText.slice(0, i) + scramble(realText.slice(i));
          i++;
          if (i > realText.length) clearInterval(timer);
        }, 45);
      }
  
      function reset() {
        clearInterval(timer);
        link.textContent = realText;
      }
  
      link.addEventListener("mouseenter", play);
      link.addEventListener("focus", play);      // keyboard users who press Tab
      link.addEventListener("mouseleave", reset);
      link.addEventListener("blur", reset);
    });
  }