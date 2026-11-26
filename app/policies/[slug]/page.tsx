import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPolicy, policies } from "@/data/policies";
import { site } from "@/data/site";
import styles from "./policy.module.css";

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  return { title: policy?.title ?? "Policy" };
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <Link href="/" className={styles.back}>
          ← Back to {site.name}
        </Link>
        <h1>{policy.title}</h1>
        {policy.isDraft && (
          <p className={styles.draft} role="note">
            Draft placeholder. This page is an outline only and is not yet a binding policy.
          </p>
        )}
        <p className={styles.intro}>{policy.intro}</p>
        {policy.sections.map((s) => (
          <section key={s.heading} className={styles.section}>
            <h2>{s.heading}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
