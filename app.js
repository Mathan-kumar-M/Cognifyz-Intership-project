const itemList = document.getElementById('itemList');
const addForm = document.getElementById('addForm');
const itemNameInput = document.getElementById('itemName');

let currentItems = [];
let editingId = null;

// Fetch and display ALL items
async function fetchItems() {
    try {
        const res = await fetch('/api/items');
        currentItems = await res.json();
        renderItems(currentItems);
    } catch (err) {
        console.error('Error fetching data:', err);
        itemList.innerHTML = '<li class="list-group-item text-danger">Failed to load items.</li>';
    }
}

// Render items into the DOM
function renderItems(items) {
    itemList.innerHTML = '';
    if (items.length === 0) {
        itemList.innerHTML = '<li class="list-group-item">No items found.</li>';
        return;
    }
    
    items.forEach(item => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `
            <span>${item.name} <small class="text-muted">(ID: ${item.id})</small></span>
            <div>
                <button class="btn btn-sm btn-warning me-1" onclick="updateItem(${item.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteItem(${item.id})">Delete</button>
            </div>
        `;
        itemList.appendChild(li);
    });
}

// Create or Update item
addForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = itemNameInput.value.trim();
    if (!name) return;

    try {
        if (editingId) {
            await fetch(`/api/items/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name })
            });
            editingId = null;
            document.querySelector('#addForm button[type="submit"]').textContent = 'Add Item';
        } else {
            await fetch('/api/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name })
            });
        }
        itemNameInput.value = '';
        fetchItems(); // Refresh the list
    } catch (err) {
        console.error(err);
    }
});

// Update item
function updateItem(id) {
    const item = currentItems.find(i => i.id === id);
    if (!item) return;
    
    editingId = id;
    itemNameInput.value = item.name;
    document.querySelector('#addForm button[type="submit"]').textContent = 'Update Item';
}

// Delete item
async function deleteItem(id) {
    // Skipping confirm() to prevent blocking in IDE previews
    try {
        await fetch(`/api/items/${id}`, { method: 'DELETE' });
        fetchItems(); // Refresh
    } catch (err) {
        console.error(err);
    }
}

// Initial fetch on load
fetchItems();
