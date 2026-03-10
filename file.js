let todo = [
  {
    name: "todoTask",
  },
];
let i = 0;
do {
  console.log(todo[i].name);
  i++;
} while (i < todo.length && todo[i] !== undefined && todo[i].name !== undefined);



class TodoApp {
  constructor() {
    this.todos = [];
    this.id = 0;
  }

  addTodo(task) {
    this.todos.push({
      id: this.id++,
      task: task,
      completed: false,
      createdAt: new Date()
    });
    console.log(`✓ Added: "${task}"`);
  }
}