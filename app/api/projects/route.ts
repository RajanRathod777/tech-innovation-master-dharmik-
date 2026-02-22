import { type NextRequest, NextResponse } from "next/server"
import { getProjects, createProject } from "@/lib/projects"

export async function GET() {
  try {
    const projects = await getProjects()
    return NextResponse.json(projects)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const project = await createProject(body)

    if (project) {
      return NextResponse.json(project, { status: 201 })
    } else {
      return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
  }
}
