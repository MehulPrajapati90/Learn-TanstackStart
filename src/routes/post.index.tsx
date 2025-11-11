import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start';
import { CheckCheck, X } from 'lucide-react';

export const Route = createFileRoute('/post/')({
    component: RouteComponent,
    loader: () => getTodos()
})

const getTodos = createServerFn().handler(async () => {
    const todos = fetch('https://jsonplaceholder.typicode.com/todos').then((res) => res.json()).then((data) => (data));
    return todos;
})

interface Todo {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

function RouteComponent() {
    const todos = Route.useLoaderData();
    console.log(todos?.length)
    return (
        <div className='flex flex-wrap p-10 justify-between items-center gap-5'>
            {todos.map((todo: Todo, idx: number) => (
                <div key={idx} className='bg-green-500 text-white font-sans font-medium flex justify-center gap-2 items-center p-5 rounded-[10px] hover:bg-blue-500 transition-all duration-200 ease-in-out'>
                    <h1>{todo.title}</h1>
                    <h1>{todo.completed ? <CheckCheck className='text-yellow-500' /> : <X className='text-red-400' />}</h1>
                </div>
            ))}
        </div>
    )
}
