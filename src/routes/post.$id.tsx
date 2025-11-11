import { createFileRoute, notFound } from '@tanstack/react-router';

export const Route = createFileRoute('/post/$id')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const id = Number(params.id)

    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
    if (!res.ok) {
      throw notFound()
    }

    const todo = await res.json()
    return todo;
  },
})

function RouteComponent() {
  const { id } = Route.useParams()
  const todo = Route.useLoaderData()

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold">Todo #{id}</h2>
      <p className="mt-2">Title: {todo.title}</p>
      <p>Status: {todo.completed ? '✅ Done' : '❌ Pending'}</p>
    </div>
  )
}