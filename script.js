// Ambil Elemen dari Html
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

// Siapkan Variable
let tasks = ["Example"];

// Render Tugas
function renderTasks() {
    taskList.innerHTML = ''; // Kosongkan daftar tugas sebelum merender ulang

    // Loop setiap item dalam array tasks
    tasks.forEach((task, index) => {
        // Buat elemen list item
        const li = document.createElement('li');
        li.textContent = task;

        // Buat tombol hapus
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Hapus';
        deleteBtn.classList.add('delete-button');

        deleteBtn.addEventListener('click', () => {
            deleteTask(index);
        });

        // Masukkan Tombol hapus ke dalam <li>
        li.appendChild(deleteBtn);

        // Masukkan <li> ke dalam <ul>
        taskList.appendChild(li);
    });
}

// Tambah Tugas
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Tugas tidak boleh kosong!');
    }else {
        tasks.push(taskText);
        renderTasks();
        taskInput.value = ''; // Kosongkan input setelah menambah tugas
    }
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

renderTasks();