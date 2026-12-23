# Frontend Practice

This repository is where I practice frontend development, explore web technologies, and build projects as I learn.

## What I'm Practicing

- Building page layouts with HTML and CSS
- Adding interactivity with JavaScript
- Creating responsive designs for different screen sizes
- Improving accessibility, usability, and visual design
- Learning new frontend tools and techniques through hands-on projects

## Projects

Each project or exercise in this repository is an opportunity to try something new and strengthen my frontend skills. The code and approaches may change as I learn and improve.

## Goals

- Practice regularly by building real, small-scale interfaces
- Write clear, maintainable code
- Experiment with different design ideas and frontend techniques
- Track my progress and keep learning

## App Execution Order

Execution Order When the App Starts
Class properties initialize (top to bottom):

STORAGE_KEY is set to 'angular_tasks'.

newTaskTitle is set to ''.

tasks = signal<Task[]>(this.loadTasks()) executes immediately—calling this.loadTasks() to grab any saved tasks from localStorage (or return the 2 default tasks) and putting them inside the tasks signal.

filter is set to 'all'.

filteredTasks is created.

constructor() runs:

Angular registers the effect(), which immediately runs once and writes the initial tasks() value back into localStorage.

HTML template renders:

Angular draws your task list on screen using the loaded tasks.
