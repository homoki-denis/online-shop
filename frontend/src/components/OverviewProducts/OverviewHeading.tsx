import Heading from "../UI/Heading";

export default function OverviewHeading() {
  return (
    <header>
      <Heading level={2} className="font-bold text-gray-800">
        🛍️ Product Overview
      </Heading>
      <p className="text-gray-500 text-sm mt-1">
        See all available products and filter by name or price range.
      </p>
    </header>
  );
}
