export async function fetchTasksFromAPI() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );

    const data = await response.json();

    // Promesa innecesaria a propósito 😈
    return new Promise((resolve) => {
        setTimeout(() => resolve(data), 1000);
    });
}