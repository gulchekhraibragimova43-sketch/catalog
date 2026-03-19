import { Container } from "@/components/container"
import { Flex } from "@/components/flex"
import { Typography } from "@/components/typography"
import Image from "next/image"
import Pic1 from "@public/product-1.webp"
import Pic2 from "@public/product-2.webp"
import Pic3 from "@public/product-3.webp"
import Pic4 from "@public/product-4.webp"
import Pic5 from "@public/product-5.webp"
import Pic6 from "@public/product-6.webp"
import Pic7 from "@public/product-7.webp"
import Pic8 from "@public/product-8.webp"
import hot from "@public/hot.webp"
import Star from "@public/Star.png"

export const ProductsSection =  () => {
    return <section className="pt-12.5">
        <Container type="default">
            <div className="space-y-12">
                <Typography heading={"h4"}>
                    Best Seller
                </Typography>

                <Flex direction={"default"} justify={"between"} items={"center"}>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic1} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                Skullcandy - Crusher anc 2 <br />wireless headphones
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $299.99
                            </Typography>
                        </div>
                    </div>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic2} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                Beats <br />Studio Pro
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $349.99
                            </Typography>
                        </div>
                    </div>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic3} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                Sony - WH-CH720N Wireless <br />Noise Canceling
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $149.99
                            </Typography>
                        </div>
                    </div>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic4} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                Skullcandy - Rail True Wireless <br />Earbuds
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $79.99
                            </Typography>
                        </div>
                    </div>
                </Flex>
            </div>

            <div className="space-y-12 pt-12">
                <Flex direction={"default"} justify={"between"} items={"center"}>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic5} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                SBeats <br />Studio Pro
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $249.99
                            </Typography>
                        </div>
                    </div>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic6} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                JBL Reflect Flow Pro+ Bluetooth <br />Truly Wireless Sports
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $179.95
                            </Typography>
                        </div>
                    </div>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic7} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                Bose <br />QuietComfort Headphones
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $349.00
                            </Typography>
                        </div>
                    </div>
                    <div className="">
                        <div className="w-65.5 h-87.25">
                            <Image src={Pic8} alt="product 1" className="absolute"/>
                            <Image src={hot} alt="hot" className="py-4 pl-4 absolute"/>
                        </div>

                        <div className="space-y-1 pt-">
                            <div>
                                {
                                    Array.from({length: 5}).map((_, index) => <span key={index.toString()} className="text-primary inline-block w-4 h-4 mr-0.5">
                                        <Image alt="star" src={Star} className="w-full h-full object-cover"/>
                                    </span>)
                                }
                            </div>

                            <Typography heading={"h4"} size={"16"} weight={"bold"}>
                                AKG <br />Y600NC Wireless
                            </Typography>

                            <Typography heading={"p"} size={"14"} weight={"bold"}>
                                $349.99
                            </Typography>
                        </div>
                    </div>
                </Flex>
            </div>
        </Container>
    </section>
}