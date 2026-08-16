export function createCard({
    content = null,
    className = ""
} = {}) {
    const card = document.createElement("div");

    card.classList.add("component-card");

    if (className) {
        card.classList.add(className);
    }

    if (content instanceof Node) {
        card.appendChild(content);
    }

    return card;
}