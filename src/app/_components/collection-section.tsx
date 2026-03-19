import { Container } from "@/components/container"
import { Flex } from "@/components/flex"
import { Typography } from "@/components/typography"
import Link from "next/link"
import Image from "next/image"
import Shop1 from "@public/Image-Placeholder-1.webp"
import Shop2 from "@public/Image-Placeholder-2.webp"
import Shop3 from "@public/Image-Placeholder-3.webp"
import { Button } from "@/components/button"
import ArrowRigth from "@public/arrow-right.webp"

export const CollectionSection = () => {
    return <section className="pt-12.5">
        <Container type="default">
            <div className="space-y-12">
                <Typography heading={"h4"}>
                    Shop Collection
                </Typography>

                <Flex className="gap-6" items={"center"}>
                    <Link href={"#!"} className="w-137 shrink-0 group">
                        <div className="h-166 bg-[#F3F5F7] overflow-hidden relative p-12">
                            <Image 
                                src={Shop1} 
                                alt="Image-Placeholder-1" 
                                className="absolute top-0 left-0 right-0 bottom-0 group-hover:scale-110 transition-all ease-in-out duration-300"
                                priority
                            />

                            <div className="absolute left-12 right-12 bottom-12">
                                <Typography heading={"h5"}>
                                    Headband
                                </Typography>

                                <Button size={"sm"} variant={"none"} className="border-b border-b-primary inline-flex gap-1 items-center">
                                    <span>
                                        Collection 
                                    </span>

                                    <span>
                                        <Image src={ArrowRigth} alt="arrow rigth"/>
                                    </span>
                                </Button>
                            </div>
                        </div>
                    </Link>

                    <Flex className="flex-col gap-6">
                        <Link href={"#!"} className="w-137 shrink-0 group">
                            <div className="h-79.75 bg-[#F3F5F7] overflow-hidden relative">
                                <Image 
                                    src={Shop2} 
                                    alt="Image-Placeholder-2" 
                                    className="absolute top-0 left-0 right-0 bottom-0 group-hover:scale-110 transition-all ease-in-out duration-300"
                                    priority
                                />

                                <div className="absolute left-12 right-12 bottom-12">
                                    <Typography heading={"h5"}>
                                        Earbuds
                                    </Typography>

                                    <Button size={"sm"} variant={"none"} className="border-b border-b-primary">
                                        <span>
                                            Collection 
                                        </span>

                                        <span>
                                            <Image src={ArrowRigth} alt="arrow rigth"/>
                                        </span>
                                    </Button>
                                </div>
                            </div>
                        </Link>
                        <Link href={"#!"} className="w-137 shrink-0 group">
                            <div className="h-79.75 bg-[#F3F5F7] overflow-hidden relative">
                                <Image 
                                    src={Shop3} 
                                    alt="Image-Placeholder-3" 
                                    className="absolute top-0 left-0 right-0 bottom-0 group-hover:scale-110 transition-all ease-in-out duration-300"
                                    priority
                                />

                                <div className="absolute left-12 right-12 bottom-12">
                                    <Typography heading={"h5"}>
                                        Accessories
                                    </Typography>

                                    <Button size={"sm"} variant={"none"} className="border-b border-b-primary">
                                        <span>
                                            Collection 
                                        </span>

                                        <span>
                                            <Image src={ArrowRigth} alt="arrow rigth"/>
                                        </span>
                                    </Button>
                                </div>
                            </div>
                        </Link>
                    </Flex>
                </Flex>
            </div>
        </Container>

    </section>
}