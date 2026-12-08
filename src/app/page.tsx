import { Cover } from "@/components/editorial/Cover";
import { Acts, CloseUp, Lookbook, HomeOrStudio, Profile, QandA } from "@/components/editorial/Spreads";
import { ContactSheet } from "@/components/editorial/ContactSheet";
import { homeFaqs } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { images } from "@/site.config";

export const metadata = pageMetadata({
  title: "Facials, Waxing and Lash Lifts in Denton, TX | Lá Boujee",
  description:
    "Licensed and insured esthetician in Denton, TX. Facials, peels, waxing, lash lifts and makeup in the studio on Dallas Dr or at your home, with no travel fee.",
  path: "/",
});

/*
  Homepage, laid out like a 1940s and 50s Hollywood fashion magazine:
  cover, profile, spreads, a lookbook, a contact sheet and an interview-style Q&A.
*/
export default function HomePage() {
  return (
    <>
      <Cover />
      <Profile />
      <HomeOrStudio />
      <Lookbook />
      <Acts />
      <ContactSheet />
      <QandA faqs={homeFaqs} photo={images.homeQuestions} />
      <CloseUp />
    </>
  );
}
