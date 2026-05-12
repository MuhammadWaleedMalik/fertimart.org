import CategoryPageContent from "@/components/CategoryPageContent";
import { FaLeaf } from "react-icons/fa";

export default function OrganicPage() {
  return (
    <CategoryPageContent
      title="Organic"
      description="Sustainable, eco-friendly, and certified organic fertilisers for farmers who care about the long-term vitality of their land."
      color="bg-[#6db341]"
      icon={<FaLeaf />}
      benefits={["Certified Organic", "Eco-Friendly", "Soil Conditioning", "Long Term Health"]}
      products={[
        {
          id: 301,
          name: "Optimise Lime",
          price: "$27.84",
          image: "https://fertfinda.co.nz/wp-content/uploads/2025/03/Optimise_Pallets.jpg",
          tag: "BioGro Certified"
        },
        {
          id: 302,
          name: "Organic Nitrogen Boost",
          price: "$195.00",
          image: "https://fertfinda.co.nz/wp-content/uploads/2024/06/AminoAcids_Solid.jpg",
          tag: "100% Natural"
        },
        {
          id: 303,
          name: "Soil Biology Test",
          price: "$325.00",
          image: "https://fertfinda.co.nz/wp-content/uploads/2024/07/SoilBiologyTest_1.jpg",
          tag: "Analysis"
        }
      ]}
    />
  );
}
