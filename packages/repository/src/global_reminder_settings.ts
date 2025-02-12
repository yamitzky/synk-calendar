import { ReminderSetting, config } from '@synk-cal/core'

export class GlobalReminderSettingsRepository {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async getReminderSettings(userKey: string): Promise<ReminderSetting[]> {
    return config.REMINDER_SETTINGS
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateReminderSettings(userKey: string, reminders: ReminderSetting[]): Promise<void> {
    throw new Error('Setting reminders is not supported in global settings')
  }
}
