export function createInput({
    type = "text",
    placeholder = "",
    value = "",
    name = "",
    id = "",
    autocomplete = "off",
    disabled = false,
    onInput = null
} = {}) {
    const input = document.createElement("input");

    input.classList.add("component-input");

    input.type = type;
    input.placeholder = placeholder;
    input.value = value;
    input.autocomplete = autocomplete;
    input.disabled = disabled;

    if (name) {
        input.name = name;
    }

    if (id) {
        input.id = id;
    }

    if (typeof onInput === "function") {
        input.addEventListener("input", () => {
            onInput(input.value, input);
        });
    }

    return input;
}