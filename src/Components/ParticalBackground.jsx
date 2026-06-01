import React, { useEffect, useRef } from 'react'
import { FaZ } from 'react-icons/fa6';

function ParticalBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particales = [];
    const particaleCount = 50;
    const colors = ["rgba(255,255,255,0.9)"];


    class Particale {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 2 + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedx = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color
        ctx.fillStyle = this.color;
        ctx.fill();
      }


      update() {
        this.x += this.speedx;
        this.y += this.speedY;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0
        if (this.y < 0) this.x = canvas.height;
        if (this.y > canvas.height) this.y = 0

        this.draw();
      }
    }


    function createParticales() {
      particales = [];
      for (let i = 0; i < particaleCount; i++) {
        particales.push(new Particale());
      }
    }


    function handleResize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticales();
    }

    handleResize();
    window.addEventListener("resize", handleResize)


    let animationId;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particales.forEach((p) => p.update());
      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize)
    }


  }, [])

  return (
    <canvas
      ref={canvasRef}
      className='absolute top-0 left-0 w-full h-full pointer-events-none z-0'>
    </canvas>
  )
}

export default ParticalBackground