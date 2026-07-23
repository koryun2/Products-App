import StatusView from "@/components/StatusView";

export default function ProductNotFound() {
  return (
    <StatusView
      title="Product not found"
      message="The product you are looking for does not exist or may have been removed."
      linkHref="/products"
      linkLabel="Back to catalogue"
    />
  );
}
