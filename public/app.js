const apiUrl = '/api/todos';
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const loading = document.getElementById('loading');
const errorBox = document.getElementById('error');
const deleteAllButton = document.getElementById('delete-all');
const submitButton = document.getElementById('submit-btn');
const cancelEditButton = document.getElementById('cancel-edit');

let editingTodoId = null;

const showError = (message) => {
  errorBox.textContent = message;
  setTimeout(() => {
    errorBox.textContent = '';
  }, 3000);
};

const setEditing = (todo) => {
  editingTodoId = todo._id;
  todoInput.value = todo.text;
  submitButton.textContent = 'Save';
  cancelEditButton.classList.remove('hidden');
  todoInput.focus();
};

const resetForm = () => {
  editingTodoId = null;
  todoInput.value = '';
  submitButton.textContent = 'Add';
  cancelEditButton.classList.add('hidden');
};

const fetchTodos = async () => {
  try {
    loading.style.display = 'block';
    const response = await fetch(apiUrl);
    const todos = await response.json();
    renderTodos(todos);
    deleteAllButton.disabled = todos.length === 0;
  } catch (err) {
    showError('Could not load todos');
  } finally {
    loading.style.display = 'none';
  }
};

const renderTodos = (todos) => {
  todoList.innerHTML = '';
  if (todos.length === 0) {
    todoList.innerHTML = '<li class="empty">No todos yet.</li>';
    return;
  }

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = todo.completed ? 'todo completed' : 'todo';

    const text = document.createElement('span');
    text.textContent = todo.text;
    text.addEventListener('click', () => toggleTodo(todo._id, !todo.completed));

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.className = 'secondary-button small';
    editButton.addEventListener('click', () => setEditing(todo));

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteTodo(todo._id));

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    item.appendChild(text);
    item.appendChild(actions);
    todoList.appendChild(item);
  });
};

const addTodo = async (text) => {
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) {
      throw new Error('Failed to add todo');
    }
    resetForm();
    await fetchTodos();
  } catch (err) {
    showError(err.message);
  }
};

const updateTodoText = async (id, text) => {
  try {
    const response = await fetch(`${apiUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    if (!response.ok) {
      throw new Error('Could not update todo');
    }
    resetForm();
    await fetchTodos();
  } catch (err) {
    showError(err.message);
  }
};

const toggleTodo = async (id, completed) => {
  try {
    const response = await fetch(`${apiUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed }),
    });
    if (!response.ok) {
      throw new Error('Could not update todo');
    }
    await fetchTodos();
  } catch (err) {
    showError(err.message);
  }
};

const deleteTodo = async (id) => {
  try {
    const response = await fetch(`${apiUrl}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Could not delete todo');
    }
    await fetchTodos();
  } catch (err) {
    showError(err.message);
  }
};

const deleteAllTodos = async () => {
  const result = await Swal.fire({
    title: 'Delete all todos?',
    text: 'This action cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete all',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#dc2626',
  });

  if (!result.isConfirmed) {
    return;
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Could not delete all todos');
    }
    resetForm();
    await fetchTodos();
    await Swal.fire({
      title: 'Deleted',
      text: 'All todos were removed.',
      icon: 'success',
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (err) {
    showError(err.message);
  }
};

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  if (editingTodoId) {
    updateTodoText(editingTodoId, text);
  } else {
    addTodo(text);
  }
});

cancelEditButton.addEventListener('click', resetForm);
deleteAllButton.addEventListener('click', deleteAllTodos);

fetchTodos();
