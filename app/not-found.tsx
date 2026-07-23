import StatusView from "@/components/StatusView";

export default function NotFound() {
  return (
    <StatusView
      title="Page not found"
      message="The page you are looking for does not exist or may have been moved."
      linkHref="/"
      linkLabel="Back to Home"
    />
  );
}
