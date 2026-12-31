import { describe, expect, it } from 'vitest'
import { encode, renderSVG } from '../src'
import { renderUnicode, renderUnicodeCompact } from '../src/render'

describe('border', () => {
  it.each([-1, 1.5, Number.NaN])('rejects %s instead of returning inconsistent dimensions', (border) => {
    expect(() => encode('qrcode', { border })).toThrow(RangeError)
  })

  it.each([0, 4])('keeps both matrices square with a border of %i', (border) => {
    const { size, data, types } = encode('qrcode', { border })
    expect(size).toBe(21 + 2 * border)
    for (const matrix of [data, types]) {
      expect(matrix).toHaveLength(size)
      for (const row of matrix)
        expect(row).toHaveLength(size)
    }
  })
})

describe('should', () => {
  it('generate', () => {
    const { data, types } = encode('qrcode', {
      minVersion: 2,
    })
    expect(data.map(i => i.map(j => j ? 1 : ' ').join(' ')))
      .toMatchInlineSnapshot(`
        [
          "                                                     ",
          "  1 1 1 1 1 1 1     1           1 1   1 1 1 1 1 1 1  ",
          "  1           1   1 1   1 1           1           1  ",
          "  1   1 1 1   1     1 1 1     1   1   1   1 1 1   1  ",
          "  1   1 1 1   1   1 1   1         1   1   1 1 1   1  ",
          "  1   1 1 1   1       1   1 1 1 1     1   1 1 1   1  ",
          "  1           1   1   1     1 1 1 1   1           1  ",
          "  1 1 1 1 1 1 1   1   1   1   1   1   1 1 1 1 1 1 1  ",
          "                          1 1   1                    ",
          "  1 1 1 1 1   1 1 1 1 1   1   1 1   1   1   1   1    ",
          "  1   1   1 1       1           1 1   1 1 1 1        ",
          "    1     1 1 1     1   1 1           1   1   1 1 1  ",
          "            1   1   1 1 1     1   1 1 1 1 1          ",
          "    1   1     1   1 1   1         1   1 1   1 1   1  ",
          "  1       1 1     1   1   1 1 1 1   1 1       1 1    ",
          "  1   1 1 1   1   1 1 1     1 1 1 1 1   1     1 1 1  ",
          "  1   1     1     1       1 1   1               1 1  ",
          "  1   1 1     1 1 1 1     1   1 1 1 1 1 1 1 1 1   1  ",
          "                  1 1 1         1 1       1     1    ",
          "  1 1 1 1 1 1 1   1   1 1 1     1 1   1   1 1   1 1  ",
          "  1           1     1 1 1     1   1       1          ",
          "  1   1 1 1   1   1     1         1 1 1 1 1 1 1 1 1  ",
          "  1   1 1 1   1   1       1 1 1 1 1 1             1  ",
          "  1   1 1 1   1   1   1     1 1   1   1 1 1       1  ",
          "  1           1   1 1     1 1         1   1 1     1  ",
          "  1 1 1 1 1 1 1   1   1   1   1 1   1 1 1 1 1   1 1  ",
          "                                                     ",
        ]
      `)

    expect(types.map(i => i.map(j => j < 1 ? ' ' : j).join(' ')))
      .toMatchInlineSnapshot(`
        [
          "                                                     ",
          "  2 2 2 2 2 2 2 2 1                 2 2 2 2 2 2 2 2  ",
          "  2 2 2 2 2 2 2 2 1                 2 2 2 2 2 2 2 2  ",
          "  2 2 2 2 2 2 2 2 1                 2 2 2 2 2 2 2 2  ",
          "  2 2 2 2 2 2 2 2 1                 2 2 2 2 2 2 2 2  ",
          "  2 2 2 2 2 2 2 2 1                 2 2 2 2 2 2 2 2  ",
          "  2 2 2 2 2 2 2 2 1                 2 2 2 2 2 2 2 2  ",
          "  2 2 2 2 2 2 2 2 3 3 3 3 3 3 3 3 3 2 2 2 2 2 2 2 2  ",
          "  2 2 2 2 2 2 2 2 1                 2 2 2 2 2 2 2 2  ",
          "  1 1 1 1 1 1 3 1 1                 1 1 1 1 1 1 1 1  ",
          "              3                                      ",
          "              3                                      ",
          "              3                                      ",
          "              3                                      ",
          "              3                                      ",
          "              3                                      ",
          "              3                                      ",
          "              3                   4 4 4 4 4          ",
          "  2 2 2 2 2 2 2 2 1               4 4 4 4 4          ",
          "  2 2 2 2 2 2 2 2 1               4 4 4 4 4          ",
          "  2 2 2 2 2 2 2 2 1               4 4 4 4 4          ",
          "  2 2 2 2 2 2 2 2 1               4 4 4 4 4          ",
          "  2 2 2 2 2 2 2 2 1                                  ",
          "  2 2 2 2 2 2 2 2 1                                  ",
          "  2 2 2 2 2 2 2 2 1                                  ",
          "  2 2 2 2 2 2 2 2 1                                  ",
          "                                                     ",
        ]
      `)
  })

  it('render-unicode', () => {
    expect(`\n${renderUnicode('qrcode', {
      whiteChar: '██',
      blackChar: '░░',
    })}`)
      .toMatchInlineSnapshot(`
        "
        ██████████████████████████████████████████████
        ██░░░░░░░░░░░░░░██░░░░████░░██░░░░░░░░░░░░░░██
        ██░░██████████░░████░░████░░██░░██████████░░██
        ██░░██░░░░░░██░░██░░██░░██░░██░░██░░░░░░██░░██
        ██░░██░░░░░░██░░██░░████░░████░░██░░░░░░██░░██
        ██░░██░░░░░░██░░██░░░░░░██████░░██░░░░░░██░░██
        ██░░██████████░░██████████████░░██████████░░██
        ██░░░░░░░░░░░░░░██░░██░░██░░██░░░░░░░░░░░░░░██
        ████████████████████░░░░██████████████████████
        ██░░░░░░░░████░░██░░██░░████░░████░░░░░░██░░██
        ██████░░██░░████░░░░░░████░░████░░████░░░░░░██
        ██░░██░░░░████░░░░████████░░░░░░░░░░░░░░░░░░██
        ██░░░░██░░░░░░████████░░██░░░░██████░░████████
        ████░░██████░░░░██░░░░██░░██░░████░░██████████
        ██████████████████░░██░░████░░██████░░██░░████
        ██░░░░░░░░░░░░░░████████████░░░░██░░░░░░██████
        ██░░██████████░░██████░░░░░░░░░░████░░░░██░░██
        ██░░██░░░░░░██░░████░░██░░████░░░░██░░░░░░░░██
        ██░░██░░░░░░██░░██░░░░░░████░░██████░░░░░░████
        ██░░██░░░░░░██░░██░░██░░░░██░░██████░░████████
        ██░░██████████░░██░░░░██░░░░██░░██████████░░██
        ██░░░░░░░░░░░░░░██░░░░░░░░░░████░░░░██░░██████
        ██████████████████████████████████████████████"
      `)
  })

  it('render-unicode-compact', () => {
    const code = renderUnicodeCompact('qrcode', { invert: false })
    // console.log(code)
    expect(`\n${code}`)
      .toMatchInlineSnapshot(`
        "
        █▀▀▀▀▀▀▀█▀▀██▀█▀▀▀▀▀▀▀█
        █ █▀▀▀█ █▀▄▀█ █ █▀▀▀█ █
        █ █   █ █ ▀▀▄██ █   █ █
        █ ▀▀▀▀▀ █▀█▀█▀█ ▀▀▀▀▀ █
        █▀▀▀▀██▀█▀▄ ██▀██▀▀▀█▀█
        █▀█ ▀▄█▀ ▄▄██ ▀▀ ▀▀   █
        █▄ █▄▄ ▀█▀▀▄▀▄ ██▀▄████
        █▀▀▀▀▀▀▀█▄█▄██ ▀█▀ ▀▄██
        █ █▀▀▀█ ██▀▄ ▄▄ ▀█  ▀ █
        █ █   █ █ ▄ ▀█ ███ ▄▄██
        █ ▀▀▀▀▀ █  ▀  █▄▀▀█▀█▄█
        ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀"
      `)
  })

  // it('render-ansi', () => {
  //   console.log(renderANSI('qrcode'))
  // })

  it('render-svg', () => {
    const svg = renderSVG('qrcode')
    expect(svg.startsWith('<svg')).toBe(true)
    expect(svg.endsWith('</svg>')).toBe(true)
    expect(svg).toMatchFileSnapshot('./output/out1.svg')
  })

  it('render-svg-custom-colors', () => {
    const svg = renderSVG('test', {
      whiteColor: '#E4D156',
      blackColor: '#333',
    })

    expect(svg).toContain('fill="#E4D156"')
    expect(svg).toContain('fill="#333"')
  })

  it('render-svg-custom-pixel-size', () => {
    const svg = renderSVG('test', { pixelSize: 5 })
    expect(svg).toContain('h5v5h-5z')
  })

  it('render-svg-escapes-color-attrs', () => {
    const svg = renderSVG('test', {
      whiteColor: '"><script>alert(1)</script>',
      blackColor: 'red',
    })

    expect(svg).not.toContain('<script>')
    expect(svg).toContain('&quot;&gt;&lt;script&gt;')
  })
})
