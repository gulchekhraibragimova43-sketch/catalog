import Image from "next/image"
import bg from "@public/bg-image.webp"
import { Container } from "@/components/container"
import { Typography } from "@/components/typography"
import email_icon from "@public/email.svg"
import { Flex } from "@/components/flex"
import { Button } from "@/components/button"

export const NewsletterSection = () => {
    return <section className="relative pt-25.25 pb-23.25 h-105">
        <div className="w-135 mx-auto relative z-10">
            <Typography heading={"h4"} className="text-black flex justify-center">
                Join Our Newsletter
            </Typography>
            <p className="text-black flex justify-center my-2">Sign up for deals, new products and promotions</p>

            <form action="">
                <Flex className="my-13 border-b gap-2">
                    <Image src={email_icon} alt="icon" className="" />
                    <input placeholder="Email address" type="text" className="flex-1" />
                    <Button variant={"none"} size={"sm"} className="p-0" type="submit">Sign up</Button>
                </Flex>
            </form>
        </div>



        <Image src={bg} alt="bg image" className="absolute top-0 left-0 right-0 bottom-0 w-full" />
    </section>
}