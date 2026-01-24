import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { code } = await request.json()

    if (!code) {
      return NextResponse.json({ success: false, error: 'Code is required' }, { status: 400 })
    }

    if (code === 'WALKANDCODE2026' || code === 'BETA') {
        await new Promise((resolve) => setTimeout(resolve, 600))
        return NextResponse.json({ success: true })
    }

    await new Promise((resolve) => setTimeout(resolve, 600))
    return NextResponse.json({ success: false, error: 'Invalid waiver code' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to apply waiver' }, { status: 500 })
  }
}
