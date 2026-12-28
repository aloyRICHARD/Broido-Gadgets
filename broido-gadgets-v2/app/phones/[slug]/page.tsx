import { notFound } from "next/navigation";
import data from "@/data/products.json";
import Buy from "./Buy";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => data.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return data.find((p) => p.slug === slug);
};
export async function generateMetadata({ params }: Props) {
  const p = await find(params);
  return { title: p ? `${p.name} price in Uganda` : "Phone not found" };
}
export default async function Page({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  return <Buy p={p} />;
}
