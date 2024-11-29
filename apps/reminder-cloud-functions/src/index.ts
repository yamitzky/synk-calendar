import { processReminders } from '@synk-cal/usecase'
import { config } from '@synk-cal/core'
import { GoogleCalendarRepository } from '@synk-cal/repository'
import { WebhookNotificationRepository } from '@synk-cal/repository'
import * as functions from '@google-cloud/functions-framework'

const calendarRepository = new GoogleCalendarRepository(config.GOOGLE_CALENDAR_CREDENTIALS)
const notificationRepository = new WebhookNotificationRepository(config.WEBHOOK_URL)

functions.cloudEvent('processReminders', async (cloudEvent) => {
  console.log('Received event:', cloudEvent)

  const now = new Date()
  console.log('Processing reminders at:', now.toISOString())

  try {
    await processReminders(
      now,
      [calendarRepository],
      { webhook: notificationRepository }
    )
    console.log('Reminders processed successfully')
  } catch (error) {
    console.error('Error processing reminders:', error)
    throw error
  }
})
