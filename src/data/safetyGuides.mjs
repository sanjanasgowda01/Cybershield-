export const safetyGuides = [
  {
    icon: 'MailWarning',
    tone: 'orange',
    title: 'Phishing attacks',
    meaning: 'A message or website pretends to be a trusted person or service to trick you into sharing information or clicking a link.',
    signs: ['Urgent threats or unexpected prizes', 'A sender address or web link that looks slightly wrong', 'Requests for passwords, payment, or verification codes'],
    why: 'A convincing fake can lead to stolen account access or personal information.',
    prevent: ['Pause before clicking unexpected links.', 'Open the official app or type the known website address yourself.', 'Never share passwords or one-time codes in a message.'],
  },
  {
    icon: 'KeyRound',
    tone: 'red',
    title: 'Weak passwords',
    meaning: 'A short, common, or easy-to-guess password can be cracked or guessed more easily.',
    signs: ['Common words or predictable patterns', 'Short passwords or personal details', 'The same password used for a long time'],
    why: 'An attacker may guess it or use it to access an account.',
    prevent: ['Use a long, unique password or passphrase.', 'Use a password manager to create and store passwords.', 'Enable two-factor authentication.'],
  },
  {
    icon: 'CopyCheck',
    tone: 'orange',
    title: 'Reused passwords',
    meaning: 'Using the same password on several sites links those accounts together.',
    signs: ['A site reports a data breach', 'The same login appears on unrelated services', 'Unexpected sign-in alerts across accounts'],
    why: 'A password leaked from one service may unlock other accounts.',
    prevent: ['Give every important account its own password.', 'Change reused passwords, starting with email and financial accounts.', 'Use a password manager.'],
  },
  {
    icon: 'Fingerprint',
    tone: 'red',
    title: 'Suspicious logins',
    meaning: 'A sign-in, device, or location appears that you do not recognize.',
    signs: ['A login alert you cannot explain', 'Unknown devices in active sessions', 'Profile or security changes you did not make'],
    why: 'Unknown access can expose private data or let someone change account recovery details.',
    prevent: ['Use the service’s official website to review activity.', 'Sign out unknown sessions and change your password.', 'Enable two-factor authentication.'],
  },
];

