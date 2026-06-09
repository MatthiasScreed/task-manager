import type {Category} from '../models/Category';

const STORAGE_KEY = 'categories';

function loadCategories(): Category[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveCategories(categories: Category[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
}

let categories: Category[] = loadCategories();
let nextId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;

export function addCategory(name: string, color: string): Category {
    const newCategory: Category = {
        id: nextId++,
        name,
        color,
    };
    categories.push(newCategory);
    saveCategories(categories);
    return newCategory;
}

export function getAllCategories(): Category[] {
    return [...categories];
}

export function deleteCategory(id: number): boolean {
    const initialLength = categories.length;
    categories = categories.filter((category) => category.id !== id);

    if (categories.length < initialLength) {
        saveCategories(categories);
        return true;
    }
    return false;
}
