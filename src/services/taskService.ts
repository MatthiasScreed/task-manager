import type { Task } from "../models/Task.ts"
import { TaskStatus } from "../models/Task.ts";

const STORAGE_KEY = 'tasks';

function LoadTasks(): Task[] {
    const data =localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveTasks(tasks:Task[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

let tasks: Task[] = LoadTasks();
let nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

export function addTask(name:string, description: string, categoryId: number | null = null): Task {
    const newTask: Task = {
        id: nextId++,
        name,
        description,
        status: TaskStatus.ToDo,
        categoryId,
    };
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
}

export function getAllTasks(): Task[] {
    return [...tasks];
}

// Filtrer par catégorie
export function filterTasksByCategory(categoryId: number): Task[] {
    return tasks.filter(task => task.categoryId === categoryId);
}

export function filterTasks(filters: {
    status?: TaskStatus;
    categoryId?: number;
}): Task[] {
    return tasks.filter(task => {
        const matchesStatus = filters.status ? task.status === filters.status : true;
        const matchesCategory = filters.categoryId !== undefined
        ? task.categoryId === filters.categoryId
            : true;
        return matchesStatus && matchesCategory;
    });
}

export function updateTaskStatus(id: number, newStatus: TaskStatus): Task | null {
    const task = tasks.find((task) => task.id === id);
    if(!task) return null;
    task.status = newStatus;
    saveTasks(tasks);
    return task;
}

export function deleteTask(id: number): boolean {
    const initialLength = tasks.length;
    tasks = tasks.filter((task) => task.id !== id);
   if (tasks.length < initialLength) {
       saveTasks(tasks);
       return true;
   }
   return false;
}