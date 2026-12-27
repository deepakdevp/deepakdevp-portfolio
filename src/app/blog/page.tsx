import { Column, Heading, Text } from "@once-ui-system/core";
import { BlogTimeline } from "@/components/blog/BlogTimeline";
import { ContactMe } from "@/components/ContactMe";
import { blog } from "@/resources";
import { buildMetadata } from "@/utils/seo";
import { getPosts } from "@/utils/utils";

export const metadata = buildMetadata({
  title: blog.title,
  description: blog.description,
  path: blog.path,
});

export default function Blog() {
  const posts = getPosts(["src", "app", "blog", "posts"]);

  return (
    <Column maxWidth="m">
      <Heading as="h1" marginBottom="8" variant="display-strong-s">
        {blog.heading}
      </Heading>
      <Text marginBottom="l" onBackground="neutral-weak">
        {blog.description}
      </Text>
      <Column fillWidth flex={1}>
        <BlogTimeline posts={posts} />
      </Column>
      <ContactMe />
    </Column>
  );
}
