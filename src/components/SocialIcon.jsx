function SocialIcon({ name }) {
  if (name === 'linkedin') {
    return (
      <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M5.337 7.984H1.173V21.33h4.164V7.984ZM3.255 2.67C1.873 2.67.75 3.793.75 5.176a2.505 2.505 0 0 0 5.01 0C5.76 3.793 4.638 2.67 3.255 2.67ZM21.33 13.682c0-4.02-2.145-5.896-5.006-5.896-2.308 0-3.34 1.269-3.916 2.16V7.984H8.245V21.33h4.163v-6.607c0-1.742.33-3.43 2.49-3.43 2.129 0 2.16 1.993 2.16 3.541v6.496h4.162v-7.648h.11Z" />
      </svg>
    )
  }

  return null
}

export default SocialIcon
