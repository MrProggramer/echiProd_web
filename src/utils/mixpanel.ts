import mixpanel from 'mixpanel-browser'

// Token de Mixpanel - usar variable de entorno o fallback al token original
const MIXPANEL_TOKEN = import.meta.env.VITE_MIXPANEL_TOKEN || '04d81e0e433b82fe0ddc2f9cfcdda18e'
const ANALYTICS_CONSENT_KEY = 'analytics_consent'
const CONSENT_GRANTED = 'granted'
const CONSENT_DENIED = 'denied'
const UTM_STORAGE_KEY = 'mixpanel_utm_params'

let isInitialized = false
let isTrackingEnabled = false

const isBrowser = typeof window !== 'undefined'

const getStoredConsent = (): 'granted' | 'denied' | null => {
  if (!isBrowser) return null
  try {
    return (localStorage.getItem(ANALYTICS_CONSENT_KEY) as 'granted' | 'denied' | null) ?? null
  } catch (error) {
    console.error('[Mixpanel] Error reading consent state:', error)
    return null
  }
}

const setStoredConsent = (value: 'granted' | 'denied') => {
  if (!isBrowser) return
  try {
    localStorage.setItem(ANALYTICS_CONSENT_KEY, value)
  } catch (error) {
    console.error('[Mixpanel] Error saving consent state:', error)
  }
}

const setupMixpanel = () => {
  if (isInitialized || !MIXPANEL_TOKEN || !isBrowser) return

  mixpanel.init(MIXPANEL_TOKEN, {
    track_pageview: false,
    persistence: 'localStorage',
    ip: false,
    opt_out_tracking_by_default: false // Cambiado a false para que funcione por defecto
  })

  isInitialized = true
}

const withTracking = (callback: () => void) => {
  if (!isBrowser || !MIXPANEL_TOKEN) return
  if (!isInitialized) {
    setupMixpanel()
  }
  // Solo verificar consentimiento si fue explícitamente denegado
  const consent = getStoredConsent()
  if (consent === CONSENT_DENIED) return
  
  try {
    callback()
  } catch (error) {
    console.error('[Mixpanel] Error executing tracking callback:', error)
  }
}

export const initMixpanel = () => {
  if (!isBrowser || !MIXPANEL_TOKEN) return

  // Si hay consentimiento denegado explícitamente, no inicializar
  const consent = getStoredConsent()
  if (consent === CONSENT_DENIED) return

  // Inicializar y habilitar tracking por defecto (comportamiento anterior)
  setupMixpanel()
  isTrackingEnabled = true
  
  // Si no hay consentimiento guardado, asumir consentimiento implícito
  if (consent === null) {
    setStoredConsent(CONSENT_GRANTED)
  }
}

export const hasAnalyticsConsent = () => getStoredConsent() === CONSENT_GRANTED

export const enableMixpanelTracking = (persistConsent = true) => {
  if (!isBrowser || !MIXPANEL_TOKEN) return

  if (persistConsent) {
    setStoredConsent(CONSENT_GRANTED)
  }

  setupMixpanel()
  if (isInitialized) {
    mixpanel.opt_in_tracking()
  }
  isTrackingEnabled = true
}

export const disableMixpanelTracking = () => {
  if (!isBrowser) return

  setStoredConsent(CONSENT_DENIED)
  isTrackingEnabled = false

  if (isInitialized) {
    mixpanel.opt_out_tracking()
    mixpanel.reset()
  }
}

// Función para obtener parámetros UTM de la URL
export const getUTMParams = () => {
  // Primero intentar obtener de la URL actual
  const params = new URLSearchParams(window.location.search)
  const urlUtm = {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_term: params.get('utm_term'),
    utm_content: params.get('utm_content')
  }

  // Si hay UTM en la URL, guardarlos en localStorage para persistir durante la sesión
  const hasUtmInUrl = Object.values(urlUtm).some(value => value !== null)
  if (hasUtmInUrl) {
    try {
      localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(urlUtm))
    } catch (error) {
      console.error('Error saving UTM to localStorage:', error)
    }
    return urlUtm
  }

  // Si no hay UTM en la URL, intentar obtener de localStorage
  try {
    const storedUtm = localStorage.getItem(UTM_STORAGE_KEY)
    if (storedUtm) {
      return JSON.parse(storedUtm)
    }
  } catch (error) {
    console.error('Error reading UTM from localStorage:', error)
  }

  // Si no hay UTM en ningún lado, retornar null
  return {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    utm_term: null,
    utm_content: null
  }
}

// Tracking de eventos
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  withTracking(() => {
    const utmParams = getUTMParams()
    const eventData = {
      ...properties,
      ...utmParams,
      timestamp: new Date().toISOString()
    }
    mixpanel.track(eventName, eventData)
  })
}

// Tracking de page view
export const trackPageView = (pageName: string) => {
  withTracking(() => {
    const utmParams = getUTMParams()
    const eventData = {
      page_name: pageName,
      ...utmParams,
      timestamp: new Date().toISOString()
    }
    mixpanel.track('Page View', eventData)
  })
}

// Tracking de cambio de idioma
export const trackLanguageChange = (language: 'es' | 'en') => {
  trackEvent('Language Changed', {
    language,
    button: 'EN'
  })
}

// Tracking de filtro de portfolio
export const trackPortfolioFilter = (filterId: string, filterName: string) => {
  trackEvent('Portfolio Filter Clicked', {
    filter_id: filterId,
    filter_name: filterName
  })
}

// Tracking de producción
export const trackProductionClick = (productionType: string, artist?: string, song?: string) => {
  trackEvent('Production Clicked', {
    production_type: productionType,
    artist,
    song
  })
}

// Tracking de red social
export const trackSocialMediaClick = (platform: string, url: string) => {
  trackEvent('Social Media Clicked', {
    platform,
    url
  })
}

