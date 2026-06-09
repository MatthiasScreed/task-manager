import {useState} from 'react';
import type {Task} from '../models/Task.ts';
import {TaskStatus} from '../models/Task.ts';
import {getAllCategories} from "../services/CategoryService.ts";
import {deleteTask, updateTaskStatus} from "../services/taskService.ts";
import { sortByStatus } from '../utils/helpers.ts';
import TaskItem from './TaskItem.tsx';


interface TaskListProps {
    tasks: Task[];
    onTasksChange: () => void;
}

export default function TaskList({tasks, onTasksChange}: TaskListProps) {

    const[statusFilter, setStatusFilter] = useState<TaskStatus | undefined>( undefined);
    const[categoryFilter, setCategoryFilter] = useState<number | undefined>(undefined);

    const categories = getAllCategories();

    const filteredTasks = sortByStatus(
        tasks.filter(task => {
            const matchStatus = statusFilter ? task.status === statusFilter : true;
            const matchCategory = categoryFilter !== undefined
            ? task.categoryId === categoryFilter
                :true;
        return matchStatus && matchCategory;
    })
    );

    function handleStatusChange(TaskId: number, newStatus: TaskStatus) {
        updateTaskStatus(TaskId, newStatus);
        onTasksChange();
    }

    function handleDelete(taskId: number) {
        const confirmed = window.confirm('Supprimer cette tâche ?');
        if(!confirmed) return;

        deleteTask(taskId);
        onTasksChange();
    }

    function resetFilters() {
        setStatusFilter(undefined);
        setCategoryFilter(undefined);
    }

    function getCategoryName(categoryId: number | null): string{
        if(categoryId === null) return '-'
        const category = categories.find(cat => cat.id === categoryId);
        return category ? category.name : '-';
    }



    return (
        <div>
            <div>
            <select value={statusFilter ?? ''}
                    onChange={(e) => {
                        const val = e.target.value;
                        setStatusFilter(val === '' ? undefined : val as TaskStatus);
                    }}
            >
                <option value="">Tous les statuts</option>
                <option value={TaskStatus.ToDo}>À faire</option>
                <option value={TaskStatus.InProgress}>En cours</option>
                <option value={TaskStatus.Done}>Terminé</option>
            </select>

            {categories.length > 0 && (
                <select value={categoryFilter ?? ''}
                onChange={(e) => {
                    const val = e.target.value;
                    setCategoryFilter(val === '' ? undefined : Number(val));
                }}
                >
                    <option value="">Toutes les catégories</option>
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
            )}

            {(statusFilter !== undefined || categoryFilter !== undefined) && (
                <button onClick={resetFilters}>
                    Réinitialiser les filtres
                </button>
            )}

        </div>

        <p>
            {filteredTasks.length} tâche{filteredTasks.length !== 1 ? 's' : ''}
        </p>

    {tasks.length === 0 && (
        <p>Aucune tâche pour l'instant. Commence par en créer une !</p>
    )}

    {tasks.length > 0 && filteredTasks.length === 0 && (
        <p>Aucune tâche ne correspond aux filtres sélectionnés.</p>
    )}

    <ul>
        {filteredTasks.map(task => (
            <TaskItem
                key={task.id}
                task={task}
                onTaskChange={onTasksChange}
            />
        ))}
    </ul>

    </div>
    );
}