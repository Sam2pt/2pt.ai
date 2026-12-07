import { TopicPage, topicMetadata } from "@/components/location/topic-page"
import { getTopic } from "@/lib/topics"

const topic = getTopic("cpg-marketing-agency")!

export const metadata = topicMetadata(topic)

export default function Page() {
  return <TopicPage topic={topic} />
}
