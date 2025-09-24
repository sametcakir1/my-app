"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);

  function addTask() {

  if (task.trim() === "") {
    return; 
  }

  
  const yeniListe = [...tasks, task]; 
  setTasks(yeniListe);

  setTask("");
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-4">
      <Card className="">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Görev Ekle</CardTitle>
        </CardHeader>

        <CardContent>
          <Input
            placeholder="Görev gir..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="mb-3"
          />
          <Button className="w-full" onClick={addTask}>
            Ekle
          </Button>
        </CardContent>

        <CardFooter className="flex flex-col items-start gap-2">
          {tasks.length === 0 ? (
            <p className="text-sm text-gray-500">Henüz görev yok.</p>
          ) : (
            tasks.map((t, i) => (
              <p key={i} className="text-sm">
                • {t}
              </p>
            ))
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
