import type { Task } from "../types/Task";

interface Props {
  tasks: Task[];
  toggleTask: (task: Task) => void;
}

export default function TaskList({ tasks, toggleTask }: Props) {

    if (tasks.length === 0) {
    
    }


}