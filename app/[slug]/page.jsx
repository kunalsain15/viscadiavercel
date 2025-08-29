import React from "react";

const IMAGE_SRC =
  "https://viscadia.com/wp-content/uploads/2025/02/Viscadia-Named-a-Vault-Top-Consulting-Firm-2025-1536x803.png";

export default function ViscadiaPressRelease({ imageSrc = IMAGE_SRC }) {
  return (
    <div>
      <main className="mx-auto 2xl:max-w-[1400px] md:max-w-[85%] md:py-12">
        {/* Title */}
        <button className="h-[33px] w-fit px-3 mainBg font-light text-[15px] flex justify-center items-center gap-1 rounded-sm mb-4">
          <i className="ri-arrow-left-s-line font-bold text-2xl"></i> News &
          Press Releases
        </button>
        <h1 className="text-3xl md:text-4xl font-light leading-tight">
          Viscadia Named a Vault Top Consulting Firm 2025
        </h1>
        {/* Meta */}
        <div className="mt-3 flex flex-wrap items-center gap-1 text-[17px] font-light text-neutral-600">
          <span>February 13, 2025</span>
          <span className="h-4 bg-stone-400 w-[1px]" />
          <span>Press Release</span>
          <span className="h-4 bg-stone-400 w-[1px]" />
          <span>5 minute read</span>
        </div>

        {/* Hero image */}
        <div className="mt-6 overflow-hidden shadow-sm ">
          <img
            src={imageSrc}
            alt="Press release banner — replace with final artwork"
            className="h-auto w-full object-cover"
          />
        </div>

        <article className="prose prose-neutral max-w-none md:prose-lg mt-8">
          <p className="mb-4 text-[16px] text-stone-400 font-light">
            Washington, DC; Gurugram, India; Bengaluru, India — Viscadia, a
            premier global management consulting firm focused on the life
            sciences industry, is proud to be recognized among the Top 10
            Consulting Firms in Vault APAC 2025. This honor reflects our
            commitment to empowering life sciences companies with clarity and
            confidence through rigorous forecasting, analytics, and strategic
            insights.
          </p>
          <p className="mb-4 text-[16px] text-stone-400 font-light">
            Vault’s rankings highlight firms where consultants experience
            meaningful work, strong mentorship, exceptional culture, and
            well‑rounded benefits. We are grateful to our team members whose
            feedback helped us earn this recognition. Their dedication to
            excellence, collaboration, and client impact makes this achievement
            possible.
          </p>
          <p className="mb-4 text-[16px] text-stone-400 font-light">
            Over the last year, Viscadia strengthened its position across APAC
            and globally through expanded client relationships, new practice
            innovations, and continued investment in people development
            programs. We remain focused on building an environment where
            consultants thrive and deliver measurable value for biopharma
            clients.
          </p>
          <p className="mb-4 text-[16px] text-stone-400 font-light">
            Over the last year, Viscadia strengthened its position across APAC
            and globally through expanded client relationships, new practice
            innovations, and continued investment in people development
            programs. We remain focused on building an environment where
            consultants thrive and deliver measurable value for biopharma
            clients.
          </p>
          <p className="mb-4 text-[16px] text-stone-400 font-light">
            Over the last year, Viscadia strengthened its position across APAC
            and globally through expanded client relationships, new practice
            innovations, and continued investment in people development
            programs. We remain focused on building an environment where
            consultants thrive and deliver measurable value for biopharma
            clients.
          </p>
          <div className="mt-8">
            <h2 className="text-[25px] font-light mb-4">About Viscadia</h2>
            <p className="mb-4 text-[16px] text-stone-400 font-light">
              Viscadia is a leading consulting firm that empowers the life
              sciences industry with clarity and confidence through forecasting.
              With a team of forecasting, analytics, and strategy experts across
              the US and India, Viscadia helps organizations navigate market
              uncertainties, optimize portfolios, and make better, faster
              decisions. We partner with clients at every stage of the product
              lifecycle.
            </p>
          </div>

          <p className="text-sm text-neutral-400">
            For more information, please contact our media relations team below.
          </p>
        </article>

        {/* Footer contact panel */}
        <section
          id="contact"
          className="mt-30 grid gap-4 border-t-2 bg-white py-6  md:grid-cols-2"
        >
          <div>
            <p className="text-stone-700">
              For more information, please contact our media relations team.
            </p>
          </div>
          <div className="flex justify-end">
            <div>
              <h3 className="text-[24px] font-light">Contact</h3>
              <div className="mt-3 space-y-1 text-sm text-neutral-700">
                <p className="font-light text-[18px]">Sara Liu</p>
                <p>
                  <a
                    href="mailto:media@viscadia.com"
                    className=" text-blue-700 font-light"
                  >
                    media@viscadia.com
                  </a>
                </p>
              </div>
              <h3 className="text-[17px] text-stone-700 mt-4">
                Viscadia | Forecasting Confidence
              </h3>
              <div className="mt-3 space-y-1 text-sm text-neutral-700">
                <p className="text-[16px] text-stone-700">Visit us on social media:</p>
                <p>
                  <a
                    href="#"
                    className="text-blue-700"
                  >
                    Linkdin
                  </a>
                </p>
                <p>
                  <a
                    href="#"
                    className="text-blue-700"
                  >
                    Facebook
                  </a>
                </p>
                <p>
                  <a
                    href="#"
                    className="text-blue-700"
                  >
                    Twitter
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
