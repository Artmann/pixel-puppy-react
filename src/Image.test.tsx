import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Image } from './Image'

describe('Image', () => {
  const project = 'test-project'
  const src = 'https://example.com/image.jpg'

  describe('basic rendering', () => {
    it('renders an img element', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image')
      expect(img).toBeInTheDocument()
      expect(img.tagName).toBe('IMG')
    })

    it('builds URL with default format (webp)', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      // Default strategy uses smallest breakpoint (480) as fallback
      expect(img.src).toBe(
        'https://pixelpuppy.io/api/image?project=test-project&url=https%3A%2F%2Fexample.com%2Fimage.jpg&format=webp&width=480'
      )
    })
  })

  describe('transformation options', () => {
    it('applies width transformation', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
          width={800}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      // Width-based strategy uses provided width as fallback
      expect(img.src).toContain('width=800')
    })

    it('applies format transformation', () => {
      render(
        <Image
          alt="Test image"
          format="png"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.src).toContain('format=png')
    })

    it('applies both width and format', () => {
      render(
        <Image
          alt="Test image"
          format="png"
          project={project}
          src={src}
          width={1200}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.src).toContain('width=1200')
      expect(img.src).toContain('format=png')
    })
  })

  describe('HTML img attributes', () => {
    it('forwards alt attribute', () => {
      render(
        <Image
          alt="Beautiful landscape"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Beautiful landscape')
      expect(img).toBeInTheDocument()
    })

    it('forwards className attribute', () => {
      render(
        <Image
          alt="Test image"
          className="rounded-lg shadow-md"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image')
      expect(img).toHaveClass('rounded-lg', 'shadow-md')
    })

    it('forwards loading attribute', () => {
      render(
        <Image
          alt="Test image"
          loading="lazy"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.getAttribute('loading')).toBe('lazy')
    })

    it('forwards style attribute', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
          style={{ maxWidth: '100%' }}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.style.maxWidth).toBe('100%')
    })

    it('forwards data attributes', () => {
      render(
        <Image
          alt="Test image"
          data-testid="custom-test-id"
          project={project}
          src={src}
        />
      )

      const img = screen.getByTestId('custom-test-id')
      expect(img).toBeInTheDocument()
    })
  })

  describe('ref forwarding', () => {
    it('forwards ref to img element', () => {
      const ref = createRef<HTMLImageElement>()

      render(
        <Image
          alt="Test image"
          project={project}
          ref={ref}
          src={src}
        />
      )

      expect(ref.current).toBeInstanceOf(HTMLImageElement)
      expect(ref.current?.tagName).toBe('IMG')
    })

    it('allows accessing img element through ref', () => {
      const ref = createRef<HTMLImageElement>()

      render(
        <Image
          alt="Test image"
          project={project}
          ref={ref}
          src={src}
        />
      )

      expect(ref.current?.src).toContain('pixelpuppy.io')
      expect(ref.current?.alt).toBe('Test image')
    })
  })

  describe('real-world URLs', () => {
    const testUrls = [
      'https://images.unsplash.com/photo-1234567890',
      'https://www.producthunt.com/image.png',
      'https://lh3.googleusercontent.com/photo',
      'https://cdn.example.com/images/large.jpg?v=123',
      'https://example.com/path/to/image.webp'
    ]

    testUrls.forEach((url) => {
      it(`handles ${url}`, () => {
        render(
          <Image
            alt="Test image"
            project={project}
            src={url}
          />
        )

        const img = screen.getByAltText('Test image') as HTMLImageElement
        expect(img.src).toContain(encodeURIComponent(url))
      })
    })
  })

  describe('common image sizes', () => {
    const sizes = [
      { width: 320, label: 'mobile' },
      { width: 640, label: 'tablet' },
      { width: 1024, label: 'desktop' },
      { width: 1920, label: 'full-hd' }
    ]

    sizes.forEach(({ width, label }) => {
      it(`handles ${label} size (${width}px)`, () => {
        render(
          <Image
            alt="Test image"
            project={project}
            src={src}
            width={width}
          />
        )

        const img = screen.getByAltText('Test image') as HTMLImageElement
        // Width-based strategy uses provided width as fallback
        expect(img.src).toContain(`width=${width}`)
      })
    })
  })

  describe('format and size combinations', () => {
    const formats: Array<'webp' | 'png'> = ['webp', 'png']
    const widths = [640, 1280]

    formats.forEach((format) => {
      widths.forEach((width) => {
        it(`handles ${format} format with ${width}px width`, () => {
          render(
            <Image
              alt="Test image"
              format={format}
              project={project}
              src={src}
              width={width}
            />
          )

          const img = screen.getByAltText('Test image') as HTMLImageElement
          expect(img.src).toContain(`format=${format}`)
          // Width-based strategy uses provided width as fallback
          expect(img.src).toContain(`width=${width}`)
        })
      })
    })
  })

  describe('responsive images (srcset)', () => {
    it('generates srcset with common device widths when no width provided', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      const srcset = img.srcset

      // Should contain all common device widths with w-descriptors including 480
      expect(srcset).toContain('480w')
      expect(srcset).toContain('640w')
      expect(srcset).toContain('750w')
      expect(srcset).toContain('828w')
      expect(srcset).toContain('1080w')
      expect(srcset).toContain('1200w')
      expect(srcset).toContain('1920w')
      expect(srcset).toContain('2048w')
      expect(srcset).toContain('3840w')
    })

    it('uses width-based strategy with all breakpoints when width provided', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
          width={800}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      const srcset = img.srcset

      // Should use w-descriptors
      expect(srcset).toMatch(/\d+w/)
      // Should include all common device breakpoints
      expect(srcset).toContain('480w')
      expect(srcset).toContain('640w')
      expect(srcset).toContain('1920w')
      // Should include provided width and 2x
      expect(srcset).toContain('800w')
      expect(srcset).toContain('1600w') // 2x
    })

    it('generates srcset without width prop', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.srcset).toBeTruthy()
      expect(img.srcset.length).toBeGreaterThan(0)
    })

    it('uses sizes-based strategy when sizes provided', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          sizes="(min-width: 768px) 50vw, 100vw"
          src={src}
          width={800}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      const srcset = img.srcset

      // Should use w-descriptors when sizes is provided
      expect(srcset).toMatch(/\d+w/)
      // Should contain the provided width
      expect(srcset).toContain('800w')
    })

    it('includes correct URLs in srcset', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          sizes="100vw"
          src={src}
          width={800}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      const srcset = img.srcset

      // Each srcset entry should be a valid Pixel Puppy URL
      expect(srcset).toContain('pixelpuppy.io/api/image')
      expect(srcset).toContain('project=test-project')
      expect(srcset).toContain(encodeURIComponent(src))
    })

    it('uses correct format in srcset URLs', () => {
      render(
        <Image
          alt="Test image"
          format="png"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      const srcset = img.srcset

      // All srcset URLs should use the specified format
      expect(srcset).toContain('format=png')
      expect(srcset).not.toContain('format=webp')
    })
  })

  describe('sizes attribute', () => {
    it('generates default sizes="100vw" when no width or sizes provided', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.sizes).toBe('100vw')
    })

    it('sets default sizes when using width-based strategy (width only)', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          src={src}
          width={800}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      // Width-based strategy uses default responsive sizes
      expect(img.sizes).toBe('(min-width: 1024px) 1024px, 100vw')
    })

    it('uses custom sizes when provided', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          sizes="(min-width: 768px) 50vw, 100vw"
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.sizes).toBe('(min-width: 768px) 50vw, 100vw')
    })

    it('uses custom sizes with width prop', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          sizes="(min-width: 1200px) 1200px, 100vw"
          src={src}
          width={1200}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.sizes).toBe('(min-width: 1200px) 1200px, 100vw')
    })
  })

  describe('non-responsive mode', () => {
    it('returns only src with no srcset when responsive is false', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          responsive={false}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.src).toBeTruthy()
      expect(img.srcset).toBeFalsy()
      expect(img.sizes).toBeFalsy()
    })

    it('includes width in single URL when provided', () => {
      render(
        <Image
          alt="Test image"
          project={project}
          responsive={false}
          src={src}
          width={800}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.src).toContain('width=800')
      expect(img.srcset).toBeFalsy()
    })

    it('includes format in single URL when specified', () => {
      render(
        <Image
          alt="Test image"
          format="png"
          project={project}
          responsive={false}
          src={src}
        />
      )

      const img = screen.getByAltText('Test image') as HTMLImageElement
      expect(img.src).toContain('format=png')
      expect(img.srcset).toBeFalsy()
    })
  })
})
