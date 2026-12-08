
document.getElementById("lostForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const item = {
        item_name: document.getElementById("item_name").value.trim(),
        description: document.getElementById("description").value.trim(),
        category: document.getElementById("category").value,
        location: document.getElementById("location").value.trim(),
        found_date: document.getElementById("found_date").value
    };

    try {
        const response = await fetch("/api/found-items", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(item)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to save item");
        }

        alert("Found item reported successfully!");

        document.getElementById("lostForm").reset();

    } catch (error) {
        alert("Error: " + error.message);
        console.error(error);
    }
});
