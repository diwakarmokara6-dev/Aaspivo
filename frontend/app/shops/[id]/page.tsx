import ShopDetailsClient from "./ShopDetailsClient";

export default async function ShopDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <ShopDetailsClient shopId={id} />;
}