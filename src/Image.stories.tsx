import type { Meta, StoryObj } from '@storybook/react'
import { Image } from './Image'

const meta = {
  title: 'Components/Image',
  component: Image,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    project: {
      control: 'text',
      description: 'Your Pixel Puppy project identifier'
    },
    src: {
      control: 'text',
      description: 'The URL of the original image to transform'
    },
    width: {
      control: 'number',
      description: 'The desired width in pixels'
    },
    format: {
      control: 'radio',
      options: ['webp', 'png'],
      description: 'The desired image format'
    },
    alt: {
      control: 'text',
      description: 'Alternative text for accessibility'
    },
    loading: {
      control: 'radio',
      options: ['lazy', 'eager'],
      description: 'Loading strategy'
    },
    sizes: {
      control: 'text',
      description:
        'Sizes attribute for responsive images. Defaults to "(min-width: 1024px) 1024px, 100vw"'
    }
  },
  args: {
    project: 'demo',
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    alt: 'Mountain landscape',
    width: 600
  }
} satisfies Meta<typeof Image>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default image with WebP format (automatic optimization).
 * Width is controlled via CSS instead of the width prop, which demonstrates
 * the default responsive strategy with all device breakpoints.
 */
export const Default: Story = {
  args: {
    width: undefined,
    style: { width: '600px', height: 'auto' }
  }
}

/**
 * Image resized to 400px width while maintaining aspect ratio.
 */
export const WithWidth: Story = {
  args: {
    width: 400
  }
}

/**
 * Image in PNG format instead of WebP.
 */
export const PngFormat: Story = {
  args: {
    format: 'png',
    width: 400
  }
}

/**
 * Large image (1920px) suitable for hero sections.
 */
export const LargeHero: Story = {
  args: {
    width: 1920,
    alt: 'Hero image'
  }
}

/**
 * Medium image (800px) suitable for content sections.
 */
export const MediumContent: Story = {
  args: {
    width: 800
  }
}

/**
 * Small thumbnail (200px) suitable for cards or lists.
 */
export const SmallThumbnail: Story = {
  args: {
    width: 200
  }
}

/**
 * Image with custom styling using className.
 */
export const WithCustomStyling: Story = {
  args: {
    width: 400,
    className: 'rounded-lg shadow-lg'
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '20px', backgroundColor: '#f0f0f0' }}>
        <Story />
      </div>
    )
  ]
}

/**
 * Image with lazy loading enabled for better performance.
 */
export const LazyLoading: Story = {
  args: {
    width: 400,
    loading: 'lazy'
  }
}

/**
 * Portrait orientation image.
 */
export const Portrait: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    width: 400,
    alt: 'Portrait photo'
  }
}

/**
 * Landscape orientation image.
 */
export const Landscape: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    width: 600,
    alt: 'Landscape photo'
  }
}

/**
 * Multiple images in a grid layout.
 */
export const ImageGrid: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        maxWidth: '800px'
      }}
    >
      <Image
        alt="Mountain 1"
        project="demo"
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
        width={250}
      />
      <Image
        alt="Mountain 2"
        project="demo"
        src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606"
        width={250}
      />
      <Image
        alt="Mountain 3"
        project="demo"
        src="https://images.unsplash.com/photo-1519904981063-b0cf448d479e"
        width={250}
      />
      <Image
        alt="Lake"
        project="demo"
        src="https://images.unsplash.com/photo-1439066615861-d1af74d74000"
        width={250}
      />
      <Image
        alt="Forest"
        project="demo"
        src="https://images.unsplash.com/photo-1448375240586-882707db888b"
        width={250}
      />
      <Image
        alt="Sunset"
        project="demo"
        src="https://images.unsplash.com/photo-1495616811223-4d98c6e9c869"
        width={250}
      />
    </div>
  )
}

/**
 * Responsive image that adapts to container size.
 */
export const Responsive: Story = {
  args: {
    width: 800,
    style: { maxWidth: '100%', height: 'auto' }
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '600px', padding: '20px' }}>
        <Story />
      </div>
    )
  ]
}

/**
 * Image with automatic srcset generation.
 * The component automatically generates srcset with common device widths
 * (640, 750, 828, 1080, 1200, 1920, 2048, 3840) plus the provided width.
 * The browser will select the most appropriate size based on the device and viewport.
 */
export const WithSrcSet: Story = {
  args: {
    width: 800,
    alt: 'Responsive image with srcset'
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '100%', padding: '20px' }}>
        <p
          style={{
            marginBottom: '16px',
            fontSize: '14px',
            color: '#666'
          }}
        >
          Open DevTools Network tab and resize the viewport to see different
          image sizes being loaded.
        </p>
        <Story />
      </div>
    )
  ]
}

/**
 * Image with custom sizes attribute.
 * The sizes attribute tells the browser how much space the image will occupy,
 * helping it choose the optimal image from the srcset.
 * This example shows an image that takes 50% viewport width on large screens
 * and full width on mobile.
 */
export const WithCustomSizes: Story = {
  args: {
    width: 800,
    sizes: '(min-width: 768px) 50vw, 100vw',
    alt: 'Image with custom sizes'
  },
  decorators: [
    (Story) => (
      <div
        style={{
          maxWidth: '1200px',
          padding: '20px',
          backgroundColor: '#f5f5f5'
        }}
      >
        <p
          style={{
            marginBottom: '16px',
            fontSize: '14px',
            color: '#666'
          }}
        >
          This image uses sizes=&quot;(min-width: 768px) 50vw, 100vw&quot; to
          occupy 50% of viewport on tablets/desktops and full width on mobile.
        </p>
        <div style={{ width: '50%', minWidth: '320px' }}>
          <Story />
        </div>
      </div>
    )
  ]
}

/**
 * Full-width hero image with responsive srcset.
 * Uses default sizes attribute optimized for full-width hero sections.
 */
export const ResponsiveHero: Story = {
  args: {
    width: 1920,
    alt: 'Full-width hero image',
    style: { width: '100%', height: 'auto', display: 'block' }
  },
  parameters: {
    layout: 'fullscreen'
  },
  decorators: [
    (Story) => (
      <div style={{ width: '100%' }}>
        <Story />
      </div>
    )
  ]
}

/**
 * Image without width prop.
 * Even without a width prop, the component generates a responsive srcset
 * with all common device sizes (640-3840px).
 */
export const WithoutWidth: Story = {
  args: {
    alt: 'Image without specific width',
    style: { maxWidth: '100%', height: 'auto' }
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '600px', padding: '20px' }}>
        <p
          style={{
            marginBottom: '16px',
            fontSize: '14px',
            color: '#666'
          }}
        >
          No width specified - srcset includes all common device sizes.
        </p>
        <Story />
      </div>
    )
  ]
}
