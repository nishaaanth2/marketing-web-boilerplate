import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { resend } from '@/lib/resend'

export async function POST(request: NextRequest) {
  try {
    // Check if Prisma client is available
    if (!prisma) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 503 }
      )
    }

    const { email, name } = await request.json()

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Check if subscriber already exists
    const existingSubscriber = await prisma.subscriber.findUnique({
      where: { email }
    })

    if (existingSubscriber) {
      if (existingSubscriber.isActive) {
        return NextResponse.json(
          { error: 'Email already subscribed' },
          { status: 400 }
        )
      } else {
        // Reactivate subscriber
        await prisma.subscriber.update({
          where: { email },
          data: {
            isActive: true,
            name: name || existingSubscriber.name,
            subscribedAt: new Date(),
            unsubscribedAt: null
          }
        })
      }
    } else {
      // Create new subscriber
      await prisma.subscriber.create({
        data: {
          email,
          name,
          isActive: true
        }
      })
    }

    // Send welcome email
    try {
      await resend.emails.send({
        from: 'newsletter@yourdomain.com', // NTODO: Update with your verified domain
        to: email,
        subject: 'Welcome to our newsletter!', // NTODO: Customize welcome email subject
        html: `
          <h1>Welcome to our newsletter!</h1>
          <p>Thank you for subscribing. You'll receive our latest updates and insights.</p>
          <!-- NTODO: Customize welcome email template -->
        `
      })
    } catch (emailError) {
      console.error('Failed to send welcome email:', emailError)
      // Don't fail the subscription if email fails
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { error: 'Failed to subscribe' },
      { status: 500 }
    )
  }
}
