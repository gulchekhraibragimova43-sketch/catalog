import Image from "next/image"
import ArrivalImage from "@public/image.png"
import { Flex } from "@/components/flex"
import Shape from "@public/Shape.png"
import { Button } from "@/components/button"
import Star from "@public/Star.png"
import { Typography } from "@/components/typography"

export const ArrivalsItem = () => {
    return <div className="w-65.5">
        <div className="h-87.5 relative bg-[#F3F5F7] mb-3">
            <Image 
                alt="image"
                src={ArrivalImage}
                className="w-full h-full object-center"
                priority 
            />

            <Flex 
                direction={"vertical"} 
                justify={"between"} 
                className="absolute top-0 left-0 right-0 bottom-0 p-4"
            >
                <Flex justify={"between"} items={"center"}>
                    <span className="bg-white rounded-sm px-3.5 py-1 text-primary font-black text-[16px] leading-[100%] uppercase">
                        new
                    </span>

                    <span role="button" className="bg-white p-1.5 rounded-full inline-flex justify-center items-center">
                        <Image alt="shape" src={Shape}/>
                    </span>
                </Flex>

                <Button variant={"black"} className="w-full">
                    Add to cart
                </Button>
            </Flex>
        </div>

        <div className="space-y-1">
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
}