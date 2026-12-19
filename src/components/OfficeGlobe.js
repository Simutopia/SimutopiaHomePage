import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Box, useMediaQuery } from "@mui/material";
import Globe from "react-globe.gl";
import { ShaderMaterial, TextureLoader, Vector2 } from "three";
import {
  century,
  declination,
  equationOfTime,
} from "solar-calculator";
import { flagSvgMarkup } from "./FlagIcon";
import offices from "../data/offices";
import { formatOfficeTime } from "../utils/officeTime";
import { colors } from "../theme/tokens";

const BACKGROUND_TEXTURE =
  "https://cdn.jsdelivr.net/npm/three-globe/example/img/night-sky.png";
const DAY_TEXTURE =
  "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-day.jpg";
const NIGHT_TEXTURE =
  "https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg";

const dayNightShader = {
  vertexShader: `
    varying vec3 vNormal;
    varying vec2 vUv;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    #define PI 3.141592653589793
    uniform sampler2D dayTexture;
    uniform sampler2D nightTexture;
    uniform vec2 sunPosition;
    uniform vec2 globeRotation;
    varying vec3 vNormal;
    varying vec2 vUv;

    float toRad(in float a) {
      return a * PI / 180.0;
    }

    vec3 Polar2Cartesian(in vec2 c) {
      float theta = toRad(90.0 - c.x);
      float phi = toRad(90.0 - c.y);
      return vec3(
        sin(phi) * cos(theta),
        cos(phi),
        sin(phi) * sin(theta)
      );
    }

    void main() {
      float invLon = toRad(globeRotation.x);
      float invLat = -toRad(globeRotation.y);
      mat3 rotX = mat3(
        1, 0, 0,
        0, cos(invLat), -sin(invLat),
        0, sin(invLat), cos(invLat)
      );
      mat3 rotY = mat3(
        cos(invLon), 0, sin(invLon),
        0, 1, 0,
        -sin(invLon), 0, cos(invLon)
      );
      vec3 rotatedSunDirection = rotX * rotY * Polar2Cartesian(sunPosition);
      float intensity = dot(normalize(vNormal), normalize(rotatedSunDirection));
      vec4 dayColor = texture2D(dayTexture, vUv);
      vec4 nightColor = texture2D(nightTexture, vUv);
      // Lift city lights so the night side stays readable on the contact globe.
      nightColor.rgb = pow(max(nightColor.rgb, vec3(0.0)), vec3(0.72)) * 1.85;
      float blendFactor = smoothstep(-0.1, 0.1, intensity);
      gl_FragColor = mix(nightColor, dayColor, blendFactor);
    }
  `,
};

const sunPosAt = (dt) => {
  const day = new Date(+dt).setUTCHours(0, 0, 0, 0);
  const t = century(dt);
  const longitude = ((day - dt) / 864e5) * 360 - 180;
  return [longitude - equationOfTime(t) / 4, declination(t)];
};

const createPinElement = (office, isActive, onSelect) => {
  const root = document.createElement("button");
  root.type = "button";
  root.setAttribute("aria-label", `${office.name} location`);
  root.style.cssText = [
    "appearance:none",
    "border:0",
    "background:transparent",
    "padding:0",
    "cursor:pointer",
    "display:block",
    "position:relative",
    "overflow:visible",
    "pointer-events:auto",
  ].join(";");

  const flagWrap = document.createElement("span");
  flagWrap.style.cssText = [
    "display:inline-flex",
    "align-items:center",
    "justify-content:center",
    `width:${isActive ? 34 : 28}px`,
    `height:${isActive ? 20 : 16}px`,
    "border-radius:3px",
    "overflow:hidden",
    "box-shadow:0 0 0 2px rgba(255,255,255,0.55), 0 0 14px rgba(0,0,0,0.45)",
    "background:#fff",
  ].join(";");
  flagWrap.innerHTML = flagSvgMarkup[office.flagCode] || "";

  const labelWrap = document.createElement("span");
  labelWrap.style.cssText = [
    "position:absolute",
    "left:50%",
    "bottom:100%",
    "transform:translateX(-50%)",
    "margin-bottom:10px",
    "display:flex",
    "flex-direction:column",
    "align-items:center",
    "gap:2px",
    "pointer-events:none",
  ].join(";");

  const label = document.createElement("span");
  label.textContent = office.city;
  label.style.cssText = [
    "color:#fff",
    'font:600 12px/1.2 "IBM Plex Sans",Segoe UI,sans-serif',
    "text-shadow:0 1px 4px rgba(0,0,0,0.75)",
    "white-space:nowrap",
    `opacity:${isActive ? 1 : 0.85}`,
  ].join(";");

  const timeLabel = document.createElement("span");
  timeLabel.className = "office-pin-time";
  timeLabel.dataset.officeTimezone = office.timeZone;
  timeLabel.textContent = formatOfficeTime(office.timeZone);
  timeLabel.style.cssText = [
    "color:rgba(255,255,255,0.92)",
    'font:500 11px/1.2 "IBM Plex Sans",Segoe UI,sans-serif',
    "text-shadow:0 1px 4px rgba(0,0,0,0.75)",
    "white-space:nowrap",
    `opacity:${isActive ? 0.95 : 0.8}`,
  ].join(";");

  labelWrap.appendChild(label);
  labelWrap.appendChild(timeLabel);
  root.appendChild(flagWrap);
  root.appendChild(labelWrap);
  root.addEventListener("click", (event) => {
    event.stopPropagation();
    onSelect(office.id);
  });

  return root;
};

const OfficeGlobe = ({ activeOfficeId, onSelectOffice, now }) => {
  const containerRef = useRef(null);
  const globeRef = useRef(null);
  const globeMaterialRef = useRef(null);
  const [size, setSize] = useState({ width: 480, height: 480 });
  const [globeMaterial, setGlobeMaterial] = useState(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const clockMs = now ?? Date.now();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;

    const updateSize = () => {
      const width = node.clientWidth || 480;
      const height = Math.min(Math.max(width, 320), 560);
      setSize({ width, height });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loader = new TextureLoader();

    Promise.all([loader.loadAsync(DAY_TEXTURE), loader.loadAsync(NIGHT_TEXTURE)])
      .then(([dayTexture, nightTexture]) => {
        if (cancelled) return;
        const [lng, lat] = sunPosAt(Date.now());
        const material = new ShaderMaterial({
          uniforms: {
            dayTexture: { value: dayTexture },
            nightTexture: { value: nightTexture },
            sunPosition: { value: new Vector2(lng, lat) },
            globeRotation: { value: new Vector2() },
          },
          vertexShader: dayNightShader.vertexShader,
          fragmentShader: dayNightShader.fragmentShader,
          toneMapped: false,
        });
        globeMaterialRef.current = material;
        setGlobeMaterial(material);
      })
      .catch(() => {
        // Keep globe unmounted if textures fail; office cards still show times.
      });

    return () => {
      cancelled = true;
      if (globeMaterialRef.current) {
        globeMaterialRef.current.dispose();
        globeMaterialRef.current = null;
      }
    };
  }, []);

  // Refresh sun position about once a minute.
  useEffect(() => {
    if (!globeMaterial) return undefined;
    const applySun = () => {
      const [lng, lat] = sunPosAt(Date.now());
      globeMaterial.uniforms.sunPosition.value.set(lng, lat);
    };
    applySun();
    const id = window.setInterval(applySun, 60_000);
    return () => window.clearInterval(id);
  }, [globeMaterial]);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || !globeMaterial) return undefined;

    const active =
      offices.find((office) => office.id === activeOfficeId) || offices[0];

    globe.pointOfView(
      { lat: active.lat - 8, lng: active.lng, altitude: 1.85 },
      prefersReducedMotion ? 0 : 1000
    );

    if (typeof globe.controls === "function") {
      const controls = globe.controls();
      controls.autoRotate = !prefersReducedMotion;
      controls.autoRotateSpeed = 0.45;
      controls.enableZoom = false;
    }

    return undefined;
  }, [activeOfficeId, prefersReducedMotion, size.width, globeMaterial]);

  const arcsData = useMemo(
    () => [
      {
        startLat: offices[0].lat,
        startLng: offices[0].lng,
        endLat: offices[1].lat,
        endLng: offices[1].lng,
        color: [colors.accentSoft, colors.accentBlueSoft],
      },
    ],
    []
  );

  const markerData = useMemo(
    () =>
      offices.map((office) => ({
        ...office,
        isActive: office.id === activeOfficeId,
      })),
    [activeOfficeId]
  );

  // Update pin clock text in place to avoid remounting HTML markers every second.
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    root.querySelectorAll("[data-office-timezone]").forEach((node) => {
      const timeZone = node.getAttribute("data-office-timezone");
      if (!timeZone) return;
      node.textContent = formatOfficeTime(timeZone, new Date(clockMs));
    });
  }, [clockMs]);

  const handlePinSelect = useCallback(
    (officeId) => {
      onSelectOffice?.(officeId);
    },
    [onSelectOffice]
  );

  const htmlElement = useCallback(
    (office) => createPinElement(office, office.isActive, handlePinSelect),
    [handlePinSelect]
  );

  const handleZoom = useCallback(({ lng, lat }) => {
    const material = globeMaterialRef.current;
    if (!material) return;
    material.uniforms.globeRotation.value.set(lng, lat);
  }, []);

  return (
    <Box
      ref={containerRef}
      aria-label="Globe showing Simutopia office locations in the United States and India"
      sx={{
        width: "100%",
        maxWidth: 560,
        mx: "auto",
        height: size.height,
        borderRadius: 2,
        overflow: "hidden",
        bgcolor: "#0b1220",
      }}
    >
      {globeMaterial ? (
        <Globe
          ref={globeRef}
          width={size.width}
          height={size.height}
          backgroundImageUrl={BACKGROUND_TEXTURE}
          globeMaterial={globeMaterial}
          atmosphereColor={colors.accentSoft}
          atmosphereAltitude={0.12}
          pointsData={markerData}
          pointLat="lat"
          pointLng="lng"
          pointColor="color"
          pointAltitude={0.08}
          pointRadius={0.45}
          pointLabel="name"
          htmlElementsData={markerData}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.02}
          htmlElement={htmlElement}
          arcsData={arcsData}
          arcColor="color"
          arcDashLength={0.4}
          arcDashGap={0.2}
          arcDashAnimateTime={prefersReducedMotion ? 0 : 2500}
          arcStroke={0.6}
          animateIn={!prefersReducedMotion}
          onZoom={handleZoom}
          onGlobeReady={() => {
            const globe = globeRef.current;
            if (!globe || typeof globe.controls !== "function") return;
            const controls = globe.controls();
            controls.autoRotate = !prefersReducedMotion;
            controls.autoRotateSpeed = 0.45;
            controls.enableZoom = false;

            // Sync initial POV into shader rotation.
            if (typeof globe.pointOfView === "function") {
              const pov = globe.pointOfView();
              if (pov && globeMaterialRef.current) {
                globeMaterialRef.current.uniforms.globeRotation.value.set(
                  pov.lng,
                  pov.lat
                );
              }
            }
          }}
        />
      ) : null}
    </Box>
  );
};

export default OfficeGlobe;
