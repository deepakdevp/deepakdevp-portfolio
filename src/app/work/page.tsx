import { Column, Heading } from "@once-ui-system/core";
import { Projects } from "@/components/work/Projects";
import { work } from "@/resources";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: work.title,
  description: work.description,
  path: work.path,
});

export default function Work() {
  return (
    <Column maxWidth="xl" paddingX="xl" gap="l">
      <Heading as="h1" variant="display-strong-s" paddingX="l">
        {work.heading}
      </Heading>
      <Projects />
    </Column>
  );
}
