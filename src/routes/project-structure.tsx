import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/project-structure')({
  component: ProjectStructurePage,
})

function ProjectStructurePage() {
  return <div>Hello "/project-structure/project-structure"!</div>
}
