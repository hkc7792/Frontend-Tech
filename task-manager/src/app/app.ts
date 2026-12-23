import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './models/task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html', // Use './app.component.html' if your file is named that
  styleUrl: './app.css', // Use './app.component.css' if your file is named that
})
export class App {
  private readonly STORAGE_KEY = 'angular_tasks';
  // Use 'export class AppComponent' if your file is app.component.ts
  // Holds the text the user types into the input box
  newTaskTitle = signal('');

  // Holds our list of tasks (starts with 2 sample tasks so you can test right away)
  tasks = signal<Task[]>(this.loadTasks());

  // Tracks which filter button is currently active
  filter = signal<'all' | 'active' | 'completed'>('all');

  // Automatically updates whenever tasks() OR filter() changes!
  filteredTasks = computed(() => {
    console.log('filter taks');
    const currentFilter = this.filter();
    const allTasks = this.tasks();

    if (currentFilter === 'active') {
      return allTasks.filter((task) => !task.completed);
    }

    if (currentFilter === 'completed') {
      return allTasks.filter((task) => task.completed);
    }

    return allTasks;
  });

  constructor() {
    // Runs automatically every time this.tasks() changes!
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks()));
    });
  }

  private loadTasks(): Task[] {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore invalid storage data and fall back to defaults
    }

    return [
      { id: 1, title: 'Learn Angular Signals', completed: true },
      { id: 2, title: 'Build Task Manager skeleton', completed: false },
    ];
  }

  // Adds a new task to the list
  addTask() {
    console.log('Adding new task:', this.newTaskTitle());
    const title = this.newTaskTitle().trim();
    if (!title) return; // Do nothing if input is blank

    const newTask: Task = {
      id: Date.now(), // Quick unique ID using current timestamp
      title: title,
      completed: false,
    };

    this.tasks.update((currentTasks) => [...currentTasks, newTask]);
    this.newTaskTitle.set(''); // Clear the input box
  }

  // Flips a task between completed (true) and active (false)
  toggleTask(id: number) {
    console.log(`Toggling task with ID: ${id}`);
    this.tasks.update((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }

  // Removes a task from the list
  deleteTask(id: number) {
    console.log(`Deleting task with ID: ${id}`);
    this.tasks.update((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }
}
