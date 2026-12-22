import { BACKEND_URL } from "../Utils/api.jsx";

import React, { useEffect, useState } from "react";
import Sidebar from "../Comp/Dashboard/Sidebar.jsx";
import axios from "axios";

import {
  LayoutDashboard,
  Users,
  ClipboardList,
  MessageSquare,
} from "lucide-react";

const links = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/Dashboard",
  },
  {
    label: "My Team",
    icon: Users,
    path: "/MyTeam",
  },
  {
    label: "My Tasks",
    icon: ClipboardList,
    path: "/MyTasks",
  },
  {
    label: "Team Chat",
    icon: MessageSquare,
    path: "/TeamChat",
  },
];


function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const getTasks = () => {
    axios
      .get(
        BACKEND_URL + "/api/admin/alltask",
        {
          withCredentials: true,
        }
      )
      .then((res) => {
        console.log("MY TASKS:", res.data);

        setTasks(res.data.foundAllTask || []);
      })
      .catch((error) => {
        console.log("GET MY TASKS ERROR:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getTasks();
  }, []);

 return (
  <div className="min-h-screen bg-gray-50">

    <div className="flex">

      {/* Sidebar */}
      <Sidebar links={links} />

      {/* Main content */}
      <main className="min-w-0 flex-1 p-7">

        <div className="mb-6">
          <p className="mb-1 text-sm text-blue-500">
            Workspace
          </p>

          <h1 className="text-2xl font-bold text-gray-900">
            My Tasks
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View tasks assigned to you.
          </p>
        </div>

        {/* Keep your existing loading, empty state and tasks.map() code here */}

      </main>
    </div>
  </div>
);
}

export default MyTasks;
