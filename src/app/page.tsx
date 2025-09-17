'use client';

import { api } from '@/utils/api';
import AuthButton from './_components/AuthButton';
import { useState } from 'react';

type Status = 'pending' | 'in-progress' | 'completed';

export default function TasksPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [statusFilter, setStatusFilter] = useState<Status | undefined>(undefined);
  const [page, setPage] = useState(1);
  const limit = 5;

  const ctx = api.useUtils();

  const { data: tasks, isLoading } = api.task.getTasks.useQuery({ status: statusFilter, page, limit });

  const createTask = api.task.createTask.useMutation({
    onSuccess: () => {
      void ctx.task.getTasks.invalidate();
      setTitle('');
      setDescription('');
    },
  });

  const updateTask = api.task.updateTask.useMutation({
    onSuccess: () => ctx.task.getTasks.invalidate(),
  });

  const deleteTask = api.task.deleteTask.useMutation({
    onSuccess: () => ctx.task.getTasks.invalidate(),
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      createTask.mutate({ title, description });
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <AuthButton />
      </div>
      <h1 className="text-2xl font-bold mb-4">📝 Task Manager</h1>

      {/*  task form */}
      <form onSubmit={handleCreate} className="mb-6 space-y-3">
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Create Task
        </button>
      </form>

      {/* filter */}
      <div className="mb-4 flex items-center gap-3">
        <label>Status:</label>
        <select
          value={statusFilter ?? ''}
          onChange={(e) => setStatusFilter(e.target.value as Status || undefined)}
          className="border rounded p-1"
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* task list */}
      {isLoading ? (
        <p>Loading tasks...</p>
      ) : tasks?.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <ul className="space-y-3">
          {tasks?.map((task) => (
            <li key={task.id} className="p-4 border rounded flex justify-between items-start">
              <div>
                <h2 className="font-semibold">{task.title}</h2>
                {task.description && <p className="text-sm text-gray-600">{task.description}</p>}
                <p className="text-xs mt-1">Status: <strong>{task.status}</strong></p>
              </div>
              <div className="space-x-2">
                {task.status !== 'completed' && (
                  <button
                    className="text-green-600"
                    onClick={() =>
                      updateTask.mutate({ id: task.id, status: 'completed' })
                    }
                  >
                    ✅ Complete
                  </button>
                )}
                <button
                  className="text-yellow-600"
                  onClick={() =>
                    updateTask.mutate({ id: task.id, status: 'in-progress' })
                  }
                >
                  🔄 In Progress
                </button>
                <button
                  className="text-red-600"
                  onClick={() => deleteTask.mutate({ id: task.id })}
                >
                  🗑️ Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      
      <div className="mt-6 flex justify-between">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="px-4 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-1 bg-gray-200 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
