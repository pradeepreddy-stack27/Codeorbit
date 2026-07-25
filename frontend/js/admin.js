const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");

let allMessages = [];

// =======================
// Load Messages
// =======================
async function loadMessages() {
    try {
        const response = await fetch("http://localhost:5000/messages");

        if (!response.ok) {
            throw new Error("Failed to fetch messages");
        }

        allMessages = await response.json();

        updateCards();
        displayMessages(allMessages);

    } catch (error) {
        console.error(error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="color:red;text-align:center;">
                    Failed to load messages.
                </td>
            </tr>
        `;
    }
}

// =======================
// Dashboard Cards
// =======================
function updateCards() {

    const totalElement = document.getElementById("totalMessages");
    const todayElement = document.getElementById("todayMessages");

    if (!totalElement || !todayElement) return;

    totalElement.textContent = allMessages.length;

    const today = new Date().toLocaleDateString();

    const todayCount = allMessages.filter(msg =>
        msg.date.includes(today)
    ).length;

    todayElement.textContent = todayCount;
}

// =======================
// Display Table
// =======================
function displayMessages(messages) {

    tableBody.innerHTML = "";

    if (messages.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No messages found.
                </td>
            </tr>
        `;

        return;
    }

    messages.forEach(msg => {

        tableBody.innerHTML += `
            <tr>
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td>${msg.phone}</td>
                <td>${msg.message}</td>
                <td>${msg.date}</td>
                <td>
                    <button class="delete-btn"
                        onclick="deleteMessage(${msg.id})">
                        🗑 Delete
                    </button>
                </td>
            </tr>
        `;

    });

}

// =======================
// Search
// =======================
if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const keyword = searchInput.value.toLowerCase();

        const filtered = allMessages.filter(msg =>

            msg.name.toLowerCase().includes(keyword) ||
            msg.email.toLowerCase().includes(keyword) ||
            msg.phone.toLowerCase().includes(keyword) ||
            msg.message.toLowerCase().includes(keyword)

        );

        displayMessages(filtered);

    });

}

// =======================
// Delete Message
// =======================
async function deleteMessage(id) {

    if (!confirm("Delete this message?")) return;

    try {

        const response = await fetch(`http://localhost:5000/messages/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        alert(result.message);

        loadMessages();

    } catch (error) {

        console.error(error);
        alert("Failed to delete message.");

    }

}

// =======================
// Start
// =======================
loadMessages();