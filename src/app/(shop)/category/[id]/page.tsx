import { notFound } from "next/navigation";

interface Props {
  params: {
    id: string;
  };
}
const CategoryPage = ({ params }: Props) => {
  const { id } = params;

  if (id === "kids") {
    notFound();
  }
  return (
    <>
      <h1>Category Page {id}</h1>
    </>
  );
};

export default CategoryPage;
