import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/yuhu')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/yuhu"!</div>
}
