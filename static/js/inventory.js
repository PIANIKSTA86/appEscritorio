document.addEventListener('DOMContentLoaded', () => {
    const lineForm = document.getElementById('add-line-form');
    const groupForm = document.getElementById('add-group-form');
    const linesList = document.getElementById('lines-list');
    const groupsList = document.getElementById('groups-list');
    const lineSelect = document.getElementById('line-select');

    // Fetch and display inventory lines
    const fetchLines = async () => {
        const response = await fetch('/inventory/lines');
        const lines = await response.json();
        linesList.innerHTML = '';
        lineSelect.innerHTML = '';
        lines.forEach(line => {
            const lineItem = document.createElement('div');
            lineItem.textContent = `${line.name} - ${line.description}`;
            linesList.appendChild(lineItem);

            const option = document.createElement('option');
            option.value = line.id;
            option.textContent = line.name;
            lineSelect.appendChild(option);
        });
    };

    // Fetch and display inventory groups
    const fetchGroups = async () => {
        const response = await fetch('/inventory/groups');
        const groups = await response.json();
        groupsList.innerHTML = '';
        groups.forEach(group => {
            const groupItem = document.createElement('div');
            groupItem.textContent = `${group.name} - ${group.description}`;
            groupsList.appendChild(groupItem);
        });
    };

    // Add new inventory line
    lineForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('line-name').value;
        const description = document.getElementById('line-description').value;
        await fetch('/inventory/lines', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, description })
        });
        fetchLines();
    });

    // Add new inventory group
    groupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('group-name').value;
        const description = document.getElementById('group-description').value;
        const lineId = document.getElementById('line-select').value;
        await fetch('/inventory/groups', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, description, line_id: lineId })
        });
        fetchGroups();
    });

    // Add functionality to manage inventory groups and lines
    function addInventoryGroup(groupName) {
        // Logic to add a new inventory group
        console.log(`Adding inventory group: ${groupName}`);
        // ...additional logic...
    }

    function addInventoryLine(lineName, groupId) {
        // Logic to add a new inventory line under a specific group
        console.log(`Adding inventory line: ${lineName} to group ID: ${groupId}`);
        // ...additional logic...
    }

    function deleteInventoryGroup(groupId) {
        // Logic to delete an inventory group
        console.log(`Deleting inventory group with ID: ${groupId}`);
        // ...additional logic...
    }

    function deleteInventoryLine(lineId) {
        // Logic to delete an inventory line
        console.log(`Deleting inventory line with ID: ${lineId}`);
        // ...additional logic...
    }

    function listInventoryGroups() {
        // Logic to list all inventory groups
        console.log('Listing all inventory groups');
        // ...additional logic...
    }

    function listInventoryLines(groupId) {
        // Logic to list all inventory lines under a specific group
        console.log(`Listing all inventory lines for group ID: ${groupId}`);
        // ...additional logic...
    }

    // Initial fetch
    fetchLines();
    fetchGroups();
});
