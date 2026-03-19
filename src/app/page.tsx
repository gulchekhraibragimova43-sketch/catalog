import { Arrivals } from "./_components/arrivals-section";
import { BenefitsSection } from "./_components/benefits0section";
import { CollectionSection } from "./_components/collection-section";
import { HeroSection } from "./_components/hero-section";
import { NewsletterSection } from "./_components/newsletter-section";
import { ProductsSection } from "./_components/products-section";
import { PromotionSection } from "./_components/promotion-section";

const Page = () => {
    return <>
        <HeroSection />

        <Arrivals />

        <CollectionSection />

        <ProductsSection />

        <PromotionSection />

        <BenefitsSection />

        <NewsletterSection />
    </>
}

export default Page;