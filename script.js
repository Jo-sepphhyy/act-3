let tasks = [];
let taskId = 1;

function renderTasks(filter = '') {
  ['todo', 'progress', 'done'].forEach((state) => {
    const list = document.getElementById(state + '-list');
    list.innerHTML = '';

    tasks
      .filter((t) => t.status === state && t.text.toLowerCase().includes(filter.toLowerCase()))
      .forEach((task) => {
        const div = document.createElement('div');
       
        div.setAttribute('draggable', true);
        div.dataset.id = task.id;

        if (task.editing) {
          const input = document.createElement('input');
          input.type = 'text';
          input.value = task.text;
          input.addEventListener('blur', function () {
            task.text = this.value.trim() || task.text; // don't allow empty tasks
            task.editing = false;
            renderTasks(document.getElementById('searchTask').value);
          });
          input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
              input.blur();
            }
          });
          div.appendChild(input);
          setTimeout(() => input.focus(), 10);
        } else {
          div.textContent = task.text + ' (' + task.priority + ')';
          div.addEventListener('dblclick', function () {
            task.editing = true;
            renderTasks(document.getElementById('searchTask').value);
          });
        }

        const btn = document.createElement('button');
        btn.textContent = '✕';
        btn.onclick = function (e) {
          tasks = tasks.filter((t) => t.id !== task.id);
          renderTasks(document.getElementById('searchTask').value);
          e.stopPropagation();
        };
        div.appendChild(btn);

        // Drag start
        div.addEventListener('dragstart', function (e) {
          e.dataTransfer.setData('taskId', task.id);
        });

        list.appendChild(div);
      });
  });
}

// Setup drop zones & dragover
['todo', 'progress', 'done'].forEach((state) => {
  const el = document.getElementById(state + '-list');
  el.addEventListener('dragover', function (e) {
    e.preventDefault();
  });
  el.addEventListener('drop', function (e) {
    const id = parseInt(e.dataTransfer.getData('taskId'));
    const t = tasks.find((x) => x.id === id);
    if (t) {
      t.status = state;
      renderTasks(document.getElementById('searchTask').value);
    }
    e.preventDefault();
  });
});

// Add button click event
document.getElementById('addBtn').onclick = function () {
  const input = document.getElementById('newTask');
  const text = input.value.trim();
  if (!text) {
    alert('Please enter a task');
    return;
  }
  const prio = document.getElementById('priority').value;
  tasks.push({ id: taskId++, text: text, priority: prio, status: 'todo', editing: false });
  input.value = '';
  renderTasks(document.getElementById('searchTask').value);
};

// Search input filter
document.getElementById('searchTask').oninput = function () {
  renderTasks(this.value);
};

// Clear button event
document.getElementById('clearBtn').onclick = function () {
  document.getElementById('newTask').value = '';
  document.getElementById('searchTask').value = '';
  renderTasks('');
};

// Sample starting tasks
tasks = [
  { id: taskId++, text: 'Complete project proposal', priority: 'Medium', status: 'todo', editing: false },
  { id: taskId++, text: 'Review code changes', priority: 'Low', status: 'todo', editing: false },
  { id: taskId++, text: 'Organize team meeting', priority: 'Low', status: 'todo', editing: false },
  { id: taskId++, text: 'Update documentation', priority: 'Medium', status: 'progress', editing: false },
  { id: taskId++, text: 'Fix critical bug', priority: 'High', status: 'done', editing: false },
];

renderTasks();