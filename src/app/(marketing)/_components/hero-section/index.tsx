import Image from 'next/image'
import localFont from 'next/font/local'
import Container from '@/src/components/(layout)/container'

const boldonse = localFont({
    src: '../../../../../public/fonts/Boldonse-Regular.ttf',
    display: 'swap',
})

const Character = ({ className = '' }: { className?: string }) => (
    <span
        aria-hidden="true"
        className={`block h-[50px] w-[44px] shrink-0 bg-[url('/assets/tamagotchi/tama/chomp/chomp_idle.png')] bg-size-[256px_192px] bg-position-[-10px_-14px] bg-no-repeat [image-rendering:pixelated] ${className}`}
    />
)

export default function HeroSection() {
    return (
        <section
            className="relative h-svh min-h-[640px] overflow-hidden bg-[#e7e7e7] text-black max-[600px]:min-h-[720px]"
            aria-labelledby="hero-heading"
        >
            <Container outer="absolute top-[16%] left-0 max-[600px]:top-[7%]">
                <div className="ml-[4.5%] w-[clamp(180px,17vw,260px)] text-[clamp(11px,1.05vw,16px)] leading-[1.35] font-medium tracking-[-0.035em] max-[600px]:ml-0 max-[600px]:w-[min(65%,250px)] max-[600px]:text-xs">
                    <h2 className="mb-[1.5em] text-inherit max-[600px]:mb-[1em]">Front-end Engineer</h2>
                    <p>Hello - I&apos;m Aleksandra, a developer with passion for clean code, minimalistic design, yet emotionally rich experiences.</p>
                </div>
            </Container>

            <div
                className="absolute top-[13%] left-1/2 isolate aspect-940/1020 w-[clamp(190px,23vw,390px)] -translate-x-1/2 max-[600px]:top-[35%] max-[600px]:w-[52vw] max-[600px]:max-w-[260px]"
                role="img"
                aria-label="Chrome Tamagotchi with a little pixel character on its green screen"
            >
                <div className="absolute -top-[58.04%] -left-[8.51%] aspect-1024/1535 w-[108.94%]">
                    <div className="absolute top-[50.52%] left-[29.84%] grid h-[22.6%] w-[40.39%] place-items-center overflow-hidden rounded-[8%] bg-[#b0d977] bg-[url('/assets/tamagotchi/background/background-day.png')] bg-size-[100%_100%] bg-center bg-no-repeat [image-rendering:pixelated] after:pointer-events-none after:absolute after:inset-0 after:bg-[repeating-linear-gradient(0deg,#0000000a_0_1px,transparent_1px_3px)]">
                        <Character className="relative z-1" />
                    </div>
                    <Image
                        src="/assets/tamagotchi/body/tama-body.png"
                        alt=""
                        width={1024}
                        height={1535}
                        preload
                        sizes="(max-width: 600px) 57vw, 26vw"
                        className="pointer-events-none relative h-auto w-full"
                    />
                </div>
            </div>

            <div className="absolute bottom-[14%] w-full max-[600px]:bottom-[17%]">
                <h1 id="hero-heading" className={`${boldonse.className} m-0 text-center text-[17.84vw] leading-[0.85] font-normal tracking-[-0.035em] whitespace-nowrap`}>Alexandra</h1>
            </div>
        </section>
    )
}
