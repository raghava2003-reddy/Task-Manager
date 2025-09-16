"use client";
import { useSession } from "next-auth/react";
import { email } from "zod/v4";

const users = [
  { id:1, name:"Raghava", email: "nallaraghavareddyreddy@gmail.com", isAdmin: true },
  { id:2, name:"Jalandhar",email:"vickyvenky5134@gamil.com" ,isAdmin: true },
  { id:3, name:"Sunil", email:"sunilvarmadannuri@gmail.com"  ,isAdmin: true },
  { id:4, name:"kittu",email:"kittu@6304954983@gamil.com",isAdmin: false}
];

export default function AdminPage() {
  const { data: session } = useSession();

  if (!session?.user?.isAdmin) {
    return <div className="p-8 text-center text-red-600 font-bold">Access Denied: Admins only</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6 text-indigo-700">Admin Panel - All Users</h1>
      <table className="w-full border rounded shadow">
        <thead>
          <tr className="bg-indigo-100">
            <th className="py-2 px-4 border">ID</th>
            <th className="py-2 px-4 border">Name</th>
            <th className="py-2 px-4 border">Email</th>
            <th className="py-2 px-4 border">Admin</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="text-center">
              <td className="py-2 px-4 border">{user.id}</td>
              <td className="py-2 px-4 border">{user.name}</td>
              <td className="py-2 px-4 border">{user.email}</td>
              <td className="py-2 px-4 border">{user.isAdmin ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
