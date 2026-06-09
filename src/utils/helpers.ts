import type {Task} from "../models/Task.ts";
import {TaskStatus} from "../models/Task.ts";


export const STATUS_LABELS: Record<TaskStatus, string> = {
    [TaskStatus.ToDo]: 'À faire',
    [TaskStatus.InProgress]: 'En cours',
    [TaskStatus.Done]: 'Terminé',
}

export function getStatusLabel(status: TaskStatus): string {
    return STATUS_LABELS[status];
}

export function getNextStatus(status: TaskStatus): TaskStatus | null {
    const progression: Record<TaskStatus, TaskStatus | null> = {
        [TaskStatus.ToDo]: TaskStatus.InProgress,
        [TaskStatus.InProgress]: TaskStatus.Done,
        [TaskStatus.Done]: null,
    }
    return progression[status];
}

export function countByStatus(tasks: Task[]): Record<TaskStatus, number> {
    return {
        [TaskStatus.ToDo]: tasks.filter(t => t.status === TaskStatus.ToDo).length,
        [TaskStatus.InProgress]: tasks.filter(t => t.status === TaskStatus.InProgress).length,
        [TaskStatus.Done]: tasks.filter(t => t.status === TaskStatus.Done).length,
    };
}

export function getCompletionRate(tasks: Task[]): number {
    if(tasks.length === 0) return 0;
    const donne = tasks.filter(t => t.status === TaskStatus.Done).length;
    return Math.round((donne / tasks.length) * 100);
}

export function truncate(text:string, maxLenght:number): string {
    if(text.length <= maxLenght) return text;
    return text.slice(0, maxLenght) + '...';
}

export function capitalize(text:string): string {
    if(!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
}

export function sortByStatus(tasks: Task[]): Task[] {
    const order: Record<TaskStatus, number> = {
        [TaskStatus.ToDo]: 0,
        [TaskStatus.InProgress]: 1,
        [TaskStatus.Done]: 2,
    };
    return [...tasks].sort((a, b) => order[a.status] - order[b.status]);
}

export function sortByName(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => a.name.localeCompare(b.name,'fr'));
}