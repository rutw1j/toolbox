export function createFilePicker({
    accept = "",
    multiple = false,
    onChange = null
} = {}) {
    const container = document.createElement("div");
    container.classList.add("component-file-picker");

    const input = document.createElement("input");

    input.type = "file";
    input.accept = accept;
    input.multiple = multiple;

    input.addEventListener("change", () => {
        const files = Array.from(input.files);

        if (typeof onChange === "function") {
            onChange(multiple ? files : files[0] ?? null);
        }
    });

    container.appendChild(input);

    return container;
}