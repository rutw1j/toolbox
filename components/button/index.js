export function createButton({
    text = "",
    variant = "primary",
    type = "button",
    onClick = null,
    disabled = false
} = {}) {

    const button = document.createElement("button");

    button.type = type;
    button.textContent = text;

    button.classList.add(
        "component-button",
        `component-button--${variant}`
    );

    button.disabled = disabled;

    if (typeof onClick === "function") {
        button.addEventListener("click", onClick);
    }

    return button;
}