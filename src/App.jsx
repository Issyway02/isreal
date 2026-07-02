import { useState } from "react";
import "./App.css";

function App() {
  return (
    <>
      <header className="bg-[#FFFFFF] H-[97px] flex sticky top-0 ...">
        <div className="flex gap-[106px] ml-[108px] mr-[108px] m-[22px]">
          <img src="./assets1/asset 0.svg" alt="Logo" />
          <nav className="flex gap-[64px] w-[460xpx] pt-[10px]">
            <div>
              <a
                href="#"
                className="no-underline text-decoration-none text-[20px] text-black"
              >
                Products
              </a>
              <i className="bi bi-chevron-down"></i>
            </div>

            <a
              href="#"
              className="no-underline text-decoration-none text-[20px] text-black"
            >
              Pricing
            </a>

            <div>
              <a
                href="#"
                className="no-underline text-decoration-none text-[20px] text-black"
              >
                Resources
              </a>
              <i className="bi bi-chevron-down"></i>
            </div>

            <div>
              <a
                href="#"
                className="no-underline text-decoration-none text-[20px] text-black"
              >
                Job seekers
              </a>
              <i className="bi bi-chevron-down"></i>
            </div>
          </nav>
        </div>
        <div className="flex gap-[20px] pt-[27px] pbn-[27px]">
          <div className="border-[2px] bg-[#FFFFFF] hover:bg-[#FFFAF6] w-[110px] h-[45px] p-[9px] rounded-[40px] text-[16px]">
            <button>
              <b>Try for free</b>
            </button>
          </div>
          <div className="border-[1px] border-[#D410AA] hover:bg-[#980B79] bg-[#D410AA] text-[#FFFFFF] w-[141px] h-[45px] p-[9px] rounded-[40px] text-[16px]">
            <button>
              <b>Get a free demo</b>
            </button>
          </div>
        </div>
      </header>
      <main>
        {/* <!-- Fixed --> */}
        <div className="w-12 h-12 rounded-full bg-black fixed bottom-3 left-2">
          <i className="fa-thin fa-messages"></i>
        </div>
        <div className="w-14 h-14 rounded-full bg-[#D410AA] fixed bottom-3 right-2"></div>
        {/* <!-- Fixed --> */}
        <div className="bg-[#242424] h-[896px] pl-[195px] pt-[106px]">
          <div className="flex items-center justify-between pr-[100px]">
            <div className="flex flex-col flex-1">
              <h1 className="h1 leading-[0.9] tracking-[-3px] text-white pt-[20px] font-montserrat">
                IF YOU'RE <br />
                READING THIS,
                <br />
                YOU NEED <br />
                TESTGORILLA
              </h1>
              <p className="text-white text-[20px] font-bold mt-[20px]">
                We heard you don’t know when to trust candidates’
                <br />
                application info. Here’s how TestGorilla can help.
              </p>
              <div className="flex gap-[20px] pt-[27px] pb-[27px]">
                <div className="border-[0px] border-[#D410AA] hover:bg-[#980B79] bg-[#D410AA] text-[#FFFFFF] w-[116px] h-[45px] p-[9px] rounded-[40px] text-[16px]">
                  <button className="ml-[10px]">
                    <b>Try for free</b>
                  </button>
                </div>
                <div className="border-[1.5px] border-[#FFFFFF] hover:bg-[#000000] bg-[#242424] text-[#FFFFFF] w-[141px] h-[45px] p-[11px] rounded-[40px] text-[16px]">
                  <button>
                    <b>Book a demo</b>
                  </button>
                </div>
              </div>
            </div>
            <div className="w-[600px] flex justify-center">
              <img
                src="./assets1/asset 27.webp"
                alt="TestGorilla Illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* <!--  --> */}

        <div className="bg-[#FFFAF6] h-[886px] pl-[195px] pt-[106px]">
          <div className="flex items-center justify-between pr-[70px] flex-row-reverse">
            <div className="flex flex-col flex-1">
              <h1 className="text-[50px] font-bold tracking-[-1px]">
                A hiring tool that
                <br />
                brings you data you
                <br />
                can trust <br />
              </h1>
              <p className="text-black text-[18px]  mt-[20px]">
                A resume only tells you what a candidate wants you to hear. Our
                <br />
                talent assessments go deeper, evaluating skills, behavior, and
                <br />
                culture add to help you make data-driven hiring decisions.
              </p>
              <div className="flex gap-[20px] pt-[27px] pb-[27px]">
                <div className="border-[0px] border-[#D410AA] hover:bg-[#980B79] bg-[#D410AA] text-[#FFFFFF] w-[116px] h-[45px] p-[9px] rounded-[40px] text-[16px]">
                  <button className="ml-[10px]">
                    <b>Try for free</b>
                  </button>
                </div>
                <div className="border-[2px] border-[#000000] hover:bg-[#FFF9E6] bg-[] text-[#000000] w-[141px] h-[45px] p-[11px] rounded-[40px] text-[16px]">
                  <button>
                    <b>Book a demo</b>
                  </button>
                </div>
              </div>
            </div>
            <div className="w-[759px] flex justify-center pr-[150px] pb-[128px]">
              <img
                src="./assets1/asset 28.webp"
                alt="TestGorilla Illustration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        <div className="h-[628px] bg-[#FFE6FA]">
          <div>
            <div></div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
