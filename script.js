document.getElementById('addRowBtn').addEventListener('click', function() {
    const table = document.querySelector('.student-table tbody');
    const rowCount = table.rows.length + 1;
    
    const newRow = table.insertRow();
    newRow.innerHTML = `
        <td>${rowCount}</td>
        <td contenteditable="true">New Student</td>
        <td contenteditable="true">Course Name</td>
        <td contenteditable="true">ID${String(rowCount).padStart(3, '0')}</td>
        <td contenteditable="true">2025</td>
        <td class="actions">
            <button class="edit-btn"><i class="fas fa-edit"></i></button>
            <button class="delete-btn"><i class="fas fa-trash"></i></button>
        </td>
    `;
    
    // Raqamni yangilash
    updateRowNumbers();
});

// Oʻchirish tugmasi
document.addEventListener('click', function(e) {
    if (e.target.closest('.delete-btn')) {
        if (confirm('Are you sure you want to delete this student?')) {
            e.target.closest('tr').remove();
            updateRowNumbers();
        }
    }
});

function updateRowNumbers() {
    const rows = document.querySelectorAll('.student-table tbody tr');
    rows.forEach((row, index) => {
        row.cells[0].textContent = index + 1;
    });
}