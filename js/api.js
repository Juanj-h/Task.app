export async function fetchTasksFromAPI() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );

    const data = await response.json();

    
    return new Promise((resolve) => {
        setTimeout(() => resolve(data), 1000);
    });
}