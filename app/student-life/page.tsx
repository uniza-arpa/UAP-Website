import PlaceholderPage from "../components/PlaceholderPage";

export const metadata = {
  title: "Student Life | University of Asia Pacific (UAP)",
  description:
    "Explore student clubs, sports championships, cultural celebrations, and campus life at UAP.",
};

export default function StudentLifePage() {
  return (
    <PlaceholderPage
      title="Student Life"
      breadcrumb="Student Life"
      badge="25+ Student Clubs"
      description="Over 25 active clubs, national sports championships, AdBlitz marketing fests, TEDx conferences, and cultural celebrations."
    />
  );
}
