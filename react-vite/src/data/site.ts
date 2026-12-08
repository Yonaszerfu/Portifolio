import type { SocialLink } from '../types/portfolio'

export const FORMSPREE_ID = 'myejzwdg'

export const CONTACT_EMAIL = 'yonaszerfu5@gmail.com'

// Contact & social icon links — edit labels, hrefs, icons, and aria-labels here (used in both Hero and Contact)
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yonas-zerfu-730067334',
    icon: 'linkedin',
    ariaLabel: 'Yonas Zerfu on LinkedIn',
    title: 'LinkedIn: Yonas Zerfu',
    external: true,
  },
  {
    label: 'Telegram',
    href: 'https://t.me/gigibryant',
    icon: 'telegram',
    ariaLabel: 'Yonas on Telegram, @gigibryant',
    title: 'Telegram: @gigibryant',
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Yonaszerfu',
    icon: 'github',
    ariaLabel: 'Yonas on GitHub, Yonaszerfu',
    title: 'GitHub: Yonaszerfu',
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:yonaszerfu5@gmail.com?subject=Hello%20Yonas',
    icon: 'email',
    ariaLabel: 'Email Yonas at yonaszerfu5@gmail.com',
    title: 'Email yonaszerfu5@gmail.com',
  },
  {
    label: 'Phone',
    href: 'tel:+251915085082',
    icon: 'phone',
    ariaLabel: 'Call Yonas on 0915085082',
    title: 'Call 0915085082',
  },
]
