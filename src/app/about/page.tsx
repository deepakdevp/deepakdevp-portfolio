import { Avatar, Button, Column, Flex, Heading, Icon, Tag, Text } from "@once-ui-system/core";
import styles from "@/components/about/about.module.scss";
import { JsonLd } from "@/components/JsonLd";
import { about, person, social } from "@/resources";
import { buildMetadata, personSchema } from "@/utils/seo";

export const metadata = buildMetadata({
  title: about.title,
  description: about.description,
  path: about.path,
});

export default function About() {
  return (
    <Column maxWidth="m">
      <JsonLd data={personSchema()} />
      <Flex fillWidth mobileDirection="column" horizontal="center">
        <Column
          className={styles.avatar}
          position="sticky"
          minWidth="160"
          paddingX="l"
          paddingBottom="xl"
          gap="m"
          flex={3}
          horizontal="center"
        >
          <Avatar src={person.avatar} size="xl" />
          <Flex gap="8" vertical="center">
            <Icon onBackground="accent-weak" name="globe" />
            {person.location}
          </Flex>
          <Flex wrap gap="8">
            {person.languages.map((language) => (
              <Tag key={language} size="l">
                {language}
              </Tag>
            ))}
          </Flex>
        </Column>
        <Column className={styles.blockAlign} flex={9} maxWidth={40}>
          <Column fillWidth minHeight="160" vertical="center" marginBottom="32">
            <Heading as="h1" className={styles.textAlign} variant="display-strong-xl">
              {person.name}
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role} at {person.employer}
            </Text>
            <Flex
              className={styles.blockAlign}
              paddingTop="20"
              paddingBottom="8"
              gap="8"
              wrap
              horizontal="center"
              fitWidth
              data-border="rounded"
            >
              {social.map((item) => (
                <Button
                  key={item.name}
                  href={item.link}
                  prefixIcon={item.icon}
                  label={item.name}
                  size="s"
                  weight="default"
                  variant="secondary"
                />
              ))}
              {about.calendar.display && (
                <Button
                  href={about.calendar.link}
                  prefixIcon="calendar"
                  label="Book a call"
                  size="s"
                  weight="default"
                  variant="secondary"
                />
              )}
            </Flex>
          </Column>

          {about.intro.display && (
            <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
              {about.intro.paragraphs.map((paragraph) => (
                <Text as="p" key={paragraph}>
                  {paragraph}
                </Text>
              ))}
            </Column>
          )}

          {about.work.display && (
            <>
              <Heading as="h2" variant="display-strong-s" marginBottom="m">
                {about.work.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.work.experiences.map((experience) => (
                  <Column key={`${experience.company}-${experience.role}`} fillWidth>
                    <Flex fillWidth horizontal="space-between" vertical="end" marginBottom="4">
                      <Text as="h3" variant="heading-strong-l">
                        {experience.company}
                      </Text>
                      <Text variant="heading-default-xs" onBackground="neutral-weak">
                        {experience.timeframe}
                      </Text>
                    </Flex>
                    <Text variant="body-default-s" onBackground="brand-weak" marginBottom="m">
                      {experience.role}
                      {experience.location ? ` · ${experience.location}` : ""}
                    </Text>
                    <Column as="ul" gap="16">
                      {experience.achievements.map((achievement) => (
                        <Text as="li" variant="body-default-m" key={achievement}>
                          {achievement}
                        </Text>
                      ))}
                    </Column>
                    {experience.stack && (
                      <Flex wrap gap="8" paddingTop="m">
                        {experience.stack.map((item) => (
                          <Tag key={item} size="s">
                            {item}
                          </Tag>
                        ))}
                      </Flex>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <Heading as="h2" variant="display-strong-s" marginBottom="m">
                {about.studies.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution) => (
                  <Column key={institution.name} fillWidth gap="4">
                    <Text as="h3" variant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text variant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {institution.detail}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.certifications.display && (
            <>
              <Heading as="h2" variant="display-strong-s" marginBottom="m">
                {about.certifications.title}
              </Heading>
              <Column as="ul" fillWidth gap="8" marginBottom="40">
                {about.certifications.items.map((item) => (
                  <Text as="li" variant="body-default-m" key={item.name}>
                    {item.name}, {item.issuer}, {item.date}
                  </Text>
                ))}
              </Column>
            </>
          )}

          {about.technical.display && (
            <>
              <Heading as="h2" variant="display-strong-s" marginBottom="m">
                {about.technical.title}
              </Heading>
              <Column fillWidth gap="l">
                {about.technical.skills.map((group) => (
                  <Column key={group.title} fillWidth gap="8">
                    <Text as="h3" variant="heading-strong-l">
                      {group.title}
                    </Text>
                    <Flex wrap gap="8">
                      {group.items.map((item) => (
                        <Tag key={item} size="m">
                          {item}
                        </Tag>
                      ))}
                    </Flex>
                  </Column>
                ))}
              </Column>
            </>
          )}
        </Column>
      </Flex>
    </Column>
  );
}
