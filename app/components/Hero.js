"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"

const TEXT = "WELCOME ITZFIZZ"

export default function Hero() {
  const carRef = useRef(null)
  const greenRef = useRef(null)
  const valueAddRef = useRef(null)
  const letterRefs = useRef([])
  const box58Ref = useRef(null)
  const box27Ref = useRef(null)
  const box23Ref = useRef(null)
  const box40Ref = useRef(null)

  const progressRef = useRef(0)
  const tlRef = useRef(null)

  useLayoutEffect(() => {
    const car = carRef.current
    const trail = greenRef.current
    const valueAdd = valueAddRef.current
    const letters = letterRefs.current.filter(Boolean)

    const roadWidth = window.innerWidth
    const travelEnd = roadWidth - 120
    const initialProgress = 0.025
    const carWidth = 160

    gsap.set(greenRef.current, { width: travelEnd * initialProgress })
    gsap.set(
      [box58Ref.current, box27Ref.current, box23Ref.current, box40Ref.current],
      { opacity: 0, y: 30, scale: 0.92 }
    )

    const tl = gsap.timeline({ paused: true })

    tl.fromTo(car, { x: -2 }, { x: travelEnd, ease: "none", duration: 1 }, 0)
    tl.to(trail, { width: travelEnd + 60, ease: "none", duration: 1 }, 0)

    const updateLetters = () => {
      const progress = tl.progress()
      const carCenterX = -30 + progress * travelEnd + carWidth / 2
      if (valueAdd && letters.length) {
        const rect = valueAdd.getBoundingClientRect()
        letters.forEach((letter, i) => {
          if (!letter) return
          const letterX = rect.left + (letter.offsetLeft || 0)
          letter.style.opacity = carCenterX >= letterX ? "1" : "0"
        })
      }
    }

    tl.eventCallback("onUpdate", updateLetters)

    // 58% — fade in + color change 1 → 2 → 3
    tl.fromTo(box58Ref.current, { opacity: 0, y: 30, scale: 0.92, backgroundColor: "#f5f9c6" }, { opacity: 1, y: 0, scale: 1, duration: 0.12, ease: "back.out(1.4)" }, 0.25)
    tl.to(box58Ref.current, { backgroundColor: "#c8e635", duration: 0.1 }, 0.32)
    tl.to(box58Ref.current, { backgroundColor: "#b8d630", duration: 0.08 }, 0.40)

    // 23% — fade in + color change 1 → 2 → 3
    tl.fromTo(box23Ref.current, { opacity: 0, y: 30, scale: 0.92, backgroundColor: "#bae6fd" }, { opacity: 1, y: 0, scale: 1, duration: 0.12, ease: "back.out(1.4)" }, 0.50)
    tl.to(box23Ref.current, { backgroundColor: "#7dd3fc", duration: 0.1 }, 0.58)
    tl.to(box23Ref.current, { backgroundColor: "#38bdf8", duration: 0.08 }, 0.66)

    // 27% — fade in + color change 1 → 2 → 3
    tl.fromTo(box27Ref.current, { opacity: 0, y: 30, scale: 0.92, backgroundColor: "#555555" }, { opacity: 1, y: 0, scale: 1, duration: 0.12, ease: "back.out(1.4)" }, 0.72)
    tl.to(box27Ref.current, { backgroundColor: "#2e2e2e", duration: 0.1 }, 0.80)
    tl.to(box27Ref.current, { backgroundColor: "#1a1a1a", duration: 0.08 }, 0.88)

    // 40% — fade in + color change 1 → 2 → 3
    tl.fromTo(box40Ref.current, { opacity: 0, y: 30, scale: 0.92, backgroundColor: "#fed7aa" }, { opacity: 1, y: 0, scale: 1, duration: 0.12, ease: "back.out(1.4)" }, 0.90)
    tl.to(box40Ref.current, { backgroundColor: "#f97316", duration: 0.1 }, 0.94)
    tl.to(box40Ref.current, { backgroundColor: "#ea580c", duration: 0.08 }, 0.98)

    // Subtle fade-out then fade-back for cards (opacity pulse)
    ;[
      [box58Ref, 0.25],
      [box23Ref, 0.50],
      [box27Ref, 0.72],
      [box40Ref, 0.90],
    ].forEach(([ref, start]) => {
      tl.to(ref.current, { opacity: 0.9, duration: 0.03 }, start + 0.05)
      tl.to(ref.current, { opacity: 1, duration: 0.05 }, start + 0.08)
    })

    tlRef.current = tl
    progressRef.current = initialProgress
    tl.progress(initialProgress)
    updateLetters()

    const SPEED = 0.0008
    const onWheel = (e) => {
      progressRef.current = Math.min(1, Math.max(initialProgress, progressRef.current + e.deltaY * SPEED))
      gsap.to(tl, { progress: progressRef.current, duration: 0.6, ease: "power2.out", overwrite: true })
    }

    window.addEventListener("wheel", onWheel, { passive: true })
    return () => window.removeEventListener("wheel", onWheel)
  }, [])

  const boxStyle = (bg) => ({
    backgroundColor: bg,
    minWidth: "220px",
    padding: "1.6rem 2rem",
    borderRadius: "10px",
  })

  return (
    <section
      className="relative w-full overflow-hidden flex items-center"
      style={{ height: "100vh", backgroundColor: "#d1d5db" }}
    >
      {/* STAT CARDS — TOP ROW */}
      <div className="absolute flex gap-6 z-20" style={{ top: "10%", right: "10%" }}>
        <div ref={box58Ref} style={{ ...boxStyle("#c8e635"), opacity: 0, transform: "translateY(30px) scale(0.92)" }}>
          <span className="block font-black text-black leading-none" style={{ fontSize: "4rem" }}>58%</span>
          <p className="mt-2 text-gray-800" style={{ fontSize: "0.95rem" }}>Increase in pick up point use</p>
        </div>
        <div ref={box27Ref} style={{ ...boxStyle("#2e2e2e"), opacity: 0, transform: "translateY(30px) scale(0.92)" }}>
          <span className="block font-black text-white leading-none" style={{ fontSize: "4rem" }}>27%</span>
          <p className="mt-2 text-gray-300" style={{ fontSize: "0.95rem" }}>Increase in pick up point use</p>
        </div>
      </div>

      {/* BLACK ROAD */}
      <div
        className="absolute left-0 w-full z-0"
        style={{ height: "160px", top: "50%", transform: "translateY(-50%)", backgroundColor: "#111111" }}
      >
        <div className="absolute w-full" style={{ top: "50%", borderTop: "3px dashed rgba(255,255,255,0.2)" }} />
        <div className="absolute top-0 left-0 w-full h-1 bg-white opacity-10" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white opacity-10" />
      </div>

      {/* GREEN TRAIL + LETTERS */}
      <div
        ref={greenRef}
        className="absolute left-0 flex items-center overflow-hidden z-10"
        style={{
          width: "4.75vw",
          height: "160px",
          top: "50%",
          transform: "translateY(-50%)",
          backgroundColor: "#4ade80",
        }}
      >
        <div
          ref={valueAddRef}
          className="flex gap-[0.2rem] font-black uppercase leading-none"
          style={{
            fontSize: "clamp(2.5rem, 7vw, 7rem)",
            paddingLeft: "7rem",
            letterSpacing: "0.05em",
            color: "#111",
          }}
        >
          {TEXT.split("").map((char, i) => (
            <span
              key={i}
              ref={(el) => (letterRefs.current[i] = el)}
              style={{ opacity: 0 }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
      </div>

      {/* CAR */}
      <img
        ref={carRef}
        src="/car.png"
        alt="Car"
        className="absolute z-[15] pointer-events-none select-none"
        style={{
          left: "-30px",
          height: "160px",
          width: "auto",
          top: "50%",
          transform: "translate(calc((100vw - 120px) * 0.025), -50%)",
          objectFit: "contain",
        }}
      />

      {/* STAT CARDS — BOTTOM ROW */}
      <div className="absolute flex gap-6 z-20" style={{ bottom: "10%", right: "10%" }}>
        <div ref={box23Ref} style={{ ...boxStyle("#7dd3fc"), opacity: 0, transform: "translateY(30px) scale(0.92)" }}>
          <span className="block font-black text-black leading-none" style={{ fontSize: "4rem" }}>23%</span>
          <p className="mt-2 text-gray-800" style={{ fontSize: "0.95rem" }}>Decreased in customer phone calls</p>
        </div>
        <div ref={box40Ref} style={{ ...boxStyle("#f97316"), opacity: 0, transform: "translateY(30px) scale(0.92)" }}>
          <span className="block font-black text-black leading-none" style={{ fontSize: "4rem" }}>40%</span>
          <p className="mt-2 text-black/90" style={{ fontSize: "0.95rem" }}>Decreased in customer phone calls</p>
        </div>
      </div>

      {/* SCROLL HINT */}
      <div
        className="absolute bottom-6 left-1/2 z-20 flex flex-col items-center gap-1"
        style={{ transform: "translateX(-50%)", opacity: 0.5 }}
      >
        <p className="text-xs tracking-widest uppercase text-gray-600">Scroll to drive</p>
        <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
          <rect x="1" y="1" width="18" height="26" rx="9" stroke="#555" strokeWidth="2" />
          <rect x="8" y="5" width="4" height="7" rx="2" fill="#555">
            <animate attributeName="y" values="5;13;5" dur="1.6s" repeatCount="indefinite" />
          </rect>
        </svg>
      </div>
    </section>
  )
}
