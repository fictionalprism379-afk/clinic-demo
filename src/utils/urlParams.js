const DEFAULTS = {
  clinic: 'Sable Aesthetics',
  town: 'Altrincham',
  treatment: 'Consultation',
}

export function getClinicParams(search = typeof window !== 'undefined' ? window.location.search : '') {
  const params = new URLSearchParams(search)
  const read = (key, fallback) => {
    const value = params.get(key)?.trim()
    return value || fallback
  }

  return {
    clinic: read('clinic', DEFAULTS.clinic),
    town: read('town', DEFAULTS.town),
    treatment: read('treatment', DEFAULTS.treatment),
    view: params.get('view')?.trim().toLowerCase() || '',
  }
}
