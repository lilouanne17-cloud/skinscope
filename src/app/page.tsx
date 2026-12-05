import { Quiz } from "@/components/Quiz";

export const metadata = {
  title: { absolute: "Peaussibilité : votre diagnostic de peau en 7 questions" },
  description:
    "Répondez à 7 questions sur votre peau : Peaussibilité vous indique les ingrédients à rechercher, ceux à éviter, et une routine qui tient dans votre budget.",
};

export default function Home() {
  return <Quiz />;
}
