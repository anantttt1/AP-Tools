export type Tool = {
  id: string
  name: string
  category: string
  description: string
  icon: string
}

export const tools: Tool[] = [
  {
    "id": "zip-creator",
    "name": "ZIP Creator",
    "category": "Files",
    "description": "Create a ZIP archive from multiple files.",
    "icon": "archive"
  }
]
