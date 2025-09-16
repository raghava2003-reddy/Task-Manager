"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { api } from "@/utils/api";
import { useState } from "react";

type Task = {
  id: string;
  title: string;
  description?: string | null;
  status: "pending" | "in-progress" | "completed";
  createdAt?: Date | null;
  createdBy?: string | null;
};

export default function AdminTasksPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const {
    data: tasks,
    isLoading,
    error,
  } = api.task.getTasks.useQuery({ page: 1, limit: 100 });

  const ctx = api.useUtils();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const deleteTask = api.task.deleteTask.useMutation({
    onSuccess: () => ctx.task.getTasks.invalidate(),
    onMutate: (vars) => setDeletingId(vars.id),
    onSettled: () => setDeletingId(null),
  });

  if (status === "loading" || isLoading) return <div className="p-8 text-center">Loading tasks...</div>;
  if (!session?.user?.isAdmin) {
    router.replace("/admin-login");
    return null;
  }
  if (error) return <div className="p-8 text-center text-red-600">Error loading tasks</div>;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6 text-indigo-700">All Users&apos; Tasks</h1>
      <table className="w-full border rounded shadow">
        <thead>
          <tr className="bg-indigo-100">
            <th className="py-2 px-4 border">Title</th>
            <th className="py-2 px-4 border">Description</th>
            <th className="py-2 px-4 border">Status</th>
            <th className="py-2 px-4 border">Created By</th>
            <th className="py-2 px-4 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {(tasks ?? []).map((task: Task) => (
            <tr key={task.id} className="text-center">
              <td className="py-2 px-4 border">{task.title}</td>
              <td className="py-2 px-4 border">{task.description ?? ""}</td>
              <td className="py-2 px-4 border">{task.status}</td>
              <td className="py-2 px-4 border">{task.createdBy ?? "Unknown"}</td>
              <td className="py-2 px-4 border">
                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                  disabled={deletingId === task.id}
                  onClick={() => deleteTask.mutate({ id: task.id })}
                >
                  {deletingId === task.id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
