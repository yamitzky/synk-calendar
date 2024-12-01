import type { NotificationRepository } from '@synk-cal/core'
import { config } from '@synk-cal/core'
import {
  ConsoleNotificationRepository,
  GoogleCalendarRepository,
  WebhookNotificationRepository,
} from '@synk-cal/repository'
import { processReminders } from '@synk-cal/usecase'
import { Request, Response } from 'express'

export const reminderFunction = async (req: Request, res: Response) => {
  try {
    const baseTime = new Date()

    const calendarRepositories = config.CALENDAR_IDS.map((id) => new GoogleCalendarRepository(id))
    const notificationRepositories: Record<string, NotificationRepository> = {
      console: new ConsoleNotificationRepository(),
    }
    if (config.WEBHOOK_URL) {
      notificationRepositories.webhook = new WebhookNotificationRepository(config.WEBHOOK_URL)
    }

    await processReminders(baseTime, calendarRepositories, notificationRepositories)

    res.status(200).send('Reminders processed successfully')
  } catch (error) {
    console.error('Error processing reminders:', error)
    res.status(500).send('Error processing reminders')
  }
}
