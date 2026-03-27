"use client";

import { useRef, useEffect, useImperativeHandle, forwardRef } from "react";
import { Odontogram as OdontogramClass } from "./odontogram";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface OdontogramCanvasRef {
  /**
   * Set interaction mode (AMF, COF, FIS, CARIES, etc)
   */
  setMode: (mode: number) => void;

  /**
   * Set geometry by position (for programmatic updates)
   */
  setGeometryByPos: (data: { code: string; pos: string }[]) => void;

  /**
   * Get canvas as base64 data URL (for export/download)
   */
  getDataURL: () => string;

  /**
   * Get current geometry data in FDI JSON format
   */
  getGeometry: () => unknown;

  /**
   * Load odontogram from FDI JSON data
   */
  loadFromJson: (jsonData: unknown) => void;

  /**
   * Get raw odontogram instance (for advanced usage)
   */
  getInstance: () => InstanceType<typeof OdontogramClass> | null;
}

interface OdontogramCanvasProps {
  /**
   * Canvas width in pixels
   */
  width?: number;

  /**
   * Canvas height in pixels
   */
  height?: number;

  /**
   * Callback when odontogram geometry changes
   */
  onChange?: (geometry: unknown) => void;

  /**
   * Additional CSS class name
   */
  className?: string;

  /**
   * Initial mode (default: ODONTOGRAM_MODE_DEFAULT = 0)
   */
  initialMode?: number;

  /**
   * Initial JSON data to load
   */
  initialData?: unknown;
}

// ============================================================================
// COMPONENT
// ============================================================================

const OdontogramCanvas = forwardRef<OdontogramCanvasRef, OdontogramCanvasProps>(
  (
    {
      width = 900,
      height = 420,
      onChange,
      className,
      initialMode = 0,
      initialData,
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const instanceRef = useRef<InstanceType<typeof OdontogramClass> | null>(
      null
    );

    // ========================================================================
    // INITIALIZATION
    // ========================================================================

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas || instanceRef.current) { return; }

      // Set canvas dimensions
      canvas.width = width;
      canvas.height = height;

      // Create odontogram instance
      const instance = new OdontogramClass(canvas, {
        width: `${width}px`,
        height: `${height}px`,
      });

      // Set initial mode
      if (initialMode !== 0) {
        instance.setMode(initialMode);
      }

      // Attach onChange callback
      if (onChange) {
        instance.onChange = onChange;
      }

      // Load initial data if provided
      if (initialData) {
        instance.loadFromJson(initialData);
      }

      instanceRef.current = instance;

      // Cleanup on unmount
      return () => {
        instanceRef.current = null;
      };
    }, []); // Only run once on mount

    // ========================================================================
    // UPDATE ONCHANGE CALLBACK
    // ========================================================================

    useEffect(() => {
      if (instanceRef.current) {
        instanceRef.current.onChange = onChange || null;
      }
    }, [onChange]);

    // ========================================================================
    // EXPOSE METHODS VIA REF
    // ========================================================================

    useImperativeHandle(ref, () => ({
      setMode: (mode: number) => {
        if (instanceRef.current) {
          instanceRef.current.active_geometry = null;
          instanceRef.current.setMode(mode);
        }
      },

      setGeometryByPos: (data: { code: string; pos: string }[]) => {
        if (instanceRef.current) {
          instanceRef.current.setGeometryByPos(data);
        }
      },

      getDataURL: () => {
        if (instanceRef.current) {
          return instanceRef.current.getDataURL();
        }
        return "";
      },

      getGeometry: () => {
        if (
          instanceRef.current &&
          typeof instanceRef.current.getGeometryData === "function"
        ) {
          return instanceRef.current.getGeometryData();
        }
        return null;
      },

      loadFromJson: (jsonData: unknown) => {
        if (
          instanceRef.current &&
          typeof instanceRef.current.loadFromJson === "function"
        ) {
          instanceRef.current.loadFromJson(jsonData);
        }
      },

      getInstance: () => {
        return instanceRef.current;
      },
    }));

    // ========================================================================
    // RENDER
    // ========================================================================

    return (
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className={className}
        style={{
          border: "1px solid #dee2e6",
          borderRadius: 8,
          width: "1200px",
          height: "600px",
          display: "block",
          flexShrink: 0,
        }}
      />
    );
  }
);

OdontogramCanvas.displayName = "OdontogramCanvas";

export default OdontogramCanvas;