import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Media,
  SmartLink,
  Tag,
  Text,
  Row,
} from "@once-ui-system/core";
import { about, display, person, social } from "@/resources";
import { ids, pageMetadata } from "@/utils/seo";
import { PageSchema } from "@/components/seo";
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import React from "react";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";

export async function generateMetadata() {
  return pageMetadata({
    title: about.title,
    description: about.description,
    path: about.path,
    image: about.image,
  });
}

export default function About() {
  if (!isRouteEnabled("/about")) notFound();

  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: about.work.title,
      display: about.work.display,
      items: about.work.experiences.map((experience) => experience.company),
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map((institution) => institution.name),
    },
    {
      title: about.technical.title,
      display: about.technical.display,
      items: about.technical.skills.map((skill) => skill.title),
    },
    {
      title: about.codingProfiles?.title ?? "Coding Profiles",
      display: Boolean(
        about.codingProfiles?.display && about.codingProfiles.profiles.length > 0,
      ),
      items: about.codingProfiles?.profiles.map((profile) => profile.name) ?? [],
    },
  ];
  return (
    <Column maxWidth="m">
      <PageSchema
        as="ProfilePage"
        path={about.path}
        title={about.title}
        description={about.description}
        image={about.image}
        breadcrumbs={[{ name: about.label, path: about.path }]}
        mainEntity={{ "@id": ids.person }}
      />
      {about.tableOfContent.display && (
        <Column
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          s={{ hide: true }}
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}
      <Row fillWidth s={{ direction: "column" }} horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            top="64"
            fitHeight
            position="sticky"
            s={{ position: "relative", style: { top: "auto" } }}
            xs={{ style: { top: "auto" } }}
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatar} size="xl" aria-label={person.name} />
            {display.location && (
              <Row gap="8" vertical="center">
                <Icon onBackground="accent-weak" name="globe" />
                {person.location}
              </Row>
            )}
            {person.languages && person.languages.length > 0 && (
              <Row wrap gap="8">
                {person.languages.map((language, index) => (
                  <Tag key={index} size="l">
                    {language}
                  </Tag>
                ))}
              </Row>
            )}
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth="40rem">
          <Column
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.calendar.display && (
              <Row
                fitWidth
                border="brand-alpha-medium"
                background="brand-alpha-weak"
                themeBorder="rounded"
                radius="l"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
              >
                <Row fit paddingLeft="12">
                  <Icon name="calendar" onBackground="brand-weak" />
                </Row>
                <Row paddingX="8">Schedule a call</Row>
                <IconButton
                  href={about.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                  aria-label="Schedule a call"
                />
              </Row>
            )}
            <Heading className={styles.textAlign} textVariant="display-strong-xl">
              {person.name}
            </Heading>
            <Text
              className={styles.textAlign}
              textVariant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>
            {social.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
                data-border="rounded"
              >
                {social
                  .filter((item) => item.essential)
                  .map(
                    (item) =>
                      item.link && (
                        <React.Fragment key={item.name}>
                          <Row s={{ hide: true }}>
                            <Button
                              key={item.name}
                              href={item.link}
                              prefixIcon={item.icon}
                              label={item.name}
                              size="s"
                              weight="default"
                              variant="secondary"
                            />
                          </Row>
                          <Row hide s={{ hide: false }}>
                            <IconButton
                              size="l"
                              key={`${item.name}-icon`}
                              href={item.link}
                              icon={item.icon}
                              variant="secondary"
                              aria-label={item.name}
                            />
                          </Row>
                        </React.Fragment>
                      ),
                  )}
              </Row>
            )}
          </Column>

          {about.intro.display && (
            <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
              {about.intro.description}
            </Column>
          )}

          {about.work.display && (
            <>
              <Heading
                as="h2"
                id={about.work.title}
                textVariant="display-strong-s"
                marginBottom="m"
              >
                {about.work.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.work.experiences.map((experience, index) => (
                  <Column key={`${experience.company}-${experience.role}-${index}`} fillWidth>
                    <Row fillWidth horizontal="between" vertical="end" marginBottom="4">
                      <Text as="h3" id={experience.company} textVariant="heading-strong-l">
                        {experience.company}
                      </Text>
                      <Text textVariant="heading-default-xs" onBackground="neutral-weak">
                        {experience.timeframe}
                      </Text>
                    </Row>
                    <Text
                      textVariant="body-default-s"
                      onBackground="brand-weak"
                      marginBottom={experience.achievements.length > 0 ? "m" : undefined}
                    >
                      {experience.role}
                    </Text>
                    {experience.achievements.length > 0 && (
                      <Column as="ul" gap="16" className="list-disc" paddingLeft="40px" marginY="1em">
                        {experience.achievements.map(
                          (achievement: React.ReactNode, index: number) => (
                            <Text
                              as="li"
                              textVariant="body-default-m"
                              key={`${experience.company}-${index}`}
                            >
                              {achievement}
                            </Text>
                          ),
                        )}
                      </Column>
                    )}
                    {experience.images && experience.images.length > 0 && (
                      <Row fillWidth paddingTop="m" paddingLeft="40" gap="12" wrap>
                        {experience.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={`${image.width}rem`}
                            height={`${image.height}rem`}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <Heading
                as="h2"
                id={about.studies.title}
                textVariant="display-strong-s"
                marginBottom="m"
              >
                {about.studies.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => (
                  <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                    <Text as="h3" id={institution.name} textVariant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text textVariant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                textVariant="display-strong-s"
                marginBottom="40"
              >
                {about.technical.title}
              </Heading>
              <Column
                fillWidth
                gap="l"
                marginBottom={
                  about.codingProfiles?.display && about.codingProfiles.profiles.length > 0
                    ? "40"
                    : undefined
                }
              >
                {about.technical.skills.map((skill, index) => (
                  <Column key={`${skill}-${index}`} fillWidth gap="4">
                    <Text as="h3" id={skill.title} textVariant="heading-strong-l">
                      {skill.title}
                    </Text>
                    <Text textVariant="body-default-m" onBackground="neutral-weak">
                      {skill.description}
                    </Text>
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="8">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                            {tag.name}
                          </Tag>
                        ))}
                      </Row>
                    )}
                    {skill.images && skill.images.length > 0 && (
                      <Row fillWidth paddingTop="m" gap="12" wrap>
                        {skill.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={`${image.width}rem`}
                            height={`${image.height}rem`}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.codingProfiles?.display && about.codingProfiles.profiles.length > 0 && (
            <>
              <Heading
                as="h2"
                id={about.codingProfiles.title}
                textVariant="display-strong-s"
                marginBottom="m"
              >
                {about.codingProfiles.title}
              </Heading>
              <Column as="ul" gap="16" className="list-disc" paddingLeft="40px">
                {about.codingProfiles.profiles.map((profile) => (
                  <Text
                    as="li"
                    id={profile.name}
                    key={profile.name}
                    textVariant="body-default-m"
                  >
                    <SmartLink
                      href={profile.link}
                      prefixIcon={profile.icon}
                      suffixIcon="arrowUpRight"
                      iconSize="xs"
                      marginLeft="0"
                    >
                      <Text as="span">
                        <Text as="span" weight="strong">
                          {profile.name}
                        </Text>
                        {profile.handle && (
                          <Text as="span" onBackground="neutral-weak">
                            {" "}
                            ({profile.handle})
                          </Text>
                        )}
                      </Text>
                    </SmartLink>
                    {profile.description && (
                      <Text as="span" onBackground="neutral-weak">
                        {" "}
                        — {profile.description}
                      </Text>
                    )}
                  </Text>
                ))}
              </Column>
            </>
          )}
        </Column>
      </Row>
    </Column>
  );
}
