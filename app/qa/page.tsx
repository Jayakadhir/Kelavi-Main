import CombinedFeatures from "@/app/combined-features";
import { getQuestionsPage } from "@/lib/questions";

// Render on every request (don't cache/prerender) so new questions show up.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 10;

// Server component — runs only on the server, awaits the data, renders to HTML.
export default async function QAPage() {
  const { questions, hasMore } = await getQuestionsPage(0, PAGE_SIZE);

  return (
    <CombinedFeatures
      initialQuestions={questions}
      initialHasMore={hasMore}
    />
  );
}
