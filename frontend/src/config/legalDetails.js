// One place for facts that appear on several legal pages.
// Fill in every empty value before publishing, and keep these in sync with
// LEGAL_VERSIONS: bump the version whenever the wording or a value changes.

export const EFFECTIVE_DATE = '24 December 2026'
export const CONTACT_EMAIL = 'moudelai@gmail.com'

// Legal name of the person or company that operates Moudel AI.
export const OPERATOR_NAME = ''

// Minimum age to use the service.
export const MIN_AGE = 18

// How long you take to finish a deletion request, and how long backups take
// to overwrite. Only publish numbers you can meet.
export const COMPLETION_DAYS = 30
export const BACKUP_DAYS = 90

// How quickly you reply to privacy requests and complaints.
export const RESPONSE_DAYS = 30

// Where your main database is hosted, e.g. 'Singapore'. Leave empty to omit.
export const DATA_REGION = ''

// The provider that runs the AI model behind ZERA, e.g. 'OpenAI'.
export const AI_PROVIDER = ''

// The analytics tool used by PageTracker (loaded only after consent).
export const ANALYTICS = {
  provider: '', // e.g. 'Google Analytics 4'
  providerPolicyUrl: '', // the provider's privacy policy URL
  retention: '', // e.g. '14 months'
}