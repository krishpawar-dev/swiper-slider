import React from "react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import "./App.css"

function ThumbnailPlugin(mainRef) {
  return (slider) => {
    function removeActive() {
      slider.slides.forEach((slide) => {
        slide.classList.remove("active")
      })
    }
    function addActive(idx) {
      slider.slides[idx].classList.add("active")
    }

    function addClickEvents() {
      slider.slides.forEach((slide, idx) => {
        slide.addEventListener("click", () => {
          if (mainRef.current) mainRef.current.moveToIdx(idx)
        })
      })
    }

    slider.on("created", () => {
      if (!mainRef.current) return
      addActive(slider.track.details.rel)
      addClickEvents()
      mainRef.current.on("animationStarted", (main) => {
        removeActive()
        const next = main.animator.targetIdx || 0
        addActive(main.track.absToRel(next))
        slider.moveToIdx(Math.min(slider.track.details.maxIdx, next))
      })
    })
  }
}

export default function App() {
  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
  })
  const [thumbnailRef] = useKeenSlider(
    {
      initial: 0,
      slides: {
        perView: 4,
        spacing: 10,
      },
    },
    [ThumbnailPlugin(instanceRef)]
  )

  return (
    <>
      <div ref={sliderRef} className="keen-slider">
        <div className="keen-slider__slide number-slide1"><img src="https://i.pinimg.com/736x/c8/21/41/c82141f8075a41ad71c14cead59754f1.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide2"><img src="https://i.pinimg.com/736x/58/48/94/584894d506596621a6c910254df2fb0a.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide3"><img src="https://i.pinimg.com/1200x/9e/a6/83/9ea683e3e69ef7a9f1491c05f7e1f799.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide4"><img src="https://i.pinimg.com/1200x/77/7a/e3/777ae3d67fe1797f9382d7ef8fe9dc74.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide5"><img src="https://i.pinimg.com/736x/22/4d/e8/224de87539df3950095f42d6ff4c10d9.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide6"><img src="https://i.pinimg.com/736x/2f/91/e2/2f91e26f6daab4d5b0af809ea3173890.jpg" alt="" /></div>
      </div>

      <div ref={thumbnailRef} className="keen-slider thumbnail">
        <div className="keen-slider__slide number-slide1"><img src="data:image/jpeg;base64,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" alt="" /></div>
        <div className="keen-slider__slide number-slide2"><img src="https://i.pinimg.com/736x/97/0b/1a/970b1a27233e4cba9fbb489c34b1364b.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide3"><img src="https://i.pinimg.com/1200x/63/5c/8c/635c8c6b594f07d852c0f99643653cdf.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide4"><img src="https://i.pinimg.com/736x/7a/f6/89/7af68920d32e69b1e67a27a796463884.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide5"><img src="https://i.pinimg.com/736x/6e/1f/e3/6e1fe3a79879b3b750b2d096aedee98f.jpg" alt="" /></div>
        <div className="keen-slider__slide number-slide6"><img src="https://i.pinimg.com/1200x/76/fe/3d/76fe3dd99a16705b195e591fa1e4bd02.jpg" alt="" /></div>
      </div>
    </>
  )
}
