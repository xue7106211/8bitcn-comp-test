import * as React from "react"

export interface PixelBorderProps {
  /**
   * Whether to show the pixel border
   */
  showBorder?: boolean
  /**
   * Whether to show shadow effects
   */
  showShadow?: boolean
  /**
   * Icon mode uses different sizing
   */
  iconMode?: boolean
  /**
   * Segmented mode uses split vertical borders (for alert-style components)
   */
  segmented?: boolean
  /**
   * Custom border color class (defaults to "bg-foreground dark:bg-ring")
   */
  borderColor?: string
  /**
   * Custom shadow color class (defaults to "bg-foreground/20")
   */
  shadowColor?: string
}

/**
 * Reusable pixel border component for 8bit styled components.
 * Creates a retro pixel-art border effect with optional shadows.
 */
export const PixelBorder: React.FC<PixelBorderProps> = ({
  showBorder = true,
  showShadow = false,
  iconMode = false,
  segmented = false,
  borderColor = "bg-foreground dark:bg-ring",
  shadowColor = "bg-foreground/20",
}) => {
  if (!showBorder) return null

  if (iconMode) {
    return (
      <>
        <div
          className={`absolute top-0 left-0 w-full h-[5px] md:h-1.5 ${borderColor} pointer-events-none`}
        />
        <div
          className={`absolute bottom-0 w-full h-[5px] md:h-1.5 ${borderColor} pointer-events-none`}
        />
        <div
          className={`absolute top-1 -left-1 w-[5px] md:w-1.5 h-1/2 ${borderColor} pointer-events-none`}
        />
        <div
          className={`absolute bottom-1 -left-1 w-[5px] md:w-1.5 h-1/2 ${borderColor} pointer-events-none`}
        />
        <div
          className={`absolute top-1 -right-1 w-[5px] md:w-1.5 h-1/2 ${borderColor} pointer-events-none`}
        />
        <div
          className={`absolute bottom-1 -right-1 w-[5px] md:w-1.5 h-1/2 ${borderColor} pointer-events-none`}
        />
      </>
    )
  }

  return (
    <>
      {/* Pixelated border */}
      <div className={`absolute -top-1.5 w-1/2 left-1.5 h-1.5 ${borderColor}`} />
      <div className={`absolute -top-1.5 w-1/2 right-1.5 h-1.5 ${borderColor}`} />
      <div className={`absolute -bottom-1.5 w-1/2 left-1.5 h-1.5 ${borderColor}`} />
      <div className={`absolute -bottom-1.5 w-1/2 right-1.5 h-1.5 ${borderColor}`} />
      <div className={`absolute top-0 left-0 size-1.5 ${borderColor}`} />
      <div className={`absolute top-0 right-0 size-1.5 ${borderColor}`} />
      <div className={`absolute bottom-0 left-0 size-1.5 ${borderColor}`} />
      <div className={`absolute bottom-0 right-0 size-1.5 ${borderColor}`} />

      {/* Vertical borders - different for segmented vs continuous */}
      {segmented ? (
        <>
          <div className={`absolute top-1.5 -left-1.5 h-1/2 w-1.5 ${borderColor}`} />
          <div className={`absolute bottom-1.5 -left-1.5 h-1/2 w-1.5 ${borderColor}`} />
          <div className={`absolute top-1.5 -right-1.5 h-1/2 w-1.5 ${borderColor}`} />
          <div className={`absolute bottom-1.5 -right-1.5 h-1/2 w-1.5 ${borderColor}`} />
        </>
      ) : (
        <>
          <div className={`absolute top-1.5 -left-1.5 h-[calc(100%-12px)] w-1.5 ${borderColor}`} />
          <div className={`absolute top-1.5 -right-1.5 h-[calc(100%-12px)] w-1.5 ${borderColor}`} />
        </>
      )}

      {showShadow && (
        <>
          {/* Top shadow */}
          <div className={`absolute top-0 left-0 w-full h-1.5 ${shadowColor}`} />
          <div className={`absolute top-1.5 left-0 w-3 h-1.5 ${shadowColor}`} />

          {/* Bottom shadow */}
          <div className={`absolute bottom-0 left-0 w-full h-1.5 ${shadowColor}`} />
          <div className={`absolute bottom-1.5 right-0 w-3 h-1.5 ${shadowColor}`} />
        </>
      )}
    </>
  )
}
