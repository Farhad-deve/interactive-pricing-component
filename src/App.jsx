import { useState } from 'react'

function App() {
  const [sliderValue, setSliderValue] = useState(2);
  const [isYearly, setIsYearly] = useState(false);

  const priceSteps = [
    { pageviews: "10K", monthlyPrice: 8 },
    { pageviews: "50K", monthlyPrice: 12 },
    { pageviews: "100K", monthlyPrice: 16 },
    { pageviews: "500K", monthlyPrice: 24 },
    { pageviews: "1M", monthlyPrice: 36 },
  ]

  const currentStep = priceSteps[sliderValue];

  const rawPrice = isYearly
    ? currentStep.monthlyPrice * 0.75
    : currentStep.monthlyPrice;

  const displayPrice = rawPrice.toFixed(2);


  return (
    <>
      <div className='bg-[#fafbff] min-h-[100vh] font-Manrope relative z-[1]'>
        <img src="assets/images/bg-pattern.svg" alt="" className='absolute w-[100%] h-[50%] pointer-events-none z-[-1]' />
        <main className='px-[clamp(1rem,4vw,4rem)] py-[clamp(3.5rem,5vw,5rem)] flex flex-col items-center gap-[4rem]'>
          <section className='relative text-center z-[1] flex flex-col gap-[0.5rem]'>
            <h1 className='text-[#293356] text-[clamp(1.2rem,2vw,1.5rem)] font-[800]'>Simple, traffic-based pricing</h1>
            <p className='text-[#858fad] text-[clamp(0.9rem,1.2vw,1rem)] font-[600]'>
              Sign-up for our 30-day trial.
              No credit card required.
            </p>
            <img src="assets/images/pattern-circles.svg" alt="" className='absolute left-[50%] -translate-y-[20%] -translate-x-[50%] z-[-1]' />
          </section>

          <section className='bg-[#fff] text-center py-[clamp(2rem,3vw,3rem)] flex flex-col gap-[2rem] rounded-[15px] md:px-[2rem]'>
            <div className='flex flex-col items-center gap-[1.5rem] px-[1rem]'>
              <div className='flex flex-wrap flex-col gap-[1.5rem] w-[100%] md:flex-row md:items-center justify-between'>
                <p className='text-[#858fad] font-[800] text-[clamp(0.7rem,1vw,1rem) tracking-[2px] order-1'>{currentStep.pageviews} PAGEVIEWS</p>
                <h1 className='text-[#293356] font-[800] text-[clamp(2rem,2vw,2.5rem)] order-3 md:order-2'>${displayPrice} <span className='text-[#858fad] text-[clamp(0.9rem,1.2vw,1rem)] font-[600]'>/ month</span></h1>

                <div className='md:order-last w-[100%] order-2 md:order-3'>
                  <input
                    type="range" min="0" max="4" step="1" value={sliderValue} onChange={(e) => setSliderValue(parseInt(e.target.value))}
                    name="" id="" style={{ background: `linear-gradient(to right, #a5f3eb ${sliderValue * 25}%, #eaeefb ${sliderValue * 25}%)` }}
                    className='w-[100%] appearance-none cursor-pointer h-[0.5rem] bg-[#eaeefb] rounded-[10px] transition-all duration-300 ease
                    [&::-webkit-slider-thumb]:appearance-none
                    [&::-webkit-slider-thumb]:bg-[#10d5c2]
                    [&::-webkit-slider-thumb]:w-[2.5rem]
                    [&::-webkit-slider-thumb]:h-[2.5rem]
                    [&::-webkit-slider-thumb]:rounded-[50%]
                    [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:bg-[url("images/icon-slider.svg")]
                    [&::-webkit-slider-thumb]:bg-no-repeat
                    [&::-webkit-slider-thumb]:bg-center
                    hover:[&::-webkit-slider-thumb]:opacity-[0.7]
                    hover:[&::-webkit-slider-thumb]:shadow-[0_5px_15px_5px_#10d5c2]
                    active:[&::-webkit-slider-thumb]:cursor-grabbing
                    active:[&::-webkit-slider-thumb]:bg-[#11897d]

                    [&::-moz-range-thumb]:appearance-none
                    [&::-moz-range-thumb]:bg-[#10d5c2]
                    [&::-moz-range-thumb]:w-[2.5rem]
                    [&::-moz-range-thumb]:h-[2.5rem]
                    [&::-moz-range-thumb]:rounded-[50%]
                    [&::-moz-range-thumb]:cursor-pointer

              ' />
                </div>
              </div>

              <div className='flex items-center gap-[clamp(0.3rem,0.8vw,1rem)]'>
                <span className='text-[#858fad] font-[600] text-[clamp(0.7rem,1.3vw,1rem)]'>Monthly Billing</span>
                <label className={`flex items-center cursor-pointer group`}>
                  <input
                    type="checkbox"
                    className='sr-only peer' checked={isYearly}
                    onChange={() => setIsYearly(!isYearly)} />

                  <div className='w-[3rem] h-[1.5rem] bg-[#cdd7ee] rounded-[30px] px-[0.25rem] flex items-center transition-all duration-300 ease group-hover:bg-[#a5f3eb] peer-checked:bg-[#10d5c2] peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-[#10d5c2]'>
                    <span className={`w-[1rem] h-[1rem] bg-[#fff] rounded-[50%] transition-transform duration-300 ease ${isYearly ? 'translate-x-[1.5rem]' : 'translate-x-0'}`}></span>
                  </div>
                </label>
                <p className='text-[#858fad] font-[600] text-[clamp(0.7rem,1.3vw,1rem)]'>Yearly Billing <span className='bg-[#feece7] px-[0.5rem] py-[0.1rem] rounded-[20px] text-[#ff8c66] font-[800]'>-25% <span className='hidden md:inline'>discount</span></span></p>
              </div>
            </div>

            <div className='flex flex-col items-center gap-[1rem] py-[1.5rem] border-t-[1px] border-[#cdd7ee]'>
              <div className='flex flex-col items-center gap-[0.5rem]'>
                <p className='flex items-center gap-[1rem] text-[#858fad] font-[600] text-[clamp(0.9rem,1vw,1rem)]'>
                  <img src="assets/images/icon-check.svg" alt="" />
                  <span>Unlimited websites</span>
                </p>
                <p className='flex items-center gap-[1rem] text-[#858fad] font-[600] text-[clamp(0.9rem,1vw,1rem)]'>
                  <img src="assets/images/icon-check.svg" alt="" />
                  <span>100% data ownership</span>
                </p>
                <p className='flex items-center gap-[1rem] text-[#858fad] font-[600] text-[clamp(0.9rem,1vw,1rem)]'>
                  <img src="assets/images/icon-check.svg" alt="" />
                  <span>Email reports</span>
                </p>
              </div>

              <div>
                <button className='bg-[#293356] text-[#bdccff] px-[2.5rem] py-[0.7rem] rounded-[30px] font-[800] text-[clamp(0.9rem,1.1vw,1rem)] cursor-pointer transition-all duration-300 ease hover:text-[#fff]'>Start my trial</button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}

export default App
