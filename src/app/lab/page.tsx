import type { Metadata } from "next";
import { getProjects } from "@/lib/actions";
import { getDictionary } from "@/lib/i18n/server";
import { PageHead } from "@/components/monument/primitives";
import { ProjectList } from "@/components/monument/project-list";
import { mergeProjects } from "@/lib/projects";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.lab.title, description: t.lab.lede };
}

export default async function LabPage() {
  const [{ locale, t }, fromDb] = await Promise.all([getDictionary(), getProjects()]);
  const projects = mergeProjects(locale, fromDb);

  return (
    <>
      <PageHead numeral="II" title={t.lab.title} lede={t.lab.lede} coord={[2, 1]} />
      <section className="container pb-24 pt-4">
        {projects.length === 0 ? <p className="py-20 text-ash">{t.lab.empty}</p> : <ProjectList projects={projects} t={t} />}
      </section>
    </>
  );
}
