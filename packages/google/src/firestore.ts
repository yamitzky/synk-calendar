import type { ReminderSetting } from '@synk-cal/core'
import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { type Firestore, getFirestore } from 'firebase-admin/firestore'

export class FirestoreReminderSettingsRepository {
  private db: Firestore

  constructor(databaseId?: string) {
    if (getApps().length === 0) {
      const credential = process.env.GOOGLE_APPLICATION_CREDENTIALS
      if (credential) {
        initializeApp({
          credential: cert(credential),
        })
      } else {
        initializeApp()
      }
    }
    this.db = databaseId ? getFirestore(databaseId) : getFirestore()
  }

  async getReminderSettings(userKey: string): Promise<ReminderSetting[]> {
    const doc = await this.db.collection('users').doc(userKey).get()
    const data = doc.data()
    return data?.reminders || []
  }

  async updateReminderSettings(userKey: string, reminders: ReminderSetting[]): Promise<void> {
    await this.db.collection('users').doc(userKey).set({ reminders }, { merge: true })
  }
}
