function deleteInTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

// Example usage:
// const todos = [
//   { id: 1, text: 'Learn JavaScript' },
//   { id: 2, text: 'Build a project' }
// ];
// const updated = deleteInTodo(todos, 1);
