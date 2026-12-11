import { describe, expect, it, vi } from 'vitest'
import plugin, { Fireworks } from '../src/components/index.js'

describe('Vue Damp Fireworks plugin', () => {
  it('exports the component', () => {
    expect(Fireworks.name).toBe('VueDampFireworks')
  })

  it('registers the global component', () => {
    const component = vi.fn()
    plugin({ component })
    expect(component).toHaveBeenCalledWith('vue-damp-fireworks', Fireworks)
  })

  it('can be imported without browser globals', () => {
    expect(typeof window).toBe('undefined')
    expect(plugin).toBeTypeOf('function')
  })
})
