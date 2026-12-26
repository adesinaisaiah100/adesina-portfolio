import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.id === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const rawShot = project.shots[0]?.src ?? "/og-image.jpg";
  const ogImage = rawShot.endsWith(".webp") ? rawShot.replace(/\.webp$/, ".jpg") : rawShot;

  return {
    title: project.name,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      title: `${project.name} | Adesina Oluwatimileyin`,
      description: project.summary,
      url: `/projects/${project.id}`,
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${project.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Adesina Oluwatimileyin`,
      description: project.summary,
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === slug);

  if (idx === -1) {
    notFound();
  }

  const project = PORTFOLIO_PROJECTS[idx];
  const nextProject = PORTFOLIO_PROJECTS[(idx + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <>
      <Navbar mode="subpage" backHref="/#projects" backLabel="← Back to All Projects" />
      <ProjectDetailClient project={project} nextProject={nextProject} />
    </>
  );
}
