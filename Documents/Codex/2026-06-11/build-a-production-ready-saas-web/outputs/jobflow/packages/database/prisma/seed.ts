import { prisma } from "../src/index.js";

const skills = [
  "TypeScript",
  "React",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "AWS",
  "Product Analytics",
  "Machine Learning",
  "System Design",
  "Tailwind CSS",
];

async function main() {
  await Promise.all(
    skills.map((name) =>
      prisma.skill.upsert({
        where: { name },
        update: {},
        create: { name, category: name.includes("Design") ? "Architecture" : "Technical" },
      }),
    ),
  );

  const company = await prisma.company.upsert({
    where: { slug: "northstar-labs" },
    update: {},
    create: {
      name: "Northstar Labs",
      slug: "northstar-labs",
      website: "https://example.com",
      industry: "AI Productivity",
      size: "201-500",
      location: "Remote",
    },
  });

  const react = await prisma.skill.findUniqueOrThrow({ where: { name: "React" } });
  const node = await prisma.skill.findUniqueOrThrow({ where: { name: "Node.js" } });
  const systemDesign = await prisma.skill.findUniqueOrThrow({ where: { name: "System Design" } });

  const job = await prisma.job.upsert({
    where: { source_externalId: { source: "GREENHOUSE", externalId: "sample-senior-fullstack" } },
    update: {},
    create: {
      source: "GREENHOUSE",
      externalId: "sample-senior-fullstack",
      url: "https://example.com/jobs/senior-fullstack-engineer",
      title: "Senior Full-Stack Engineer",
      description:
        "Build high-scale AI workflow tooling across React, Node.js, PostgreSQL, and cloud infrastructure.",
      companyId: company.id,
      location: "Remote - US / India",
      workMode: "REMOTE",
      jobType: "FULL_TIME",
      experienceLevel: "SENIOR",
      salaryMin: 130000,
      salaryMax: 190000,
      postedAt: new Date(),
      skills: {
        create: [
          { skillId: react.id, importance: 5 },
          { skillId: node.id, importance: 5 },
          { skillId: systemDesign.id, importance: 4 },
        ],
      },
    },
  });

  console.log(`Seeded ${skills.length} skills and sample job ${job.title}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
