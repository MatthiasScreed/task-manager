import {useState} from 'react';
import {addTask} from '../services/taskService';
import {getAllCategories} from "../services/CategoryService.ts";
import { capitalize } from '../utils/helpers';
import type {Task} from "../models/Task.ts";

interface TaskFormProps {
    onTaskAdded: (task: Task) => void;
}

export default function TaskForm({onTaskAdded}: TaskFormProps) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [categoryId, setCategoryId] = useState<number | null>(null);

    const [errors, setErrors] = useState<{name?: string; description?: string}>({});

    const categories = getAllCategories();

    function validate(): boolean {
        const newErrors: {name?: string; description?: string} = {};

        if(!name.trim()) {
            newErrors.name = 'Le nom de la tache est requis';
        }

        if(!description.trim()) {
            newErrors.description = 'La description est requise';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if(!validate()) return;

        const newTask = addTask(capitalize(name.trim()), description.trim(), categoryId);

        onTaskAdded(newTask);

        setName('');
        setDescription('');
        setCategoryId(null);
        setErrors({});

    }

    return(
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="task-name">Nom de la tâche</label>
                <input
                    id="task-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Créer la page d'accueil"
                />
                {errors.name && <span>{errors.name}</span>}
            </div>

            <div>
                <label htmlFor="task-description">Description</label>
                <textarea
                    id="task-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Décris la tâche en détail..."
                    rows="3"
                />
                {errors.description && <span>{errors.description}</span>}
            </div>

            {categories.length > 0 && (
                <div>
                    <label htmlFor="task-category">Category (optionnel)</label>
                    <select
                        id="task-category"
                        value={categoryId ?? ''}
                        onChange={(e) => {
                            const val= e.target.value;
                            setCategoryId(val === '' ? null :  Number(val));
                        }}>
                            <option value="">- Aucune catégorie -</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                {cat.name}
                                </option>
                            ))}
                    </select>
                </div>
            )}

            <button type="submit">
                Ajouter la tâche
            </button>
        </form>
    )
}