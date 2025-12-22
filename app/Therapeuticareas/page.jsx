import React from 'react'
import Navbar from '../CommonComponent/Navbar';
import Footer from '../CommonComponent/Footer';

const page = () => {
    return (
        <div>
            <Navbar />
            <div className="font-arial">
                <section className="relative min-h-[200px] bg-gray-100 flex items-center justify-center">
                    <div className="absolute inset-0 bg-opacity-50 z-0">
                        <img src="https://viscadia.com/wp-content/uploads/2024/02/vis_hero_interior_EXPERTISE.gif" alt="Viscadia Hero Interior" class="w-full h-auto" />
                    </div>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 z-10">
                        <div className="flex flex-col justify-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Expertise</h2>
                            <h2 className="text-2xl md:text-3xl font-bold text-white">Deep pharmaceutical industry experience</h2>
                        </div>
                        <div></div>
                    </div>
                </section>
            </div>
            <div className="bg-white py-20 px-4 md:px-36 mt-35">
                <div className="max-w-full mx-auto flex flex-col gap-4">
                    {/* First Row */}
                    <div className="flex flex-col md:flex-row justify-between gap-4 px-10 pb-3">
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2021/03/Asset-31.png"
                                alt="Cardiovascular"
                                className="w-[51px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                CARDIOVASCULAR
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-33.webp"
                                alt="Infectious Disease"
                                className="w-[51px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                INFECTIOUS DISEASE
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-34.webp"
                                alt="Respiratory / Pulmonary"
                                className="w-[60px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                RESPIRATORY /<br></br> PULMONARY
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-36.webp"
                                alt="Dermatology"
                                className="w-[34px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                DERMATOLOGY
                            </h2>
                        </div>
                    </div>
                    {/* Divider */}
                    <div className="border-t border-[#717171] my-4"></div>
                    {/* Second Row */}
                    <div className="flex flex-col md:flex-row justify-between gap-4 px-10 pb-3">
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-37.webp"
                                alt="Inflammatory / Pain"
                                className="w-[51px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                INFLAMMATORY / PAIN
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Group-170-e1615488365369.webp"
                                alt="Transplant"
                                className="w-[57px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                TRANSPLANT
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-38.webp"
                                alt="Gastroenterology"
                                className="w-[46px] h-[48px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                GASTROENTEROLOGY
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-39.webp"
                                alt="Oncology"
                                className="w-[33px] h-[48px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                ONCOLOGY
                            </h2>
                        </div>
                    </div>
                    {/* Divider */}
                    <div className="border-t border-[#717171] my-4"></div>
                    {/* Third Row */}
                    <div className="flex flex-col md:flex-row justify-between gap-4 px-10 pb-3">
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-41.webp"
                                alt="Urology"
                                className="w-[59px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                UROLOGY
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-42.webp"
                                alt="Genetic / Blood"
                                className="w-[42px] h-[51px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                GENETIC / BLOOD
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-52-1.webp"
                                alt="Women's Health"
                                className="w-[51px] h-[53px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                WOMEN'S HEALTH
                            </h2>
                        </div>
                        <div className="flex flex-col items-center gap-2.5">
                            <img
                                src="https://viscadia.com/wp-content/uploads/2023/06/Asset-53-1.webp"
                                alt="Hormonal Disorders"
                                className="w-[53px] h-[53px]"
                            />
                            <h2 className="text-black text-[16px] font-light text-center">
                                HORMONAL DISORDERS
                            </h2>
                        </div>
                    </div>
                    <div className="border-t border-[#717171] my-4"></div>
                </div>
            </div>

            <div className="bg-white py-20 md:py-[80px] px-4 md:px-36">
                <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-stretch gap-8 md:gap-[30px]">
                       <div className="order-2 md:order-2 flex-1 flex flex-col justify-start">
                        <h3 className="text-black font-light text-2xl md:text-[22px]">
                            Mira Aubuchon, MD, FACOG
                        </h3>
                        <div className="text-[#63666A] text-base md:text-[16px] font-light mt-2" style={{ lineHeight: "25px" }}>
                            Patient preference, efficacy, side effects and affordability influence a physician’s treatment choice across a wide spectrum of women’s health issues. Accurately forecasting demand requires much more than just understanding various physicians’ perceptions of the drug. Identifying the appropriate patient epidemiology, incorporating payer-access nuances and simulating different channel dynamics are also important to consider when constructing a comprehensive forecast. With our expertise at the intersection of business and medicine, Viscadia can help you build agile, data-driven models to cater to different cross-functional needs.
                        </div>
                    </div>
                    <div className="order-1 md:order-1 flex justify-end">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2021/03/Group-287.png"
                            alt="Mira Aubuchon"
                            className="w-full max-w-[504px] md:max-w-[450px] h-auto"
                            srcSet="https://viscadia.com/wp-content/uploads/2021/03/Group-287.png 504w, https://viscadia.com/wp-content/uploads/2021/03/Group-287-300x205.png 300w"
                            sizes="(max-width: 504px) 100vw, 504px"
                        />
                    </div>
                </div>
            </div>


            <div className="bg-white md:mb-[80px] px-4 md:px-36">
                <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-stretch gap-8 md:gap-[30px]">
                    <div className="order-1 md:order-2 flex justify-end">
                        <img
                            src="https://viscadia.com/wp-content/uploads/2023/06/Group-286@2x-e1615490185133.webp"
                            alt="Mira Aubuchon"
                            className="w-full max-w-[504px] md:max-w-[450px] h-auto"
                            srcSet="https://viscadia.com/wp-content/uploads/2023/06/Group-286@2x-e1615490185133.webp 504w, https://viscadia.com/wp-content/uploads/2021/03/Group-287-300x205.png 300w"
                            sizes="(max-width: 504px) 100vw, 504px"
                        />
                    </div>
                    <div className="order-2 md:order-1 flex-1 flex flex-col justify-start">
                        <h3 className="text-black font-light text-2xl md:text-[22px]">
                            Sapan K. Polepalle, MD
                        </h3>
                        <div className="text-[#63666A] text-base md:text-[16px] font-light mt-2" style={{ lineHeight: "25px" }}>
                            Men’s health has evolved rapidly in the last decade, bringing men’s sexual, physical, endocrine, and mental issues to the forefront. Several factors influence the choice of treatment and providing effective health care often requires a multi-disciplinary approach to treatment. Forecasting demand in these therapy areas not only requires a comprehensive forecast methodology, but also a deep understanding of patient and physician preference. Viscadia puts our deep therapeutic expertise and decades of forecasting experience for products with complex patient journeys to work for you — helping you achieve greater confidence and clarity in your forecasts.
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default page
