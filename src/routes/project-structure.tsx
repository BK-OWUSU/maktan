import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronRight, ChevronDown, Folder, File, FolderOpen } from 'lucide-react'

export const Route = createFileRoute('/project-structure')({
  component: ProjectStructurePage,
})

interface TreeNode {
  name: string
  type: 'folder' | 'file'
  children?: TreeNode[]
}

const projectTree: TreeNode[] = [
  {
    name: 'marktan',
    type: 'folder',
    children: [
      { name: 'components.json', type: 'file' },
      { name: 'index.html', type: 'file' },
      { name: 'package.json', type: 'file' },
      { name: 'pnpm-lock.yaml', type: 'file' },
      { name: 'README.md', type: 'file' },
      { name: 'tsconfig.json', type: 'file' },
      { name: 'vite.config.ts', type: 'file' },
      {
        name: 'public',
        type: 'folder',
        children: [
          { name: 'manifest.json', type: 'file' },
          { name: 'robots.txt', type: 'file' },
        ],
      },
      {
        name: 'src',
        type: 'folder',
        children: [
          { name: 'main.tsx', type: 'file' },
          { name: 'router.tsx', type: 'file' },
          { name: 'routeTree.gen.ts', type: 'file' },
          { name: 'styles.css', type: 'file' },
          {
            name: 'components',
            type: 'folder',
            children: [
              { name: 'app-sidebar.tsx', type: 'file' },
              { name: 'search-form.tsx', type: 'file' },
              { name: 'version-switcher.tsx', type: 'file' },
              {
                name: 'ui',
                type: 'folder',
                children: [
                  { name: 'breadcrumb.tsx', type: 'file' },
                  { name: 'button.tsx', type: 'file' },
                  { name: 'collapsible.tsx', type: 'file' },
                  { name: 'dropdown-menu.tsx', type: 'file' },
                  { name: 'input.tsx', type: 'file' },
                  { name: 'label.tsx', type: 'file' },
                  { name: 'separator.tsx', type: 'file' },
                  { name: 'sheet.tsx', type: 'file' },
                  { name: 'sidebar.tsx', type: 'file' },
                  { name: 'skeleton.tsx', type: 'file' },
                  { name: 'tooltip.tsx', type: 'file' },
                ],
              },
            ],
          },
          {
            name: 'hooks',
            type: 'folder',
            children: [{ name: 'use-mobile.ts', type: 'file' }],
          },
          {
            name: 'lib',
            type: 'folder',
            children: [{ name: 'utils.ts', type: 'file' }],
          },
          {
            name: 'routes',
            type: 'folder',
            children: [
              { name: '__root.tsx', type: 'file' },
              { name: 'index.tsx', type: 'file' },
            ],
          },
          {
            name: 'pages',
            type: 'folder',
            children: [{ name: 'home.tsx', type: 'file' }],
          },
        ],
      },
    ],
  },
]

function TreeNode({ node, level = 0 }: { node: TreeNode; level?: number }) {
  const [isOpen, setIsOpen] = useState(level < 2)

  const isFolder = node.type === 'folder'
  const hasChildren = isFolder && node.children && node.children.length > 0

  return (
    <div>
      <div
        className={`flex items-center gap-2 py-1 px-2 rounded hover:bg-slate-100 cursor-pointer transition-colors ${
          level % 2 === 0 ? 'hover:bg-blue-50' : 'hover:bg-slate-100'
        }`}
        onClick={() => isFolder && setIsOpen(!isOpen)}
      >
        {hasChildren ? (
          <button className="flex items-center justify-center w-5">
            {isOpen ? (
              <ChevronDown className="w-4 h-4 text-slate-600" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-600" />
            )}
          </button>
        ) : (
          <div className="w-5"></div>
        )}

        {isFolder ? (
          isOpen ? (
            <FolderOpen className="w-4 h-4 text-amber-500" />
          ) : (
            <Folder className="w-4 h-4 text-amber-500" />
          )
        ) : (
          <File className="w-4 h-4 text-slate-400" />
        )}

        <span
          className={`text-sm font-medium ${
            isFolder ? 'text-slate-900' : 'text-slate-700'
          }`}
        >
          {node.name}
        </span>
      </div>

      {isFolder && isOpen && hasChildren && (
        <div className="ml-2 border-l border-slate-200 pl-2">
          {node.children!.map((child, idx) => (
            <TreeNode key={idx} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectStructurePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Project Structure</h1>
        <p className="text-slate-600">
          Interactive view of your project's file and folder organization. Click on folders to expand/collapse.
        </p>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
        <div className="font-mono text-sm">
          {projectTree.map((node, idx) => (
            <TreeNode key={idx} node={node} />
          ))}
        </div>
      </div>

      {/* Info Footer */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-4 border border-slate-200">
          <p className="text-slate-600 text-sm font-medium">Files</p>
          <p className="text-2xl font-bold text-slate-900">47</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border border-slate-200">
          <p className="text-slate-600 text-sm font-medium">Folders</p>
          <p className="text-2xl font-bold text-slate-900">12</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 border border-slate-200">
          <p className="text-slate-600 text-sm font-medium">Type</p>
          <p className="text-2xl font-bold text-slate-900">React + TS</p>
        </div>
      </div>
    </div>
  )
}
