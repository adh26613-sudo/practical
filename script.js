const TODO_STORAGE_KEY = 'practical-todo-items';
let todos = [];

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');
const clearCompletedButton = document.getElementById('clear-completed');

function loadTodos() {
  const saved = localStorage.getItem(TODO_STORAGE_KEY);
  todos = saved ? JSON.parse(saved) : [];
}

function saveTodos() {
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = '';
  if (todos.length === 0) {
    todoList.innerHTML = '<li class="todo-item"><span>No tasks yet. Add one above!</span></li>';
  } else {
    todos.forEach(todo => {
      const item = document.createElement('li');
      item.className = `todo-item${todo.completed ? ' completed' : ''}`;

      const labelGroup = document.createElement('div');
      labelGroup.className = 'label-group';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = todo.completed;
      checkbox.addEventListener('change', () => toggleTodo(todo.id));

      const label = document.createElement('label');
      label.textContent = todo.text;
      label.htmlFor = `todo-${todo.id}`;

      checkbox.id = `todo-${todo.id}`;
      label.setAttribute('for', checkbox.id);

      labelGroup.appendChild(checkbox);
      labelGroup.appendChild(label);

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.textContent = '✕';
      deleteButton.setAttribute('aria-label', `Delete ${todo.text}`);
      deleteButton.addEventListener('click', () => removeTodo(todo.id));

      item.appendChild(labelGroup);
      item.appendChild(deleteButton);
      todoList.appendChild(item);
    });
  }

  const activeCount = todos.filter(todo => !todo.completed).length;
  todoCount.textContent = `${activeCount} active ${activeCount === 1 ? 'task' : 'tasks'}`;
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  todos.unshift({
    id: Date.now(),
    text: trimmed,
    completed: false
  });

  saveTodos();
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
  saveTodos();
  renderTodos();
}

function removeTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  saveTodos();
  renderTodos();
}

todoForm.addEventListener('submit', event => {
  event.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = '';
  todoInput.focus();
});

clearCompletedButton.addEventListener('click', clearCompleted);

loadTodos();
renderTodos();
