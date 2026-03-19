import { Flex } from "@/components/flex"
import Image from "next/image"
import b1 from "@public/ben-1.webp"
import b2 from "@public/ben-2.webp"
import b3 from "@public/ben-3.webp"
import b4 from "@public/ben-4.webp"
import { Typography } from "@/components/typography"

export const BenefitsSection = () => {
    return <section className="w-full py-8 px-40 flex justify-center">
        <div className="h-55 w-65.5 bg-[#F3F5F7] m-6">
            <Image src={b1} alt="" className="mt-13.5 ml-9 w-10 h-9"/>

            <Typography heading={"h6"} size={"20"} className="ml-9 mt-4">
                Free Shipping
            </Typography>

            <Typography heading={"p"} size={"14"} className="ml-9 mt-2">
                Order above $200
            </Typography>
        </div>

        <div className="h-55 w-65.5 bg-[#F3F5F7] m-6">
            <Image src={b2} alt="" className="mt-13.5 ml-9 w-10 h-9"/>

            <Typography heading={"h6"} size={"20"} className="ml-9 mt-4">
                Money-back
            </Typography>

            <Typography heading={"p"} size={"14"} className="ml-9 mt-2">
                30 days guarantee
            </Typography>
        </div>

        <div className="h-[220px] w-[262px] bg-[#F3F5F7] m-[24px]">
            <Image src={b3} alt="" className="mt-[54px] ml-[36px] w-[40px] h-[36px]"/>

            <Typography heading={"h6"} size={"20"} className="ml-[36px] mt-[16px]">
                Secure Payments
            </Typography>

            <Typography heading={"p"} size={"14"} className="ml-[36px] mt-[8px]">
                Secured by Stripe
            </Typography>
        </div>

        <div className="h-[220px] w-[262px] bg-[#F3F5F7] m-[24px]">
            <Image src={b4} alt="" className="mt-[54px] ml-[36px] w-[40px] h-[36px]"/>

            <Typography heading={"h6"} size={"20"} className="ml-[36px] mt-[16px]">
                24/7 Support
            </Typography>

            <Typography heading={"p"} size={"14"} className="ml-[36px] mt-[8px]">
                Phone and Email support
            </Typography>
        </div>
    </section>
}