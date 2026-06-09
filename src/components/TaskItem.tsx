import type {Task} from "../models/Task.ts";
import {TaskStatus} from "../models/Task.ts";
import {getAllCategories} from "../services/CategoryService.ts";
import {updateTaskStatus, deleteTask} from "../services/taskService.ts";
import {getStatusLabel, getNextStatus,truncate} from "../utils/helpers.ts";

interface TaskItemProps {
    task: Task;
    onTaskChange: () => void;
}



export default function TaskItem({task, onTaskChange}: TaskItemProps) {
    const categories = getAllCategories();

    function getCategoryName(categoryId:number | null): string {
        if(categoryId === null) return '-';
        const category = categories.find(cat => cat.id === categoryId);
        return category ? category.name : '-';
    }

    function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
        updateTaskStatus(task.id, e.target.value as TaskStatus);
        onTaskChange()
    }

    function handleNextStatus() {
        const next = getNextStatus(task.status);
        if(next === null) return;
        updateTaskStatus(task.id, next);
        onTaskChange();
    }

    function handleDelete() {
        const confirmed = window.confirm(`Supprimer "${task.name}"?`);
        if(!confirmed) return;
        deleteTask(task.id);
        onTaskChange();
    }

    const nextStatus = getNextStatus(task.status);

    return (
        <li>
            <div>
                <strong>{task.name}</strong>

                {task.categoryId !== null && (
                    <span>{getCategoryName(task.categoryId)}</span>
                )}
            </div>
                <p>{truncate(task.description, 80)}</p>

                <div>
                    <select value={task.status} onChange={handleStatusChange}>
                        <option value={TaskStatus.ToDo}>À faire</option>
                        <option value={TaskStatus.InProgress}>En cours</option>
                        <option value={TaskStatus.Done}>Terminé</option>
                    </select>

                    {/* Bouton "passer à l'étape suivante" — masqué si Done */}
                    {nextStatus !== null && (
                        <button onClick={handleNextStatus}>
                            → {getStatusLabel(nextStatus)}
                        </button>
                    )}
                </div>

                <button onClick={handleDelete}>
                    Supprimer
                </button>


        </li>
    );
}