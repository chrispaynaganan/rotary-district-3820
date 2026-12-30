import { Hero } from "@/components/hero";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <Hero title="We can't find" accent="that page" intro="The link may be old, or the page may have moved. Try the club finder or go back to the homepage." photo="/photos/tree-planting.jpg">
      <ButtonLink href="/">Go to the homepage</ButtonLink>
      <ButtonLink href="/clubs" variant="secondary">
        Find a club
      </ButtonLink>
    </Hero>
  );
}
