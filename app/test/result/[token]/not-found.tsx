import { RouteStatus } from "@/components/public/route-status";

export default function ResultNotFound() {
  return (
    <RouteStatus
      code="404 · Result"
      title="Result not found"
      message="This result link is invalid, or the test was never finished. Results are only saved after you submit the last question."
      links={[
        { href: "/test", label: "Start a new test" },
        { href: "/vocabulary", label: "Browse vocabulary" },
      ]}
    />
  );
}
