'use client'

import { useState } from 'react'
import { Button } from '@/src/components/ui/button'
import localFont from 'next/font/local'
import Container from '@/src/components/(layout)/container'
import Tamagotchi from '../tamagotchi/tamagotchi'

const boldonse = localFont({
    src: '../../../../../public/fonts/Boldonse-Regular.ttf',
    display: 'swap',
})

export default function HeroSection() {
    const [alternateTheme, setAlternateTheme] = useState(false)
    return (
        <section
            className="relative h-svh min-h-160 overflow-hidden bg-[#e7e7e7] text-black max-[600px]:min-h-180"
            aria-labelledby="hero-heading"
        >
            <Container
                outer="pointer-events-none absolute top-[7%] left-0 z-30"
                className="flex justify-end"
            >
                <Button
                    type="button"
                    variant="ghost"
                    aria-label="Toggle Tamagotchi theme"
                    aria-pressed={alternateTheme}
                    onClick={() => setAlternateTheme((value) => !value)}
                    className="pointer-events-auto h-auto rounded-none p-0 uppercase text-xs font-medium text-inherit hover:bg-transparent hover:text-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current focus-visible:outline-solid"
                >
                    Theme
                </Button>
            </Container>
            <Container
                outer="absolute top-[7%] left-0 max-[600px]:top-[7%]"
                className="grid md:grid-4"
            >
                <div className="col-span-1 text-[clamp(11px,1.05vw,16px)] leading-[1.35] font-medium tracking-[-0.035em] max-[600px]:text-xs">
                    <h2 className="mb-[1.5em] text-inherit max-[600px]:mb-[1em]">
                        Front-end Developer
                    </h2>
                    <p>
                        Hello - I&apos;m Aleksandra, a developer with passion
                        for clean code, minimalistic design, yet emotionally
                        rich experiences.
                    </p>
                </div>
            </Container>

            <div className="absolute top-[13%] left-1/2 isolate aspect-940/1020 w-[clamp(190px,23vw,390px)] -translate-x-1/2 max-[600px]:top-[35%] max-[600px]:w-[52vw] max-[600px]:max-w-[260px]">
                <Tamagotchi alternateCharacter={alternateTheme} />
            </div>

            <div className="pointer-events-none absolute bottom-[14%] w-full max-[600px]:bottom-[17%]">
                <h1
                    id="hero-heading"
                    className={`${boldonse.className} m-0 text-center text-[17.84vw] leading-[0.85] font-normal tracking-[-0.035em] whitespace-nowrap`}
                >
                    Alexandra
                </h1>
            </div>
        </section>
    )
}
