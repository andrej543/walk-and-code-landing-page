import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    // Generate a random name
    const adjectives = ['swift', 'silent', 'bold', 'brave', 'calm', 'cool']
    const nouns = ['river', 'forest', 'mountain', 'sky', 'ocean', 'star']
    
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)]
    const noun = nouns[Math.floor(Math.random() * nouns.length)]
    const randomName = `walkandcode-${adj}-${noun}`

    // Simulate creation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const newRepo = {
      id: Math.random().toString(36).substring(7),
      name: randomName,
      owner: 'user', // Mock owner
      private: true,
      description: 'Created by Walkandcode',
      createdByWalkandcode: true
    }

    return NextResponse.json({ success: true, repo: newRepo })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create repo' }, { status: 500 })
  }
}
