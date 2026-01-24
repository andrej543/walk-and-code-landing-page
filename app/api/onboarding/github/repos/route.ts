import { NextResponse } from 'next/server'

export async function GET() {
  // Mock data
  const repos = [
    { id: '1', name: 'my-awesome-project', owner: 'user', private: true, description: 'Cool project' },
    { id: '2', name: 'walkandcode-landing', owner: 'user', private: false, description: 'Landing page' },
    { id: '3', name: 'react-starter', owner: 'user', private: true, description: 'Starter kit' },
    { id: '4', name: 'nextjs-blog', owner: 'user', private: false },
  ]

  await new Promise((resolve) => setTimeout(resolve, 800))
  return NextResponse.json({ success: true, repos })
}
