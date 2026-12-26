import Screen from '../screens';
export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  return <Screen id={slug?.join('/') || ''} />;
}
