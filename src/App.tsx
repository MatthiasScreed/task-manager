import { useState } from 'react'
import {getAllTasks} from "./services/taskService.ts";
import type { Task } from "./models/Task.ts";
import { TaskStatus } from "./models/Task.ts";
import { countByStatus, getCompletionRate} from "./utils/helpers.ts";
import TaskForm from "./components/TaskForm.tsx";
import TaskList from "./components/TaskList.tsx";
import './App.css'

function App() {

  const [tasks, setTasks] = useState<Task[]>(getAllTasks());

  const [showForm, setShowForm] = useState(false);

  function refreshTasks() {
    setTasks(getAllTasks());
  }

  function handleTaskAdded(newTask: Task) {
    refreshTasks();
    setShowForm(false);
  }





  const stats = countByStatus(tasks);
  const rate = getCompletionRate(tasks);


  return (
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Task Manager
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Organise tes tâches, avance étape par étape.
            </p>
          </div>

          {tasks.length > 0 && (
              <div className="grid grid-cols-3 gap-3 mb-8">

                <div className="bg-slate-800 rounded-xl p-4 text-center">
              <span className="text-2xl font-bold text-white">
                {stats[TaskStatus.ToDo]}
              </span>
                  <p className="text-xs text-slate-400 mt-1">À faire</p>
                </div>

                <div className="bg-slate-800 rounded-xl p-4 text-center">
              <span className="text-2xl font-bold text-amber-400">
                {stats[TaskStatus.InProgress]}
              </span>
                  <p className="text-xs text-slate-400 mt-1">En cours</p>
                </div>

                <div className="bg-slate-800 rounded-xl p-4 text-center">
              <span className="text-2xl font-bold text-emerald-400">
                {stats[TaskStatus.Done]}
              </span>
                  <p className="text-xs text-slate-400 mt-1">Terminé</p>
                </div>

              </div>
          )}

          {tasks.length > 0 && (
              <div className="mb-8">
                <div className="flex justify-between text-xs text-slate-400 mb-2">
                  <span>Progression</span>
                  <span>{rate}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div
                      className="bg-emerald-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${rate}%` }}
                  />
                </div>
              </div>
          )}

          <div className="mb-6">
            <button
                onClick={() => setShowForm(prev => !prev)}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-200"
            >
              {showForm ? '✕ Annuler' : '+ Nouvelle tâche'}
            </button>
          </div>

          {showForm && (
              <div className="mb-8 bg-slate-800 rounded-xl p-6">
                <TaskForm onTaskAdded={handleTaskAdded} />
              </div>
          )}

          <TaskList
              tasks={tasks}
              onTasksChange={refreshTasks}
          />




        </div>
      </div>

  )
}

export default App
