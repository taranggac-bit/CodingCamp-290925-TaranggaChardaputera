document.addEventListener('DOMContentLoaded', () => {
    // Seleksi elemen DOM
    const todoForm = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const filterInput = document.getElementById('filter-input');
    const deleteAllBtn = document.getElementById('delete-all-btn');

    // Cek localStorage untuk data yang sudah ada
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Fungsi untuk menyimpan todos ke localStorage
    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    // Fungsi untuk merender (menampilkan) daftar tugas
    const renderTodos = (filteredTodos = todos) => {
        todoList.innerHTML = ''; // Kosongkan list sebelum merender ulang
        if (filteredTodos.length === 0) {
            todoList.innerHTML = '<li>Tidak ada tugas ditemukan.</li>';
            return;
        }

        filteredTodos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="task-content">
                    <span>${todo.task}</span>
                    <span class="task-date">Batas Waktu: ${todo.date}</span>
                </div>
                <button class="delete-item-btn" data-index="${index}">×</button>
            `;
            todoList.appendChild(li);
        });
    };

    // Event listener untuk menambah tugas baru
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah form dari auto-refresh

        const newTask = taskInput.value.trim();
        const newDate = dateInput.value;

        // Validasi input: pastikan tidak kosong
        if (newTask === '' || newDate === '') {
            alert('Harap isi tugas dan tanggal!');
            return;
        }

        // Tambahkan tugas baru ke array todos
        todos.push({ task: newTask, date: newDate });
        saveTodos();
        renderTodos();

        // Kosongkan input form
        taskInput.value = '';
        dateInput.value = '';
    });

    // Event listener untuk menghapus satu tugas (event delegation)
    todoList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-item-btn')) {
            const index = e.target.getAttribute('data-index');
            todos.splice(index, 1); // Hapus 1 elemen pada index yang dipilih
            saveTodos();
            renderTodos();
        }
    });

    // Event listener untuk menghapus semua tugas
    deleteAllBtn.addEventListener('click', () => {
        if (confirm('Apakah kamu yakin ingin menghapus semua tugas?')) {
            todos = [];
            saveTodos();
            renderTodos();
        }
    });

    // Event listener untuk memfilter tugas
    filterInput.addEventListener('keyup', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredTodos = todos.filter(todo =>
            todo.task.toLowerCase().includes(searchTerm)
        );
        renderTodos(filteredTodos);
    });

    // Render tugas saat halaman pertama kali dimuat
    renderTodos();
});