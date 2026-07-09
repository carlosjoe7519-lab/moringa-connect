import './style.css'
import { feeds } from "./data";
import { feedUIComponent } from './feed';

const main = document.querySelector("main");

// How do we render our feeds dynamically using the data and 
// feedUIComponent function. Iterate through data

main.innerHTML = feeds.map(feedUIComponent).join("");

document.querySelectorAll(".like-button").forEach((button) => {
  button.addEventListener("click", (evnt) => {
    const feedId = Number(button.getAttribute("data-feedid"));
    const feed = feeds.find((f) => f.id === feedId);
    const icon = button.querySelector("i");

    if (feed.liked) {
      feed.likes -= 1;
      feed.liked = false;
      icon.classList.remove("text-red-600");
    } else {
      feed.likes += 1;
      feed.liked = true;
      icon.classList.add("text-red-600");
    }

    button.querySelector(".num-likes").textContent = feed.likes;
  });
});
function attachListeners(){
document.querySelectorAll(".add-comment-btn").forEach(button => {
    button.addEventListener("click", () => {
        const feedId = Number(button.getAttribute("data-feedid"));
        const feed = feeds.find(f => f.id === feedId);
        const input = document.querySelector(`.comment-input[data-feedid="${feedId}"]`,);
        const message = input.value.trim();

        if (message === "") return;

        feed.comments.push({ user: "You", message });
        input.value = "";

        // simplest re-render: redraw everything
        main.innerHTML = feeds.map(feedUIComponent).join("");
        attachListeners(); // re-attach since innerHTML wiped old buttons/listeners
    });
});
} 

attachListeners();
