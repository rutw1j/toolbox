export function createStatus({
    message = "",
    type = "default"
} = {}) {
    const status = document.createElement("p");

    status.classList.add(
        "component-status",
        `component-status--${type}`
    );

    status.textContent = message;
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    return {
        element: status,

        setMessage(message, newType = "default") {
            status.textContent = message;

            status.className = "component-status";
            status.classList.add(
                `component-status--${newType}`
            );
        }
    };
}