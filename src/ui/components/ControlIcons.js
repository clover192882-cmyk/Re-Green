const symbols={
  plant:'<path d="M12 20v-5C12 9 8 6 3 6c0 6 3 9 9 9Zm0-3v-6c0-5 4-8 10-8 0 6-3 10-10 10M5 21h14"/>',
  explore:'<circle cx="12" cy="12" r="9.5"/><path d="m16.4 7.6-2.6 6.2-6.2 2.6 2.6-6.2Z"/>',
  first:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.3"/>',
  third:'<path d="M2 8V4h4m12 0h4v4M2 16v4h4m12 0h4v-4M6.5 18c0-5.4 11-5.4 11 0"/><circle cx="12" cy="9" r="3"/>',
  jump:'<path d="M12 16V3m-6 6 6-6 6 6M5 21h14"/>',
  sprint:'<circle cx="16.8" cy="3.7" r="2.2" fill="currentColor" stroke="none"/><path d="m7.8 9 2.6-2.7 4.4 1-3.4 5.6 4.8 2.4-1.5 6M14.8 7.3l2.7 4.2h4.1M11.4 13l-3 4.5-5 1.6M2 7h3m-4 4h4m-2 3.5h2"/>'
}

export function controlIcon(name){
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`
}

export function setControlIcon(button,name,label){
  button.innerHTML=controlIcon(name)
  button.setAttribute('aria-label',label)
  button.title=label
}
